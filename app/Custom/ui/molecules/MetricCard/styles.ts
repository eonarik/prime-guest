import { styled } from '@linaria/react'
import { theme } from 'app/Custom/theme'

export const MetricCardStyled = styled.div`
  padding: 16px;
  border: 1px solid rgba(124, 108, 246, 0.16);
  border-radius: ${theme.radii.xl};
  background: ${theme.backgrounds.glass};
  backdrop-filter: blur(12px);
  box-shadow: 0 10px 26px rgba(49, 40, 116, 0.07);

  strong {
    display: block;
    font-size: 28px;
    line-height: 1.2;
  }

  span {
    color: ${theme.colors.textMuted};
  }
`
