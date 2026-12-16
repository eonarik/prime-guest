import type { ChatTool, ToolDefinition } from '../types'
import { createLeadRecord } from '../../schema/types/PrimeGuest/service'
import type {
  LeadContactType,
  LeadStatus,
} from '../../schema/types/PrimeGuest/interfaces'

const contactTypes: readonly LeadContactType[] = [
  'phone',
  'email',
  'telegram',
  'whatsapp',
]

const statuses: readonly LeadStatus[] = [
  'new',
  'qualifying',
  'qualified',
  'booked',
  'handoff',
  'won',
  'lost',
]

const definition: ToolDefinition = {
  type: 'function',
  function: {
    name: 'create_lead',
    description: `Создай лид в текущем диалоге после того, как собран контакт. Повторный вызов для того же диалога возвращает существующий лид.`,
    parameters: {
      type: 'object',
      properties: {
        reasoning: {
          type: 'string',
          description: `Кратко объясни пользователю, зачем создаётся лид.`,
        },
        name: { type: 'string', description: 'Имя или обращение клиента.' },
        contactType: {
          type: 'string',
          enum: [...contactTypes],
          description: 'Тип контакта.',
        },
        contactValue: {
          type: 'string',
          description: 'Контакт: номер, email или ник.',
        },
        summary: {
          type: 'string',
          description: 'Краткое саммари запроса для менеджера.',
        },
        score: {
          type: 'integer',
          minimum: 0,
          maximum: 100,
          description: 'Оценка готовности клиента от 0 до 100.',
        },
        status: {
          type: 'string',
          enum: [...statuses],
          description: 'Начальный статус лида, по умолчанию new.',
        },
        source: { type: 'string', description: 'Источник обращения.' },
      },
      required: ['reasoning', 'contactType', 'contactValue'],
      additionalProperties: false,
    },
  },
}

interface CreateLeadArguments {
  reasoning: string
  name?: string
  contactType: LeadContactType
  contactValue: string
  summary?: string
  score?: number
  status?: LeadStatus
  source?: string
}

function optionalText(
  value: unknown,
  field: string,
  max: number,
): string | undefined {
  if (value === undefined) {
    return undefined
  }
  if (typeof value !== 'string' || value.length > max) {
    throw new Error(`${field} must be a string of at most ${max} characters`)
  }
  const text = value.trim()
  return text || undefined
}

export const createLeadTool: ChatTool = {
  definition,
  prepare(args) {
    if (!contactTypes.includes(args.contactType as LeadContactType)) {
      throw new Error('Unknown contactType')
    }
    if (
      typeof args.contactValue !== 'string' ||
      !args.contactValue.trim() ||
      args.contactValue.length > 320
    ) {
      throw new Error('A contactValue of at most 320 characters is required')
    }
    if (
      args.score !== undefined &&
      (typeof args.score !== 'number' ||
        !Number.isInteger(args.score) ||
        args.score < 0 ||
        args.score > 100)
    ) {
      throw new Error('score must be an integer from 0 to 100')
    }
    if (
      args.status !== undefined &&
      !statuses.includes(args.status as LeadStatus)
    ) {
      throw new Error('Unknown status')
    }

    const input: CreateLeadArguments = {
      reasoning: args.reasoning,
      contactType: args.contactType as LeadContactType,
      contactValue: args.contactValue.trim(),
      name: optionalText(args.name, 'name', 200),
      summary: optionalText(args.summary, 'summary', 2000),
      source: optionalText(args.source, 'source', 200),
      score: args.score as number | undefined,
      status: args.status as LeadStatus | undefined,
    }

    return {
      reasoning: input.reasoning,
      execute: async (context) => {
        if (!context.db) {
          throw new Error('Database is not available for lead creation')
        }
        const lead = await createLeadRecord(
          context.db,
          {
            dialogueId: context.chatDialogueId,
            name: input.name,
            contactType: input.contactType,
            contactValue: input.contactValue,
            summary: input.summary,
            source: input.source ?? 'chat',
            score: input.score,
            status: input.status,
          },
          'agent',
        )

        return JSON.stringify({
          leadId: lead.id,
          status: lead.status,
          contactType: lead.contactType,
          message:
            'Лид сохранён. Повторный вызов для этого диалога не создаст дубль.',
        })
      },
    }
  },
}
