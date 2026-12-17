import { styled } from '@linaria/react'
import { theme } from 'app/Custom/theme'

export const StatCardStyled = styled.article`
  position: relative;
  padding: 26px;
  border-radius: ${theme.radii.lg};
  background: ${theme.backgrounds.paper};
  border: 1px solid ${theme.colors.divider};
  box-shadow: ${theme.shadows.sm};
  overflow: hidden;

  &::after {
    content: '';
    position: absolute;
    inset: auto 0 0 0;
    height: 3px;
    background: ${theme.backgrounds.gradient};
  }

  &[data-tone='amber']::after {
    background: linear-gradient(
      90deg,
      ${theme.colors.primary},
      ${theme.colors.accent}
    );
  }

  &[data-tone='slate']::after {
    background: linear-gradient(
      90deg,
      ${theme.colors.primaryHover},
      ${theme.colors.accent}
    );
  }

  strong {
    display: block;
    font-size: 34px;
    line-height: 1;
    color: ${theme.colors.primary};
    font-family: ${theme.fontDisplay};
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
