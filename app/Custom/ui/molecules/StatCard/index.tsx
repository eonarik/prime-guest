import type * as React from 'react'
import { StatCardStyled } from './styles'

export type StatCardTone = 'emerald' | 'amber' | 'slate'

export interface StatCardProps {
  value: string
  label: string
  description: string
  tone?: StatCardTone
  className?: string
  testId?: string
}

export const StatCard: React.FC<StatCardProps> = ({
  value,
  label,
  description,
  tone = 'emerald',
  className,
  testId,
}) => (
  <StatCardStyled className={className} data-tone={tone} data-testid={testId}>
    <strong>{value}</strong>
    <span>{label}</span>
    <p>{description}</p>
  </StatCardStyled>
)
