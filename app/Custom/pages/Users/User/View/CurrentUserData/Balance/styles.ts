import { styled } from '@linaria/react'
import { theme } from 'app/Custom/theme'

export const BalanceStyled = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`

export const BalanceAddressStyled = styled.div`
  font-size: 12px;
  color: #666;
  word-break: break-all;
`

export const BalanceAmountStyled = styled.div`
  font-weight: 600;
`

export const BalanceFormStyled = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
`

export const BalanceInputStyled = styled.input`
  min-height: 44px;
  padding: 6px 14px;
  border: 1px solid rgba(124, 108, 246, 0.22);
  border-radius: ${theme.radii.xl};
  width: 120px;
  background: rgba(255, 255, 255, 0.82);

  &:disabled {
    opacity: 0.6;
  }

  &:focus-visible {
    outline: none;
    border-color: ${theme.colors.accent};
    box-shadow: ${theme.shadows.focus};
  }
`

export const BalanceStatusStyled = styled.div`
  font-size: 13px;
  color: #666;
`
