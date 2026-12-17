import bcrypt from 'bcryptjs'
import type { Knex } from 'knex'
import { demoPassword, demoUsername } from '../demo.ts'
import { timestamp, encodeJson } from '../schema/types/PrimeGuest/helpers.ts'
import type {
  BookingStatus,
  LeadContactType,
  LeadEventActor,
  LeadEventType,
  LeadStatus,
} from '../schema/types/PrimeGuest/interfaces.ts'
import { upsertBusinessProfileRecord } from '../schema/types/PrimeGuest/service.ts'

let db: Knex
const DEMO_NAME = 'Prime Guest Demo'
const DEMO_ID_PREFIX = 'demo-'

const now = new Date()
const MINUTE = 60 * 1000
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR

function ago(ms: number): Date {
  return new Date(now.getTime() - ms)
}

function atDay(offsetDays: number, hour: number, minute = 0): Date {
  const date = new Date(now)
  date.setUTCDate(date.getUTCDate() + offsetDays)
  date.setUTCHours(hour, minute, 0, 0)
  return date
}

async function hasRow(
  table: string,
  where: Record<string, unknown>,
): Promise<boolean> {
  return Boolean(await db(table).where(where).first('id'))
}

async function insertIfMissing(
  table: string,
  row: Record<string, unknown>,
): Promise<boolean> {
  if (await hasRow(table, { id: row.id })) {
    return false
  }
  await db(table).insert(row)
  return true
}

async function ensureDemoUser(): Promise<string> {
  const username = demoUsername()
  const existing = await db('User').where({ username }).first('id')
  if (existing) {
    return existing.id as string
  }
  const password = await bcrypt.hash(demoPassword(), 10)
  const id = `${DEMO_ID_PREFIX}admin`
  await db('User').insert({
    id,
    username,
    email: 'demo@prime-guest.local',
    password,
    fullname: 'Демо-администратор',
    status: 'active',
    sudo: true,
    isAiAgent: false,
  })
  return id
}

async function resetDemoData(): Promise<void> {
  await db('PageErrorEvent').where('url', 'like', '/demo-%').delete()
  await db('PageError').where('url', 'like', '/demo-%').delete()
  await db('CallSession')
    .where('roomId', 'like', `${DEMO_ID_PREFIX}room-%`)
    .delete()
  await db('CallRoom').where('id', 'like', `${DEMO_ID_PREFIX}room-%`).delete()
  await db('ChatMessage')
    .where('chatDialogueId', 'like', `${DEMO_ID_PREFIX}dialogue-%`)
    .delete()
  await db('LeadEvent')
    .where('leadId', 'like', `${DEMO_ID_PREFIX}lead-%`)
    .delete()
  await db('Booking').where('id', 'like', `${DEMO_ID_PREFIX}booking-%`).delete()
  await db('Lead').where('id', 'like', `${DEMO_ID_PREFIX}lead-%`).delete()
  await db('ChatDialogue')
    .where('id', 'like', `${DEMO_ID_PREFIX}dialogue-%`)
    .delete()
}

interface LeadSeed {
  key: string
  name: string
  contactType: LeadContactType
  contactValue: string
  source: string
  status: LeadStatus
  score: number
  summary: string
  createdAt: Date
  assigned?: boolean
  dialogue?: boolean
}

