import type React from 'react'
import { Link } from 'react-router'
import { EmptyStateStyled } from './styles'

export const EmptyState: React.FC<{
  message: React.ReactNode
  action?: { label: string; to: string }
  testId?: string
}> = ({ message, action, testId }) => (
  <EmptyStateStyled data-testid={testId}>
    {message}
    {action && (
      <>
        {' '}
        <Link to={action.to}>{action.label}</Link>
      </>
    )}
  </EmptyStateStyled>
)
