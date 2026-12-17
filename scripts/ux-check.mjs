/* eslint-disable no-undef -- браузерный код в колбэках Playwright */
import { existsSync } from 'node:fs'
import { chromium } from 'playwright'

const base = process.env.UX_BASE_URL ?? 'http://127.0.0.1:3101'
const username = process.env.UX_USER ?? 'demo'
const password = process.env.UX_PASSWORD ?? 'demo'

const res = await fetch(`${base}/api/graphql`, {
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify({
    query:
      'mutation($where:UserWhereUniqueInput!,$data:UserSigninDataInput!){response:signin(where:$where,data:$data){success token}}',
    variables: { where: { username }, data: { password } },
  }),
})
const { data } = await res.json()
if (!data?.response?.token)
  throw new Error('Не удалось войти демо-пользователем')

const systemChrome = '/usr/bin/google-chrome'
const browser = await chromium.launch({
  executablePath:
    process.env.CHROME_PATH ??
    (existsSync(systemChrome) ? systemChrome : undefined),
  args: ['--no-sandbox'],
})
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } })
await ctx.addInitScript(
  (t) => localStorage.setItem('token', t),
  data.response.token,
)
const errors = []

async function open(path) {
  const page = await ctx.newPage()
  page.on(
    'console',
    (m) => m.type() === 'error' && errors.push(`${path}: ${m.text()}`),
  )
  await page.goto(base + path, {
    waitUntil: 'domcontentloaded',
    timeout: 20000,
  })
  return page
}

const height = (page, selector) =>
  page
    .locator(selector)
    .first()
    .evaluate((el) => el.getBoundingClientRect().height)
    .catch(() => null)

const controlStyle = (page, selector) =>
  page
    .locator(selector)
    .first()
    .evaluate((el) => {
      const style = getComputedStyle(el)
      return {
        background: style.backgroundColor,
        border: style.borderTopWidth,
        radius: style.borderTopLeftRadius,
      }
    })
    .catch(() => null)

const navLabels = (page) =>
  page
    .locator('nav[aria-label="Разделы админки"] a')
    .allInnerTexts()
    .catch(() => [])

const out = {}
{
  const page = await open('/admin-panel/leads')
  await page
    .waitForSelector('[data-testid=leads-grid] a', { timeout: 15000 })
    .catch(() => {})
  const href = await page
    .locator('[data-testid=leads-grid] a')
    .first()
    .getAttribute('href')
    .catch(() => null)
  out.list = {
    h1: await page.locator('h1').first().innerText(),
    leadHref: href,
    total: await page
      .locator('[data-testid=leads-total]')
      .innerText()
      .catch(() => null),
    navHeight: await height(page, 'nav[aria-label="Разделы админки"] a'),
    navLabels: await navLabels(page),
  }
  await page.close()
  if (href) {
    const detail = await open(href)
    await detail
      .waitForFunction(
        () => document.querySelector('h1')?.textContent !== 'Карточка лида',
        { timeout: 10000 },
      )
      .catch(() => {})
    out.detail = {
      h1: await detail.locator('h1').first().innerText(),
      title: await detail.title(),
      note: await detail.getByText('Заметка').count(),
      history: await detail.getByText('История').count(),
      noteStyle: await controlStyle(detail, '[data-testid=lead-summary-input]'),
      selectStyle: await controlStyle(
        detail,
        '[data-testid=lead-status-select]',
      ),
    }
    await detail.close()
  }
}
{
  const page = await open('/admin-panel/leads?view=kanban')
  await page
    .waitForSelector('[data-testid=kanban-status-select]', { timeout: 15000 })
    .catch(() => {})
  out.kanban = {
    selects: await page.locator('[data-testid=kanban-status-select]').count(),
    selectHeight: await height(page, '[data-testid=kanban-status-select]'),
    selectAria: await page
      .locator('[data-testid=kanban-status-select]')
      .first()
      .getAttribute('aria-label')
      .catch(() => null),
  }
  await page.close()
}
{
  const page = await open('/admin-panel/leads?q=zzz-nothing')
  await page
    .waitForSelector('[data-testid=leads-empty-search]', { timeout: 15000 })
    .catch(() => {})
  out.search = {
    emptyText: await page
      .locator('[data-testid=leads-empty-search]')
      .innerText()
      .catch(() => null),
    inputHeight: await height(page, '.lead-search input'),
    inputStyle: await controlStyle(page, '.lead-search input'),
  }
  await page.close()
}
{
  const page = await open('/admin-panel/analytics')
  await page
    .waitForSelector('[data-testid=stat-conversion]', { timeout: 15000 })
    .catch(() => {})
  out.analytics = {
    conversion: await page
      .locator('[data-testid=stat-conversion] strong')
      .innerText()
      .catch(() => null),
    autonomy: await page
      .locator('[data-testid=stat-autonomy] strong')
      .innerText()
      .catch(() => null),
  }
  await page.close()
}
{
  const page = await open('/')
  out.landing = {
    h1: await page
      .locator('h1')
      .first()
      .innerText()
      .catch(() => null),
  }
  await page.close()
}
out.consoleErrors = errors

out.nav = {}
for (const path of [
  '/admin-panel',
  '/admin-panel/analytics',
  '/admin-panel/chat/dialogues',
]) {
  const page = await open(path)
  await page
    .waitForSelector('nav[aria-label="Разделы админки"]', { timeout: 15000 })
    .catch(() => {})
  out.nav[path] = await navLabels(page)
  await page.close()
}

const navSignature = (labels) => [...labels].sort().join('|')
const styled = (style) =>
  Boolean(style && style.background !== 'rgba(0, 0, 0, 0)')

const checks = [
  ['Список лидов открывается', out.list.h1 === 'Лиды'],
  [
    'Карточка лида показывает имя',
    Boolean(out.detail && out.detail.h1 !== 'Карточка лида'),
  ],
  [
    'Карточка: заметка и история',
    Boolean(out.detail && out.detail.note > 0 && out.detail.history > 0),
  ],
  ['Навигация админки >= 44px', (out.list.navHeight ?? 0) >= 44],
  ['Канбан: select статуса на карточке', out.kanban.selects > 0],
  [
    'Канбан: select >= 44px и подписан',
    (out.kanban.selectHeight ?? 0) >= 44 && Boolean(out.kanban.selectAria),
  ],
  [
    'Поиск: пустая выдача объясняет причину',
    Boolean(out.search.emptyText?.includes('ничего не найдено')),
  ],
  ['Поиск: поле >= 44px', (out.search.inputHeight ?? 0) >= 44],
  [
    'Навигация админки одинакова на всех страницах',
    navSignature(out.list.navLabels).length > 0 &&
      [
        '/admin-panel',
        '/admin-panel/analytics',
        '/admin-panel/chat/dialogues',
      ].every(
        (path) =>
          navSignature(out.nav[path]) === navSignature(out.list.navLabels),
      ),
  ],
  ['Поиск: поле с фоном и рамкой', styled(out.search.inputStyle)],
  [
    'Карточка: select и заметка стилизованы',
    styled(out.detail?.selectStyle) && styled(out.detail?.noteStyle),
  ],
  ['Консоль без ошибок', errors.length === 0],
]

console.log(JSON.stringify(out, null, 2))
for (const [name, ok] of checks) console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}`)
await browser.close()
process.exit(checks.every(([, ok]) => ok) ? 0 : 1)
