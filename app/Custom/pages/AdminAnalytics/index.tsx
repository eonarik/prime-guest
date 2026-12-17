import type React from 'react'
import { Link } from 'react-router'
import { signinLink } from 'app/Custom/components/Auth/helpers/signinLink'
import { useAppContext } from 'app/Custom/components/AppContext'
import { AdminNav } from 'app/Custom/ui/molecules/AdminNav'
import { usePrimeGuestStatsQuery } from 'app/gql/generated'
import { MetricCard } from 'app/Custom/ui/molecules/MetricCard'
import { LEAD_STATUS_LABELS, LEAD_STATUS_ORDER } from '../AdminLeads/statuses'
import { AdminAnalyticsStyled } from './styles'

function percent(rate: number, hasData = true): string {
  return hasData ? `${Math.round(rate * 100)}%` : '—'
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
  const noData = stats.totalLeads === 0
  const noDataHint = 'Нет данных: пока нет лидов'

  return (
    <>
      <div className="cards">
        <MetricCard
          testId="stat-total"
          value={stats.totalLeads}
          label="Всего лидов"
        />
        <MetricCard
          testId="stat-conversion"
          value={percent(stats.conversionRate, !noData)}
          label="Конверсия в запись"
          hint={noData ? noDataHint : undefined}
        />
        <MetricCard
          testId="stat-autonomy"
          value={percent(stats.autonomyRate, !noData)}
          label="Записей без менеджера"
          hint={noData ? noDataHint : undefined}
        />
        <MetricCard
          testId="stat-time"
          value={duration(stats.averageMinutesToBooking)}
          label="Среднее время до записи"
        />
        <MetricCard
          testId="stat-first-response"
          value={duration(stats.averageMinutesToFirstResponse)}
          label="Среднее время первого ответа"
        />
        <MetricCard
          testId="stat-cost"
          value={cost(stats.averageCostPerDialogueUsd)}
          label={
            stats.averageCostPerDialogueUsd === null
              ? 'Стоимость диалога (тариф не задан)'
              : 'Стоимость диалога'
          }
        />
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
          <AdminNav />
          <StatsView />
        </>
      ) : (
        <p>
          Доступ разрешён только администраторам.{' '}
          {!user && (
            <Link to={signinLink('/admin-panel/analytics')}>Войти</Link>
          )}
        </p>
      )}
    </AdminAnalyticsStyled>
  )
}
