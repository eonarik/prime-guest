import type React from 'react'
import { useCallback, useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { Button } from 'app/Custom/ui/atoms/Button'
import { Pagination } from 'app/Custom/ui/molecules/Pagination'
import { PillLink } from 'app/Custom/ui/atoms/PillLink'
import { SelectField } from 'app/Custom/ui/atoms/SelectField'
import { TextField } from 'app/Custom/ui/atoms/TextField'
import { EmptyState } from 'app/Custom/ui/molecules/EmptyState'
import { Field } from 'app/Custom/ui/molecules/Field'
import {
  LeadStatus,
  PrimeGuestSortOrder,
  usePrimeGuestBusinessProfilesQuery,
  usePrimeGuestLeadsCountQuery,
  usePrimeGuestLeadsQuery,
  usePrimeGuestManagersQuery,
} from 'app/gql/generated'
import {
  LEAD_STATUS_LABELS,
  LEAD_STATUS_ORDER,
  parseLeadStatus,
} from './statuses'

const PAGE_SIZE = 20

const dateFormat = new Intl.DateTimeFormat('ru-RU', {
  dateStyle: 'short',
  timeStyle: 'short',
})

function formatDate(value: string | null | undefined): string {
  if (!value) {
    return '—'
  }
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? value : dateFormat.format(date)
}

export const LeadList: React.FC = () => {
  const [params, setParams] = useSearchParams()
  const status = parseLeadStatus(params.get('status'))
  const search = params.get('q')?.trim() ?? ''
  const profileId = params.get('profile')?.trim() ?? ''
  const assigneeId = params.get('assignee')?.trim() ?? ''
  const [searchInput, setSearchInput] = useState(search)
  const parsedPage = Number(params.get('page'))
  const currentPage =
    Number.isSafeInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1

  useEffect(() => {
    setSearchInput(search)
  }, [search])

  const where = {
    ...(status ? { status } : {}),
    ...(search ? { search } : {}),
    ...(profileId ? { businessProfileId: profileId } : {}),
    ...(assigneeId ? { assignedToId: assigneeId } : {}),
  }

  const { data: profilesData } = usePrimeGuestBusinessProfilesQuery({
    fetchPolicy: 'network-only',
  })

  const { data: managersData } = usePrimeGuestManagersQuery({
    fetchPolicy: 'network-only',
  })

  const profiles = profilesData?.businessProfiles ?? []
  const managers = managersData?.users ?? []
  const hasFilters = Boolean(status || profileId || assigneeId)

  const { data, loading, error, refetch } = usePrimeGuestLeadsQuery({
    variables: {
      where,
      orderBy: { createdAt: PrimeGuestSortOrder.DESC },
      skip: (currentPage - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    },
    fetchPolicy: 'network-only',
  })

  const {
    data: countData,
    loading: countLoading,
    refetch: refetchCount,
  } = usePrimeGuestLeadsCountQuery({
    variables: { where },
    fetchPolicy: 'network-only',
  })

  const leads = data?.leads ?? []
  const total = countData?.leadsCount ?? 0
  const totalPages = Math.ceil(total / PAGE_SIZE)

  const refresh = useCallback(() => {
    void Promise.all([refetch(), refetchCount()]).catch(() => undefined)
  }, [refetch, refetchCount])

  const statusLink = useCallback(
    (value: LeadStatus | null) => {
      const next = new URLSearchParams()
      if (value) {
        next.set('status', value)
      }
      if (search) {
        next.set('q', search)
      }
      if (profileId) {
        next.set('profile', profileId)
      }
      if (assigneeId) {
        next.set('assignee', assigneeId)
      }
      const query = next.toString()
      return `/admin-panel/leads${query ? `?${query}` : ''}`
    },
    [assigneeId, profileId, search],
  )

  const applyFilter = useCallback(
    (key: 'profile' | 'assignee', value: string) => {
      const next = new URLSearchParams(params)
      if (value) {
        next.set(key, value)
      } else {
        next.delete(key)
      }
      next.delete('page')
      setParams(next)
    },
    [params, setParams],
  )

  const onProfileFilterChange = useCallback(
    (event: React.ChangeEvent<HTMLSelectElement>) => {
      applyFilter('profile', event.target.value)
    },
    [applyFilter],
  )

  const onAssigneeFilterChange = useCallback(
    (event: React.ChangeEvent<HTMLSelectElement>) => {
      applyFilter('assignee', event.target.value)
    },
    [applyFilter],
  )

  const clearSearchLink = useCallback(() => {
    const next = new URLSearchParams(params)
    next.delete('q')
    next.delete('page')
    const query = next.toString()
    return `/admin-panel/leads${query ? `?${query}` : ''}`
  }, [params])

  const submitSearch = useCallback(
    (event: React.SyntheticEvent<HTMLFormElement>) => {
      event.preventDefault()
      const next = new URLSearchParams(params)
      const value = searchInput.trim()
      if (value) {
        next.set('q', value)
      } else {
        next.delete('q')
      }
      next.delete('page')
      setParams(next)
    },
    [params, searchInput, setParams],
  )

  const handleSearchInput = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setSearchInput(event.target.value)
    },
    [],
  )

  return (
    <>
      <form className="lead-search" role="search" onSubmit={submitSearch}>
        <TextField
          type="search"
          name="q"
          placeholder="Имя, контакт или саммари"
          aria-label="Поиск лидов"
          value={searchInput}
          onChange={handleSearchInput}
        />
        <Button type="submit">Найти</Button>
        {search && <Link to={clearSearchLink()}>Сбросить</Link>}
      </form>
      <nav className="lead-filters" aria-label="Фильтры лидов">
        <Field label="Профиль">
          <SelectField
            value={profileId}
            onChange={onProfileFilterChange}
            data-testid="lead-profile-filter"
          >
            <option value="">Все</option>
            {profiles.map((profile) => (
              <option key={profile.id} value={profile.id}>
                {profile.name}
              </option>
            ))}
          </SelectField>
        </Field>
        <Field label="Менеджер">
          <SelectField
            value={assigneeId}
            onChange={onAssigneeFilterChange}
            data-testid="lead-assignee-filter"
          >
            <option value="">Все</option>
            {managers.map((manager) => (
              <option key={manager.id} value={manager.id}>
                {manager.fullname || manager.username || manager.id}
              </option>
            ))}
          </SelectField>
        </Field>
      </nav>
      <nav className="status-filter" aria-label="Фильтр по статусу">
        <PillLink to={statusLink(null)} aria-current={!status}>
          Все
        </PillLink>
        {LEAD_STATUS_ORDER.map((value) => (
          <PillLink
            key={value}
            to={statusLink(value)}
            aria-current={status === value}
          >
            {LEAD_STATUS_LABELS[value as LeadStatus]}
          </PillLink>
        ))}
      </nav>
      <Button onClick={refresh} disabled={loading || countLoading}>
        Обновить
      </Button>
      {loading ? (
        <p role="status">Загрузка лидов…</p>
      ) : error ? (
        <p role="alert">Не удалось загрузить лиды</p>
      ) : (
        <>
          <p>
            Всего лидов: <span data-testid="leads-total">{total}</span>
          </p>
          {total === 0 &&
            (search ? (
              <EmptyState
                testId="leads-empty-search"
                message={<>По запросу «{search}» ничего не найдено.</>}
                action={{ label: 'Сбросить поиск', to: clearSearchLink() }}
              />
            ) : hasFilters ? (
              <EmptyState
                testId="leads-empty-filters"
                message="Под выбранные фильтры лидов нет."
                action={{ label: 'Сбросить фильтры', to: '/admin-panel/leads' }}
              />
            ) : (
              <EmptyState testId="leads-empty" message="Лидов пока нет" />
            ))}
          {total > 0 && (
            <div className="lead-grid" data-testid="leads-grid">
              {leads.map((lead) => (
                <article key={lead.id} data-testid="lead-card">
                  <h2>
                    <Link to={`/admin-panel/leads/${lead.id}`}>
                      {lead.name || 'Без имени'}
                    </Link>
                  </h2>
                  <p>
                    Статус: {LEAD_STATUS_LABELS[lead.status]}
                    {lead.score > 0 && ` · Оценка ${lead.score}`}
                  </p>
                  <div className="lead-meta">
                    <span>
                      Контакт:{' '}
                      {lead.contactValue
                        ? `${lead.contactType}: ${lead.contactValue}`
                        : '—'}
                    </span>
                    <span>Создан: {formatDate(lead.createdAt)}</span>
                    <span>Активность: {formatDate(lead.lastEventAt)}</span>
                    <span>
                      Профиль: {lead.businessProfile?.name ?? '—'} · Менеджер:{' '}
                      {lead.assignedTo
                        ? lead.assignedTo.fullname || lead.assignedTo.username
                        : 'не назначен'}
                    </span>
                  </div>
                  {lead.summary && (
                    <p className="lead-summary">{lead.summary}</p>
                  )}
                </article>
              ))}
            </div>
          )}
        </>
      )}
      <Pagination currentPage={currentPage} totalPages={totalPages} />
    </>
  )
}
