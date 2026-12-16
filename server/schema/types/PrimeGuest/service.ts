import { randomUUID } from 'node:crypto'
import { GraphQLError } from 'graphql'
import type { Knex } from 'knex'
import type {
  BookingRecord,
  BookingStatus,
  BusinessProfileRecord,
  LeadEventActor,
  LeadEventRecord,
  LeadEventType,
  LeadRecord,
  LeadStatus,
} from './interfaces'
import { encodeJson, timestamp, type SortOrder } from './helpers'
import type {
  BookingCreateData,
  BookingWhere,
  LeadCreateData,
  LeadOrderBy,
  LeadUpdateData,
  LeadWhere,
} from './inputs'

export interface EventActor {
  actor?: LeadEventActor
  actorId?: string | null
}

function badInput(message: string): GraphQLError {
  return new GraphQLError(message, {
    extensions: { code: 'BAD_USER_INPUT' },
  })
}

function notFound(message: string): GraphQLError {
  return new GraphQLError(message, {
    extensions: { code: 'NOT_FOUND' },
  })
}

export async function getLeadRecord(
  db: Knex,
  id: string,
): Promise<LeadRecord | null> {
  return (await db<LeadRecord>('Lead').where({ id }).first()) ?? null
}

async function requireLead(db: Knex, id: string): Promise<LeadRecord> {
  const lead = await getLeadRecord(db, id)
  if (!lead) {
    throw notFound('Лид не найден')
  }
  return lead
}

export interface AddLeadEventData extends EventActor {
  leadId: string
  type: LeadEventType
  data?: Record<string, unknown> | null
}

export async function addLeadEventRecord(
  db: Knex,
  input: AddLeadEventData,
): Promise<LeadEventRecord> {
  await requireLead(db, input.leadId)
  const now = new Date()
  const event: LeadEventRecord = {
    id: randomUUID(),
    createdAt: now,
    leadId: input.leadId,
    type: input.type,
    actor: input.actor ?? 'system',
    actorId: input.actorId ?? null,
    data: input.data ?? {},
  }

  await db('LeadEvent').insert({
    ...event,
    createdAt: timestamp(db, now),
    data: encodeJson(event.data),
  })
  await db('Lead')
    .where({ id: input.leadId })
    .update({ lastEventAt: timestamp(db, now), updatedAt: timestamp(db, now) })

  return event
}

export async function createLeadRecord(
  db: Knex,
  data: LeadCreateData,
  actor: LeadEventActor = 'system',
): Promise<LeadRecord> {
  if (data.dialogueId) {
    const existing = await db<LeadRecord>('Lead')
      .where({ dialogueId: data.dialogueId })
      .first()

    if (existing) {
      return existing
    }
  }

  const businessProfileId =
    data.businessProfileId ??
    (await db('BusinessProfile').orderBy('createdAt', 'asc').first('id'))?.id

  if (!businessProfileId) {
    throw badInput('Сначала создайте профиль бизнеса')
  }

  const profile = await db('BusinessProfile')
    .where({ id: businessProfileId })
    .first('id')

  if (!profile) {
    throw notFound('Профиль бизнеса не найден')
  }

  const now = new Date()
  const lead: LeadRecord = {
    id: randomUUID(),
    createdAt: now,
    updatedAt: now,
    businessProfileId,
    dialogueId: data.dialogueId ?? null,
    name: data.name ?? null,
    contactType: data.contactType ?? null,
    contactValue: data.contactValue ?? null,
    source: data.source ?? null,
    status: (data.status ?? 'new') as LeadStatus,
    score: data.score ?? 0,
    summary: data.summary ?? null,
    assignedToId: data.assignedToId ?? null,
    lastEventAt: now,
  }

  await db('Lead').insert({
    ...lead,
    createdAt: timestamp(db, now),
    updatedAt: timestamp(db, now),
    lastEventAt: timestamp(db, now),
  })
  await addLeadEventRecord(db, {
    leadId: lead.id,
    type: 'created',
    actor,
    data: { status: lead.status },
  })

  return lead
}

