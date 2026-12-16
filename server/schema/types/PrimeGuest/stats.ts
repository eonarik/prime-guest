import type { Knex } from 'knex'
import type { BookingRecord, LeadStatus, PrimeGuestDate } from './interfaces'
import { toDate } from './helpers'

export const LEAD_STATUSES: readonly LeadStatus[] = [
  'new',
  'qualifying',
  'qualified',
  'booked',
  'handoff',
  'won',
  'lost',
]

export interface StatusCount {
  status: LeadStatus
  count: number
}

export interface StatsRecord {
  totalLeads: number
  byStatus: StatusCount[]
  bookedLeads: number
  bookingsScheduled: number
  bookingsCompleted: number
  handoffs: number
  conversionRate: number
  autonomyRate: number
  averageMinutesToBooking: number | null
  firstResponseLeads: number
  averageMinutesToFirstResponse: number | null
  totalTokens: number
  averageTokensPerDialogue: number | null
  estimatedCostUsd: number | null
  averageCostPerDialogueUsd: number | null
}

const ACTIVE_BOOKING_STATUSES: readonly BookingRecord['status'][] = [
  'scheduled',
  'completed',
]

interface StoredPayload {
  createdAt?: string
  usage?: {
    inputTokens?: number
    cachedTokens?: number
    outputTokens?: number
  }
}

function pricePerMillionTokens(variable: string): number | null {
  const raw = process.env[variable]?.trim()
  if (!raw) {
    return null
  }
  const value = Number(raw)
  return Number.isFinite(value) && value >= 0 ? value : null
}

function round(value: number, digits: number): number {
  const factor = 10 ** digits
  return Math.round(value * factor) / factor
}

function average(values: number[], digits = 1): number | null {
  if (!values.length) {
    return null
  }
  return round(
    values.reduce((sum, value) => sum + value, 0) / values.length,
    digits,
  )
}

export async function computeStats(db: Knex): Promise<StatsRecord> {
  const leads = (await db('Lead').select('id', 'status', 'createdAt')) as {
    id: string
    status: LeadStatus
    createdAt: PrimeGuestDate
  }[]

  const bookings = (await db('Booking').select(
    'leadId',
    'status',
    'createdAt',
  )) as {
    leadId: string
    status: BookingRecord['status']
    createdAt: PrimeGuestDate
  }[]

  const handoffRows = (await db('LeadEvent')
    .where({ type: 'handoff' })
    .distinct('leadId')) as { leadId: string }[]

  const byStatus = LEAD_STATUSES.map((status) => ({
    status,
    count: leads.filter((lead) => lead.status === status).length,
  }))

  const handoffLeadIds = new Set(handoffRows.map((row) => row.leadId))
  const firstBookingAt = new Map<string, number>()

  let bookingsScheduled = 0
  let bookingsCompleted = 0
  for (const booking of bookings) {
    if (booking.status === 'scheduled') {
      bookingsScheduled += 1
    }
    if (booking.status === 'completed') {
      bookingsCompleted += 1
    }
    if (!ACTIVE_BOOKING_STATUSES.includes(booking.status)) {
      continue
    }
    const at = toDate(booking.createdAt).getTime()
    const current = firstBookingAt.get(booking.leadId)
    if (current === undefined || at < current) {
      firstBookingAt.set(booking.leadId, at)
    }
  }

  const bookedLeadIds = new Set(firstBookingAt.keys())
  const autonomousBooked = [...bookedLeadIds].filter(
    (leadId) => !handoffLeadIds.has(leadId),
  ).length

  const leadCreatedAt = new Map(
    leads.map((lead) => [lead.id, toDate(lead.createdAt).getTime()]),
  )

  const messageRows = (await db('ChatMessage')
    .join('Lead', 'Lead.dialogueId', 'ChatMessage.chatDialogueId')
    .select(
      'ChatMessage.chatDialogueId',
      'ChatMessage.role',
      'ChatMessage.payload',
    )
    .whereIn('ChatMessage.role', ['user', 'assistant'])
    .orderBy('ChatMessage.sequence')) as {
    chatDialogueId: string
    role: 'user' | 'assistant'
    payload: string
  }[]

  const firstUserAt = new Map<string, number>()
  const responseDurations: number[] = []
  const answered = new Set<string>()
  const tokensByDialogue = new Map<string, number>()
  let totalTokens = 0
  let totalInputTokens = 0
  let totalOutputTokens = 0

  for (const row of messageRows) {
    const payload = JSON.parse(row.payload) as StoredPayload
    const createdAt = payload.createdAt ? Date.parse(payload.createdAt) : NaN

    if (row.role === 'user') {
      if (Number.isFinite(createdAt) && !firstUserAt.has(row.chatDialogueId)) {
        firstUserAt.set(row.chatDialogueId, createdAt)
      }
      continue
    }

    const usage = payload.usage
    if (usage) {
      totalInputTokens += usage.inputTokens ?? 0
      totalOutputTokens += usage.outputTokens ?? 0
      const tokens = (usage.inputTokens ?? 0) + (usage.outputTokens ?? 0)
      if (tokens > 0) {
        tokensByDialogue.set(
          row.chatDialogueId,
          (tokensByDialogue.get(row.chatDialogueId) ?? 0) + tokens,
        )
        totalTokens += tokens
      }
    }

    const askedAt = firstUserAt.get(row.chatDialogueId)
    if (
      askedAt !== undefined &&
      !answered.has(row.chatDialogueId) &&
      Number.isFinite(createdAt)
    ) {
      answered.add(row.chatDialogueId)
      responseDurations.push(Math.max(0, createdAt - askedAt) / 60000)
    }
  }

  const inputPrice = pricePerMillionTokens(
    'PRIME_GUEST_PRICE_INPUT_PER_MTOKENS',
  )

  const outputPrice = pricePerMillionTokens(
    'PRIME_GUEST_PRICE_OUTPUT_PER_MTOKENS',
  )

  const priced = inputPrice !== null || outputPrice !== null
  const estimatedCostUsd = priced
    ? round(
        (totalInputTokens * (inputPrice ?? 0) +
          totalOutputTokens * (outputPrice ?? 0)) /
          1_000_000,
        4,
      )
    : null

  const dialoguesWithUsage = tokensByDialogue.size

  const durations: number[] = []
  for (const [leadId, bookedAt] of firstBookingAt) {
    const createdAt = leadCreatedAt.get(leadId)
    if (createdAt !== undefined && bookedAt >= createdAt) {
      durations.push((bookedAt - createdAt) / 60000)
    }
  }

  const totalLeads = leads.length
  const bookedLeads = bookedLeadIds.size

  return {
    totalLeads,
    byStatus,
    bookedLeads,
    bookingsScheduled,
    bookingsCompleted,
    handoffs: handoffLeadIds.size,
    conversionRate: totalLeads ? bookedLeads / totalLeads : 0,
    autonomyRate: bookedLeads ? autonomousBooked / bookedLeads : 0,
    averageMinutesToBooking: durations.length
      ? Math.round(
          (durations.reduce((sum, value) => sum + value, 0) /
            durations.length) *
            10,
        ) / 10
      : null,
    firstResponseLeads: answered.size,
    averageMinutesToFirstResponse: average(responseDurations),
    totalTokens,
    averageTokensPerDialogue: dialoguesWithUsage
      ? round(totalTokens / dialoguesWithUsage, 1)
      : null,
    estimatedCostUsd,
    averageCostPerDialogueUsd:
      estimatedCostUsd !== null && dialoguesWithUsage
        ? round(estimatedCostUsd / dialoguesWithUsage, 4)
        : null,
  }
}
