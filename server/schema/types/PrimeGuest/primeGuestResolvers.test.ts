import { createRequire } from 'node:module'
import type { Request } from 'express'
import type { Knex } from 'knex'
import { afterEach, beforeEach, expect, it } from 'vitest'
import { createDatabase, migrateDatabase } from '../../../database'
import { schema } from '../../index'
import type { UserRecord } from '../User/interfaces'

const { graphql } = createRequire(import.meta.url)(
  'graphql',
) as typeof import('graphql')

let db: Knex
beforeEach(async () => {
  db = createDatabase()
  await migrateDatabase(db)
})
afterEach(async () => {
  await db.destroy()
})

async function run(
  source: string,
  variableValues: Record<string, unknown>,
  currentUser: UserRecord | null,
) {
  return graphql({
    schema,
    source,
    variableValues,
    contextValue: { db, currentUser, req: {} as Request },
  })
}

function dataOf<T>(result: { data?: unknown }): T {
  return result.data as T
}

it('requires sudo to read leads', async () => {
  const result = await run(`query { leads { id } }`, {}, null)
  expect(result.errors?.length).toBeGreaterThan(0)
})

it('creates a lead, changes status and books a call with event history', async () => {
  const [admin] = await db<UserRecord>('User')
    .insert({ id: 'admin', status: 'active', sudo: true, isAiAgent: false })
    .returning('*')

  const profile = await run(
    `mutation($data: BusinessProfileInput!) {
      saveBusinessProfile(data: $data) { id name }
    }`,
    { data: { name: 'Demo Studio' } },
    admin,
  )

  expect(profile.errors).toBeUndefined()
  const profileId = dataOf<{ saveBusinessProfile: { id: string } }>(profile)
    .saveBusinessProfile.id

  const created = await run(
    `mutation($data: LeadCreateInput!) { createLead(data: $data) { id status } }`,
    {
      data: {
        businessProfileId: profileId,
        name: 'Анна',
        contactType: 'telegram',
        contactValue: '@anna',
      },
    },
    admin,
  )

  expect(created.errors).toBeUndefined()
  const lead = dataOf<{ createLead: { id: string; status: string } }>(
    created,
  ).createLead

  expect(lead.status).toBe('new')

  const updated = await run(
    `mutation($id: ID!) { updateLead(id: $id, data: { status: qualified }) { id status } }`,
    { id: lead.id },
    admin,
  )

  expect(
    dataOf<{ updateLead: { status: string } }>(updated).updateLead.status,
  ).toBe('qualified')

  const booked = await run(
    `mutation($data: BookingCreateInput!) { createBooking(data: $data) { id status } }`,
    {
      data: {
        leadId: lead.id,
        startsAt: '2030-01-01T10:00:00.000Z',
        endsAt: '2030-01-01T10:30:00.000Z',
      },
    },
    admin,
  )

  expect(booked.errors).toBeUndefined()
  expect(
    dataOf<{ createBooking: { status: string } }>(booked).createBooking.status,
  ).toBe('scheduled')

  const listed = await run(
    `query($id: ID!) { lead(id: $id) { status events { type } } }`,
    { id: lead.id },
    admin,
  )

  const detail = dataOf<{
    lead: { status: string; events: { type: string }[] }
  }>(listed).lead

  expect(detail.status).toBe('booked')
  expect(detail.events.map((event) => event.type)).toEqual(
    expect.arrayContaining(['created', 'status_changed', 'booked']),
  )
})

