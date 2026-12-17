import { styled } from '@linaria/react'
import { theme } from 'app/Custom/theme'

export const SendTransferStyled = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px;
  background: #f8f9fa;
  border-radius: 8px;
  margin-top: 16px;
`

export const SendTransferHeaderStyled = styled.h3`
  margin: 0;
  font-size: 16px;
  font-weight: 600;
`

export const SendTransferFormStyled = styled.form`
  display: flex;
  flex-direction: column;
  gap: 12px;
`

export const SendTransferFieldStyled = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`

export const SendTransferLabelStyled = styled.label`
  font-size: 13px;
  font-weight: 500;
  color: #555;
`

export const SendTransferInputStyled = styled.input`
  min-height: 44px;
  padding: 8px 14px;
  border: 1px solid rgba(124, 108, 246, 0.22);
  border-radius: ${theme.radii.xl};
  font-size: 14px;
  background: rgba(255, 255, 255, 0.82);

  &:disabled {
    opacity: 0.6;
    background: ${theme.colors.gray[100]};
  }

  &:focus-visible {
    outline: none;
    border-color: ${theme.colors.accent};
    box-shadow: ${theme.shadows.focus};
  }
`

export const SendTransferActionsStyled = styled.div`
  display: flex;
  gap: 8px;
  margin-top: 4px;
`

export const SendTransferErrorStyled = styled.div`
  color: #dc3545;
  font-size: 13px;
`

export const SendTransferSuccessStyled = styled.div`
  color: #28a745;
  font-size: 13px;
`
