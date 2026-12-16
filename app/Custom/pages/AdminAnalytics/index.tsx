import type React from 'react'
import { Link } from 'react-router'
import { useAppContext } from 'app/Custom/components/AppContext'
import { usePrimeGuestStatsQuery } from 'app/gql/generated'
import { LEAD_STATUS_LABELS, LEAD_STATUS_ORDER } from '../AdminLeads/statuses'
import { AdminAnalyticsStyled } from './styles'

function percent(rate: number): string {
  return `${Math.round(rate * 100)}%`
}

function duration(minutes: number | null | undefined): string {
  if (minutes === null || minutes === undefined) {
    return '—'
  }
  if (minutes < 60) {
    return `${Math.round(minutes)} мин`
  }
  return `${(minutes / 60).toFixed(1)} ч`
}

function cost(value: number | null | undefined): string {
  if (value === null || value === undefined) {
    return '—'
  }
  return value >= 0.01 ? `$${value.toFixed(2)}` : `$${value.toFixed(4)}`
}

const StatsView: React.FC = () => {
  const { data, loading, error } = usePrimeGuestStatsQuery({
    fetchPolicy: 'network-only',
  })

  if (loading) {
    return <p role="status">Загрузка метрик…</p>
  }
  if (error || !data) {
    return <p role="alert">Не удалось загрузить метрики</p>
  }

  const stats = data.primeGuestStats
  const counts = new Map(stats.byStatus.map((row) => [row.status, row.count]))

  const maxCount = Math.max(1, ...stats.byStatus.map((row) => row.count))

  return (
    <>
      <div className="cards">
        <div className="card" data-testid="stat-total">
          <strong>{stats.totalLeads}</strong>
          <span>Всего лидов</span>
        </div>
        <div className="card" data-testid="stat-conversion">
          <strong>{percent(stats.conversionRate)}</strong>
          <span>Конверсия в запись</span>
        </div>
        <div className="card" data-testid="stat-autonomy">
          <strong>{percent(stats.autonomyRate)}</strong>
          <span>Записей без менеджера</span>
        </div>
        <div className="card" data-testid="stat-time">
          <strong>{duration(stats.averageMinutesToBooking)}</strong>
          <span>Среднее время до записи</span>
        </div>
        <div className="card" data-testid="stat-first-response">
          <strong>{duration(stats.averageMinutesToFirstResponse)}</strong>
          <span>Среднее время первого ответа</span>
        </div>
        <div className="card" data-testid="stat-cost">
          <strong>{cost(stats.averageCostPerDialogueUsd)}</strong>
          <span>
            {stats.averageCostPerDialogueUsd === null
              ? 'Стоимость диалога (тариф не задан)'
              : 'Стоимость диалога'}
          </span>
        </div>
      </div>

      <h2>Воронка по статусам</h2>
      <div className="funnel" data-testid="funnel">
        {LEAD_STATUS_ORDER.map((status) => {
          const count = counts.get(status) ?? 0
          return (
            <div className="funnel-row" key={status}>
              <span>{LEAD_STATUS_LABELS[status]}</span>
              <span className="funnel-bar">
                <span style={{ width: `${(count / maxCount) * 100}%` }} />
              </span>
              <span className="funnel-count">{count}</span>
            </div>
          )
        })}
      </div>

      <h2>Записи</h2>
      <p>
        Запланировано: {stats.bookingsScheduled} · Завершено:{' '}
        {stats.bookingsCompleted} · Передано менеджеру: {stats.handoffs}
      </p>
      <p>
        Токенов израсходовано: {stats.totalTokens.toLocaleString('ru-RU')} ·
        Первых ответов измерено: {stats.firstResponseLeads}
      </p>
    </>
  )
}

export const AdminAnalyticsPage: React.FC = () => {
  const { user, userLoading = true } = useAppContext() ?? {}
  return (
    <AdminAnalyticsStyled>
      <h1 tabIndex={-1}>Аналитика</h1>
      {userLoading ? (
        <p role="status">Проверка доступа…</p>
      ) : user?.sudo === true ? (
        <>
          <nav aria-label="Навигация по админке">
            <Link to="/admin-panel">Админка</Link>
            <Link to="/admin-panel/leads">Лиды</Link>
          </nav>
          <StatsView />
        </>
      ) : (
        <p>
          Доступ разрешён только администраторам.{' '}
          {!user && <Link to="/signin">Войти</Link>}
        </p>
      )}
    </AdminAnalyticsStyled>
  )
}
