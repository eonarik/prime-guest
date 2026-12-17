import type * as React from 'react'
import { LeadSummaryCardStyled } from './styles'

export type LeadSignalTone = 'positive' | 'neutral' | 'attention'

export interface LeadSignal {
  label: string
  tone: LeadSignalTone
}

export interface LeadSummaryTag {
  label: string
  value: string
}

export interface LeadSummaryCardProps {
  summary?: string | null
  tags: LeadSummaryTag[]
  signals: LeadSignal[]
  className?: string
  testId?: string
}

const EMPTY_SUMMARY = 'Агент ещё не собрал саммари по этому диалогу.'

export const LeadSummaryCard: React.FC<LeadSummaryCardProps> = ({
  summary,
  tags,
  signals,
  className,
  testId,
}) => (
  <LeadSummaryCardStyled className={className} data-testid={testId}>
    <header>
      <span className="eyebrow">Для менеджера</span>
      {tags.length > 0 && (
        <ul className="tags" aria-label="Теги лида">
          {tags.map((tag) => (
            <li key={tag.label}>
              <span>{tag.label}</span>
              <strong>{tag.value}</strong>
            </li>
          ))}
        </ul>
      )}
    </header>
    <p className="summary">{summary?.trim() || EMPTY_SUMMARY}</p>
    <div className="signals">
      <span className="signals-title">Сигналы диалога</span>
      {signals.length === 0 ? (
        <p className="signals-empty">
          Агент пока не зафиксировал шаги диалога.
        </p>
      ) : (
        <>
          <div
            className="signal-track"
            role="img"
            aria-label={`Сигналы диалога: ${signals
              .map((signal) => signal.label)
              .join(', ')}`}
          >
            {signals.map((signal) => (
              <span key={signal.label} data-tone={signal.tone} />
            ))}
          </div>
          <ul className="signal-legend">
            {signals.map((signal) => (
              <li key={signal.label} data-tone={signal.tone}>
                <span aria-hidden="true" />
                {signal.label}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  </LeadSummaryCardStyled>
)
