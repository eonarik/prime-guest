import { styled } from '@linaria/react'
import { theme } from 'app/Custom/theme'

export const EyebrowStyled = styled.p`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 16px;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${theme.colors.secondary};

  &[data-tone='light'] {
    color: #c4b5fd;
  }
`
