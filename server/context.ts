import type { Request } from 'express'
import type { Knex } from 'knex'
import { getDatabase } from './database'
import { authenticate } from './schema/types/User/helpers/auth'
import { findDemoUser, isDemoMode } from './demo'
import type { Context } from './schema/builder'
import type { UserRecord } from './schema/types/User/interfaces'

async function authenticateOrNull(
  token: string,
  database: Knex,
): Promise<UserRecord | null> {
  try {
    return await authenticate(token, database)
  } catch {
    // Stale or malformed tokens must not break the public demo.
    return null
  }
}

export async function createContext(
  req: Request,
  database: Knex = getDatabase(),
): Promise<Context> {
  const header = req.headers.authorization
  const token = header?.match(/^Bearer\s+(\S+)$/i)?.[1] ?? null
  const demoMode = isDemoMode()

  let currentUser = token
    ? await authenticateOrNull(token, database)
    : null

  if (!currentUser && demoMode) {
    currentUser = await findDemoUser(database)
  }

  return {
    req,
    db: database,
    currentUser,
  }
}