export async function updateLeadRecord(
  db: Knex,
  id: string,
  data: LeadUpdateData,
  actor: LeadEventActor = 'manager',
): Promise<LeadRecord> {
  const lead = await requireLead(db, id)
  const now = new Date()
  const patch: Partial<LeadRecord> = {}

  for (const field of [
    'name',
    'contactType',
    'contactValue',
    'status',
    'score',
    'summary',
    'assignedToId',
  ] as const) {
    if (data[field] !== undefined) {
      patch[field] = data[field] as never
    }
  }

  const statusChanged =
    patch.status !== undefined && patch.status !== lead.status

  await db('Lead')
    .where({ id })
    .update({
      ...patch,
      updatedAt: timestamp(db, now),
      ...(statusChanged ? { lastEventAt: timestamp(db, now) } : {}),
    })

  if (statusChanged) {
    await addLeadEventRecord(db, {
      leadId: id,
      type: 'status_changed',
      actor,
      data: { from: lead.status, to: patch.status },
    })
  }

  return { ...lead, ...patch, updatedAt: now }
}

export async function createBookingRecord(
  db: Knex,
  data: BookingCreateData,
  actor: LeadEventActor = 'manager',
): Promise<BookingRecord> {
  const startsAt = new Date(data.startsAt)
  const endsAt = new Date(data.endsAt)
  if (
    !Number.isFinite(startsAt.getTime()) ||
    !Number.isFinite(endsAt.getTime())
  ) {
    throw badInput('Укажите корректное время записи')
  }
  if (endsAt <= startsAt) {
    throw badInput('Окончание записи должно быть позже начала')
  }

  const lead = await requireLead(db, data.leadId)
  const conflict = await db('Booking')
    .where({ leadId: data.leadId, status: 'scheduled' })
    .where('startsAt', '<', timestamp(db, endsAt))
    .where('endsAt', '>', timestamp(db, startsAt))
    .first('id')

  if (conflict) {
    throw badInput('На это время у лида уже есть запись')
  }

  if (data.roomId) {
    const room = await db('CallRoom').where({ id: data.roomId }).first('id')
    if (!room) {
      throw notFound('Комната звонка не найдена')
    }
  }

  const now = new Date()
  const booking: BookingRecord = {
    id: randomUUID(),
    createdAt: now,
    updatedAt: now,
    leadId: data.leadId,
    roomId: data.roomId ?? null,
    startsAt,
    endsAt,
    status: 'scheduled',
    notes: data.notes ?? null,
  }

  await db('Booking').insert({
    ...booking,
    createdAt: timestamp(db, now),
    updatedAt: timestamp(db, now),
    startsAt: timestamp(db, startsAt),
    endsAt: timestamp(db, endsAt),
  })
  await db('Lead')
    .where({ id: data.leadId })
    .update({
      status: 'booked',
      updatedAt: timestamp(db, now),
      lastEventAt: timestamp(db, now),
    })
  await addLeadEventRecord(db, {
    leadId: data.leadId,
    type: 'booked',
    actor,
    data: {
      bookingId: booking.id,
      startsAt: startsAt.toISOString(),
      endsAt: endsAt.toISOString(),
      previousStatus: lead.status,
    },
  })

  return booking
}

export async function updateBookingStatusRecord(
  db: Knex,
  id: string,
  status: BookingStatus,
  actor: LeadEventActor = 'manager',
): Promise<BookingRecord> {
  const booking = await db<BookingRecord>('Booking').where({ id }).first()
  if (!booking) {
    throw notFound('Запись не найдена')
  }

  const now = new Date()
  await db('Booking')
    .where({ id })
    .update({ status, updatedAt: timestamp(db, now) })
  await addLeadEventRecord(db, {
    leadId: booking.leadId,
    type: 'status_changed',
    actor,
    data: { bookingId: booking.id, from: booking.status, to: status },
  })

  return { ...booking, status, updatedAt: now }
}

