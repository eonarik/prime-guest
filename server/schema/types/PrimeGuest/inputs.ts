import { builder } from '../../builder'
import {
  BookingStatusEnum,
  LeadContactTypeEnum,
  LeadEventActorEnum,
  LeadEventTypeEnum,
  LeadStatusEnum,
} from './types'

export const PrimeGuestSortOrder = builder.enumType('PrimeGuestSortOrder', {
  values: ['asc', 'desc'] as const,
})

export const BusinessProfileWhereInput = builder.inputType(
  'BusinessProfileWhereInput',
  {
    fields: (t) => ({
      id: t.string(),
      name: t.string(),
    }),
  },
)

export const BusinessProfileOrderByInput = builder.inputType(
  'BusinessProfileOrderByInput',
  {
    fields: (t) => ({
      createdAt: t.field({ type: PrimeGuestSortOrder }),
      name: t.field({ type: PrimeGuestSortOrder }),
    }),
  },
)

export const BusinessProfileInput = builder.inputType('BusinessProfileInput', {
  fields: (t) => ({
    name: t.string({ required: true }),
    timezone: t.string(),
    content: t.string(),
    data: t.field({ type: 'Json' }),
  }),
})

export const LeadWhereInput = builder.inputType('LeadWhereInput', {
  fields: (t) => ({
    id: t.string(),
    businessProfileId: t.string(),
    dialogueId: t.string(),
    status: t.field({ type: LeadStatusEnum }),
    contactType: t.field({ type: LeadContactTypeEnum }),
    assignedToId: t.string(),
    search: t.string(),
  }),
})

export const LeadOrderByInput = builder.inputType('LeadOrderByInput', {
  fields: (t) => ({
    createdAt: t.field({ type: PrimeGuestSortOrder }),
    updatedAt: t.field({ type: PrimeGuestSortOrder }),
    lastEventAt: t.field({ type: PrimeGuestSortOrder }),
    score: t.field({ type: PrimeGuestSortOrder }),
    id: t.field({ type: PrimeGuestSortOrder }),
  }),
})

export const LeadCreateInput = builder.inputType('LeadCreateInput', {
  fields: (t) => ({
    businessProfileId: t.string(),
    dialogueId: t.string(),
    name: t.string(),
    contactType: t.field({ type: LeadContactTypeEnum }),
    contactValue: t.string(),
    source: t.string(),
    status: t.field({ type: LeadStatusEnum }),
    score: t.int(),
    summary: t.string(),
    assignedToId: t.string(),
  }),
})

export const LeadUpdateInput = builder.inputType('LeadUpdateInput', {
  fields: (t) => ({
    name: t.string(),
    contactType: t.field({ type: LeadContactTypeEnum }),
    contactValue: t.string(),
    status: t.field({ type: LeadStatusEnum }),
    score: t.int(),
    summary: t.string(),
    assignedToId: t.string(),
  }),
})

export const LeadEventCreateInput = builder.inputType('LeadEventCreateInput', {
  fields: (t) => ({
    type: t.field({ type: LeadEventTypeEnum, required: true }),
    actor: t.field({ type: LeadEventActorEnum }),
    data: t.field({ type: 'Json' }),
  }),
})

export const BookingWhereInput = builder.inputType('BookingWhereInput', {
  fields: (t) => ({
    id: t.string(),
    leadId: t.string(),
    roomId: t.string(),
    status: t.field({ type: BookingStatusEnum }),
  }),
})

export const BookingOrderByInput = builder.inputType('BookingOrderByInput', {
  fields: (t) => ({
    startsAt: t.field({ type: PrimeGuestSortOrder }),
    createdAt: t.field({ type: PrimeGuestSortOrder }),
    id: t.field({ type: PrimeGuestSortOrder }),
  }),
})

export const BookingCreateInput = builder.inputType('BookingCreateInput', {
  fields: (t) => ({
    leadId: t.string({ required: true }),
    startsAt: t.field({ type: 'DateTime', required: true }),
    endsAt: t.field({ type: 'DateTime', required: true }),
    roomId: t.string(),
    notes: t.string(),
  }),
})

export type BusinessProfileWhere = typeof BusinessProfileWhereInput.$inferInput
export type BusinessProfileOrderBy =
  typeof BusinessProfileOrderByInput.$inferInput
export type BusinessProfileInputData = typeof BusinessProfileInput.$inferInput
export type LeadWhere = typeof LeadWhereInput.$inferInput
export type LeadOrderBy = typeof LeadOrderByInput.$inferInput
export type LeadCreateData = typeof LeadCreateInput.$inferInput
export type LeadUpdateData = typeof LeadUpdateInput.$inferInput
export type LeadEventCreateData = typeof LeadEventCreateInput.$inferInput
export type BookingWhere = typeof BookingWhereInput.$inferInput
export type BookingOrderBy = typeof BookingOrderByInput.$inferInput
export type BookingCreateData = typeof BookingCreateInput.$inferInput
