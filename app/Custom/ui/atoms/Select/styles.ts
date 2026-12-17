import { styled } from '@linaria/react'
import { theme } from 'app/Custom/theme'

export const SelectStyled = styled.div`
  font-family: ${theme.font};
  width: 100%;
  min-width: 0;
`
export const SelectLabelStyled = styled.label`
  display: block;
  margin-bottom: 6px;
  font-size: 14px;
  font-weight: 700;
`
export const SelectTriggerStyled = styled.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  min-height: ${theme.tapTarget};
  box-sizing: border-box;
  padding: 10px 14px;
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.md};
  background: ${theme.backgrounds.paper};
  color: ${theme.colors.foreground};
  font: inherit;
  text-align: left;
  cursor: pointer;
  &:hover:not(:disabled) {
    border-color: ${theme.colors.borderHover};
  }
  &:focus-visible {
    border-color: ${theme.colors.primary};
    box-shadow: ${theme.shadows.focus};
    outline: none;
  }
  &:disabled {
    background: ${theme.colors.gray[100]};
    opacity: 0.7;
    cursor: not-allowed;
  }
  &[aria-invalid='true'] {
    border-color: ${theme.colors.error};
  }
  &[data-placeholder='true'] {
    color: ${theme.colors.text.secondary};
  }
  > svg {
    flex-shrink: 0;
  }
`
export const SelectValueStyled = styled.span`
  min-width: 0;
  overflow-wrap: anywhere;
`
