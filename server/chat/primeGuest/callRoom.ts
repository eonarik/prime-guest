import { randomInt } from 'node:crypto'
import type { Knex } from 'knex'
import type {
  BusinessProfileRecord,
  LeadRecord,
} from '../../schema/types/PrimeGuest/interfaces'
import type { CallRoomRecord } from '../../schema/types/CallRoom/interfaces'
import { createCallRoomRecord } from '../../schema/types/CallRoom/helpers/createCallRoomRecord'

const AGENT_USER_ID = 'prime-guest-agent'

async function resolveHostUserId(
  db: Knex,
  profile: BusinessProfileRecord,
): Promise<string> {
  const configured = profile.data.hostUserId
  if (typeof configured === 'string' && configured.trim()) {
    const user = await db('User').where({ id: configured.trim() }).first('id')
    if (user) {
      return user.id
    }
  }

  const sudo = await db('User')
    .where({ status: 'active', sudo: true })
    .orderBy('createdAt', 'asc')
    .first('id')

  if (sudo) {
    return sudo.id
  }

  const existing = await db('User').where({ id: AGENT_USER_ID }).first('id')
  if (existing) {
    return existing.id
  }

  await db('User')
    .insert({
      id: AGENT_USER_ID,
      status: 'active',
      username: AGENT_USER_ID,
      fullname: 'Prime Guest Agent',
      sudo: false,
      isAiAgent: true,
    })
    .onConflict('id')
    .ignore()
  return AGENT_USER_ID
}

export function buildCallLink(
  roomId: string,
  accessCode: string,
  baseUrl = process.env.PRIME_GUEST_PUBLIC_URL?.trim() ||
    'http://localhost:3000',
): string {
  const base = baseUrl.replace(/\/+$/, '')
  return `${base}/calls/${roomId}#code=${encodeURIComponent(accessCode)}`
}

export interface LeadCallRoom {
  room: CallRoomRecord
  accessCode: string
  callUrl: string
}

export async function createLeadCallRoom(
  db: Knex,
  profile: BusinessProfileRecord,
  lead: LeadRecord,
): Promise<LeadCallRoom> {
  const createdById = await resolveHostUserId(db, profile)
  const accessCode = String(randomInt(100000, 1000000))
  const title = `Звонок: ${lead.name?.trim() || 'клиент'}`
  const room = await createCallRoomRecord(db, {
    title: title.slice(0, 100),
    createdById,
    accessCode,
  })

  return {
    room,
    accessCode,
    callUrl: buildCallLink(room.id, accessCode),
  }
}
