import { randomUUID } from 'node:crypto'
import type { Knex } from 'knex'
import { hashPassword } from '../../User/helpers/auth'
import { validateCallSettings } from './validateCallSettings'
import type { CallRoomRecord } from '../interfaces'

export interface CallRoomCreateData {
  title: string
  createdById: string
  accessCode?: string | null
  authenticatedOnly?: boolean
}

export async function createCallRoomRecord(
  db: Knex,
  data: CallRoomCreateData,
): Promise<CallRoomRecord> {
  validateCallSettings(data.title, data.accessCode ?? undefined)
  const room: CallRoomRecord = {
    id: randomUUID(),
    title: data.title.trim(),
    createdById: data.createdById,
    authenticatedOnly: data.authenticatedOnly ?? false,
    accessCodeHash: data.accessCode
      ? await hashPassword(data.accessCode)
      : null,
    closed: false,
    version: 1,
  }

  await db('CallRoom').insert(room)
  return room
}
