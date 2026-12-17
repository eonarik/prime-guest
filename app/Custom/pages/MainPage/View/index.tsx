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
import { Eyebrow } from 'app/Custom/ui/atoms/Eyebrow'
import { FeatureCard } from 'app/Custom/ui/molecules/FeatureCard'
import { SectionHeader } from 'app/Custom/ui/molecules/SectionHeader'
import { StatCard } from 'app/Custom/ui/molecules/StatCard'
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
] as const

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
] as const

const stepTones = ['emerald', 'amber', 'blue', 'violet'] as const
const proofTones = ['slate', 'emerald', 'amber'] as const
const trustTones = ['emerald', 'amber', 'violet'] as const

export const MainPageView: React.FC = () => {
  const chat = useChatContext()
  const openChat = useCallback(() => chat.setIsOpen(true), [chat])

  return (
    <MainPageViewStyled>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <Eyebrow icon={Sparkles} tone="light">
            AI-администратор фронт-офиса
          </Eyebrow>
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
        {proof.map((item, index) => (
          <StatCard
            key={item.label}
            value={item.value}
            label={item.label}
            description={item.text}
            tone={proofTones[index]}
          />
        ))}
      </section>

      <section className="flow" aria-labelledby="flow-title">
        <SectionHeader
          eyebrow="Как это работает"
          id="flow-title"
          title="От вопроса до звонка — четыре шага"
          description="Агент работает не как чат-бот с ответами, а как сотрудник с процессом и инструментами."
        />
        <ol>
          {steps.map((step, index) => {
            return (
              <li key={step.title}>
                <FeatureCard
                  icon={step.icon}
                  title={step.title}
                  description={step.text}
                  badge={String(index + 1).padStart(2, '0')}
                  tone={stepTones[index]}
                  titleAs="h3"
                />
              </li>
            )
          })}
        </ol>
      </section>

      <section className="trust" aria-labelledby="trust-title">
        <SectionHeader
          eyebrow="Почему это выдерживает пилот"
          id="trust-title"
          title="Не демо-скрипт, а рабочая система"
        />
        <div className="trust-grid">
          <FeatureCard
            icon={ShieldCheck}
            title="Данные под контролем"
            description="Свой контур развёртывания, минимизация логов и доступ к лидам только у администраторов."
            tone={trustTones[0]}
            titleAs="h3"
          />
          <FeatureCard
            icon={Clock3}
            title="Метрики из событий"
            description="Конверсия, автономность, время до записи и стоимость диалога считаются по фактическим событиям воронки."
            tone={trustTones[1]}
            titleAs="h3"
          />
          <FeatureCard
            icon={ClipboardCheck}
            title="Повторяемый запуск"
            description="Демо-тенант поднимается одной командой: миграции, данные, администратор и приложение."
            tone={trustTones[2]}
            titleAs="h3"
          />
        </div>
      </section>

      <section className="cta" aria-labelledby="cta-title">
        <SectionHeader
          eyebrow="Живое демо"
          icon={Sparkles}
          id="cta-title"
          title="Покажем сценарий целиком"
          description="Обращение в чате, квалификация, запись на звонок и карточка лида в админке — без ручных переносов данных."
          tone="light"
        />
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
