import { styled } from '@linaria/react'
import { theme } from 'app/Custom/theme'

export const TextAreaStyled = styled.textarea`
  box-sizing: border-box;
  display: block;
  width: 100%;
  min-height: 96px;
  padding: 12px 14px;
  border: 1px solid ${theme.colors.border};
  border-radius: 10px;
  background: ${theme.backgrounds.paper};
  color: ${theme.colors.text.primary};
  font: inherit;
  line-height: 1.5;
  resize: vertical;
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease;

  &::placeholder {
    color: ${theme.colors.textMuted};
  }

  &:hover:not(:disabled) {
    border-color: ${theme.colors.borderHover};
  }

  &:focus-visible {
    border-color: ${theme.colors.primary};
    box-shadow: 0 0 0 3px rgb(23 63 46 / 15%);
    outline: none;
  }

  &:disabled {
    background: #f2f3ef;
    opacity: 0.7;
  }
`
