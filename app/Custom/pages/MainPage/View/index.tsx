import { useCallback } from 'react'
import type * as React from 'react'
import { Link } from 'react-router'
import {
  ArrowRight,
  CalendarCheck,
  ClipboardCheck,
  Clock3,
  MessageSquareText,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { useChatContext } from 'app/Custom/components/Chat/ChatWidget/context'
import { MainPageViewStyled } from './styles'

const steps = [
  {
    icon: MessageSquareText,
    title: 'Отвечает по вашему профилю',
    text: 'Услуги, цены, правила и тон общения задаются в BusinessProfile — без выдуманных фактов.',
  },
  {
    icon: ClipboardCheck,
    title: 'Квалифицирует и собирает контакт',
    text: 'Ведёт по скрипту, фиксирует задачу, бюджет и удобный канал связи.',
  },
  {
    icon: CalendarCheck,
    title: 'Бронирует видеозвонок',
    text: 'Проверяет свободные слоты, создаёт запись и ссылку на звонок. Повторный вызов не создаёт дубль.',
  },
  {
    icon: Sparkles,
    title: 'Оставляет саммари в CRM',
    text: 'Менеджер получает лид, историю диалога и готовый контекст для звонка.',
  },
]

const proof = [
  {
    value: '24/7',
    label: 'первый ответ без ожидания',
    text: 'Агент не спит и не теряет обращения в нерабочие часы.',
  },
  {
    value: '0',
    label: 'переключений на человека',
    text: 'Запись и квалификация закрываются в одном диалоге.',
  },
  {
    value: '3 мин',
    label: 'целевой путь до брони',
    text: 'Обращение превращается в слот, а не в «мы вам перезвоним».',
  },
]

export const MainPageView: React.FC = () => {
  const chat = useChatContext()
  const openChat = useCallback(() => chat.setIsOpen(true), [chat])

  return (
    <MainPageViewStyled>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">
            <Sparkles size={16} aria-hidden="true" /> AI-администратор
            фронт-офиса
          </p>
          <h1 id="hero-title">
            Закрывает заявку,
            <br />а не пересылает её менеджеру
          </h1>
          <p className="lead">
            Prime Guest отвечает на вопросы, квалифицирует лида, бронирует
            видеозвонок и оставляет в CRM готовое саммари. Один диалог — один
            результат.
          </p>
          <div className="actions">
            <button type="button" className="primary" onClick={openChat}>
              Поговорить с агентом <ArrowRight size={18} aria-hidden="true" />
            </button>
            <Link className="secondary" to="/admin-panel/leads">
              Открыть демо-админку
            </Link>
          </div>
          <p className="hint">
            Демо-доступ выдаётся вместе с проектом: логин и пароль описаны в
            README, раздел «Демо Prime Guest».
          </p>
        </div>

        <div className="dialogue" aria-label="Пример диалога с агентом">
          <div className="dialogue-head">
            <span className="dot" />
            <span>Prime Guest</span>
            <span className="status">онлайн</span>
          </div>
          <div className="bubble visitor">
            Нужен аудит воронки перед запуском курса. Сколько это стоит?
          </div>
          <div className="bubble agent">
            Аудит — 30 000 ₽, включает разбор воронки и план запуска. На какой
            срок планируете старт?
          </div>
          <div className="bubble visitor">В январе. Давайте созвонимся.</div>
          <div className="bubble agent">
            Свободно завтра в 10:00 и 15:00. Куда прислать ссылку на звонок?
          </div>
          <div className="booking">
            <CalendarCheck size={18} aria-hidden="true" />
            <div>
              <strong>Запись создана</strong>
              <span>завтра, 10:00 · 30 минут · ссылка в Telegram</span>
            </div>
          </div>
        </div>
      </section>

      <section className="proof" aria-label="Ключевые свойства">
        {proof.map((item) => (
          <article key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
            <p>{item.text}</p>
          </article>
        ))}
      </section>

      <section className="flow" aria-labelledby="flow-title">
        <div className="section-head">
          <p className="eyebrow">Как это работает</p>
          <h2 id="flow-title">От вопроса до звонка — четыре шага</h2>
          <p>
            Агент работает не как чат-бот с ответами, а как сотрудник с
            процессом и инструментами.
          </p>
        </div>
        <ol>
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <li key={step.title}>
                <span className="number">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <Icon size={22} aria-hidden="true" />
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            )
          })}
        </ol>
      </section>

      <section className="trust" aria-labelledby="trust-title">
        <div className="section-head">
          <p className="eyebrow">Почему это выдерживает пилот</p>
          <h2 id="trust-title">Не демо-скрипт, а рабочая система</h2>
        </div>
        <div className="trust-grid">
          <article>
            <ShieldCheck size={24} aria-hidden="true" />
            <h3>Данные под контролем</h3>
            <p>
              Свой контур развёртывания, минимизация логов и доступ к лидам
              только у администраторов.
            </p>
          </article>
          <article>
            <Clock3 size={24} aria-hidden="true" />
            <h3>Метрики из событий</h3>
            <p>
              Конверсия, автономность, время до записи и стоимость диалога
              считаются по фактическим событиям воронки.
            </p>
          </article>
          <article>
            <ClipboardCheck size={24} aria-hidden="true" />
            <h3>Повторяемый запуск</h3>
            <p>
              Демо-тенант поднимается одной командой: миграции, данные,
              администратор и приложение.
            </p>
          </article>
        </div>
      </section>

      <section className="cta" aria-labelledby="cta-title">
        <div>
          <p className="eyebrow">Живое демо</p>
          <h2 id="cta-title">Покажем сценарий целиком</h2>
          <p>
            Обращение в чате, квалификация, запись на звонок и карточка лида в
            админке — без ручных переносов данных.
          </p>
        </div>
        <div className="actions">
          <button type="button" className="primary light" onClick={openChat}>
            Открыть чат <ArrowRight size={18} aria-hidden="true" />
          </button>
          <Link className="secondary light" to="/admin-panel">
            Посмотреть админку
          </Link>
        </div>
      </section>
    </MainPageViewStyled>
  )
}
