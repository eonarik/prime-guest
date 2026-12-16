import type { ChatTool, ToolDefinition } from '../types'
import {
  addLeadEventRecord,
  updateLeadRecord,
} from '../../schema/types/PrimeGuest/service'

const definition: ToolDefinition = {
  type: 'function',
  function: {
    name: 'handoff',
    description: `Передай диалог менеджеру, если вопрос требует человека или клиент просит связаться напрямую.`,
    parameters: {
      type: 'object',
      properties: {
        reasoning: {
          type: 'string',
          description: `Кратко объясни пользователю, почему передаёшь диалог.`,
        },
        leadId: { type: 'string', description: 'ID лида.' },
        reason: { type: 'string', description: 'Причина передачи.' },
        summary: { type: 'string', description: 'Саммари для менеджера.' },
      },
      required: ['reasoning', 'leadId', 'reason'],
      additionalProperties: false,
    },
  },
}

export const handoffTool: ChatTool = {
  definition,
  prepare(args) {
    if (typeof args.leadId !== 'string' || !args.leadId.trim()) {
      throw new Error('leadId is required')
    }
    if (typeof args.reason !== 'string' || !args.reason.trim()) {
      throw new Error('reason is required')
    }
    if (args.summary !== undefined && typeof args.summary !== 'string') {
      throw new Error('summary must be a string')
    }

    return {
      reasoning: args.reasoning,
      execute: async (context) => {
        if (!context.db) {
          throw new Error('Database is not available for handoff')
        }
        const current = await context
          .db('Lead')
          .where({ id: args.leadId as string })
          .first('status')

        if (current?.status === 'handoff') {
          return JSON.stringify({
            leadId: args.leadId,
            status: 'handoff',
            message: 'Диалог уже передан менеджеру.',
          })
        }

        const lead = await updateLeadRecord(
          context.db,
          args.leadId as string,
          {
            status: 'handoff',
            summary: (args.summary as string | undefined)?.trim() || undefined,
          },
          'agent',
        )

        await addLeadEventRecord(context.db, {
          leadId: lead.id,
          type: 'handoff',
          actor: 'agent',
          data: { reason: (args.reason as string).trim() },
        })
        return JSON.stringify({
          leadId: lead.id,
          status: lead.status,
          message: 'Диалог передан менеджеру.',
        })
      },
    }
  },
}
