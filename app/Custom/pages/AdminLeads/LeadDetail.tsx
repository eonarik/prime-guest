import type React from 'react'
import { useCallback, useState } from 'react'
import { Link } from 'react-router'
import { Button } from 'app/Custom/ui/atoms/Button'
import { SelectField } from 'app/Custom/ui/atoms/SelectField'
import { TextArea } from 'app/Custom/ui/atoms/TextArea'
import { Field } from 'app/Custom/ui/molecules/Field'
import { CallInviteCard } from 'app/Custom/ui/molecules/CallInviteCard'
import { LeadSummaryCard } from 'app/Custom/ui/molecules/LeadSummaryCard'
import {
  LeadEventType,
  LeadStatus,
  usePrimeGuestAddLeadNoteMutation,
  usePrimeGuestLeadQuery,
  usePrimeGuestManagersQuery,
  usePrimeGuestUpdateLeadMutation,
  type PrimeGuestLeadQuery,
} from 'app/gql/generated'
import {
  LEAD_EVENT_LABELS,
  buildLeadSignals,
  describeEventData,
  getCallInvite,
} from './events'
import { LEAD_STATUS_LABELS, LEAD_STATUS_ORDER } from './statuses'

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

type Lead = NonNullable<PrimeGuestLeadQuery['lead']>

