import type { Knex } from 'knex'
import { afterEach, beforeEach, expect, it } from 'vitest'
import { ChatStorage } from '../../../chat/storage'
import { createDatabase, migrateDatabase } from '../../../database'
import { computeStats } from './stats'
import {
  addLeadEventRecord,
  createBookingRecord,
  createLeadRecord,
  upsertBusinessProfileRecord,
  updateLeadRecord,
} from './service'

let db: Knex

const PRICE_VARIABLES = [
  'PRIME_GUEST_PRICE_INPUT_PER_MTOKENS',
  'PRIME_GUEST_PRICE_OUTPUT_PER_MTOKENS',
] as const

const savedPrices = new Map<string, string | undefined>()

beforeEach(async () => {
  for (const name of PRICE_VARIABLES) {
    savedPrices.set(name, process.env[name])
    delete process.env[name]
  }
  db = createDatabase()
  await migrateDatabase(db)
  await upsertBusinessProfileRecord(db, {
    name: 'Demo',
    timezone: 'Europe/Moscow',
    data: {},
  })
})

afterEach(async () => {
  await db.destroy()
  for (const name of PRICE_VARIABLES) {
    const value = savedPrices.get(name)
    if (value === undefined) {
      delete process.env[name]
    } else {
      process.env[name] = value
    }
  }
})

async function lead(name: string) {
  return createLeadRecord(db, {
    name,
    contactType: 'telegram',
    contactValue: `@${name}`,
  })
}

it('counts funnel, conversion and autonomy', async () => {
  const booked = await lead('anna')
  const handoff = await lead('boris')
  const fresh = await lead('vera')

  await createBookingRecord(db, {
    leadId: booked.id,
    startsAt: new Date('2030-01-07T07:00:00.000Z'),
    endsAt: new Date('2030-01-07T07:30:00.000Z'),
  })
  await updateLeadRecord(db, booked.id, { status: 'booked' })
  await updateLeadRecord(db, handoff.id, { status: 'handoff' })
  await addLeadEventRecord(db, {
    leadId: handoff.id,
    type: 'handoff',
    actor: 'agent',
    data: { reason: 'human' },
  })

  const stats = await computeStats(db)

  expect(stats.totalLeads).toBe(3)
  expect(stats.bookedLeads).toBe(1)
  expect(stats.bookingsScheduled).toBe(1)
  expect(stats.handoffs).toBe(1)
  expect(stats.conversionRate).toBeCloseTo(1 / 3)
  expect(stats.autonomyRate).toBe(1)
  expect(stats.averageMinutesToBooking).not.toBeNull()
  expect(stats.byStatus.find((row) => row.status === 'booked')?.count).toBe(1)
  expect(stats.byStatus).toHaveLength(7)
  expect(fresh.status).toBe('new')
})

it('returns zero rates on empty database', async () => {
  const stats = await computeStats(db)
  expect(stats.totalLeads).toBe(0)
  expect(stats.conversionRate).toBe(0)
  expect(stats.autonomyRate).toBe(0)
  expect(stats.averageMinutesToBooking).toBeNull()
  expect(stats.averageMinutesToFirstResponse).toBeNull()
  expect(stats.totalTokens).toBe(0)
  expect(stats.averageCostPerDialogueUsd).toBeNull()
})

it('measures first response time and dialogue cost', async () => {
  const dialogueId = 'a'.repeat(48)
  const storage = new ChatStorage(db)
  await storage.append(dialogueId, {
    id: 'user-1',
    role: 'user',
    content: 'Здравствуйте, хочу записаться',
    createdAt: '2030-01-07T07:00:00.000Z',
  })
  await storage.append(dialogueId, {
    id: 'assistant-1',
    role: 'assistant',
    content: 'Добрый день! Подскажите удобное время.',
    createdAt: '2030-01-07T07:02:00.000Z',
    usage: { inputTokens: 1000, outputTokens: 500 },
  })
  const created = await createLeadRecord(db, {
    name: 'dina',
    contactType: 'telegram',
    contactValue: '@dina',
    dialogueId,
  })

  process.env.PRIME_GUEST_PRICE_INPUT_PER_MTOKENS = '3'
  process.env.PRIME_GUEST_PRICE_OUTPUT_PER_MTOKENS = '15'

  const stats = await computeStats(db)

  expect(created.dialogueId).toBe(dialogueId)
  expect(stats.firstResponseLeads).toBe(1)
  expect(stats.averageMinutesToFirstResponse).toBe(2)
  expect(stats.totalTokens).toBe(1500)
  expect(stats.averageTokensPerDialogue).toBe(1500)
  expect(stats.estimatedCostUsd).toBeCloseTo(0.0105, 4)
  expect(stats.averageCostPerDialogueUsd).toBeCloseTo(0.0105, 4)
})

it('ignores dialogues without assistant usage', async () => {
  const dialogueId = 'b'.repeat(48)
  const storage = new ChatStorage(db)
  await storage.append(dialogueId, {
    id: 'user-2',
    role: 'user',
    content: 'Есть ли свободное время?',
    createdAt: '2030-01-08T07:00:00.000Z',
  })
  await createLeadRecord(db, {
    name: 'elena',
    contactType: 'email',
    contactValue: 'elena@example.com',
    dialogueId,
  })

  const stats = await computeStats(db)

  expect(stats.firstResponseLeads).toBe(0)
  expect(stats.averageMinutesToFirstResponse).toBeNull()
  expect(stats.totalTokens).toBe(0)
  expect(stats.averageTokensPerDialogue).toBeNull()
  expect(stats.estimatedCostUsd).toBeNull()
})

it('excludes handoff bookings from autonomy', async () => {
  const created = await lead('grigory')
  await createBookingRecord(db, {
    leadId: created.id,
    startsAt: new Date('2030-01-08T07:00:00.000Z'),
    endsAt: new Date('2030-01-08T07:30:00.000Z'),
  })
  await addLeadEventRecord(db, {
    leadId: created.id,
    type: 'handoff',
    actor: 'agent',
    data: {},
  })

  const stats = await computeStats(db)
  expect(stats.bookedLeads).toBe(1)
  expect(stats.autonomyRate).toBe(0)
})
