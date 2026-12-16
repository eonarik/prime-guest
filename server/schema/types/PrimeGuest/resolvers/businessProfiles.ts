import { builder } from '../../../builder'
import { BusinessProfile } from '../types'
import {
  BusinessProfileInput,
  BusinessProfileOrderByInput,
  BusinessProfileWhereInput,
  type BusinessProfileOrderBy,
  type BusinessProfileWhere,
} from '../inputs'
import { applyPagination } from '../helpers'
import { upsertBusinessProfileRecord } from '../service'
import type { BusinessProfileRecord } from '../interfaces'

function businessProfilesQuery(
  db: Parameters<typeof upsertBusinessProfileRecord>[0],
  where?: BusinessProfileWhere | null,
) {
  const query = db<BusinessProfileRecord>('BusinessProfile')
  if (where?.id) {
    query.where('id', where.id)
  }
  if (where?.name) {
    query.where('name', where.name)
  }
  return query
}

function orderBusinessProfiles(
  query: ReturnType<typeof businessProfilesQuery>,
  orderBy?: BusinessProfileOrderBy | null,
) {
  for (const field of ['createdAt', 'name'] as const) {
    const direction = orderBy?.[field]
    if (direction) {
      query.orderBy(field, direction)
    }
  }
  return query
}

builder.queryField('businessProfile', (t) =>
  t.field({
    authScopes: { sudo: true },
    type: BusinessProfile,
    nullable: true,
    args: { id: t.arg.id({ required: true }) },
    resolve: (_root, { id }, ctx) =>
      ctx.db<BusinessProfileRecord>('BusinessProfile').where({ id }).first(),
  }),
)

builder.queryField('businessProfiles', (t) =>
  t.field({
    authScopes: { sudo: true },
    type: [BusinessProfile],
    nullable: false,
    args: {
      where: t.arg({ type: BusinessProfileWhereInput }),
      orderBy: t.arg({ type: BusinessProfileOrderByInput }),
      skip: t.arg.int(),
      take: t.arg.int(),
    },
    resolve: (_root, { where, orderBy, skip, take }, ctx) => {
      const query = orderBusinessProfiles(
        businessProfilesQuery(ctx.db, where),
        orderBy,
      )

      return applyPagination(query, skip, take)
    },
  }),
)

builder.mutationField('saveBusinessProfile', (t) =>
  t.field({
    authScopes: { sudo: true },
    type: BusinessProfile,
    nullable: false,
    args: { data: t.arg({ type: BusinessProfileInput, required: true }) },
    resolve: (_root, { data }, ctx) =>
      upsertBusinessProfileRecord(ctx.db, {
        name: data.name,
        timezone: data.timezone,
        content: data.content,
        data: data.data,
      }),
  }),
)
