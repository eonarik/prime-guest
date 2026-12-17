type Slot = { startsAt: string; endsAt: string; label: string }

export interface SlotPayload extends Record<string, unknown> {
  kind: 'slots'
  date: string
  timezone: string
  slots: Slot[]
}

function isSlot(value: unknown): value is Slot {
  if (!value || typeof value !== 'object') {
    return false
  }
  const slot = value as Record<string, unknown>
  return (
    typeof slot.startsAt === 'string' &&
    typeof slot.endsAt === 'string' &&
    typeof slot.label === 'string'
  )
}

/**
 * Превращает результат инструмента check_slots в структурированное событие
 * для клиента. Возвращает null для прочих инструментов и ошибок.
 */
export function slotPayload(
  toolName: string,
  result: string,
): SlotPayload | null {
  if (toolName !== 'check_slots') {
    return null
  }
  let parsed: unknown
  try {
    parsed = JSON.parse(result)
  } catch {
    return null
  }
  if (!parsed || typeof parsed !== 'object') {
    return null
  }
  const data = parsed as Record<string, unknown>
  if (
    typeof data.date !== 'string' ||
    typeof data.timezone !== 'string' ||
    !Array.isArray(data.slots) ||
    !data.slots.every(isSlot)
  ) {
    return null
  }
  return {
    kind: 'slots',
    date: data.date,
    timezone: data.timezone,
    slots: data.slots,
  }
}
