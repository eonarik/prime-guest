import { styled } from '@linaria/react'
import { theme } from 'app/Custom/theme'

export const AdminNavStyled = styled.nav`
  display: flex;
  gap: 4px;
  margin: 12px 0 20px;
  overflow-x: auto;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }

  a {
    display: inline-flex;
    flex: 0 0 auto;
    align-items: center;
    min-height: 44px;
    padding: 0 12px;
    border-radius: 8px;
    color: ${theme.colors.text.secondary};
    font-weight: 600;
    text-decoration: none;
    white-space: nowrap;
  }

  a:hover {
    background: ${theme.colors.accentSoft};
    color: ${theme.colors.text.primary};
    text-decoration: none;
  }

  a[aria-current='page'] {
    background: rgba(124, 108, 246, 0.14);
    color: ${theme.colors.primary};
  }

  @media (min-width: ${theme.breakpoints.sm}px) {
    flex-wrap: wrap;
  }
`
