import type { Knex } from 'knex'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { createDatabase, migrateDatabase } from '../../database'
import {
  addLeadEventRecord,
  createBookingRecord,
  createLeadRecord,
  upsertBusinessProfileRecord,
} from '../../schema/types/PrimeGuest/service'
import type {
  BusinessProfileRecord,
  LeadRecord,
} from '../../schema/types/PrimeGuest/interfaces'
import { sendEmail } from '../../schema/types/ChatMessage/helpers/sendEmail'
import {
  closePastBookings,
  listDueReminders,
  sendDueReminders,
} from './reminders'

vi.mock('../../schema/types/ChatMessage/helpers/sendEmail', () => ({
  sendEmail: vi.fn(async () => undefined),
}))

let db: Knex
let profile: BusinessProfileRecord

beforeEach(async () => {
  db = createDatabase()
  await migrateDatabase(db)
  profile = await upsertBusinessProfileRecord(db, {
    name: 'Demo',
    timezone: 'Europe/Moscow',
    data: { managerEmail: 'manager@example.com' },
  })
})

afterEach(async () => {
  await db.destroy()
  vi.unstubAllEnvs()
  vi.mocked(sendEmail).mockClear()
})

async function makeBooking(options: {
  startsAt: Date
  durationMinutes?: number
}): Promise<{ lead: LeadRecord; bookingId: string }> {
  const lead = await createLeadRecord(db, {
    businessProfileId: profile.id,
    name: 'Анна',
    contactType: 'email',
    contactValue: 'anna@example.com',
    summary: 'Хочет аудит',
  })

  const duration = (options.durationMinutes ?? 30) * 60000
  const booking = await createBookingRecord(
    db,
    {
      leadId: lead.id,
      roomId: null,
      startsAt: options.startsAt,
      endsAt: new Date(options.startsAt.getTime() + duration),
    },
    'agent',
  )

  return { lead, bookingId: booking.id }
}

async function addInvite(lead: LeadRecord, bookingId: string): Promise<void> {
  await addLeadEventRecord(db, {
    leadId: lead.id,
    type: 'note',
    actor: 'agent',
    data: {
      kind: 'call_invite',
      bookingId,
      callUrl: 'https://example.com/calls/room#code=123456',
      accessCode: '123456',
    },
  })
}

it('lists reminders for scheduled bookings inside the window', async () => {
  const now = new Date('2030-01-07T12:00:00.000Z')
  const { lead, bookingId } = await makeBooking({
    startsAt: new Date(now.getTime() + 15 * 60000),
  })

  await addInvite(lead, bookingId)

  const due = await listDueReminders(db, now, 30)

  expect(due).toHaveLength(1)
  expect(due[0].booking.id).toBe(bookingId)
  expect(due[0].minutesUntil).toBe(15)
  expect(due[0].callUrl).toContain('/calls/')
})

it('ignores bookings outside the window or without an invite', async () => {
  const now = new Date('2030-01-07T12:00:00.000Z')
  const far = await makeBooking({
    startsAt: new Date(now.getTime() + 120 * 60000),
  })

  await addInvite(far.lead, far.bookingId)

  const noInvite = await makeBooking({
    startsAt: new Date(now.getTime() + 10 * 60000),
  })

  const due = await listDueReminders(db, now, 30)
  expect(due.map((item) => item.booking.id)).toEqual([])
  expect(noInvite.bookingId).not.toBe(far.bookingId)
})

it('sends a reminder once and is idempotent', async () => {
  const now = new Date('2030-01-07T12:00:00.000Z')
  const { lead, bookingId } = await makeBooking({
    startsAt: new Date(now.getTime() + 15 * 60000),
  })

  await addInvite(lead, bookingId)

  const first = await sendDueReminders(db, now, 30)
  expect(first.sent).toBe(1)
  expect(sendEmail).toHaveBeenCalled()

  const second = await sendDueReminders(db, now, 30)
  expect(second.sent).toBe(0)
})

it('closes scheduled bookings whose end has passed', async () => {
  const now = new Date('2030-01-07T12:00:00.000Z')
  const past = await makeBooking({
    startsAt: new Date(now.getTime() - 90 * 60000),
    durationMinutes: 30,
  })

  const future = await makeBooking({
    startsAt: new Date(now.getTime() + 60 * 60000),
  })

  const result = await closePastBookings(db, now, 15)
  expect(result.closed).toEqual([past.bookingId])

  const pastRow = await db('Booking').where({ id: past.bookingId }).first()
  const futureRow = await db('Booking').where({ id: future.bookingId }).first()
  expect(pastRow.status).toBe('completed')
  expect(futureRow.status).toBe('scheduled')
})