const leads: LeadSeed[] = [
  {
    key: 'anna',
    name: 'Анна Смирнова',
    contactType: 'telegram',
    contactValue: '@anna_smirnova',
    source: 'telegram',
    status: 'booked',
    score: 92,
    summary:
      'Запускает курс по дизайну в январе. Нужен аудит воронки и упаковка оффера, бюджет до 150 тыс. ₽.',
    createdAt: ago(9 * DAY),
    assigned: true,
    dialogue: true,
  },
  {
    key: 'igor',
    name: 'Игорь Лебедев',
    contactType: 'phone',
    contactValue: '+79990000001',
    source: 'website',
    status: 'qualified',
    score: 78,
    summary:
      'Онлайн-школа английского, 4 000 учеников. Интересует запуск рекламы и аудит текущей воронки.',
    createdAt: ago(8 * DAY),
    dialogue: true,
  },
  {
    key: 'maria',
    name: 'Мария Козлова',
    contactType: 'email',
    contactValue: 'maria.kozlova@example.com',
    source: 'instagram',
    status: 'handoff',
    score: 61,
    summary:
      'Просит индивидуальный формат сопровождения и NDA. Нужен менеджер для обсуждения условий.',
    createdAt: ago(7 * DAY),
    dialogue: true,
  },
  {
    key: 'dmitry',
    name: 'Дмитрий Петров',
    contactType: 'telegram',
    contactValue: '@dmitry_petrov',
    source: 'referral',
    status: 'won',
    score: 97,
    summary:
      'Купил аудит воронки и запуск рекламы. Доволен результатом: заявки выросли на 38% за месяц.',
    createdAt: ago(12 * DAY),
    assigned: true,
    dialogue: true,
  },
  {
    key: 'olga',
    name: 'Ольга Иванова',
    contactType: 'whatsapp',
    contactValue: '+79995550002',
    source: 'ads',
    status: 'new',
    score: 25,
    summary:
      'Спрашивает, работаете ли с детскими онлайн-курсами. Ждёт ответа по срокам и стоимости.',
    createdAt: ago(2 * HOUR),
    dialogue: true,
  },
  {
    key: 'sergey',
    name: 'Сергей Волков',
    contactType: 'phone',
    contactValue: '+79992220003',
    source: 'website',
    status: 'qualifying',
    score: 48,
    summary:
      'Изучает варианты продвижения курса по финансовой грамотности. Пока выбирает подрядчика.',
    createdAt: ago(1 * DAY),
    dialogue: true,
  },
  {
    key: 'ekaterina',
    name: 'Екатерина Морозова',
    contactType: 'telegram',
    contactValue: '@ekaterina_m',
    source: 'telegram',
    status: 'booked',
    score: 88,
    summary:
      'Записалась на разбор воронки. Готовит ссылку на лендинг и текущие показатели рекламы.',
    createdAt: ago(3 * DAY),
    dialogue: true,
  },
  {
    key: 'alexey',
    name: 'Алексей Соколов',
    contactType: 'email',
    contactValue: 'alexey.sokolov@example.com',
    source: 'website',
    status: 'lost',
    score: 20,
    summary:
      'Бюджета на продвижение в этом квартале нет. Попросил вернуться к разговору весной.',
    createdAt: ago(10 * DAY),
  },
  {
    key: 'natalia',
    name: 'Наталья Седова',
    contactType: 'telegram',
    contactValue: '@natalia_sedova',
    source: 'instagram',
    status: 'new',
    score: 35,
    summary:
      'Запускает авторский курс по фотографии. Интересует упаковка предложения и прогрев.',
    createdAt: ago(5 * HOUR),
    dialogue: true,
  },
  {
    key: 'pavel',
    name: 'Павел Никитин',
    contactType: 'phone',
    contactValue: '+79993330004',
    source: 'referral',
    status: 'qualified',
    score: 71,
    summary:
      'Школа подготовки к ЕГЭ. Нужна помощь с рекламой в Telegram и Яндекс.Директе.',
    createdAt: ago(4 * DAY),
  },
  {
    key: 'victoria',
    name: 'Виктория Орлова',
    contactType: 'whatsapp',
    contactValue: '+79996660005',
    source: 'ads',
    status: 'won',
    score: 95,
    summary:
      'Заказала полный запуск: аудит, оффер, реклама. Повторный запуск планирует через квартал.',
    createdAt: ago(14 * DAY),
    assigned: true,
    dialogue: true,
  },
  {
    key: 'roman',
    name: 'Роман Белов',
    contactType: 'email',
    contactValue: 'roman.belov@example.com',
    source: 'website',
    status: 'new',
    score: 18,
    summary:
      'Задал вопрос про стоимость аудита и ближайшие свободные слоты. Ответ агента отправлен.',
    createdAt: ago(30 * MINUTE),
  },
  {
    key: 'tatyana',
    name: 'Татьяна Крылова',
    contactType: 'telegram',
    contactValue: '@tatyana_krylova',
    source: 'telegram',
    status: 'qualified',
    score: 76,
    summary:
      'Онлайн-школа рисования для взрослых. Хочет снизить стоимость заявки и запустить пробный урок.',
    createdAt: ago(7 * HOUR),
    dialogue: true,
  },
  {
    key: 'maxim',
    name: 'Максим Гордеев',
    contactType: 'phone',
    contactValue: '+79994440006',
    source: 'website',
    status: 'booked',
    score: 86,
    summary:
      'Школа английского для IT-специалистов. Записан на разбор воронки, бюджет 120 тыс. ₽/мес.',
    createdAt: ago(2 * DAY),
    assigned: true,
    dialogue: true,
  },
  {
    key: 'irina',
    name: 'Ирина Белова',
    contactType: 'telegram',
    contactValue: '@irina_belova',
    source: 'instagram',
    status: 'new',
    score: 28,
    summary:
      'Нутрициолог, продаёт сопровождение через Instagram. Интересуется упаковкой и прогревом.',
    createdAt: ago(1 * HOUR),
    dialogue: true,
  },
  {
    key: 'boris',
    name: 'Борис Левин',
    contactType: 'email',
    contactValue: 'boris.levin@example.com',
    source: 'referral',
    status: 'qualifying',
    score: 54,
    summary:
      'B2B SaaS, нужен аудит цикла продаж и запуск outbound. Сравнивает подрядчиков.',
    createdAt: ago(3 * DAY),
  },
  {
    key: 'sofia',
    name: 'София Ветрова',
    contactType: 'whatsapp',
    contactValue: '+79997770007',
    source: 'ads',
    status: 'handoff',
    score: 67,
    summary:
      'Свадебный фотограф, просит индивидуальную работу по NDA и личного менеджера.',
    createdAt: ago(4 * DAY),
    dialogue: true,
  },
  {
    key: 'nikolay',
    name: 'Николай Фомин',
    contactType: 'telegram',
    contactValue: '@nikolay_fomin',
    source: 'website',
    status: 'booked',
    score: 81,
    summary:
      'Курсы Python для аналитиков. Записан на разбор, нужен план запуска на квартал.',
    createdAt: ago(5 * DAY),
    dialogue: true,
  },
  {
    key: 'lilia',
    name: 'Лилия Ахметова',
    contactType: 'whatsapp',
    contactValue: '+79998880008',
    source: 'telegram',
    status: 'won',
    score: 93,
    summary:
      'Детская школа программирования. Купила аудит и запуск, довольна первыми заявками.',
    createdAt: ago(16 * DAY),
    assigned: true,
    dialogue: true,
  },
  {
    key: 'artem',
    name: 'Артём Кузнецов',
    contactType: 'email',
    contactValue: 'artem.kuznetsov@example.com',
    source: 'website',
    status: 'lost',
    score: 21,
    summary: 'Агентство недвижимости. Отложил бюджет до следующего квартала.',
    createdAt: ago(18 * DAY),
  },
  {
    key: 'vera',
    name: 'Вера Павлова',
    contactType: 'telegram',
    contactValue: '@vera_pavlova',
    source: 'telegram',
    status: 'new',
    score: 33,
    summary:
      'Авторский курс по личным финансам. Спрашивает, подойдёт ли формат для небольшой аудитории.',
    createdAt: ago(20 * MINUTE),
    dialogue: true,
  },
  {
    key: 'oleg',
    name: 'Олег Сорокин',
    contactType: 'phone',
    contactValue: '+79991110009',
    source: 'website',
    status: 'qualified',
    score: 72,
    summary:
      'Маркетинговое агентство хочет передать часть лидов на квалификацию ИИ-агенту.',
    createdAt: ago(7 * DAY),
    assigned: true,
  },
  {
    key: 'daria',
    name: 'Дарья Ефимова',
    contactType: 'telegram',
    contactValue: '@daria_efimova',
    source: 'instagram',
    status: 'booked',
    score: 84,
    summary:
      'Школа вокала, запускает поток в феврале. Нужен прогрев и запись на пробные занятия.',
    createdAt: ago(9 * DAY),
    dialogue: true,
  },
  {
    key: 'stanislav',
    name: 'Станислав Орлов',
    contactType: 'email',
    contactValue: 'stanislav.orlov@example.com',
    source: 'ads',
    status: 'lost',
    score: 27,
    summary:
      'Курсы английского для взрослых. Ушёл к подрядчику с меньшим бюджетом.',
    createdAt: ago(20 * DAY),
  },
]

