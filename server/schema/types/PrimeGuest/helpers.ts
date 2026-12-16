import { GraphQLError } from 'graphql'
import type { Knex } from 'knex'
import type { PrimeGuestDate } from './interfaces'

export type SortOrder = 'asc' | 'desc'

export function toDate(value: PrimeGuestDate): Date {
  return value instanceof Date ? value : new Date(value)
}

export function encodeJson(value: unknown): string {
  return JSON.stringify(value ?? {})
}

export function isSqlite(db: Knex): boolean {
  return db.client.config.client === 'better-sqlite3'
}

export function timestamp(db: Knex, value: Date): Date | number {
  return isSqlite(db) ? value.getTime() : value
}

export function applyPagination<
  TRecord extends object = Record<string, unknown>,
  TResult = unknown[],
>(
  query: Knex.QueryBuilder<TRecord, TResult>,
  skip?: number | null,
  take?: number | null,
): Knex.QueryBuilder<TRecord, TResult> {
  if (
    (skip !== null && skip !== undefined && skip < 0) ||
    (take !== null && take !== undefined && take < 0)
  ) {
    throw new GraphQLError('skip and take must be non-negative', {
      extensions: { code: 'BAD_USER_INPUT' },
    })
  }
  if (take !== null && take !== undefined) {
    query.limit(take)
  }
  if (skip !== null && skip !== undefined) {
    query.offset(skip)
  }
  return query
}
