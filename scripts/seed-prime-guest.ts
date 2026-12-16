import { getDatabase, migrateDatabase } from '../server/database/index.ts'
import {
  addLeadEventRecord,
  createBookingRecord,
  createLeadRecord,
  updateLeadRecord,
  upsertBusinessProfileRecord,
} from '../server/schema/types/PrimeGuest/service.ts'

const db = getDatabase()
const DEMO_NAME = 'Prime Guest Demo'

async function main() {
  await migrateDatabase(db)

  const existing = await db('BusinessProfile')
    .where({ name: DEMO_NAME })
    .first('id')

  const profile = await upsertBusinessProfileRecord(db, {
    name: DEMO_NAME,
    timezone: 'Europe/Moscow',
    content: [
      'Студия Prime Guest оказывает консультации по запуску онлайн-школ.',
      'Услуги: аудит воронки, упаковка предложения, запуск рекламы.',
      'Стоимость аудита — 30 000 ₽. Запись на видеозвонок длится 30 минут.',
    ].join(' '),
    data: {
      services: ['audit', 'offer', 'ads'],
      callDurationMinutes: 30,
    },
  })

  if (existing) {
    process.stdout.write('Демо-данные уже существуют, пропускаю.\n')
    return
  }

  const seeds = [
    {
      name: 'Анна',
      contactType: 'telegram' as const,
      contactValue: '@anna_demo',
      status: 'qualified' as const,
      score: 80,
      summary: 'Нужен аудит воронки перед запуском курса в январе.',
    },
    {
      name: 'Игорь',
      contactType: 'phone' as const,
      contactValue: '+79990000001',
      status: 'new' as const,
      score: 30,
      summary: 'Спрашивал про стоимость и сроки.',
    },
    {
      name: 'Мария',
      contactType: 'email' as const,
      contactValue: 'maria@example.com',
      status: 'handoff' as const,
      score: 55,
      summary: 'Просит нестандартный формат работы, нужен менеджер.',
    },
  ]

  const leads = []
  for (const seed of seeds) {
    const lead = await createLeadRecord(
      db,
      {
        businessProfileId: profile.id,
        name: seed.name,
        contactType: seed.contactType,
        contactValue: seed.contactValue,
        source: 'seed',
        status: seed.status,
        score: seed.score,
        summary: seed.summary,
      },
      'agent',
    )

    leads.push(lead)

    if (seed.status !== 'new') {
      await addLeadEventRecord(db, {
        leadId: lead.id,
        type: seed.status === 'handoff' ? 'handoff' : 'qualified',
        actor: 'agent',
        data: { reason: 'seed' },
      })
    }
  }

  const startsAt = new Date()
  startsAt.setUTCDate(startsAt.getUTCDate() + 3)
  startsAt.setUTCHours(10, 0, 0, 0)
  const endsAt = new Date(startsAt.getTime() + 30 * 60 * 1000)
  await createBookingRecord(
    db,
    {
      leadId: leads[0].id,
      startsAt,
      endsAt,
      notes: 'Демо-звонок из seed.',
    },
    'agent',
  )

  await updateLeadRecord(
    db,
    leads[2].id,
    { summary: 'Передан менеджеру: нестандартный запрос.' },
    'manager',
  )

  process.stdout.write(
    `Создан демо-тенант «${DEMO_NAME}»: ${leads.length} лида.\n`,
  )
}

main()
  .catch((error) => {
    console.error(error)
    process.exitCode = 1
  })
  .finally(async () => {
    await db.destroy()
  })
