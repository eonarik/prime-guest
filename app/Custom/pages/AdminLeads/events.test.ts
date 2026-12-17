import { describe, expect, it } from 'vitest'
import { LeadEventType } from 'app/gql/generated'
import { buildLeadSignals, getCallInvite, parseEventData } from './events'

const event = (type: LeadEventType, data?: unknown) => ({ type, data })

describe('parseEventData', () => {
  it('parses JSON strings and objects', () => {
    expect(parseEventData('{"kind":"call_invite"}')).toEqual({
      kind: 'call_invite',
    })
    expect(parseEventData({ kind: 'x' })).toEqual({ kind: 'x' })
    expect(parseEventData('not json')).toBeNull()
    expect(parseEventData(null)).toBeNull()
  })
})

describe('getCallInvite', () => {
  it('returns the latest invite from events', () => {
    const invite = getCallInvite([
      event(LeadEventType.BOOKED),
      event(LeadEventType.NOTE, {
        kind: 'call_invite',
        callUrl: 'https://example.com/call/1',
        accessCode: '1234',
        bookingId: 'b1',
      }),
      event(LeadEventType.STATUS_CHANGED),
    ])

    expect(invite).toEqual({
      callUrl: 'https://example.com/call/1',
      accessCode: '1234',
      bookingId: 'b1',
    })
  })

  it('ignores malformed invites', () => {
    expect(
      getCallInvite([event(LeadEventType.NOTE, { kind: 'call_invite' })]),
    ).toBeNull()
    expect(getCallInvite([])).toBeNull()
  })
})

describe('buildLeadSignals', () => {
  it('maps real events to ordered unique signals', () => {
    expect(
      buildLeadSignals([
        event(LeadEventType.CREATED),
        event(LeadEventType.QUALIFIED),
        event(LeadEventType.CONTACT_COLLECTED),
        event(LeadEventType.QUALIFIED),
        event(LeadEventType.BOOKED),
        event(LeadEventType.HANDOFF),
      ]),
    ).toEqual([
      { label: 'Квалифицирован', tone: 'positive' },
      { label: 'Контакт получен', tone: 'neutral' },
      { label: 'Запись создана', tone: 'positive' },
      { label: 'Передан менеджеру', tone: 'attention' },
    ])
  })
})
