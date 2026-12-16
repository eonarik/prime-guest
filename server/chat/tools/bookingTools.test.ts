import type { Knex } from 'knex'
import { afterEach, beforeEach, expect, it } from 'vitest'
import { createDatabase, migrateDatabase } from '../../database'
import {
  createLeadRecord,
  upsertBusinessProfileRecord,
} from '../../schema/types/PrimeGuest/service'
import { createToolContext } from '../testing/context'
import { checkSlotsTool } from './checkSlots'
import { bookCallTool } from './bookCall'
import { handoffTool } from './handoff'

let db: Knex

beforeEach(async () => {
  db = createDatabase()
  await migrateDatabase(db)
  await db('ChatDialogue').insert({ id: 'dialogue-1', createdAt: Date.now() })
  await upsertBusinessProfileRecord(db, {
    name: 'Demo Studio',
    timezone: 'Europe/Moscow',
    data: {
      callDurationMinutes: 30,
      workingDays: [1],
      workingHours: { start: '10:00', end: '12:00' },
    },
  })
})

afterEach(async () => {
  await db.destroy()
})

function context() {
  return createToolContext({
    db,
    chatDialogueId: 'dialogue-1',
    storage: {
      resolveDialogue: async () => 'dialogue-1',
      read: async () => [],
      append: async () => undefined,
    },
  })
}

async function lead(name: string) {
  await db('ChatDialogue').insert({
    id: `dialogue-${name}`,
    createdAt: Date.now(),
  })
  return createLeadRecord(db, {
    dialogueId: `dialogue-${name}`,
    name,
    contactType: 'telegram',
    contactValue: `@${name}`,
  })
}

it('returns free slots and hides booked ones', async () => {
  const first = JSON.parse(
    await checkSlotsTool
      .prepare({ reasoning: 'check', date: '2030-01-07' })
      .execute(context()),
  )

  expect(first.slots.map((slot: { label: string }) => slot.label)).toEqual([
    '10:00',
    '10:30',
    '11:00',
    '11:30',
  ])

  const created = await lead('anna')
  await bookCallTool
    .prepare({
      reasoning: 'book',
      leadId: created.id,
      startsAt: '2030-01-07T07:00:00.000Z',
    })
    .execute(context())

  const second = JSON.parse(
    await checkSlotsTool
      .prepare({ reasoning: 'check', date: '2030-01-07' })
      .execute(context()),
  )

  expect(
    second.slots.map((slot: { label: string }) => slot.label),
  ).not.toContain('10:00')
})

it('books a call and prevents double booking across leads', async () => {
  const first = await lead('anna')
  const second = await lead('igor')

  const booking = JSON.parse(
    await bookCallTool
      .prepare({
        reasoning: 'book',
        leadId: first.id,
        startsAt: '2030-01-07T07:00:00.000Z',
      })
      .execute(context()),
  )

  expect(booking.status).toBe('scheduled')
  expect(
    await db('Lead').where({ id: first.id }).first('status'),
  ).toMatchObject({
    status: 'booked',
  })

  await expect(
    bookCallTool
      .prepare({
        reasoning: 'book',
        leadId: second.id,
        startsAt: '2030-01-07T07:00:00.000Z',
      })
      .execute(context()),
  ).rejects.toThrow('уже занято')
})

it('hands the lead off to a manager', async () => {
  const created = await lead('maria')

  await handoffTool
    .prepare({
      reasoning: 'handoff',
      leadId: created.id,
      reason: 'Нужен индивидуальный расчёт',
    })
    .execute(context())

  const leadRow = await db('Lead').where({ id: created.id }).first()
  const events = await db('LeadEvent').where({ leadId: created.id })
  expect(leadRow.status).toBe('handoff')
  expect(events.some((event) => event.type === 'handoff')).toBe(true)
})

it('treats a repeated booking of the same slot as idempotent', async () => {
  const created = await lead('olga')
  const args = {
    reasoning: 'book',
    leadId: created.id,
    startsAt: '2030-01-07T07:00:00.000Z',
  }

  const first = JSON.parse(await bookCallTool.prepare(args).execute(context()))
  const second = JSON.parse(await bookCallTool.prepare(args).execute(context()))

  expect(second.bookingId).toBe(first.bookingId)
  expect(await db('Booking').where({ leadId: created.id })).toHaveLength(1)
})

it('does not duplicate handoff events on repeated calls', async () => {
  const created = await lead('pavel')
  const args = {
    reasoning: 'handoff',
    leadId: created.id,
    reason: 'Нужен менеджер',
  }

  await handoffTool.prepare(args).execute(context())
  await handoffTool.prepare(args).execute(context())

  const events = await db('LeadEvent').where({
    leadId: created.id,
    type: 'handoff',
  })

  expect(events).toHaveLength(1)
})

it('rejects slots outside working hours or on days off', async () => {
  const created = await lead('nikita')

  await expect(
    bookCallTool
      .prepare({
        reasoning: 'book',
        leadId: created.id,
        startsAt: '2030-01-06T07:00:00.000Z',
      })
      .execute(context()),
  ).rejects.toThrow('недоступен')

  await expect(
    bookCallTool
      .prepare({
        reasoning: 'book',
        leadId: created.id,
        startsAt: '2030-01-07T10:00:00.000Z',
      })
      .execute(context()),
  ).rejects.toThrow('недоступен')
})
