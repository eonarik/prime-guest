import type { LeadEventType } from 'app/gql/generated'

export const LEAD_EVENT_LABELS: Record<LeadEventType, string> = {
  created: 'Лид создан',
  message: 'Сообщение',
  qualified: 'Квалифицирован',
  contact_collected: 'Контакт получен',
  slot_offered: 'Слот предложен',
  booked: 'Запись создана',
  status_changed: 'Смена статуса',
  note: 'Заметка',
  handoff: 'Передан менеджеру',
  summary: 'Саммари',
}

export type LeadEventLike = {
  type: LeadEventType
  createdAt?: string
  data?: unknown
}

export function parseEventData(data: unknown): Record<string, unknown> | null {
  if (typeof data === 'string') {
    try {
      const parsed: unknown = JSON.parse(data)
      return parsed && typeof parsed === 'object'
        ? (parsed as Record<string, unknown>)
        : null
    } catch {
      return null
    }
  }
  if (!data || typeof data !== 'object') {
    return null
  }
  return data as Record<string, unknown>
}

export function describeEventData(data: unknown): string {
  const parsed = parseEventData(data)
  if (!parsed) {
    return ''
  }
  const entries = Object.entries(parsed)
    .filter(([, value]) => value !== null && value !== undefined)
    .map(([key, value]) => `${key}: ${String(value)}`)

  return entries.join(' · ')
}

export interface CallInvite {
  callUrl: string
  accessCode: string | null
  bookingId: string | null
}

export function getCallInvite(
  events: readonly LeadEventLike[],
): CallInvite | null {
  for (let index = events.length - 1; index >= 0; index -= 1) {
    const data = parseEventData(events[index].data)
    if (
      data?.kind === 'call_invite' &&
      typeof data.callUrl === 'string' &&
      data.callUrl
    ) {
      return {
        callUrl: data.callUrl,
        accessCode:
          typeof data.accessCode === 'string' ? data.accessCode : null,
        bookingId: typeof data.bookingId === 'string' ? data.bookingId : null,
      }
    }
  }
  return null
}

export type LeadSignalTone = 'positive' | 'neutral' | 'attention'

export interface LeadSignal {
  label: string
  tone: LeadSignalTone
}

const SIGNAL_BY_EVENT: Partial<
  Record<LeadEventType, { label: string; tone: LeadSignalTone }>
> = {
  qualified: { label: 'Квалифицирован', tone: 'positive' },
  contact_collected: { label: 'Контакт получен', tone: 'neutral' },
  slot_offered: { label: 'Слот предложен', tone: 'neutral' },
  booked: { label: 'Запись создана', tone: 'positive' },
  handoff: { label: 'Передан менеджеру', tone: 'attention' },
}

export function buildLeadSignals(
  events: readonly LeadEventLike[],
): LeadSignal[] {
  const seen = new Set<string>()
  const signals: LeadSignal[] = []
  for (const event of events) {
    const signal = SIGNAL_BY_EVENT[event.type]
    if (!signal || seen.has(signal.label)) {
      continue
    }
    seen.add(signal.label)
    signals.push(signal)
  }
  return signals
}
