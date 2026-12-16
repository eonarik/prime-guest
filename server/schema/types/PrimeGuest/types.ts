import { builder } from '../../builder'
import { CallRoom } from '../CallRoom/types'
import { ChatDialogue } from '../ChatDialogue/types'
import { User } from '../User/types'
import type {
  BookingRecord,
  BusinessProfileRecord,
  LeadEventRecord,
  LeadRecord,
} from './interfaces'
import type { StatsRecord, StatusCount } from './stats'
import { toDate } from './helpers'

export const LeadStatusEnum = builder.enumType('LeadStatus', {
  values: [
    'new',
    'qualifying',
    'qualified',
    'booked',
    'handoff',
    'won',
    'lost',
  ] as const,
})

export const LeadContactTypeEnum = builder.enumType('LeadContactType', {
  values: ['phone', 'email', 'telegram', 'whatsapp'] as const,
})

export const LeadEventTypeEnum = builder.enumType('LeadEventType', {
  values: [
    'created',
    'message',
    'qualified',
    'contact_collected',
    'slot_offered',
    'booked',
    'status_changed',
    'note',
    'handoff',
    'summary',
  ] as const,
})

export const LeadEventActorEnum = builder.enumType('LeadEventActor', {
  values: ['agent', 'manager', 'system'] as const,
})

export const BookingStatusEnum = builder.enumType('BookingStatus', {
  values: ['scheduled', 'completed', 'cancelled', 'no_show'] as const,
})

export const BusinessProfile =
  builder.objectRef<BusinessProfileRecord>('BusinessProfile')

BusinessProfile.implement({
  fields: (t) => ({
    id: t.exposeID('id', { nullable: false }),
    createdAt: t.expose('createdAt', {
      type: 'DateTime',
      nullable: false,
    }),
    updatedAt: t.expose('updatedAt', {
      type: 'DateTime',
      nullable: false,
    }),
    name: t.exposeString('name', { nullable: false }),
    timezone: t.exposeString('timezone', { nullable: false }),
    content: t.exposeString('content', { nullable: false }),
    data: t.expose('data', { type: 'Json', nullable: false }),
    leads: t.field({
      type: [Lead],
      nullable: false,
      args: {
        skip: t.arg.int(),
        take: t.arg.int({ defaultValue: 50 }),
      },
      resolve: (profile, { skip, take }, ctx) =>
        ctx
          .db<LeadRecord>('Lead')
          .where({ businessProfileId: profile.id })
          .orderBy('createdAt', 'desc')
          .offset(skip ?? 0)
          .limit(Math.min(take ?? 50, 100)),
    }),
  }),
})

export const Lead = builder.objectRef<LeadRecord>('Lead')

Lead.implement({
  fields: (t) => ({
    id: t.exposeID('id', { nullable: false }),
    createdAt: t.expose('createdAt', {
      type: 'DateTime',
      nullable: false,
    }),
    updatedAt: t.expose('updatedAt', {
      type: 'DateTime',
      nullable: false,
    }),
    name: t.exposeString('name', { nullable: true }),
    contactType: t.field({
      type: LeadContactTypeEnum,
      nullable: true,
      resolve: (lead) => lead.contactType,
    }),
    contactValue: t.exposeString('contactValue', { nullable: true }),
    source: t.exposeString('source', { nullable: true }),
    status: t.field({
      type: LeadStatusEnum,
      nullable: false,
      resolve: (lead) => lead.status,
    }),
    score: t.exposeInt('score', { nullable: false }),
    summary: t.exposeString('summary', { nullable: true }),
    lastEventAt: t.field({
      type: 'DateTime',
      nullable: true,
      resolve: (lead) => (lead.lastEventAt ? toDate(lead.lastEventAt) : null),
    }),
    businessProfile: t.field({
      type: BusinessProfile,
      nullable: false,
      resolve: async (lead, _args, ctx) => {
        const profile = await ctx
          .db<BusinessProfileRecord>('BusinessProfile')
          .where({ id: lead.businessProfileId })
          .first()

        if (!profile) {
          throw new Error('Профиль бизнеса не найден')
        }
        return profile
      },
    }),
    dialogue: t.field({
      type: ChatDialogue,
      nullable: true,
      resolve: (lead, _args, ctx) =>
        lead.dialogueId
          ? ctx.db('ChatDialogue').where({ id: lead.dialogueId }).first()
          : null,
    }),
    assignedTo: t.field({
      type: User,
      nullable: true,
      resolve: (lead, _args, ctx) =>
        lead.assignedToId
          ? ctx.db('User').where({ id: lead.assignedToId }).first()
          : null,
    }),
    events: t.field({
      type: [LeadEvent],
      nullable: false,
      args: {
        skip: t.arg.int(),
        take: t.arg.int({ defaultValue: 50 }),
      },
      resolve: (lead, { skip, take }, ctx) =>
        ctx
          .db<LeadEventRecord>('LeadEvent')
          .where({ leadId: lead.id })
          .orderBy('createdAt', 'desc')
          .offset(skip ?? 0)
          .limit(Math.min(take ?? 50, 100)),
    }),
    bookings: t.field({
      type: [Booking],
      nullable: false,
      resolve: (lead, _args, ctx) =>
        ctx
          .db<BookingRecord>('Booking')
          .where({ leadId: lead.id })
          .orderBy('startsAt', 'desc'),
    }),
  }),
})

