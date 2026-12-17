import type * as React from 'react'
import type { LucideIcon } from 'lucide-react'
import { EyebrowStyled } from './styles'

export type EyebrowTone = 'default' | 'light'

export interface EyebrowProps {
  icon?: LucideIcon
  tone?: EyebrowTone
  children: React.ReactNode
  className?: string
}

export const Eyebrow: React.FC<EyebrowProps> = ({
  icon: Icon,
  tone = 'default',
  children,
  className,
}) => (
  <EyebrowStyled className={className} data-tone={tone}>
    {Icon && <Icon size={16} strokeWidth={2} aria-hidden="true" />}
    {children}
  </EyebrowStyled>
)
