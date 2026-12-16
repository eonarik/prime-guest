import { mkdir, mkdtemp, rm } from 'node:fs/promises'
import { join } from 'node:path'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { createDatabase, migrateDatabase } from './index'

let directory: string
let database: ReturnType<typeof createDatabase>

beforeEach(async () => {
  const root = 'server/database/data'
  await mkdir(root, { recursive: true })
  directory = await mkdtemp(`${root}/prime-guest-test-`)
  vi.stubEnv('DATABASE_FILENAME', join(directory, 'database.sqlite'))
  database = createDatabase()
  await migrateDatabase(database)
})

afterEach(async () => {
  await database.destroy()
  vi.unstubAllEnvs()
  await rm(directory, { recursive: true, force: true })
})

it('creates the Prime Guest tables', async () => {
  for (const table of ['BusinessProfile', 'Lead', 'LeadEvent', 'Booking']) {
    expect(await database.schema.hasTable(table)).toBe(true)
  }
})

it('stores a lead with its booking and event history', async () => {
  await database('BusinessProfile').insert({ id: 'profile-1', name: 'Demo' })
  await database('ChatDialogue').insert({ id: 'chat-1' })
  await database('Lead').insert({
    id: 'lead-1',
    businessProfileId: 'profile-1',
    dialogueId: 'chat-1',
    name: 'Анна',
    contactType: 'telegram',
    contactValue: '@anna',
    status: 'booked',
    score: 80,
  })
  await database('Booking').insert({
    id: 'booking-1',
    leadId: 'lead-1',
    startsAt: 1_800_000_000_000,
    endsAt: 1_800_003_600_000,
  })
  await database('LeadEvent').insert({
    id: 'event-1',
    leadId: 'lead-1',
    type: 'booked',
    actor: 'agent',
  })

  expect(await database('Lead').where({ id: 'lead-1' }).first()).toMatchObject({
    status: 'booked',
    score: 80,
    dialogueId: 'chat-1',
  })
  expect(
    await database('Booking').where({ id: 'booking-1' }).first(),
  ).toMatchObject({ status: 'scheduled', leadId: 'lead-1' })
  expect(
    await database('LeadEvent').where({ id: 'event-1' }).first(),
  ).toMatchObject({ type: 'booked', actor: 'agent' })
})

it('rejects an unknown lead status', async () => {
  await database('BusinessProfile').insert({ id: 'profile-1', name: 'Demo' })

  await expect(
    database('Lead').insert({
      id: 'lead-1',
      businessProfileId: 'profile-1',
      status: 'unknown',
    }),
  ).rejects.toThrow()
})

it('detaches a lead from a deleted dialogue', async () => {
  await database('BusinessProfile').insert({ id: 'profile-1', name: 'Demo' })
  await database('ChatDialogue').insert({ id: 'chat-1' })
  await database('Lead').insert({
    id: 'lead-1',
    businessProfileId: 'profile-1',
    dialogueId: 'chat-1',
  })

  await database('ChatDialogue').where({ id: 'chat-1' }).del()

  expect(
    (await database('Lead').where({ id: 'lead-1' }).first()).dialogueId,
  ).toBeNull()
})

it('cascades events and bookings when a lead is deleted', async () => {
  await database('BusinessProfile').insert({ id: 'profile-1', name: 'Demo' })
  await database('Lead').insert({
    id: 'lead-1',
    businessProfileId: 'profile-1',
  })
  await database('LeadEvent').insert({
    id: 'event-1',
    leadId: 'lead-1',
    type: 'created',
  })
  await database('Booking').insert({
    id: 'booking-1',
    leadId: 'lead-1',
    startsAt: 1_800_000_000_000,
    endsAt: 1_800_003_600_000,
  })

  await database('Lead').where({ id: 'lead-1' }).del()

  expect(await database('LeadEvent').count({ count: '*' })).toEqual([
    { count: 0 },
  ])
  expect(await database('Booking').count({ count: '*' })).toEqual([
    { count: 0 },
  ])
})
