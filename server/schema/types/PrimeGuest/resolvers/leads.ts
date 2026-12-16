import { builder } from '../../../builder'
import { Lead } from '../types'
import {
  LeadCreateInput,
  LeadEventCreateInput,
  LeadOrderByInput,
  LeadUpdateInput,
  LeadWhereInput,
} from '../inputs'
import { applyPagination } from '../helpers'
import {
  addLeadEventRecord,
  createLeadRecord,
  getLeadRecord,
  leadsQuery,
  orderLeads,
  updateLeadRecord,
} from '../service'

builder.queryField('lead', (t) =>
  t.field({
    authScopes: { sudo: true },
    type: Lead,
    nullable: true,
    args: { id: t.arg.id({ required: true }) },
    resolve: (_root, { id }, ctx) => getLeadRecord(ctx.db, id),
  }),
)

builder.queryField('leads', (t) =>
  t.field({
    authScopes: { sudo: true },
    type: [Lead],
    nullable: false,
    args: {
      where: t.arg({ type: LeadWhereInput }),
      orderBy: t.arg({ type: LeadOrderByInput }),
      skip: t.arg.int(),
      take: t.arg.int(),
    },
    resolve: (_root, { where, orderBy, skip, take }, ctx) =>
      applyPagination(
        orderLeads(leadsQuery(ctx.db, where), orderBy),
        skip,
        take,
      ),
  }),
)

builder.queryField('leadsCount', (t) =>
  t.int({
    authScopes: { sudo: true },
    args: { where: t.arg({ type: LeadWhereInput }) },
    resolve: async (_root, { where }, ctx) => {
      const rows = await leadsQuery(ctx.db, where).count<
        {
          count: string
        }[]
      >({ count: '*' })

      return Number(rows[0]?.count ?? 0)
    },
  }),
)

builder.mutationField('createLead', (t) =>
  t.field({
    authScopes: { sudo: true },
    type: Lead,
    nullable: false,
    args: { data: t.arg({ type: LeadCreateInput, required: true }) },
    resolve: (_root, { data }, ctx) => createLeadRecord(ctx.db, data),
  }),
)

builder.mutationField('updateLead', (t) =>
  t.field({
    authScopes: { sudo: true },
    type: Lead,
    nullable: false,
    args: {
      id: t.arg.id({ required: true }),
      data: t.arg({ type: LeadUpdateInput, required: true }),
    },
    resolve: (_root, { id, data }, ctx) => updateLeadRecord(ctx.db, id, data),
  }),
)

builder.mutationField('addLeadEvent', (t) =>
  t.field({
    authScopes: { sudo: true },
    type: Lead,
    nullable: false,
    args: {
      leadId: t.arg.id({ required: true }),
      data: t.arg({ type: LeadEventCreateInput, required: true }),
    },
    resolve: async (_root, { leadId, data }, ctx) => {
      const actorId = ctx.currentUser?.id ?? null
      await addLeadEventRecord(ctx.db, {
        leadId,
        type: data.type,
        actor: data.actor ?? (actorId ? 'manager' : 'system'),
        actorId,
        data: data.data as Record<string, unknown> | null | undefined,
      })
      const lead = await getLeadRecord(ctx.db, leadId)
      if (!lead) {
        throw new Error('Лид не найден')
      }
      return lead
    },
  }),
)