export async function upsertBusinessProfileRecord(
  db: Knex,
  data: {
    name: string
    timezone?: string | null
    content?: string | null
    data?: unknown
  },
): Promise<BusinessProfileRecord> {
  const name = data.name.trim()
  if (!name) {
    throw badInput('Название бизнеса обязательно')
  }

  const now = new Date()
  const existing = await db<BusinessProfileRecord>('BusinessProfile')
    .orderBy('createdAt', 'asc')
    .first()

  const patch = {
    name,
    ...(data.timezone !== undefined
      ? { timezone: data.timezone ?? 'Europe/Moscow' }
      : {}),
    ...(data.content !== undefined ? { content: data.content ?? '' } : {}),
    ...(data.data !== undefined ? { data: encodeJson(data.data) } : {}),
  }

  if (existing) {
    await db('BusinessProfile')
      .where({ id: existing.id })
      .update({ ...patch, updatedAt: timestamp(db, now) })
    return {
      ...existing,
      ...patch,
      data:
        data.data !== undefined
          ? (data.data as Record<string, unknown>)
          : existing.data,
      updatedAt: now,
    }
  }

  const profile: BusinessProfileRecord = {
    id: randomUUID(),
    createdAt: now,
    updatedAt: now,
    name,
    timezone: data.timezone ?? 'Europe/Moscow',
    content: data.content ?? '',
    data: (data.data as Record<string, unknown> | undefined) ?? {},
  }

  await db('BusinessProfile').insert({
    ...profile,
    createdAt: timestamp(db, now),
    updatedAt: timestamp(db, now),
    data: encodeJson(profile.data),
  })
  return profile
}

export function leadsQuery(
  db: Knex,
  where?: LeadWhere | null,
): Knex.QueryBuilder<LeadRecord, LeadRecord[]> {
  const query = db<LeadRecord>('Lead')
  if (where?.id) {
    query.where('id', where.id)
  }
  if (where?.businessProfileId) {
    query.where('businessProfileId', where.businessProfileId)
  }
  if (where?.dialogueId) {
    query.where('dialogueId', where.dialogueId)
  }
  if (where?.status) {
    query.where('status', where.status)
  }
  if (where?.contactType) {
    query.where('contactType', where.contactType)
  }
  if (where?.assignedToId) {
    query.where('assignedToId', where.assignedToId)
  }
  if (where?.search?.trim()) {
    const pattern = `%${where.search.trim()}%`
    query.where((builder) => {
      builder
        .where('name', 'like', pattern)
        .orWhere('contactValue', 'like', pattern)
        .orWhere('summary', 'like', pattern)
    })
  }
  return query
}

export function orderLeads(
  query: Knex.QueryBuilder<LeadRecord, LeadRecord[]>,
  orderBy?: LeadOrderBy | null,
): Knex.QueryBuilder<LeadRecord, LeadRecord[]> {
  const fields: readonly (keyof LeadOrderBy & string)[] = [
    'createdAt',
    'updatedAt',
    'lastEventAt',
    'score',
    'id',
  ]

  for (const field of fields) {
    const direction = orderBy?.[field] as SortOrder | null | undefined
    if (direction) {
      query.orderBy(field, direction)
    }
  }
  return query
}

export function bookingsQuery(
  db: Knex,
  where?: BookingWhere | null,
): Knex.QueryBuilder<BookingRecord, BookingRecord[]> {
  const query = db<BookingRecord>('Booking')
  if (where?.id) {
    query.where('id', where.id)
  }
  if (where?.leadId) {
    query.where('leadId', where.leadId)
  }
  if (where?.roomId) {
    query.where('roomId', where.roomId)
  }
  if (where?.status) {
    query.where('status', where.status)
  }
  return query
}
