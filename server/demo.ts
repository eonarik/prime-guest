import type { Knex } from 'knex'
import type { UserRecord } from './schema/types/User/interfaces'

const FALSE_VALUES = new Set(['0', 'false', 'no', 'off'])

// Demo is the default for this product build. A real deployment must set
// DEMO_MODE=0 explicitly to require authentication.
export function isDemoMode(): boolean {
  const value = process.env.DEMO_MODE?.trim().toLowerCase()
  if (!value) {
    return true
  }
  return !FALSE_VALUES.has(value)
}

export function demoUsername(): string {
  return process.env.DEMO_ADMIN_USERNAME?.trim() || 'demo'
}

export function demoPassword(): string {
  return process.env.DEMO_ADMIN_PASSWORD || 'primeguest-demo'
}

export async function findDemoUser(db: Knex): Promise<UserRecord | null> {
  return (
    (await db<UserRecord>('User').where({ username: demoUsername() }).first()) ??
    null
  )
}
