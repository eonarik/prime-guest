import { LeadStatus } from 'app/gql/generated'

export const LEAD_STATUS_LABELS: Record<LeadStatus, string> = {
  [LeadStatus.NEW]: 'Новый',
  [LeadStatus.QUALIFYING]: 'Квалификация',
  [LeadStatus.QUALIFIED]: 'Квалифицирован',
  [LeadStatus.BOOKED]: 'Записан',
  [LeadStatus.HANDOFF]: 'У менеджера',
  [LeadStatus.WON]: 'Сделка',
  [LeadStatus.LOST]: 'Отказ',
}

export const LEAD_STATUS_ORDER = [
  LeadStatus.NEW,
  LeadStatus.QUALIFYING,
  LeadStatus.QUALIFIED,
  LeadStatus.BOOKED,
  LeadStatus.HANDOFF,
  LeadStatus.WON,
  LeadStatus.LOST,
]

export function parseLeadStatus(value: string | null): LeadStatus | null {
  if (!value) {
    return null
  }
  return (LEAD_STATUS_ORDER as string[]).includes(value)
    ? (value as LeadStatus)
    : null
}
