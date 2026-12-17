import type React from 'react'
import { useCallback, useState } from 'react'
import { Link } from 'react-router'
import {
  LeadStatus,
  PrimeGuestSortOrder,
  usePrimeGuestLeadsQuery,
  usePrimeGuestUpdateLeadMutation,
} from 'app/gql/generated'
import { StatusSelect } from 'app/Custom/ui/molecules/StatusSelect'
import {
  LEAD_STATUS_LABELS,
  LEAD_STATUS_ORDER,
  parseLeadStatus,
} from './statuses'

const STATUS_OPTIONS = LEAD_STATUS_ORDER.map((status) => ({
  value: status,
  label: LEAD_STATUS_LABELS[status as LeadStatus],
}))

export const LeadKanban: React.FC = () => {
  const { data, loading, error, refetch } = usePrimeGuestLeadsQuery({
    variables: {
      orderBy: { createdAt: PrimeGuestSortOrder.DESC },
      take: 200,
    },
    fetchPolicy: 'network-only',
  })

  const [updateLead, updateState] = usePrimeGuestUpdateLeadMutation()
  const [draggingId, setDraggingId] = useState<string | null>(null)
  const [actionError, setActionError] = useState<string | null>(null)

  const move = useCallback(
    async (leadId: string, status: LeadStatus) => {
      setActionError(null)
      try {
        await updateLead({ variables: { id: leadId, data: { status } } })
        await refetch()
      } catch {
        setActionError('Не удалось изменить статус')
      }
    },
    [refetch, updateLead],
  )

  const handleDragOver = useCallback((event: React.DragEvent<HTMLElement>) => {
    event.preventDefault()
  }, [])

  const handleDragStart = useCallback((event: React.DragEvent<HTMLElement>) => {
    const leadId = event.currentTarget.dataset.leadId
    if (!leadId) {
      return
    }
    event.dataTransfer.setData('text/plain', leadId)
    setDraggingId(leadId)
  }, [])

  const handleDragEnd = useCallback(() => {
    setDraggingId(null)
  }, [])

  const handleDrop = useCallback(
    (event: React.DragEvent<HTMLElement>) => {
      event.preventDefault()
      const leadId = event.dataTransfer.getData('text/plain')
      const status = parseLeadStatus(event.currentTarget.dataset.status ?? null)
      setDraggingId(null)
      if (leadId && status && draggingId === leadId) {
        void move(leadId, status)
      }
    },
    [draggingId, move],
  )

  const handleStatusChange = useCallback(
    (event: React.ChangeEvent<HTMLSelectElement>) => {
      const leadId = event.currentTarget.dataset.leadId
      const status = parseLeadStatus(event.currentTarget.value)
      if (leadId && status) {
        void move(leadId, status)
      }
    },
    [move],
  )

  const stopPointerDown = useCallback(
    (event: React.PointerEvent<HTMLSelectElement>) => {
      event.stopPropagation()
    },
    [],
  )

  if (loading) {
    return <p role="status">Загрузка лидов…</p>
  }
  if (error || !data) {
    return <p role="alert">Не удалось загрузить лиды</p>
  }

  const leads = data.leads
  return (
    <>
      {actionError && <p role="alert">{actionError}</p>}
      <div className="kanban" data-testid="lead-kanban">
        {LEAD_STATUS_ORDER.map((status) => {
          const columnLeads = leads.filter((lead) => lead.status === status)
          return (
            <section
              key={status}
              className="kanban-column"
              data-testid={`kanban-column-${status}`}
              data-status={status}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
            >
              <h2>
                {LEAD_STATUS_LABELS[status]} ({columnLeads.length})
              </h2>
              {columnLeads.map((lead) => (
                <article
                  key={lead.id}
                  className="kanban-card"
                  draggable
                  data-testid="kanban-card"
                  data-lead-id={lead.id}
                  onDragStart={handleDragStart}
                  onDragEnd={handleDragEnd}
                >
                  <Link to={`/admin-panel/leads/${lead.id}`}>
                    {lead.name || 'Без имени'}
                  </Link>
                  <p>
                    {lead.contactValue
                      ? `${lead.contactType}: ${lead.contactValue}`
                      : 'Контакт не указан'}
                  </p>
                  {lead.summary && (
                    <p className="kanban-summary">{lead.summary}</p>
                  )}
                  <StatusSelect
                    className="kanban-status"
                    label="Статус"
                    ariaLabel={`Статус лида ${lead.name || 'Без имени'}`}
                    value={lead.status}
                    options={STATUS_OPTIONS}
                    disabled={updateState.loading}
                    testId="kanban-status-select"
                    leadId={lead.id}
                    onChange={handleStatusChange}
                    onPointerDown={stopPointerDown}
                  />
                </article>
              ))}
              {columnLeads.length === 0 && (
                <p className="kanban-empty">Пусто</p>
              )}
            </section>
          )
        })}
      </div>
      <p role="status">
        {updateState.loading
          ? 'Сохраняем статус…'
          : 'Перетащите карточку в другой статус или выберите его в карточке'}
      </p>
    </>
  )
}