interface MessageSeed {
  role: 'user' | 'assistant'
  content: string
  usage?: { inputTokens: number; cachedTokens?: number; outputTokens: number }
}

const dialogues: Record<string, MessageSeed[]> = {
  anna: [
    {
      role: 'user',
      content:
        'Здравствуйте! Запускаю курс по дизайну в январе, пока не понимаю, почему заявки дорогие. Поможете?',
    },
    {
      role: 'assistant',
      content:
        'Здравствуйте! Да, поможем. Расскажите, пожалуйста, откуда сейчас приходят заявки и какой бюджет на рекламу?',
      usage: { inputTokens: 780, outputTokens: 140 },
    },
    {
      role: 'user',
      content:
        'В основном Instagram и немного Telegram. Бюджет около 150 тысяч рублей в месяц.',
    },
    {
      role: 'assistant',
      content:
        'Поняла. Предлагаю аудит воронки: посмотрим лендинг, оффер и рекламные кампании. Свободно 20 января в 11:00 — записать вас?',
      usage: { inputTokens: 1120, outputTokens: 190 },
    },
    {
      role: 'user',
      content: 'Да, давайте на 20 января в 11:00. Телеграм @anna_smirnova.',
    },
    {
      role: 'assistant',
      content:
        'Записала вас на 20 января в 11:00. Пришлю ссылку на видеозвонок и список материалов для подготовки.',
      usage: { inputTokens: 980, outputTokens: 160 },
    },
  ],
  igor: [
    {
      role: 'user',
      content:
        'У нас школа английского, 4000 учеников. Хотим масштабировать рекламу. Сколько стоит аудит?',
    },
    {
      role: 'assistant',
      content:
        'Аудит воронки стоит 30 000 ₽ и занимает 30 минут на созвоне. Свободно 19 января в 15:00. Записать?',
      usage: { inputTokens: 640, outputTokens: 150 },
    },
    {
      role: 'user',
      content: 'Пока изучаю варианты, вернусь после праздников.',
    },
  ],
  maria: [
    {
      role: 'user',
      content:
        'Нужен нестандартный формат: работа по NDA и индивидуальное сопровождение. Обсуждаете такое?',
    },
    {
      role: 'assistant',
      content:
        'Да, такие запросы передаём менеджеру. Уточните, пожалуйста, удобный способ связи и компанию.',
      usage: { inputTokens: 720, outputTokens: 130 },
    },
    {
      role: 'user',
      content: 'Мария, maria.kozlova@example.com, студия Conran. Лучше почта.',
    },
  ],
  dmitry: [
    {
      role: 'user',
      content:
        'Хочу аудит и запуск рекламы. Работаю в нише онлайн-образования, есть кейсы.',
    },
    {
      role: 'assistant',
      content:
        'Отличный запрос. Свободно завтра в 10:00 — обсудим воронку и бюджет. Записать вас?',
      usage: { inputTokens: 690, outputTokens: 145 },
    },
    {
      role: 'user',
      content: 'Да, завтра в 10:00 подходит. Телеграм @dmitry_petrov.',
    },
  ],
  olga: [
    {
      role: 'user',
      content:
        'Здравствуйте! Работаете с детскими онлайн-курсами? Интересует стоимость и сроки.',
    },
    {
      role: 'assistant',
      content:
        'Здравствуйте! Да, работаем. Аудит воронки — 30 000 ₽, 30 минут созвона. Подскажите удобное время.',
      usage: { inputTokens: 520, outputTokens: 120 },
    },
  ],
  sergey: [
    {
      role: 'user',
      content:
        'Ищу подрядчика по продвижению курса по финансовой грамотности. Какие условия?',
    },
    {
      role: 'assistant',
      content:
        'Собираем аудит воронки и запуск рекламы под задачу. Могу предложить разбор на видеозвонке, свободно 21 января в 12:00.',
      usage: { inputTokens: 610, outputTokens: 135 },
    },
    {
      role: 'user',
      content: 'Пока сравниваю несколько вариантов, спасибо.',
    },
  ],
  ekaterina: [
    {
      role: 'user',
      content:
        'Хочу разбор воронки. Лендинг готов, реклама в Telegram и Директе уже запущена.',
    },
    {
      role: 'assistant',
      content:
        'Записала вас на 18 января в 15:00. Пришлите, пожалуйста, ссылку на лендинг и доступы к кабинетам.',
      usage: { inputTokens: 830, outputTokens: 170 },
    },
    {
      role: 'user',
      content: 'Ссылку и показатели пришлю на почту до звонка.',
    },
  ],
  natalia: [
    {
      role: 'user',
      content:
        'Запускаю авторский курс по фотографии. Нужен прогрев, но пока не понимаю, с чего начать.',
    },
    {
      role: 'assistant',
      content:
        'Начнём с упаковки предложения и аудитории. Расскажите, есть ли уже готовый лендинг?',
      usage: { inputTokens: 560, outputTokens: 110 },
    },
  ],
  victoria: [
    {
      role: 'user',
      content:
        'Нужен полный запуск: оффер, реклама, аналитика. Сколько времени займёт?',
    },
    {
      role: 'assistant',
      content:
        'Обычно 3–4 недели. Запишу вас на разбор в 14:00, после него подготовим план и смету.',
      usage: { inputTokens: 750, outputTokens: 150 },
    },
    {
      role: 'user',
      content: 'Отлично, договорились. WhatsApp +79996660005.',
    },
  ],
  tatyana: [
    {
      role: 'user',
      content:
        'У меня школа рисования для взрослых. Заявки есть, но цена выросла. Что можно сделать?',
    },
    {
      role: 'assistant',
      content:
        'Похоже на проблему с оффером и прогревом. Свободно 22 января в 11:00 — разберём воронку и стоимость заявки. Записать?',
      usage: { inputTokens: 600, outputTokens: 135 },
    },
  ],
  maxim: [
    {
      role: 'user',
      content:
        'Школа английского для айтишников. Хотим проверить воронку перед масштабированием рекламы.',
    },
    {
      role: 'assistant',
      content:
        'Давайте разберём на видеозвонке. Есть слот завтра в 12:00 — 30 минут, обсудим лендинг и текущие кампании. Записать вас?',
      usage: { inputTokens: 540, outputTokens: 125 },
    },
    {
      role: 'user',
      content: 'Да, завтра в 12:00 удобно. Телефон +79994440006.',
    },
    {
      role: 'assistant',
      content:
        'Записал на завтра в 12:00. Ссылка на видеозвонок придёт перед встречей.',
      usage: { inputTokens: 420, outputTokens: 95 },
    },
  ],
  irina: [
    {
      role: 'user',
      content:
        'Я нутрициолог, продаю сопровождение из Instagram. Поможете упаковать предложение?',
    },
    {
      role: 'assistant',
      content:
        'Да, начнём с аудитории и прогрева. Расскажите, сколько подписчиков и какая средняя цена сопровождения?',
      usage: { inputTokens: 510, outputTokens: 105 },
    },
  ],
  sofia: [
    {
      role: 'user',
      content: 'Хочу индивидуальные условия и NDA. Можете передать менеджеру?',
    },
    {
      role: 'assistant',
      content:
        'Конечно. Уточните, пожалуйста, удобный канал связи и ссылку на портфолио — передам менеджеру.',
      usage: { inputTokens: 470, outputTokens: 100 },
    },
    {
      role: 'user',
      content: 'WhatsApp +79997770007, портфолио пришлю в чат.',
    },
  ],
  nikolay: [
    {
      role: 'user',
      content:
        'Запускаем курсы Python для аналитиков. Нужен разбор воронки и план на квартал.',
    },
    {
      role: 'assistant',
      content:
        'Могу поставить разбор на 21 января в 16:00. Обсудим оффер, каналы и план запуска. Записать?',
      usage: { inputTokens: 530, outputTokens: 110 },
    },
    {
      role: 'user',
      content: 'Да, 21 января в 16:00. Telegram @nikolay_fomin.',
    },
    {
      role: 'assistant',
      content:
        'Записал. Пришлите, пожалуйста, ссылку на лендинг и текущие показатели до встречи.',
      usage: { inputTokens: 390, outputTokens: 90 },
    },
  ],
  lilia: [
    {
      role: 'user',
      content:
        'Школа программирования для детей. Нужен аудит и запуск рекламы, бюджет есть.',
    },
    {
      role: 'assistant',
      content:
        'Отлично. На разборе посмотрим текущую воронку и предложим план запуска. Свободно завтра в 14:00. Записать?',
      usage: { inputTokens: 480, outputTokens: 105 },
    },
    {
      role: 'user',
      content: 'Да, давайте. WhatsApp +79998880008.',
    },
  ],
  vera: [
    {
      role: 'user',
      content:
        'У меня небольшой авторский курс по финансам, 300 человек в базе. Есть смысл в аудите?',
    },
    {
      role: 'assistant',
      content:
        'Смысл есть: аудит покажет, где теряются заявки и какой канал даст рост. Свободно 23 января в 10:00 — обсудим. Записать?',
      usage: { inputTokens: 520, outputTokens: 115 },
    },
  ],
  daria: [
    {
      role: 'user',
      content:
        'Школа вокала, запускаем поток в феврале. Нужен прогрев и записи на пробные занятия.',
    },
    {
      role: 'assistant',
      content:
        'Поможем: сначала упаковка оффера, затем прогрев и запись. Свободно 24 января в 13:00. Записать вас?',
      usage: { inputTokens: 550, outputTokens: 120 },
    },
    {
      role: 'user',
      content: 'Да, 24 января в 13:00. Telegram @daria_efimova.',
    },
  ],
}

