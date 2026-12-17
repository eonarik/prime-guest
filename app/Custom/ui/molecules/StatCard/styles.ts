import { styled } from '@linaria/react'
import { theme } from 'app/Custom/theme'

export const StatCardStyled = styled.article`
  position: relative;
  padding: 26px;
  border-radius: 20px;
  background: ${theme.backgrounds.paper};
  border: 1px solid ${theme.colors.divider};
  box-shadow: 0 18px 40px rgba(32, 55, 44, 0.07);
  overflow: hidden;

  &::after {
    content: '';
    position: absolute;
    inset: auto 0 0 0;
    height: 3px;
    background: linear-gradient(90deg, #10b981, #34d399);
  }

  &[data-tone='amber']::after {
    background: linear-gradient(90deg, #f59e0b, #fbbf24);
  }

  &[data-tone='slate']::after {
    background: linear-gradient(90deg, #173f2e, #3f6b55);
  }

  strong {
    display: block;
    font-size: 34px;
    line-height: 1;
    color: ${theme.colors.primary};
    letter-spacing: -0.02em;
  }

  span {
    display: block;
    margin-top: 8px;
    font-weight: 700;
    font-size: 15px;
  }

  p {
    margin-top: 8px;
    font-size: 14px;
    line-height: 1.55;
    color: ${theme.colors.text.secondary};
  }
`
