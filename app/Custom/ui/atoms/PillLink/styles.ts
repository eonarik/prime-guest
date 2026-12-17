import { styled } from '@linaria/react'
import { Link } from 'react-router'
import { theme } from 'app/Custom/theme'

export const PillLinkStyled = styled(Link)`
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 12px;
  border: 1px solid ${theme.colors.border};
  border-radius: 999px;
  color: ${theme.colors.text.secondary};
  font-weight: 600;
  text-decoration: none;

  &:hover {
    border-color: ${theme.colors.borderHover};
    color: ${theme.colors.text.primary};
    text-decoration: none;
  }

  &[aria-current='true'] {
    border-color: ${theme.colors.primary};
    background: rgb(23 63 46 / 10%);
    color: ${theme.colors.primary};
  }
`
