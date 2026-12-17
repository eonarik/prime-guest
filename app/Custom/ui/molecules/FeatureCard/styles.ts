import { styled } from '@linaria/react'
import { theme } from 'app/Custom/theme'

export const FeatureCardStyled = styled.article`
  position: relative;
  min-width: 0;
  border: 1px solid ${theme.colors.divider};
  border-radius: ${theme.radii.lg};
  background: ${theme.backgrounds.paper};
  box-shadow: ${theme.shadows.sm};
  transition:
    transform ${theme.transitions.normal},
    box-shadow ${theme.transitions.normal},
    border-color ${theme.transitions.normal};
  overflow: hidden;
  height: 100%;

  &::before {
    content: '';
    position: absolute;
    inset: 0 auto auto 0;
    width: 100%;
    height: 3px;
    background: ${theme.backgrounds.gradient};
    opacity: 0;
    transition: opacity ${theme.transitions.normal};
  }

  &:hover {
    transform: translateY(-3px);
    border-color: rgba(67, 56, 202, 0.28);
    box-shadow: ${theme.shadows.lg};
  }

  &:hover::before {
    opacity: 1;
  }

  &[data-tone='amber']::before {
    background: linear-gradient(
      90deg,
      ${theme.colors.accent},
      ${theme.colors.primary}
    );
  }

  &[data-tone='blue']::before {
    background: linear-gradient(
      90deg,
      ${theme.colors.primary},
      ${theme.colors.accent}
    );
  }

  &[data-tone='rose']::before {
    background: linear-gradient(
      90deg,
      ${theme.colors.accent},
      ${theme.colors.primary}
    );
  }

  &[data-tone='violet']::before {
    background: linear-gradient(
      90deg,
      ${theme.colors.accent},
      ${theme.colors.primary}
    );
  }

  .inner {
    display: flex;
    align-items: flex-start;
    gap: 16px;
    width: 100%;
    height: 100%;
    padding: 22px;
    border: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    text-align: left;
    text-decoration: none;
  }

  a.inner:hover {
    text-decoration: none;
  }

  button.inner {
    cursor: pointer;
  }

  .copy {
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-width: 0;
  }

  .copy strong,
  .copy h3 {
    font-size: 18px;
    line-height: 1.3;
    font-weight: 700;
    color: ${theme.colors.primary};
    letter-spacing: -0.01em;
  }

  .description {
    color: ${theme.colors.text.secondary};
    font-size: 14px;
    line-height: 1.6;
  }

  .arrow {
    margin-left: auto;
    padding-left: 8px;
    color: ${theme.colors.primary};
    font-size: 20px;
    line-height: 1.4;
    transition: transform ${theme.transitions.normal};
  }

  &:hover .arrow {
    transform: translateX(4px);
  }

  .badge {
    position: absolute;
    top: 14px;
    right: 16px;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: ${theme.colors.muted};
  }

  &:has(.badge) .copy h3,
  &:has(.badge) .copy strong {
    padding-right: 28px;
  }
`