it('counts leads with and without status filter for the admin list', async () => {
  const [admin] = await db<UserRecord>('User')
    .insert({ id: 'admin', status: 'active', sudo: true, isAiAgent: false })
    .returning('*')

  const profile = await run(
    `mutation($data: BusinessProfileInput!) {
      saveBusinessProfile(data: $data) { id }
    }`,
    { data: { name: 'Demo Studio' } },
    admin,
  )

  const profileId = dataOf<{ saveBusinessProfile: { id: string } }>(profile)
    .saveBusinessProfile.id

  for (const [name, status] of [
    ['Анна', 'new'],
    ['Борис', 'qualified'],
    ['Вера', 'qualified'],
  ] as const) {
    const created = await run(
      `mutation($data: LeadCreateInput!) { createLead(data: $data) { id } }`,
      {
        data: {
          businessProfileId: profileId,
          name,
          contactType: 'telegram',
          contactValue: `@${name}`,
          status,
        },
      },
      admin,
    )

    expect(created.errors).toBeUndefined()
  }

  const all = await run(
    `query { leadsCount leads(take: 2, orderBy: { createdAt: desc }) { name } }`,
    {},
    admin,
  )

  expect(all.errors).toBeUndefined()
  const allData = dataOf<{
    leadsCount: number
    leads: { name: string }[]
  }>(all)

  expect(allData.leadsCount).toBe(3)
  expect(allData.leads).toHaveLength(2)

  const qualified = await run(
    `query($where: LeadWhereInput) { leadsCount(where: $where) leads(where: $where) { name } }`,
    { where: { status: 'qualified' } },
    admin,
  )

  const qualifiedData = dataOf<{
    leadsCount: number
    leads: { name: string }[]
  }>(qualified)

  expect(qualifiedData.leadsCount).toBe(2)
  expect(qualifiedData.leads.map((lead) => lead.name).sort()).toEqual([
    'Борис',
    'Вера',
  ])
})

it('filters leads by business profile and assigned manager', async () => {
  const [admin, managerA, managerB] = await db<UserRecord>('User')
    .insert([
      { id: 'admin', status: 'active', sudo: true, isAiAgent: false },
      { id: 'manager-a', status: 'active', sudo: false, isAiAgent: false },
      { id: 'manager-b', status: 'active', sudo: false, isAiAgent: false },
    ])
    .returning('*')

  const saveProfile = async (name: string) => {
    const result = await run(
      `mutation($data: BusinessProfileInput!) {
        saveBusinessProfile(data: $data) { id }
      }`,
      { data: { name } },
      admin,
    )

    expect(result.errors).toBeUndefined()
    return dataOf<{ saveBusinessProfile: { id: string } }>(result)
      .saveBusinessProfile.id
  }

  const profileA = await saveProfile('Studio A')
  const [profileB] = await db('BusinessProfile')
    .insert({ id: 'studio-b', name: 'Studio B' })
    .returning('id')

  const createLead = async (
    name: string,
    businessProfileId: string,
    assignedToId: string,
  ) => {
    const result = await run(
      `mutation($data: LeadCreateInput!) { createLead(data: $data) { id } }`,
      { data: { name, businessProfileId, assignedToId } },
      admin,
    )

    expect(result.errors).toBeUndefined()
  }

  await createLead('A-one', profileA, managerA.id)
  await createLead('B-one', profileB.id, managerB.id)
  await createLead('B-two', profileB.id, managerB.id)

  const byProfile = await run(
    `query($where: LeadWhereInput) {
      leadsCount(where: $where)
      leads(where: $where) { name }
    }`,
    { where: { businessProfileId: profileB.id } },
    admin,
  )

  const byProfileData = dataOf<{
    leadsCount: number
    leads: { name: string }[]
  }>(byProfile)

  expect(byProfileData.leadsCount).toBe(2)
  expect(byProfileData.leads.map((lead) => lead.name).sort()).toEqual([
    'B-one',
    'B-two',
  ])

  const byManager = await run(
    `query($where: LeadWhereInput) {
      leads(where: $where) { name }
    }`,
    { where: { assignedToId: managerB.id } },
    admin,
  )

  expect(
    dataOf<{ leads: { name: string }[] }>(byManager).leads.map(
      (lead) => lead.name,
    ),
  ).toEqual(['B-one', 'B-two'])
})
