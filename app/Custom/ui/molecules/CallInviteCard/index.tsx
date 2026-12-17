import type * as React from 'react'
import { Zap } from 'lucide-react'
import { CallInviteCardStyled } from './styles'

export interface CallInviteCardProps {
  callUrl: string
  accessCode?: string | null
  startsAtLabel?: string | null
  className?: string
  testId?: string
}

export const CallInviteCard: React.FC<CallInviteCardProps> = ({
  callUrl,
  accessCode,
  startsAtLabel,
  className,
  testId,
}) => (
  <CallInviteCardStyled className={className} data-testid={testId}>
    <div className="info">
      <span className="eyebrow">Видеозвонок</span>
      {startsAtLabel && <p className="slot">{startsAtLabel}</p>}
      {accessCode && (
        <p className="code">
          Код доступа: <strong>{accessCode}</strong>
        </p>
      )}
    </div>
    <a className="start" href={callUrl} target="_blank" rel="noreferrer">
      <Zap size={18} aria-hidden="true" />
      Быстрый старт
    </a>
    <p className="hint">Старт через 10 секунд после подключения</p>
  </CallInviteCardStyled>
)
