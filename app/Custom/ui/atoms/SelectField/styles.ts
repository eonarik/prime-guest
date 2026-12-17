import { styled } from '@linaria/react'
import { theme } from 'app/Custom/theme'

const chevron = encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5A5E78" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
)

export const SelectFieldStyled = styled.select`
  box-sizing: border-box;
  max-width: 100%;
  min-height: ${theme.tapTarget};
  padding: 10px 36px 10px 14px;
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.md};
  appearance: none;
  background-color: ${theme.backgrounds.paper};
  background-image: url('data:image/svg+xml,${chevron}');
  background-position: right 12px center;
  background-repeat: no-repeat;
  color: ${theme.colors.text.primary};
  font: inherit;
  font-size: ${theme.fontSizes.md};
  transition:
    border-color ${theme.transitions.fast},
    box-shadow ${theme.transitions.fast};

  &:hover:not(:disabled) {
    border-color: ${theme.colors.borderStrong};
  }

  &:focus-visible {
    border-color: ${theme.colors.primary};
    box-shadow: ${theme.shadows.focus};
    outline: none;
  }

  &:disabled {
    background-color: ${theme.colors.gray[100]};
    opacity: 0.7;
  }
`
