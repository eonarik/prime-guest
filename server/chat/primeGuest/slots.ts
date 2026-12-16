import type { Knex } from 'knex'
import type { BusinessProfileRecord } from '../../schema/types/PrimeGuest/interfaces'
import { timestamp, toDate } from '../../schema/types/PrimeGuest/helpers'

export interface AvailableSlot {
  startsAt: string
  endsAt: string
  label: string
}

function offsetMinutes(date: Date, timeZone: string): number {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', {
      timeZone,
      hourCycle: 'h23',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    })
      .formatToParts(date)
      .filter(({ type }) => type !== 'literal')
      .map(({ type, value }) => [type, value]),
  )

  const asUtc = Date.UTC(
    Number(parts.year),
    Number(parts.month) - 1,
    Number(parts.day),
    Number(parts.hour),
    Number(parts.minute),
    Number(parts.second),
  )

  return (asUtc - date.getTime()) / 60000
}

function zonedTimeToUtc(date: string, time: string, timeZone: string): Date {
  const [year, month, day] = date.split('-').map(Number)
  const [hour, minute] = time.split(':').map(Number)
  const wall = Date.UTC(year, month - 1, day, hour, minute)
  let value = wall
  for (let index = 0; index < 2; index += 1) {
    value = wall - offsetMinutes(new Date(value), timeZone) * 60000
  }
  return new Date(value)
}

function parseClock(value: unknown, fallback: string): [number, number] {
  const match =
    typeof value === 'string' ? value.match(/^(\d{2}):(\d{2})$/) : null

  if (!match) {
    return parseClock(fallback, '00:00')
  }
  return [Number(match[1]), Number(match[2])]
}

function positiveInt(value: unknown, fallback: number): number {
  return typeof value === 'number' && Number.isInteger(value) && value > 0
    ? value
    : fallback
}

export function slotSettings(profile: BusinessProfileRecord) {
  const data = profile.data ?? {}
  const hours = (data.workingHours ?? {}) as Record<string, unknown>
  const days = Array.isArray(data.workingDays)
    ? data.workingDays.filter((day): day is number => Number.isInteger(day))
    : [1, 2, 3, 4, 5]

  const durationMinutes = positiveInt(data.callDurationMinutes, 30)
  return {
    timeZone: profile.timezone || 'Europe/Moscow',
    start: parseClock(hours.start, '10:00'),
    end: parseClock(hours.end, '19:00'),
    days,
    durationMinutes,
    stepMinutes: positiveInt(data.slotStepMinutes, durationMinutes),
  }
}

export function dateInTimeZone(date: Date, timeZone: string): string {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    })
      .formatToParts(date)
      .filter(({ type }) => type !== 'literal')
      .map(({ type, value }) => [type, value]),
  )

  return `${parts.year}-${parts.month}-${parts.day}`
}

export async function availableSlots(
  db: Knex,
  profile: BusinessProfileRecord,
  date: string,
  now = new Date(),
): Promise<AvailableSlot[]> {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw new Error('date must use YYYY-MM-DD')
  }
  const settings = slotSettings(profile)
  const [year, month, day] = date.split('-').map(Number)
  const weekday = new Date(Date.UTC(year, month - 1, day)).getUTCDay()
  if (!settings.days.includes(weekday)) {
    return []
  }

  const dayStart = zonedTimeToUtc(date, '00:00', settings.timeZone)
  const dayEnd = new Date(dayStart.getTime() + 24 * 60 * 60000)
  const bookings = await db('Booking')
    .where({ status: 'scheduled' })
    .where('startsAt', '<', timestamp(db, dayEnd))
    .where('endsAt', '>', timestamp(db, dayStart))
    .select('startsAt', 'endsAt')

  const busy = bookings.map((booking) => ({
    startsAt: toDate(booking.startsAt).getTime(),
    endsAt: toDate(booking.endsAt).getTime(),
  }))

  const [startHour, startMinute] = settings.start
  const [endHour, endMinute] = settings.end
  const slots: AvailableSlot[] = []
  const earliest = now.getTime() + 15 * 60000

  for (
    let minute = startHour * 60 + startMinute;
    minute + settings.durationMinutes <= endHour * 60 + endMinute;
    minute += settings.stepMinutes
  ) {
    const hour = String(Math.floor(minute / 60)).padStart(2, '0')
    const mins = String(minute % 60).padStart(2, '0')
    const startsAt = zonedTimeToUtc(date, `${hour}:${mins}`, settings.timeZone)
    const endsAt = new Date(
      startsAt.getTime() + settings.durationMinutes * 60000,
    )

    if (startsAt.getTime() < earliest) {
      continue
    }
    const overlaps = busy.some(
      (item) =>
        item.startsAt < endsAt.getTime() && item.endsAt > startsAt.getTime(),
    )

    if (overlaps) {
      continue
    }
    slots.push({
      startsAt: startsAt.toISOString(),
      endsAt: endsAt.toISOString(),
      label: `${hour}:${mins}`,
    })
  }
  return slots
}

export async function findAvailableSlot(
  db: Knex,
  profile: BusinessProfileRecord,
  startsAt: Date,
  now = new Date(),
): Promise<AvailableSlot | null> {
  const settings = slotSettings(profile)
  const date = dateInTimeZone(startsAt, settings.timeZone)
  const slots = await availableSlots(db, profile, date, now)
  const value = startsAt.getTime()
  return (
    slots.find((slot) => new Date(slot.startsAt).getTime() === value) ?? null
  )
}