const events: Record<
  string,
  {
    type: LeadEventType
    actor: LeadEventActor
    after: number
    data?: Record<string, unknown>
  }[]
> = {
  anna: [
    { type: 'contact_collected', actor: 'agent', after: 2 * MINUTE },
    { type: 'qualified', actor: 'agent', after: 6 * MINUTE },
    {
      type: 'slot_offered',
      actor: 'agent',
      after: 7 * MINUTE,
      data: { slot: '2026-01-20T11:00' },
    },
    {
      type: 'booked',
      actor: 'agent',
      after: 9 * MINUTE,
      data: { slot: '2026-01-20T11:00' },
    },
    { type: 'summary', actor: 'agent', after: 10 * MINUTE },
  ],
  igor: [
    { type: 'contact_collected', actor: 'agent', after: 3 * MINUTE },
    { type: 'qualified', actor: 'agent', after: 8 * MINUTE },
    { type: 'slot_offered', actor: 'agent', after: 9 * MINUTE },
  ],
  maria: [
    { type: 'contact_collected', actor: 'agent', after: 3 * MINUTE },
    {
      type: 'handoff',
      actor: 'agent',
      after: 5 * MINUTE,
      data: { reason: 'custom terms' },
    },
    {
      type: 'note',
      actor: 'manager',
      after: 1 * HOUR,
      data: { text: 'Связаться по почте, обсудить NDA.' },
    },
  ],
  dmitry: [
    { type: 'contact_collected', actor: 'agent', after: 2 * MINUTE },
    { type: 'qualified', actor: 'agent', after: 4 * MINUTE },
    { type: 'booked', actor: 'agent', after: 6 * MINUTE },
    {
      type: 'status_changed',
      actor: 'manager',
      after: 6 * DAY,
      data: { from: 'booked', to: 'won' },
    },
  ],
  olga: [{ type: 'summary', actor: 'agent', after: 2 * MINUTE }],
  sergey: [
    { type: 'contact_collected', actor: 'agent', after: 4 * MINUTE },
    { type: 'slot_offered', actor: 'agent', after: 5 * MINUTE },
  ],
  ekaterina: [
    { type: 'qualified', actor: 'agent', after: 3 * MINUTE },
    { type: 'booked', actor: 'agent', after: 5 * MINUTE },
  ],
  alexey: [
    {
      type: 'status_changed',
      actor: 'manager',
      after: 2 * DAY,
      data: { from: 'qualifying', to: 'lost' },
    },
    {
      type: 'note',
      actor: 'manager',
      after: 2 * DAY + HOUR,
      data: { text: 'Вернуться к разговору весной.' },
    },
  ],
  natalia: [{ type: 'summary', actor: 'agent', after: 3 * MINUTE }],
  pavel: [
    { type: 'contact_collected', actor: 'agent', after: 3 * MINUTE },
    { type: 'qualified', actor: 'agent', after: 7 * MINUTE },
  ],
  victoria: [
    { type: 'qualified', actor: 'agent', after: 4 * MINUTE },
    { type: 'booked', actor: 'agent', after: 6 * MINUTE },
    {
      type: 'status_changed',
      actor: 'manager',
      after: 8 * DAY,
      data: { from: 'booked', to: 'won' },
    },
  ],
  roman: [{ type: 'summary', actor: 'agent', after: 1 * MINUTE }],
  tatyana: [
    { type: 'contact_collected', actor: 'agent', after: 2 * MINUTE },
    { type: 'qualified', actor: 'agent', after: 5 * MINUTE },
    { type: 'slot_offered', actor: 'agent', after: 6 * MINUTE },
  ],
  maxim: [
    { type: 'contact_collected', actor: 'agent', after: 2 * MINUTE },
    { type: 'qualified', actor: 'agent', after: 4 * MINUTE },
    {
      type: 'slot_offered',
      actor: 'agent',
      after: 5 * MINUTE,
      data: { slot: '2026-01-22T12:00' },
    },
    {
      type: 'booked',
      actor: 'agent',
      after: 6 * MINUTE,
      data: { slot: '2026-01-22T12:00' },
    },
  ],
  irina: [{ type: 'summary', actor: 'agent', after: 2 * MINUTE }],
  sofia: [
    { type: 'contact_collected', actor: 'agent', after: 3 * MINUTE },
    {
      type: 'handoff',
      actor: 'agent',
      after: 4 * MINUTE,
      data: { reason: 'individual terms' },
    },
    {
      type: 'note',
      actor: 'manager',
      after: 1 * HOUR,
      data: { text: 'Связаться в WhatsApp, обсудить NDA.' },
    },
  ],
  nikolay: [
    { type: 'contact_collected', actor: 'agent', after: 2 * MINUTE },
    { type: 'qualified', actor: 'agent', after: 4 * MINUTE },
    {
      type: 'slot_offered',
      actor: 'agent',
      after: 5 * MINUTE,
      data: { slot: '2026-01-21T16:00' },
    },
    {
      type: 'booked',
      actor: 'agent',
      after: 7 * MINUTE,
      data: { slot: '2026-01-21T16:00' },
    },
  ],
  lilia: [
    { type: 'qualified', actor: 'agent', after: 4 * MINUTE },
    { type: 'booked', actor: 'agent', after: 6 * MINUTE },
    {
      type: 'status_changed',
      actor: 'manager',
      after: 9 * DAY,
      data: { from: 'booked', to: 'won' },
    },
  ],
  vera: [{ type: 'summary', actor: 'agent', after: 2 * MINUTE }],
  daria: [
    { type: 'qualified', actor: 'agent', after: 3 * MINUTE },
    {
      type: 'slot_offered',
      actor: 'agent',
      after: 4 * MINUTE,
      data: { slot: '2026-01-24T13:00' },
    },
    {
      type: 'booked',
      actor: 'agent',
      after: 6 * MINUTE,
      data: { slot: '2026-01-24T13:00' },
    },
  ],
  stanislav: [
    {
      type: 'status_changed',
      actor: 'manager',
      after: 3 * DAY,
      data: { from: 'qualifying', to: 'lost' },
    },
  ],
}

