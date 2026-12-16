import type { ChatTool, ToolDefinition } from '../types'
import {
  addLeadEventRecord,
  createBookingRecord,
} from '../../schema/types/PrimeGuest/service'
import { timestamp, toDate } from '../../schema/types/PrimeGuest/helpers'
import { loadBusinessProfile } from '../primeGuest/profile'
import { findAvailableSlot } from '../primeGuest/slots'
import { createLeadCallRoom } from '../primeGuest/callRoom'
import { notifyBooking } from '../primeGuest/notifications'
import type { LeadRecord } from '../../schema/types/PrimeGuest/interfaces'

const definition: ToolDefinition = {
  type: 'function',
  function: {
    name: 'book_call',
    description: `Забронируй видеозвонок по выбранному слоту. Сначала создай лид через create_lead.`,
    parameters: {
      type: 'object',
      properties: {
        reasoning: {
          type: 'string',
          description: `Кратко объясни пользователю, зачем создаётся запись.`,
        },
        leadId: { type: 'string', description: 'ID лида из create_lead.' },
        startsAt: {
          type: 'string',
          description: 'Начало слота в ISO 8601, как вернул check_slots.',
        },
        durationMinutes: {
          type: 'integer',
          minimum: 15,
          maximum: 240,
          description: 'Длительность звонка, по умолчанию из профиля.',
        },
        notes: { type: 'string', description: 'Комментарий к записи.' },
      },
      required: ['reasoning', 'leadId', 'startsAt'],
      additionalProperties: false,
    },
  },
}

export const bookCallTool: ChatTool = {
  definition,
  prepare(args) {
    if (typeof args.leadId !== 'string' || !args.leadId.trim()) {
      throw new Error('leadId is required')
    }
    if (typeof args.startsAt !== 'string') {
      throw new Error('startsAt is required')
    }
    const startsAt = new Date(args.startsAt)
    if (!Number.isFinite(startsAt.getTime())) {
      throw new Error('startsAt must be a valid ISO date')
    }
    const duration =
      args.durationMinutes === undefined ? 30 : Number(args.durationMinutes)

    if (!Number.isInteger(duration) || duration < 15 || duration > 240) {
      throw new Error('durationMinutes must be an integer from 15 to 240')
    }
    if (args.notes !== undefined && typeof args.notes !== 'string') {
      throw new Error('notes must be a string')
    }

    const endsAt = new Date(startsAt.getTime() + duration * 60000)

    return {
      reasoning: args.reasoning,
      execute: async (context) => {
        if (!context.db) {
          throw new Error('Database is not available for booking')
        }
        const existing = await context
          .db('Booking')
          .where({
            leadId: args.leadId as string,
            status: 'scheduled',
            startsAt: timestamp(context.db, startsAt),
          })
          .first()

        if (existing) {
          return JSON.stringify({
            bookingId: existing.id,
            leadId: existing.leadId,
            startsAt: toDate(existing.startsAt).toISOString(),
            endsAt: toDate(existing.endsAt).toISOString(),
            status: existing.status,
            message: 'Запись уже создана ранее.',
          })
        }

        const conflict = await context
          .db('Booking')
          .where({ status: 'scheduled' })
          .where('startsAt', '<', timestamp(context.db, endsAt))
          .where('endsAt', '>', timestamp(context.db, startsAt))
          .first('id')

        if (conflict) {
          throw new Error('Это время уже занято; предложи другой слот')
        }
        const profile = await loadBusinessProfile(context.db)
        if (!profile) {
          throw new Error('Профиль бизнеса не найден')
        }
        const slot = await findAvailableSlot(context.db, profile, startsAt)
        if (!slot) {
          throw new Error(
            'Этот слот недоступен; проверь свободные слоты через check_slots и предложи другой',
          )
        }
        if (endsAt.getTime() > new Date(slot.endsAt).getTime()) {
          throw new Error(
            'Звонок не помещается в свободный слот; сократи длительность или выбери другой слот',
          )
        }
        const lead = await context
          .db<LeadRecord>('Lead')
          .where({ id: args.leadId as string })
          .first()

        if (!lead) {
          throw new Error('Лид не найден')
        }

        const { room, accessCode, callUrl } = await createLeadCallRoom(
          context.db,
          profile,
          lead,
        )

        const booking = await createBookingRecord(
          context.db,
          {
            leadId: lead.id,
            roomId: room.id,
            startsAt,
            endsAt,
            notes: (args.notes as string | undefined)?.trim() || null,
          },
          'agent',
        )

        await addLeadEventRecord(context.db, {
          leadId: lead.id,
          type: 'note',
          actor: 'agent',
          data: {
            kind: 'call_invite',
            bookingId: booking.id,
            callUrl,
            accessCode,
          },
        })

        let notifications: Awaited<ReturnType<typeof notifyBooking>> = []
        try {
          notifications = await notifyBooking(context.db, {
            lead,
            booking,
            profile,
            callUrl,
            accessCode,
          })
        } catch {
          notifications = []
        }

        return JSON.stringify({
          bookingId: booking.id,
          leadId: booking.leadId,
          roomId: room.id,
          callUrl,
          accessCode,
          startsAt: toDate(booking.startsAt).toISOString(),
          endsAt: toDate(booking.endsAt).toISOString(),
          status: booking.status,
          notifications,
          message:
            'Запись создана. Передай клиенту дату, время, ссылку и код доступа.',
        })
      },
    }
  },
}
