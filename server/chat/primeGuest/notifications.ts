import type { Knex } from 'knex'
import type {
  BookingRecord,
  BusinessProfileRecord,
  LeadRecord,
} from '../../schema/types/PrimeGuest/interfaces'
import { sendEmail } from '../../schema/types/ChatMessage/helpers/sendEmail'
import { addLeadEventRecord } from '../../schema/types/PrimeGuest/service'
import { toDate } from '../../schema/types/PrimeGuest/helpers'

export type DeliveryStatus = 'sent' | 'skipped' | 'failed'

export interface NotificationDelivery {
  channel: 'email' | 'telegram'
  target: 'manager' | 'client'
  status: DeliveryStatus
}

async function sendTelegram(
  chatId: string | number | undefined,
  text: string,
): Promise<DeliveryStatus> {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim()
  if (!token || chatId === undefined || chatId === '') {
    return 'skipped'
  }

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text,
          disable_web_page_preview: true,
        }),
      },
    )

    return response.ok ? 'sent' : 'failed'
  } catch {
    return 'failed'
  }
}

async function sendMail(
  to: string | undefined,
  subject: string,
  text: string,
): Promise<DeliveryStatus> {
  if (!to) {
    return 'skipped'
  }
  try {
    await sendEmail({ to, subject, text })
    return 'sent'
  } catch {
    return 'failed'
  }
}

function formatSlot(booking: BookingRecord, timezone: string): string {
  return new Intl.DateTimeFormat('ru-RU', {
    timeZone: timezone,
    dateStyle: 'full',
    timeStyle: 'short',
  }).format(toDate(booking.startsAt))
}

function stringValue(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim() ? value.trim() : undefined
}

function resolveChatId(value: unknown): string | number | undefined {
  if (typeof value === 'number' || typeof value === 'string') {
    return value
  }
  return undefined
}

interface DeliverInput {
  lead: LeadRecord
  profile: BusinessProfileRecord
  subject: string
  clientText: string
  managerText: string
}

async function deliver({
  lead,
  profile,
  subject,
  clientText,
  managerText,
}: DeliverInput): Promise<NotificationDelivery[]> {
  const data = profile.data
  const managerChatId = resolveChatId(data.managerTelegramChatId)
  const clientChatId =
    lead.contactType === 'telegram' && /^-?\d+$/.test(lead.contactValue ?? '')
      ? (lead.contactValue ?? undefined)
      : undefined

  return [
    {
      channel: 'email',
      target: 'manager',
      status: await sendMail(
        stringValue(data.managerEmail) ?? process.env.MAIL_TO?.trim(),
        subject,
        managerText,
      ),
    },
    {
      channel: 'telegram',
      target: 'manager',
      status: await sendTelegram(managerChatId, managerText),
    },
    {
      channel: 'email',
      target: 'client',
      status:
        lead.contactType === 'email'
          ? await sendMail(lead.contactValue ?? undefined, subject, clientText)
          : 'skipped',
    },
    {
      channel: 'telegram',
      target: 'client',
      status: await sendTelegram(clientChatId, clientText),
    },
  ]
}

function formatContact(lead: LeadRecord): string {
  return [lead.contactType, lead.contactValue].filter(Boolean).join(': ')
}

export interface BookingNotificationInput {
  lead: LeadRecord
  booking: BookingRecord
  profile: BusinessProfileRecord
  callUrl: string
  accessCode: string
}

export async function notifyBooking(
  db: Knex,
  input: BookingNotificationInput,
): Promise<NotificationDelivery[]> {
  const { lead, booking, profile, callUrl, accessCode } = input
  const slot = formatSlot(booking, profile.timezone)
  const contact = formatContact(lead)
  const clientText = [
    `Вы записаны на видеозвонок: ${slot} (${profile.timezone}).`,
    `Ссылка: ${callUrl}`,
    `Код доступа: ${accessCode}`,
  ].join('\n')

  const managerText = [
    `Новая запись: ${slot} (${profile.timezone}).`,
    lead.name ? `Клиент: ${lead.name}` : null,
    contact ? `Контакт: ${contact}` : null,
    lead.summary ? `Задача: ${lead.summary}` : null,
    `Ссылка: ${callUrl}`,
    `Код доступа: ${accessCode}`,
  ]
    .filter(Boolean)
    .join('\n')

  const deliveries = await deliver({
    lead,
    profile,
    subject: `Новая запись: ${lead.name ?? 'клиент'}`,
    clientText,
    managerText,
  })

  await addLeadEventRecord(db, {
    leadId: lead.id,
    type: 'note',
    actor: 'system',
    data: {
      kind: 'booking_notified',
      bookingId: booking.id,
      notifications: deliveries,
    },
  })

  return deliveries
}

export interface ReminderNotificationInput extends BookingNotificationInput {
  minutesUntil: number
}

export async function notifyReminder(
  db: Knex,
  input: ReminderNotificationInput,
): Promise<NotificationDelivery[]> {
  const { lead, booking, profile, callUrl, accessCode, minutesUntil } = input
  const slot = formatSlot(booking, profile.timezone)
  const contact = formatContact(lead)
  const clientText = [
    `Напоминаем о видеозвонке: ${slot} (${profile.timezone}).`,
    `Начало примерно через ${minutesUntil} мин.`,
    `Ссылка: ${callUrl}`,
    `Код доступа: ${accessCode}`,
  ].join('\n')

  const managerText = [
    `Напоминание: звонок ${slot} (${profile.timezone}) через ${minutesUntil} мин.`,
    lead.name ? `Клиент: ${lead.name}` : null,
    contact ? `Контакт: ${contact}` : null,
    `Ссылка: ${callUrl}`,
    `Код доступа: ${accessCode}`,
  ]
    .filter(Boolean)
    .join('\n')

  const deliveries = await deliver({
    lead,
    profile,
    subject: `Напоминание о звонке: ${lead.name ?? 'клиент'}`,
    clientText,
    managerText,
  })

  await addLeadEventRecord(db, {
    leadId: lead.id,
    type: 'note',
    actor: 'system',
    data: {
      kind: 'reminder_sent',
      bookingId: booking.id,
      notifications: deliveries,
    },
  })

  return deliveries
}
