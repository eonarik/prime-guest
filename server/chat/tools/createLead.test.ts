import type { Knex } from 'knex'
import { afterEach, beforeEach, expect, it } from 'vitest'
import { createDatabase, migrateDatabase } from '../../database'
import { upsertBusinessProfileRecord } from '../../schema/types/PrimeGuest/service'
import { createToolContext } from '../testing/context'
import { createLeadTool } from './createLead'

let db: Knex

beforeEach(async () => {
  db = createDatabase()
  await migrateDatabase(db)
  await db('ChatDialogue').insert({
    id: 'dialogue-1',
    createdAt: Date.now(),
  })
  await upsertBusinessProfileRecord(db, { name: 'Demo Studio' })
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

it('creates a lead with the current dialogue and is idempotent', async () => {
  const prepared = createLeadTool.prepare({
    reasoning: 'Клиент оставил контакт',
    contactType: 'telegram',
    contactValue: '@client',
    name: 'Анна',
  })

  const first = JSON.parse(await prepared.execute(context()))
  const second = JSON.parse(await prepared.execute(context()))
  const leads = await db('Lead').where({ dialogueId: 'dialogue-1' })

  expect(leads).toHaveLength(1)
  expect(first.leadId).toBe(second.leadId)
  expect(first.status).toBe('new')
})

it('rejects invalid contact arguments', () => {
  expect(() =>
    createLeadTool.prepare({
      reasoning: 'test',
      contactType: 'fax',
      contactValue: '123',
    }),
  ).toThrow('Unknown contactType')
  expect(() =>
    createLeadTool.prepare({
      reasoning: 'test',
      contactType: 'phone',
      contactValue: '   ',
    }),
  ).toThrow('contactValue')
})
