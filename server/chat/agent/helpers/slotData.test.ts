import { expect, it } from 'vitest'
import { slotPayload } from './slotData'

const result = JSON.stringify({
  date: '2026-12-18',
  timezone: 'Europe/Moscow',
  slots: [
    {
      startsAt: '2026-12-18T08:00:00.000Z',
      endsAt: '2026-12-18T08:30:00.000Z',
      label: '11:00',
    },
  ],
  message: 'Предложи клиенту один из свободных слотов.',
})

it('извлекает слоты из результата check_slots', () => {
  expect(slotPayload('check_slots', result)).toEqual({
    kind: 'slots',
    date: '2026-12-18',
    timezone: 'Europe/Moscow',
    slots: [
      {
        startsAt: '2026-12-18T08:00:00.000Z',
        endsAt: '2026-12-18T08:30:00.000Z',
        label: '11:00',
      },
    ],
  })
})

it('не создаёт событие для других инструментов и ошибок', () => {
  expect(slotPayload('book_call', result)).toBeNull()
  expect(slotPayload('check_slots', '{"error":"failed"}')).toBeNull()
  expect(slotPayload('check_slots', '{broken')).toBeNull()
})
