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

export function describeEventData(data: unknown): string {
  if (!data || typeof data !== 'object') {
    return ''
  }
  const entries = Object.entries(data as Record<string, unknown>)
    .filter(([, value]) => value !== null && value !== undefined)
    .map(([key, value]) => `${key}: ${String(value)}`)

  return entries.join(' · ')
}
