export type LeadStatus =
  'new' | 'qualifying' | 'qualified' | 'booked' | 'handoff' | 'won' | 'lost'

export type LeadContactType = 'phone' | 'email' | 'telegram' | 'whatsapp'

export type LeadEventType =
  | 'created'
  | 'message'
  | 'qualified'
  | 'contact_collected'
  | 'slot_offered'
  | 'booked'
  | 'status_changed'
  | 'note'
  | 'handoff'
  | 'summary'

export type LeadEventActor = 'agent' | 'manager' | 'system'

export type BookingStatus = 'scheduled' | 'completed' | 'cancelled' | 'no_show'

export type PrimeGuestDate = Date | number | string

export interface BusinessProfileRecord {
  id: string
  createdAt: Date
  updatedAt: Date
  name: string
  timezone: string
  content: string
  data: Record<string, unknown>
}

export interface LeadRecord {
  id: string
  createdAt: Date
  updatedAt: Date
  businessProfileId: string
  dialogueId: string | null
  name: string | null
  contactType: LeadContactType | null
  contactValue: string | null
  source: string | null
  status: LeadStatus
  score: number
  summary: string | null
  assignedToId: string | null
  lastEventAt: PrimeGuestDate | null
}

export interface LeadEventRecord {
  id: string
  createdAt: PrimeGuestDate
  leadId: string
  type: LeadEventType
  actor: LeadEventActor
  actorId: string | null
  data: Record<string, unknown>
}

export interface BookingRecord {
  id: string
  createdAt: Date
  updatedAt: Date
  leadId: string
  roomId: string | null
  startsAt: PrimeGuestDate
  endsAt: PrimeGuestDate
  status: BookingStatus
  notes: string | null
}