export const LeadEvent = builder.objectRef<LeadEventRecord>('LeadEvent')

LeadEvent.implement({
  fields: (t) => ({
    id: t.exposeID('id', { nullable: false }),
    createdAt: t.field({
      type: 'DateTime',
      nullable: false,
      resolve: (event) => toDate(event.createdAt),
    }),
    type: t.field({
      type: LeadEventTypeEnum,
      nullable: false,
      resolve: (event) => event.type,
    }),
    actor: t.field({
      type: LeadEventActorEnum,
      nullable: false,
      resolve: (event) => event.actor,
    }),
    data: t.expose('data', { type: 'Json', nullable: false }),
    actorUser: t.field({
      type: User,
      nullable: true,
      resolve: (event, _args, ctx) =>
        event.actorId
          ? ctx.db('User').where({ id: event.actorId }).first()
          : null,
    }),
    lead: t.field({
      type: Lead,
      nullable: false,
      resolve: async (event, _args, ctx) => {
        const lead = await ctx
          .db<LeadRecord>('Lead')
          .where({ id: event.leadId })
          .first()

        if (!lead) {
          throw new Error('Лид не найден')
        }
        return lead
      },
    }),
  }),
})

export const Booking = builder.objectRef<BookingRecord>('Booking')

Booking.implement({
  fields: (t) => ({
    id: t.exposeID('id', { nullable: false }),
    createdAt: t.expose('createdAt', {
      type: 'DateTime',
      nullable: false,
    }),
    updatedAt: t.expose('updatedAt', {
      type: 'DateTime',
      nullable: false,
    }),
    startsAt: t.field({
      type: 'DateTime',
      nullable: false,
      resolve: (booking) => toDate(booking.startsAt),
    }),
    endsAt: t.field({
      type: 'DateTime',
      nullable: false,
      resolve: (booking) => toDate(booking.endsAt),
    }),
    status: t.field({
      type: BookingStatusEnum,
      nullable: false,
      resolve: (booking) => booking.status,
    }),
    notes: t.exposeString('notes', { nullable: true }),
    lead: t.field({
      type: Lead,
      nullable: false,
      resolve: async (booking, _args, ctx) => {
        const lead = await ctx
          .db<LeadRecord>('Lead')
          .where({ id: booking.leadId })
          .first()

        if (!lead) {
          throw new Error('Лид не найден')
        }
        return lead
      },
    }),
    room: t.field({
      type: CallRoom,
      nullable: true,
      resolve: (booking, _args, ctx) =>
        booking.roomId
          ? ctx.db('CallRoom').where({ id: booking.roomId }).first()
          : null,
    }),
  }),
})

export const PrimeGuestStatusCount = builder.objectRef<StatusCount>(
  'PrimeGuestStatusCount',
)

PrimeGuestStatusCount.implement({
  fields: (t) => ({
    status: t.field({
      type: LeadStatusEnum,
      nullable: false,
      resolve: (row) => row.status,
    }),
    count: t.exposeInt('count', { nullable: false }),
  }),
})

export const PrimeGuestStats = builder.objectRef<StatsRecord>('PrimeGuestStats')

PrimeGuestStats.implement({
  fields: (t) => ({
    totalLeads: t.exposeInt('totalLeads', { nullable: false }),
    byStatus: t.field({
      type: [PrimeGuestStatusCount],
      nullable: false,
      resolve: (stats) => stats.byStatus,
    }),
    bookedLeads: t.exposeInt('bookedLeads', { nullable: false }),
    bookingsScheduled: t.exposeInt('bookingsScheduled', { nullable: false }),
    bookingsCompleted: t.exposeInt('bookingsCompleted', { nullable: false }),
    handoffs: t.exposeInt('handoffs', { nullable: false }),
    conversionRate: t.exposeFloat('conversionRate', { nullable: false }),
    autonomyRate: t.exposeFloat('autonomyRate', { nullable: false }),
    averageMinutesToBooking: t.exposeFloat('averageMinutesToBooking', {
      nullable: true,
    }),
    firstResponseLeads: t.exposeInt('firstResponseLeads', { nullable: false }),
    averageMinutesToFirstResponse: t.exposeFloat(
      'averageMinutesToFirstResponse',
      { nullable: true },
    ),
    totalTokens: t.exposeInt('totalTokens', { nullable: false }),
    averageTokensPerDialogue: t.exposeFloat('averageTokensPerDialogue', {
      nullable: true,
    }),
    estimatedCostUsd: t.exposeFloat('estimatedCostUsd', { nullable: true }),
    averageCostPerDialogueUsd: t.exposeFloat('averageCostPerDialogueUsd', {
      nullable: true,
    }),
  }),
})