const bookings: {
  key: string
  leadKey: string
  startsAt: Date
  minutes: number
  status: BookingStatus
  notes: string
}[] = [
  {
    key: 'anna',
    leadKey: 'anna',
    startsAt: atDay(2, 11),
    minutes: 30,
    status: 'scheduled',
    notes: 'Аудит воронки, подготовить лендинг.',
  },
  {
    key: 'ekaterina',
    leadKey: 'ekaterina',
    startsAt: atDay(1, 15),
    minutes: 30,
    status: 'scheduled',
    notes: 'Разбор воронки, доступы к кабинетам.',
  },
  {
    key: 'maxim',
    leadKey: 'maxim',
    startsAt: atDay(1, 12),
    minutes: 30,
    status: 'scheduled',
    notes: 'Аудит воронки, текущие рекламные кампании.',
  },
  {
    key: 'nikolay',
    leadKey: 'nikolay',
    startsAt: atDay(3, 16),
    minutes: 30,
    status: 'scheduled',
    notes: 'План запуска курсов Python на квартал.',
  },
  {
    key: 'daria',
    leadKey: 'daria',
    startsAt: atDay(4, 13),
    minutes: 30,
    status: 'scheduled',
    notes: 'Прогрев потока школы вокала.',
  },
  {
    key: 'dmitry',
    leadKey: 'dmitry',
    startsAt: atDay(-9, 10),
    minutes: 30,
    status: 'completed',
    notes: 'Аудит проведён, клиент купил запуск.',
  },
  {
    key: 'victoria',
    leadKey: 'victoria',
    startsAt: atDay(-11, 14),
    minutes: 30,
    status: 'completed',
    notes: 'Согласовали полный запуск.',
  },
  {
    key: 'lilia',
    leadKey: 'lilia',
    startsAt: atDay(-14, 14),
    minutes: 30,
    status: 'completed',
    notes: 'Аудит и запуск согласованы, первые заявки пришли.',
  },
]

