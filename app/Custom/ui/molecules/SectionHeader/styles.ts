import { styled } from '@linaria/react'
import { theme } from 'app/Custom/theme'

export const SectionHeaderStyled = styled.div`
  max-width: 640px;
  margin-bottom: 40px;

  h1,
  h2 {
    font-size: clamp(28px, 3vw, 40px);
    line-height: 1.12;
    letter-spacing: -0.025em;
    color: ${theme.colors.primary};
  }

  > p {
    margin-top: 16px;
    font-size: 16px;
    line-height: 1.6;
    color: ${theme.colors.text.secondary};
  }

  &[data-tone='light'] {
    h1,
    h2 {
      color: #fff;
    }

    > p {
      color: rgba(255, 255, 255, 0.72);
    }
  }
`
