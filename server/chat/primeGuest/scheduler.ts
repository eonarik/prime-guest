import type { Knex } from 'knex'
import { logEvent } from '../../observability'
import {
  closePastBookings,
  sendDueReminders,
  DEFAULT_REMINDER_WINDOW_MINUTES,
  DEFAULT_NO_SHOW_GRACE_MINUTES,
} from './reminders'

export interface PrimeGuestSchedulerOptions {
  intervalMs?: number
  windowMinutes?: number
  graceMinutes?: number
}

const DEFAULT_INTERVAL_MS = 60_000

export function primeGuestSchedulerEnabled(
  env: NodeJS.ProcessEnv = process.env,
): boolean {
  const flag = env.PRIME_GUEST_SCHEDULER?.trim().toLowerCase()
  if (flag === '0' || flag === 'false' || flag === 'off') {
    return false
  }
  if (flag === '1' || flag === 'true' || flag === 'on') {
    return true
  }
  return env.NODE_ENV === 'production'
}

export function startPrimeGuestScheduler(
  db: Knex,
  options: PrimeGuestSchedulerOptions = {},
): () => void {
  const intervalMs =
    (options.intervalMs ??
      Number(process.env.PRIME_GUEST_SCHEDULER_INTERVAL_MS)) ||
    DEFAULT_INTERVAL_MS

  const windowMinutes = options.windowMinutes ?? DEFAULT_REMINDER_WINDOW_MINUTES
  const graceMinutes = options.graceMinutes ?? DEFAULT_NO_SHOW_GRACE_MINUTES

  let running = false
  const tick = async () => {
    if (running) {
      return
    }
    running = true
    const now = new Date()
    try {
      const reminders = await sendDueReminders(db, now, windowMinutes)
      const closed = await closePastBookings(db, now, graceMinutes)
      if (reminders.sent > 0 || closed.closed.length > 0) {
        logEvent('info', 'prime_guest_scheduler_tick', {
          reminders: reminders.sent,
          closed: closed.closed.length,
        })
      }
    } catch (error) {
      logEvent('error', 'prime_guest_scheduler_error', {
        message: error instanceof Error ? error.message : 'unknown',
      })
    } finally {
      running = false
    }
  }

  const timer = setInterval(() => void tick(), intervalMs)
  timer.unref()
  void tick()

  return () => clearInterval(timer)
}