export async function seedPrimeGuestDemo(
  database: Knex,
  { reset = true }: { reset?: boolean } = {},
): Promise<void> {
  db = database
  if (reset) {
    await resetDemoData()
  }

  const demoUserId = await ensureDemoUser()
  const profile = await upsertBusinessProfileRecord(db, {
    name: DEMO_NAME,
    timezone: 'Europe/Moscow',
    content: [
      'Студия Prime Guest помогает экспертам и онлайн-школам запускать продажи.',
      'Услуги: аудит воронки (30 000 ₽), упаковка предложения, запуск рекламы.',
      'Видеозвонок длится 30 минут. Работаем с понедельника по субботу, 10:00–19:00 МСК.',
    ].join(' '),
    data: {
      services: ['audit', 'offer', 'ads'],
      callDurationMinutes: 30,
      workingHours: { from: '10:00', to: '19:00', timezone: 'Europe/Moscow' },
    },
  })

  for (const lead of leads.filter((item) => item.dialogue)) {
    const dialogueId = `${DEMO_ID_PREFIX}dialogue-${lead.key}`
    await insertIfMissing('ChatDialogue', {
      id: dialogueId,
      channel: 'chat',
      requestId: 'prime-guest-demo',
      userId: demoUserId,
      createdAt: timestamp(db, lead.createdAt),
    })

    const messages = dialogues[lead.key] ?? []
    for (const [index, message] of messages.entries()) {
      const id = `${DEMO_ID_PREFIX}msg-${lead.key}-${index}`
      if (await hasRow('ChatMessage', { chatDialogueId: dialogueId, id })) {
        continue
      }
      const createdAt = new Date(
        lead.createdAt.getTime() + (index * 2 + 1) * MINUTE,
      )
      const payload = {
        id,
        userId: message.role === 'user' ? null : demoUserId,
        role: message.role,
        content: message.content,
        createdAt: createdAt.toISOString(),
        success: true,
        ...(message.usage ? { usage: message.usage } : {}),
        ...(message.role === 'assistant' ? { pageUrl: '/' } : {}),
      }
      await db('ChatMessage').insert({
        chatDialogueId: dialogueId,
        userId: message.role === 'user' ? null : demoUserId,
        id,
        role: message.role,
        indexed: 1,
        payload: JSON.stringify(payload),
      })
    }
  }

  let inserted = 0
  for (const lead of leads) {
    const id = `${DEMO_ID_PREFIX}lead-${lead.key}`
    const dialogueId = lead.dialogue
      ? `${DEMO_ID_PREFIX}dialogue-${lead.key}`
      : null
    const lastEvent = lead.createdAt.getTime() + 10 * MINUTE

    const created = await insertIfMissing('Lead', {
      id,
      businessProfileId: profile.id,
      dialogueId,
      name: lead.name,
      contactType: lead.contactType,
      contactValue: lead.contactValue,
      source: lead.source,
      status: lead.status,
      score: lead.score,
      summary: lead.summary,
      assignedToId: lead.assigned ? demoUserId : null,
      createdAt: timestamp(db, lead.createdAt),
      updatedAt: timestamp(db, lead.createdAt),
      lastEventAt: timestamp(db, new Date(lastEvent)),
    })
    if (!created) {
      continue
    }
    inserted += 1

    const eventId = (index: number) =>
      `${DEMO_ID_PREFIX}event-${lead.key}-${index}`
    await db('LeadEvent').insert({
      id: eventId(0),
      leadId: id,
      type: 'created',
      actor: 'agent',
      actorId: demoUserId,
      data: encodeJson({ status: 'new' }),
      createdAt: timestamp(db, lead.createdAt),
    })
    for (const [index, event] of (events[lead.key] ?? []).entries()) {
      await db('LeadEvent').insert({
        id: eventId(index + 1),
        leadId: id,
        type: event.type,
        actor: event.actor,
        actorId: demoUserId,
        data: encodeJson(event.data ?? {}),
        createdAt: timestamp(
          db,
          new Date(lead.createdAt.getTime() + event.after),
        ),
      })
    }
  }

  for (const booking of bookings) {
    await insertIfMissing('Booking', {
      id: `${DEMO_ID_PREFIX}booking-${booking.key}`,
      leadId: `${DEMO_ID_PREFIX}lead-${booking.leadKey}`,
      startsAt: timestamp(db, booking.startsAt),
      endsAt: timestamp(
        db,
        new Date(booking.startsAt.getTime() + booking.minutes * MINUTE),
      ),
      status: booking.status,
      notes: booking.notes,
      createdAt: timestamp(db, new Date(booking.startsAt.getTime() - 2 * DAY)),
      updatedAt: timestamp(db, booking.startsAt),
    })
  }

  const team = [
    {
      id: `${DEMO_ID_PREFIX}manager-alina`,
      username: 'alina',
      fullname: 'Алина Громова',
      email: 'alina@prime-guest.local',
      intro: 'Менеджер по продажам, ведёт тёплые лиды и записи на разбор.',
    },
    {
      id: `${DEMO_ID_PREFIX}manager-ivan`,
      username: 'ivan',
      fullname: 'Иван Мельников',
      email: 'ivan@prime-guest.local',
      intro: 'Аккаунт-менеджер онлайн-школ, отвечает за повторные запуски.',
    },
    {
      id: `${DEMO_ID_PREFIX}agent`,
      username: 'prime-guest-agent',
      fullname: 'Prime Guest Agent',
      email: null,
      intro: 'ИИ-ассистент: квалифицирует обращения и бронирует слоты.',
    },
  ]
  const teamPassword = await bcrypt.hash(demoPassword(), 10)
  for (const member of team) {
    await insertIfMissing('User', {
      id: member.id,
      username: member.username,
      email: member.email,
      password: member.id === `${DEMO_ID_PREFIX}agent` ? null : teamPassword,
      fullname: member.fullname,
      intro: member.intro,
      status: 'active',
      sudo: false,
      isAiAgent: member.id === `${DEMO_ID_PREFIX}agent`,
    })
  }

  const accessCodeHash = await bcrypt.hash('demo-call', 10)
  const rooms = [
    {
      id: `${DEMO_ID_PREFIX}room-audit`,
      title: 'Разбор воронки — Анна Смирнова',
      closed: false,
      authenticatedOnly: false,
      accessCodeHash,
    },
    {
      id: `${DEMO_ID_PREFIX}room-english`,
      title: 'Школа английского — Игорь Лебедев',
      closed: false,
      authenticatedOnly: false,
      accessCodeHash: null,
    },
    {
      id: `${DEMO_ID_PREFIX}room-archive`,
      title: 'Запуск рекламы — Дмитрий Петров',
      closed: true,
      authenticatedOnly: false,
      accessCodeHash: null,
    },
  ]
  for (const room of rooms) {
    await insertIfMissing('CallRoom', {
      id: room.id,
      title: room.title,
      createdById: demoUserId,
      authenticatedOnly: room.authenticatedOnly,
      accessCodeHash: room.accessCodeHash,
      closed: room.closed,
      version: 1,
    })
  }

  const sessions = [
    {
      id: 'audit-anna',
      room: 'room-audit',
      name: 'Анна Смирнова',
      start: ago(2 * DAY),
      minutes: 31,
    },
    {
      id: 'audit-manager',
      room: 'room-audit',
      name: 'Алина Громова',
      start: ago(2 * DAY),
      minutes: 31,
    },
    {
      id: 'english-igor',
      room: 'room-english',
      name: 'Игорь Лебедев',
      start: ago(5 * HOUR),
      minutes: 18,
    },
    {
      id: 'english-manager',
      room: 'room-english',
      name: 'Иван Мельников',
      start: ago(5 * HOUR),
      minutes: 18,
    },
    {
      id: 'archive-dmitry',
      room: 'room-archive',
      name: 'Дмитрий Петров',
      start: ago(9 * DAY),
      minutes: 27,
    },
    {
      id: 'archive-manager',
      room: 'room-archive',
      name: 'Алина Громова',
      start: ago(9 * DAY),
      minutes: 27,
    },
  ]
  for (const session of sessions) {
    await insertIfMissing('CallSession', {
      id: `${DEMO_ID_PREFIX}session-${session.id}`,
      roomId: `${DEMO_ID_PREFIX}${session.room}`,
      userId: null,
      participantName: session.name,
      connectedAt: timestamp(db, session.start),
      disconnectedAt: timestamp(
        db,
        new Date(session.start.getTime() + session.minutes * MINUTE),
      ),
    })
  }

  const errors = [
    {
      url: '/demo/pricing?ref=ads',
      code: 404,
      count: 7,
      status: 'Review',
      at: ago(40 * MINUTE),
    },
    {
      url: '/demo/blog/funnel-audit',
      code: 500,
      count: 2,
      status: 'Review',
      at: ago(3 * HOUR),
    },
    {
      url: '/demo/calls/archive-room',
      code: 404,
      count: 3,
      status: 'Resolved',
      at: ago(2 * DAY),
    },
    {
      url: '/demo/landing/old-campaign',
      code: 410,
      count: 11,
      status: 'Resolved',
      at: ago(6 * DAY),
    },
  ]
  for (const error of errors) {
    if (await db('PageError').where({ url: error.url }).first('url')) {
      continue
    }
    await db('PageError').insert({
      url: error.url,
      lastOccurredAt: timestamp(db, error.at),
      statusCode: error.code,
      count: error.count,
      status: error.status,
    })
  }

  const counts = {
    leads: (await db('Lead').count<{ count: string }[]>({ count: '*' }))[0]
      ?.count,
    bookings: (
      await db('Booking').count<{ count: string }[]>({ count: '*' })
    )[0]?.count,
    dialogues: (
      await db('ChatDialogue').count<{ count: string }[]>({ count: '*' })
    )[0]?.count,
  }

  process.stdout.write(
    `Prime Guest demo: добавлено ${inserted} лидов. Всего: лидов ${counts.leads}, записей ${counts.bookings}, диалогов ${counts.dialogues}.\n`,
  )
}
