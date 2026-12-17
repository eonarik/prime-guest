import type * as React from 'react'
import { Link } from 'react-router'
import type { LucideIcon } from 'lucide-react'
import { IconTile } from 'app/Custom/ui/atoms/IconTile'
import type { IconTileTone } from 'app/Custom/ui/atoms/IconTile'
import { FeatureCardStyled } from './styles'

export interface FeatureCardProps {
  icon: LucideIcon
  title: string
  description: string
  to?: string
  onClick?: () => void
  badge?: React.ReactNode
  tone?: IconTileTone
  arrow?: boolean
  titleAs?: 'strong' | 'h3'
  className?: string
  testId?: string
}

export const FeatureCard: React.FC<FeatureCardProps> = ({
  icon,
  title,
  description,
  to,
  onClick,
  badge,
  tone = 'emerald',
  arrow = false,
  titleAs = 'strong',
  className,
  testId,
}) => {
  const Title = titleAs
  const content = (
    <>
      <IconTile icon={icon} tone={tone} />
      <span className="copy">
        <Title>{title}</Title>
        <span className="description">{description}</span>
      </span>
      {arrow && (
        <span className="arrow" aria-hidden="true">
          →
        </span>
      )}
    </>
  )

  return (
    <FeatureCardStyled
      className={className}
      data-tone={tone}
      data-interactive={Boolean(to || onClick)}
      data-testid={testId}
    >
      {badge !== undefined && <span className="badge">{badge}</span>}
      {to ? (
        <Link className="inner" to={to}>
          {content}
        </Link>
      ) : onClick ? (
        <button className="inner" type="button" onClick={onClick}>
          {content}
        </button>
      ) : (
        <div className="inner">{content}</div>
      )}
    </FeatureCardStyled>
  )
}
