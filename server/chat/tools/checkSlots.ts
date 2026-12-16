import type { ChatTool, ToolDefinition } from '../types'
import { loadBusinessProfile } from '../primeGuest/profile'
import { availableSlots } from '../primeGuest/slots'

const definition: ToolDefinition = {
  type: 'function',
  function: {
    name: 'check_slots',
    description: `Покажи свободные слоты для видеозвонка на указанную дату с учётом рабочих часов и занятых записей.`,
    parameters: {
      type: 'object',
      properties: {
        reasoning: {
          type: 'string',
          description: `Кратко объясни пользователю, зачем проверяются слоты.`,
        },
        date: {
          type: 'string',
          description: 'Дата в формате YYYY-MM-DD.',
        },
      },
      required: ['reasoning', 'date'],
      additionalProperties: false,
    },
  },
}

export const checkSlotsTool: ChatTool = {
  definition,
  prepare(args) {
    if (
      typeof args.date !== 'string' ||
      !/^\d{4}-\d{2}-\d{2}$/.test(args.date)
    ) {
      throw new Error('date must use YYYY-MM-DD')
    }
    const { date } = args

    return {
      reasoning: args.reasoning,
      execute: async (context) => {
        if (!context.db) {
          throw new Error('Database is not available for slot search')
        }
        const profile = await loadBusinessProfile(context.db)
        if (!profile) {
          throw new Error('Профиль бизнеса не найден')
        }
        const slots = await availableSlots(context.db, profile, date)
        return JSON.stringify({
          date,
          timezone: profile.timezone,
          slots,
          message: slots.length
            ? 'Предложи клиенту один из свободных слотов.'
            : 'На эту дату свободных слотов нет; предложи другой день.',
        })
      },
    }
  },
}
