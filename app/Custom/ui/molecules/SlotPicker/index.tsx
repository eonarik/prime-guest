import React, { useCallback } from 'react'
import {
  SlotButton,
  SlotGrid,
  SlotHint,
  SlotPickerCard,
  SlotPickerDate,
  SlotPickerHeader,
  SlotPickerLegend,
  SlotPickerTitle,
} from './styles'

export interface SlotPickerSlot {
  startsAt: string
  endsAt: string
  label: string
}

interface SlotPickerProps {
  date: string
  timezone: string
  slots: SlotPickerSlot[]
  onSelect: (slot: SlotPickerSlot) => void
}

const dateFormatter = (timezone: string) =>
  new Intl.DateTimeFormat('ru-RU', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    timeZone: timezone,
  })

const shortDateFormatter = (timezone: string) =>
  new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    timeZone: timezone,
  })

const hourFormatter = (timezone: string) =>
  new Intl.DateTimeFormat('ru-RU', {
    hour: '2-digit',
    hourCycle: 'h23',
    timeZone: timezone,
  })

function formatDate(date: string, timezone: string): string {
  const value = new Date(`${date}T12:00:00Z`)
  if (Number.isNaN(value.getTime())) {
    return date
  }
  try {
    return dateFormatter(timezone).format(value)
  } catch {
    return dateFormatter('UTC').format(value)
  }
}

export function formatSlotRequest(
  date: string,
  timezone: string,
  label: string,
): string {
  const value = new Date(`${date}T12:00:00Z`)
  if (Number.isNaN(value.getTime())) {
    return `Запишите меня на ${date} в ${label}.`
  }
  try {
    return `Запишите меня на ${shortDateFormatter(timezone).format(value)} в ${label}.`
  } catch {
    return `Запишите меня на ${shortDateFormatter('UTC').format(value)} в ${label}.`
  }
}

interface SlotOptionProps {
  slot: SlotPickerSlot
  timezone: string
  onSelect: (slot: SlotPickerSlot) => void
}

const SlotOption: React.FC<SlotOptionProps> = ({
  slot,
  timezone,
  onSelect,
}) => {
  const handleClick = useCallback(() => onSelect(slot), [onSelect, slot])

  return (
    <SlotButton
      type="button"
      data-peak={isPeak(slot.startsAt, timezone)}
      aria-label={`Записаться на ${slot.label}`}
      onClick={handleClick}
    >
      {slot.label}
    </SlotButton>
  )
}

function isPeak(startsAt: string, timezone: string): boolean {
  const value = new Date(startsAt)
  if (Number.isNaN(value.getTime())) {
    return false
  }
  try {
    const hour = Number(hourFormatter(timezone).format(value))
    return hour >= 12 && hour < 16
  } catch {
    return false
  }
}

export const SlotPicker: React.FC<SlotPickerProps> = ({
  date,
  timezone,
  slots,
  onSelect,
}) => (
  <SlotPickerCard aria-label="Свободные слоты для записи">
    <SlotPickerHeader>
      <SlotPickerTitle>Свободные слоты</SlotPickerTitle>
      <SlotPickerDate>{formatDate(date, timezone)}</SlotPickerDate>
    </SlotPickerHeader>
    <SlotPickerLegend>
      <span data-dot="peak" aria-hidden="true" />
      Пиковые часы — спрос выше обычного
    </SlotPickerLegend>
    <SlotGrid role="group" aria-label="Доступное время">
      {slots.map((slot) => (
        <SlotOption
          key={slot.startsAt}
          slot={slot}
          timezone={timezone}
          onSelect={onSelect}
        />
      ))}
    </SlotGrid>
    <SlotHint>
      Выберите время — агент подтвердит запись и пришлёт код звонка.
    </SlotHint>
  </SlotPickerCard>
)
