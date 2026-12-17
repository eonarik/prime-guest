import type React from 'react'
import { MetricCardStyled } from './styles'

export const MetricCard: React.FC<{
  value: React.ReactNode
  label: string
  hint?: string
  testId?: string
}> = ({ value, label, hint, testId }) => (
  <MetricCardStyled data-testid={testId}>
    <strong title={hint}>{value}</strong>
    <span>{label}</span>
  </MetricCardStyled>
)
