import { styled } from '@linaria/react'
import { theme } from 'app/Custom/theme'

export const MetricCardStyled = styled.div`
  padding: 16px;
  border: 1px solid ${theme.colors.border};
  border-radius: 8px;

  strong {
    display: block;
    font-size: 28px;
    line-height: 1.2;
  }

  span {
    color: ${theme.colors.textMuted};
  }
`
