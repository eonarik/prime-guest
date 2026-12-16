import type { Knex } from 'knex'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { createDatabase, migrateDatabase } from '../../database'
import {
  createBookingRecord,
  createLeadRecord,
  upsertBusinessProfileRecord,
} from '../../schema/types/PrimeGuest/service'
import type { BusinessProfileRecord } from '../../schema/types/PrimeGuest/interfaces'
import { notifyBooking } from './notifications'
import { sendEmail } from '../../schema/types/ChatMessage/helpers/sendEmail'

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
  vi.unstubAllGlobals()
  vi.mocked(sendEmail).mockClear()
})

async function booking() {
  const lead = await createLeadRecord(db, {
    businessProfileId: profile.id,
    name: 'Анна',
    contactType: 'email',
    contactValue: 'anna@example.com',
    summary: 'Хочет аудит',
  })

  const startsAt = new Date('2030-01-07T07:00:00.000Z')
  const record = await createBookingRecord(
    db,
    {
      leadId: lead.id,
      startsAt,
      endsAt: new Date(startsAt.getTime() + 30 * 60000),
    },
    'agent',
  )

  return { lead, record }
}

it('notifies the manager and the client and records delivery statuses', async () => {
  vi.stubEnv('TELEGRAM_BOT_TOKEN', 'token')
  const fetchMock = vi.fn(async () => ({ ok: true }))
  vi.stubGlobal('fetch', fetchMock)
  profile = await upsertBusinessProfileRecord(db, {
    name: 'Demo',
    timezone: 'Europe/Moscow',
    data: {
      managerEmail: 'manager@example.com',
      managerTelegramChatId: '12345',
    },
  })
  const { lead, record } = await booking()

  const deliveries = await notifyBooking(db, {
    lead,
    booking: record,
    profile,
    callUrl: 'https://example.com/calls/room#code=123456',
    accessCode: '123456',
  })

  expect(deliveries.map((item) => item.status)).toEqual([
    'sent',
    'sent',
    'sent',
    'skipped',
  ])
  expect(sendEmail).toHaveBeenCalledTimes(2)
  expect(fetchMock).toHaveBeenCalledTimes(1)
  const event = await db('LeadEvent')
    .where({ leadId: lead.id, type: 'note' })
    .first()

  expect(JSON.parse(JSON.stringify(event.data)).notifications).toHaveLength(4)
})

it('skips channels that are not configured and does not fail', async () => {
  const lead = await createLeadRecord(db, {
    businessProfileId: profile.id,
    name: 'Игорь',
    contactType: 'telegram',
    contactValue: '@igor',
    summary: 'Хочет консультацию',
  })

  const startsAt = new Date('2030-01-07T09:00:00.000Z')
  const record = await createBookingRecord(
    db,
    {
      leadId: lead.id,
      startsAt,
      endsAt: new Date(startsAt.getTime() + 30 * 60000),
    },
    'agent',
  )

  const deliveries = await notifyBooking(db, {
    lead,
    booking: record,
    profile: await upsertBusinessProfileRecord(db, {
      name: 'Demo',
      timezone: 'Europe/Moscow',
      data: {},
    }),
    callUrl: 'https://example.com/calls/room#code=123456',
    accessCode: '123456',
  })

  expect(deliveries.every((item) => item.status === 'skipped')).toBe(true)
})

it('marks a failed telegram delivery without throwing', async () => {
  vi.stubEnv('TELEGRAM_BOT_TOKEN', 'token')
  profile = await upsertBusinessProfileRecord(db, {
    name: 'Demo',
    timezone: 'Europe/Moscow',
    data: { managerTelegramChatId: '12345' },
  })
  vi.stubGlobal(
    'fetch',
    vi.fn(async () => {
      throw new Error('network')
    }),
  )
  const { lead, record } = await booking()

  const deliveries = await notifyBooking(db, {
    lead,
    booking: record,
    profile,
    callUrl: 'https://example.com/calls/room#code=123456',
    accessCode: '123456',
  })

  expect(
    deliveries.find(
      (item) => item.channel === 'telegram' && item.target === 'manager',
    )?.status,
  ).toBe('failed')
})
