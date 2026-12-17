import { styled } from '@linaria/react'
import { theme } from 'app/Custom/theme'

const chevron = encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#68716a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
)

export const SelectFieldStyled = styled.select`
  box-sizing: border-box;
  max-width: 100%;
  min-height: 46px;
  padding: 10px 36px 10px 12px;
  border: 1px solid ${theme.colors.border};
  border-radius: 10px;
  appearance: none;
  background-color: ${theme.backgrounds.paper};
  background-image: url('data:image/svg+xml,${chevron}');
  background-position: right 12px center;
  background-repeat: no-repeat;
  color: ${theme.colors.text.primary};
  font: inherit;
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease;

  &:hover:not(:disabled) {
    border-color: ${theme.colors.borderHover};
  }

  &:focus-visible {
    border-color: ${theme.colors.primary};
    box-shadow: 0 0 0 3px rgb(23 63 46 / 15%);
    outline: none;
  }

  &:disabled {
    background-color: #f2f3ef;
    opacity: 0.7;
  }
`
