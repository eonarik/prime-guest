import { styled } from '@linaria/react'
import { theme } from 'app/Custom/theme'

export const TextAreaStyled = styled.textarea`
  box-sizing: border-box;
  display: block;
  width: 100%;
  min-height: 96px;
  padding: 11px 14px;
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.md};
  background: ${theme.backgrounds.paper};
  color: ${theme.colors.text.primary};
  font: inherit;
  font-size: ${theme.fontSizes.md};
  line-height: 1.5;
  resize: vertical;
  transition:
    border-color ${theme.transitions.fast},
    box-shadow ${theme.transitions.fast};

  &::placeholder {
    color: ${theme.colors.textMuted};
  }

  &:hover:not(:disabled) {
    border-color: ${theme.colors.borderStrong};
  }

  &:focus-visible {
    border-color: ${theme.colors.primary};
    box-shadow: ${theme.shadows.focus};
    outline: none;
  }

  &:disabled {
    background: ${theme.colors.gray[100]};
    opacity: 0.7;
  }
`
