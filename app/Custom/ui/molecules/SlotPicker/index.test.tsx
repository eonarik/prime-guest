// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { SlotPicker, formatSlotRequest } from './index'

afterEach(cleanup)

const slots = [
  {
    startsAt: '2026-12-18T08:00:00.000Z',
    endsAt: '2026-12-18T08:30:00.000Z',
    label: '11:00',
  },
  {
    startsAt: '2026-12-18T12:00:00.000Z',
    endsAt: '2026-12-18T12:30:00.000Z',
    label: '15:00',
  },
]

it('показывает слоты, пиковые часы и передаёт выбор', () => {
  const onSelect = vi.fn()
  render(
    <SlotPicker
      date="2026-12-18"
      timezone="Europe/Moscow"
      slots={slots}
      onSelect={onSelect}
    />,
  )

  const picker = screen.getByRole('group', { name: 'Доступное время' })
  const buttons = screen.getAllByRole('button')
  expect(buttons).toHaveLength(2)
  expect(picker.querySelectorAll('[data-peak="true"]')).toHaveLength(1)

  fireEvent.click(screen.getByRole('button', { name: 'Записаться на 15:00' }))
  expect(onSelect).toHaveBeenCalledWith(slots[1])
})

it('формирует естественный текст заявки без ISO-даты', () => {
  expect(formatSlotRequest('2026-12-18', 'Europe/Moscow', '11:00')).toBe(
    'Запишите меня на 18 декабря в 11:00.',
  )
})
