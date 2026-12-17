import type * as React from 'react'
import type { LucideIcon } from 'lucide-react'
import { IconTileStyled } from './styles'

export type IconTileTone =
  'emerald' | 'amber' | 'blue' | 'rose' | 'violet' | 'slate'

export interface IconTileProps {
  icon: LucideIcon
  tone?: IconTileTone
  size?: number
  className?: string
}

export const IconTile: React.FC<IconTileProps> = ({
  icon: Icon,
  tone = 'emerald',
  size = 44,
  className,
}) => (
  <IconTileStyled
    className={className}
    data-tone={tone}
    style={{ width: size, height: size }}
    aria-hidden="true"
  >
    <Icon size={Math.round(size * 0.48)} strokeWidth={1.9} />
  </IconTileStyled>
)
