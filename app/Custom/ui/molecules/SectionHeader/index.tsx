import type * as React from 'react'
import type { LucideIcon } from 'lucide-react'
import { Eyebrow } from 'app/Custom/ui/atoms/Eyebrow'
import type { EyebrowTone } from 'app/Custom/ui/atoms/Eyebrow'
import { SectionHeaderStyled } from './styles'

export interface SectionHeaderProps {
  eyebrow?: string
  icon?: LucideIcon
  title: string
  description?: string
  id?: string
  titleAs?: 'h1' | 'h2'
  tone?: EyebrowTone
  className?: string
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  icon,
  title,
  description,
  id,
  titleAs = 'h2',
  tone = 'default',
  className,
}) => {
  const Title = titleAs

  return (
    <SectionHeaderStyled className={className} data-tone={tone}>
      {eyebrow && (
        <Eyebrow icon={icon} tone={tone}>
          {eyebrow}
        </Eyebrow>
      )}
      <Title id={id}>{title}</Title>
      {description && <p>{description}</p>}
    </SectionHeaderStyled>
  )
}