const LeadContent: React.FC<{
  lead: Lead
  onChanged: () => Promise<unknown>
}> = ({ lead, onChanged }) => {
  const [updateLead, updateState] = usePrimeGuestUpdateLeadMutation()
  const [addNote, noteState] = usePrimeGuestAddLeadNoteMutation()
  const { data: managersData } = usePrimeGuestManagersQuery({
    fetchPolicy: 'network-only',
  })

  const managers = managersData?.users ?? []
  const [note, setNote] = useState('')
  const [summary, setSummary] = useState(lead.summary ?? '')
  const [actionError, setActionError] = useState<string | null>(null)

  const changeStatus = useCallback(
    async (status: LeadStatus) => {
      setActionError(null)
      try {
        await updateLead({ variables: { id: lead.id, data: { status } } })
        await onChanged()
      } catch {
        setActionError('Не удалось изменить статус')
      }
    },
    [lead.id, onChanged, updateLead],
  )

  const saveNote = useCallback(async () => {
    if (!note.trim()) {
      return
    }
    setActionError(null)
    try {
      await addNote({
        variables: {
          leadId: lead.id,
          data: { type: LeadEventType.NOTE, data: { text: note.trim() } },
        },
      })
      setNote('')
      await onChanged()
    } catch {
      setActionError('Не удалось сохранить заметку')
    }
  }, [addNote, lead.id, note, onChanged])

  const onStatusChange = useCallback(
    (event: React.ChangeEvent<HTMLSelectElement>) => {
      void changeStatus(event.target.value as LeadStatus)
    },
    [changeStatus],
  )

  const changeAssignee = useCallback(
    async (assignedToId: string | null) => {
      setActionError(null)
      try {
        await updateLead({ variables: { id: lead.id, data: { assignedToId } } })
        await onChanged()
      } catch {
        setActionError('Не удалось назначить менеджера')
      }
    },
    [lead.id, onChanged, updateLead],
  )

  const onAssigneeChange = useCallback(
    (event: React.ChangeEvent<HTMLSelectElement>) => {
      void changeAssignee(event.target.value || null)
    },
    [changeAssignee],
  )

  const onNoteChange = useCallback(
    (event: React.ChangeEvent<HTMLTextAreaElement>) => {
      setNote(event.target.value)
    },
    [],
  )

  const onSaveNote = useCallback(() => {
    void saveNote()
  }, [saveNote])

  const saveSummary = useCallback(async () => {
    setActionError(null)
    try {
      await updateLead({
        variables: { id: lead.id, data: { summary: summary.trim() } },
      })
      await onChanged()
    } catch {
      setActionError('Не удалось сохранить саммари')
    }
  }, [lead.id, onChanged, summary, updateLead])

  const onSaveSummary = useCallback(() => {
    void saveSummary()
  }, [saveSummary])

  const onSummaryChange = useCallback(
    (event: React.ChangeEvent<HTMLTextAreaElement>) => {
      setSummary(event.target.value)
    },
    [],
  )

  const callInvite = getCallInvite(lead.events)
  const inviteBooking = callInvite?.bookingId
    ? lead.bookings.find((booking) => booking.id === callInvite.bookingId)
    : undefined

  const summaryTags = [
    { label: 'Оценка', value: String(lead.score) },
    { label: 'Статус', value: LEAD_STATUS_LABELS[lead.status] },
    ...(lead.source ? [{ label: 'Источник', value: lead.source }] : []),
  ]

  const signals = buildLeadSignals(lead.events)

  return (
    <>
      <p>
        <Link to="/admin-panel/leads">← Ко всем лидам</Link>
      </p>
      <h1 tabIndex={-1}>{lead.name || 'Без имени'}</h1>
      <p>
        Статус: <strong>{LEAD_STATUS_LABELS[lead.status]}</strong> · Создан:{' '}
        {formatDate(lead.createdAt)}
      </p>
      <div className="lead-meta">
        <span>
          Контакт:{' '}
          {lead.contactValue
            ? `${lead.contactType}: ${lead.contactValue}`
            : '—'}
        </span>
        <span>Источник: {lead.source || '—'}</span>
        <span>Оценка: {lead.score}</span>
        <span>Профиль: {lead.businessProfile?.name ?? '—'}</span>
      </div>
      {callInvite && (
        <CallInviteCard
          callUrl={callInvite.callUrl}
          accessCode={callInvite.accessCode}
          startsAtLabel={
            inviteBooking ? formatDate(inviteBooking.startsAt) : null
          }
          testId="lead-call-invite"
        />
      )}
      <h3>Саммари</h3>
      <TextArea
        value={summary}
        onChange={onSummaryChange}
        rows={4}
        placeholder="Кратко о клиенте и договорённостях"
        data-testid="lead-summary-input"
      />
      <Button
        onClick={onSaveSummary}
        disabled={updateState.loading || summary === (lead.summary ?? '')}
      >
        Сохранить саммари
      </Button>
      <LeadSummaryCard
        summary={lead.summary}
        tags={summaryTags}
        signals={signals}
        testId="lead-summary-card"
      />
      {lead.dialogue && (
        <p>
          <Link to={`/admin-panel/chat/dialogues/${lead.dialogue.id}`}>
            Открыть диалог
          </Link>
        </p>
      )}
      {actionError && <p role="alert">{actionError}</p>}
      <div className="lead-actions">
        <Field label="Статус">
          <SelectField
            value={lead.status}
            disabled={updateState.loading}
            aria-label="Статус лида"
            onChange={onStatusChange}
            data-testid="lead-status-select"
          >
            {LEAD_STATUS_ORDER.map((status) => (
              <option key={status} value={status}>
                {LEAD_STATUS_LABELS[status as LeadStatus]}
              </option>
            ))}
          </SelectField>
        </Field>
        <Field label="Менеджер">
          <SelectField
            value={lead.assignedTo?.id ?? ''}
            disabled={updateState.loading}
            aria-label="Менеджер лида"
            onChange={onAssigneeChange}
            data-testid="lead-assignee-select"
          >
            <option value="">Не назначен</option>
            {managers.map((manager) => (
              <option key={manager.id} value={manager.id}>
                {manager.fullname || manager.username || manager.id}
              </option>
            ))}
          </SelectField>
        </Field>
      </div>
      <h3>Заметка</h3>
      <TextArea
        value={note}
        onChange={onNoteChange}
        rows={3}
        placeholder="Что обсудили с клиентом"
        data-testid="lead-note-input"
      />
      <Button onClick={onSaveNote} disabled={noteState.loading || !note.trim()}>
        Добавить заметку
      </Button>
      <h3>Записи</h3>
      {lead.bookings.length === 0 ? (
        <p>Записей пока нет</p>
      ) : (
        <ul>
          {lead.bookings.map((booking) => (
            <li key={booking.id}>
              {formatDate(booking.startsAt)} — {booking.status}
              {booking.notes ? ` · ${booking.notes}` : ''}
            </li>
          ))}
        </ul>
      )}
      <h3>История</h3>
      <ol>
        {lead.events.map((event) => (
          <li key={event.id}>
            <time dateTime={event.createdAt}>
              {formatDate(event.createdAt)}
            </time>{' '}
            — {LEAD_EVENT_LABELS[event.type]} ({event.actor})
            {describeEventData(event.data) && (
              <span className="lead-meta">
                {' '}
                {describeEventData(event.data)}
              </span>
            )}
          </li>
        ))}
      </ol>
    </>
  )
}

export const LeadDetail: React.FC<{ leadId: string }> = ({ leadId }) => {
  const { data, loading, error, refetch } = usePrimeGuestLeadQuery({
    variables: { id: leadId },
    fetchPolicy: 'network-only',
  })

  if (loading) {
    return (
      <>
        <h1 tabIndex={-1}>Карточка лида</h1>
        <p role="status">Загрузка лида…</p>
      </>
    )
  }

  const lead = data?.lead
  if (error || !lead) {
    return (
      <>
        <h1 tabIndex={-1}>Карточка лида</h1>
        <p role="alert">Не удалось загрузить лид</p>
      </>
    )
  }

  return <LeadContent lead={lead} onChanged={refetch} />
}
