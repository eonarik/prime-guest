import type * as React from 'react'
import type { LucideIcon } from 'lucide-react'
import { InlineHintStyled } from './styles'

export type InlineHintTone = 'default' | 'warning' | 'success'

export interface InlineHintProps {
  icon?: LucideIcon
  tone?: InlineHintTone
  children: React.ReactNode
  className?: string
  testId?: string
}

export const InlineHint: React.FC<InlineHintProps> = ({
  icon: Icon,
  tone = 'default',
  children,
  className,
  testId,
}) => (
  <InlineHintStyled className={className} data-tone={tone} data-testid={testId}>
    {Icon && <Icon size={14} strokeWidth={2} aria-hidden="true" />}
    {children}
  </InlineHintStyled>
)
