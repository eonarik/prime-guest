import type { Knex } from 'knex'
import type {
  BookingRecord,
  LeadEventRecord,
  LeadRecord,
} from '../../schema/types/PrimeGuest/interfaces'
import { updateBookingStatusRecord } from '../../schema/types/PrimeGuest/service'
import { timestamp, toDate } from '../../schema/types/PrimeGuest/helpers'
import { loadBusinessProfile } from './profile'
import { notifyReminder, type NotificationDelivery } from './notifications'

export const DEFAULT_REMINDER_WINDOW_MINUTES = 30
export const DEFAULT_NO_SHOW_GRACE_MINUTES = 15

function decodeData(value: unknown): Record<string, unknown> {
  if (typeof value === 'string') {
    try {
      return JSON.parse(value) as Record<string, unknown>
    } catch {
      return {}
    }
  }
  if (value && typeof value === 'object') {
    return value as Record<string, unknown>
  }
  return {}
}

async function findNoteEvent(
  db: Knex,
  leadId: string,
  predicate: (data: Record<string, unknown>) => boolean,
): Promise<Record<string, unknown> | null> {
  const rows = await db<LeadEventRecord>('LeadEvent')
    .where({ leadId, type: 'note' })
    .orderBy('createdAt', 'asc')

  for (const row of rows) {
    const data = decodeData(row.data)
    if (predicate(data)) {
      return data
    }
  }
  return null
}

export interface DueReminder {
  lead: LeadRecord
  booking: BookingRecord
  callUrl: string
  accessCode: string
  minutesUntil: number
}

export async function listDueReminders(
  db: Knex,
  now: Date,
  windowMinutes = DEFAULT_REMINDER_WINDOW_MINUTES,
): Promise<DueReminder[]> {
  const cutoff = new Date(now.getTime() + windowMinutes * 60000)
  const bookings = await db<BookingRecord>('Booking')
    .where({ status: 'scheduled' })
    .where('startsAt', '>=', timestamp(db, now))
    .where('startsAt', '<=', timestamp(db, cutoff))
    .orderBy('startsAt', 'asc')

  const due: DueReminder[] = []
  for (const booking of bookings) {
    const lead = await db<LeadRecord>('Lead')
      .where({ id: booking.leadId })
      .first()

    if (!lead) {
      continue
    }

    const alreadySent = await findNoteEvent(
      db,
      lead.id,
      (data) => data.kind === 'reminder_sent' && data.bookingId === booking.id,
    )

    if (alreadySent) {
      continue
    }

    const invite = await findNoteEvent(
      db,
      lead.id,
      (data) => data.kind === 'call_invite' && data.bookingId === booking.id,
    )

    if (
      !invite ||
      typeof invite.callUrl !== 'string' ||
      typeof invite.accessCode !== 'string'
    ) {
      continue
    }

    const minutesUntil = Math.max(
      0,
      Math.round((toDate(booking.startsAt).getTime() - now.getTime()) / 60000),
    )

    due.push({
      lead,
      booking,
      callUrl: invite.callUrl,
      accessCode: invite.accessCode,
      minutesUntil,
    })
  }

  return due
}

export interface ReminderRunResult {
  sent: number
  deliveries: NotificationDelivery[]
}

export async function sendDueReminders(
  db: Knex,
  now: Date,
  windowMinutes = DEFAULT_REMINDER_WINDOW_MINUTES,
): Promise<ReminderRunResult> {
  const due = await listDueReminders(db, now, windowMinutes)
  if (due.length === 0) {
    return { sent: 0, deliveries: [] }
  }

  const profile = await loadBusinessProfile(db)
  if (!profile) {
    return { sent: 0, deliveries: [] }
  }

  const deliveries: NotificationDelivery[] = []
  let sent = 0
  for (const item of due) {
    try {
      const result = await notifyReminder(db, {
        lead: item.lead,
        booking: item.booking,
        profile,
        callUrl: item.callUrl,
        accessCode: item.accessCode,
        minutesUntil: item.minutesUntil,
      })

      deliveries.push(...result)
      sent += 1
    } catch {
      // Один сбой не должен блокировать остальные напоминания.
    }
  }
  return { sent, deliveries }
}

export interface ClosePastBookingsResult {
  closed: string[]
}

export async function closePastBookings(
  db: Knex,
  now: Date,
  graceMinutes = DEFAULT_NO_SHOW_GRACE_MINUTES,
): Promise<ClosePastBookingsResult> {
  const cutoff = new Date(now.getTime() - graceMinutes * 60000)
  const rows = await db<BookingRecord>('Booking')
    .where({ status: 'scheduled' })
    .where('endsAt', '<', timestamp(db, cutoff))
    .orderBy('endsAt', 'asc')

  const closed: string[] = []
  for (const booking of rows) {
    try {
      await updateBookingStatusRecord(db, booking.id, 'completed', 'system')
      closed.push(booking.id)
    } catch {
      // Пропускаем запись, если её не удалось обновить.
    }
  }
  return { closed }
}
