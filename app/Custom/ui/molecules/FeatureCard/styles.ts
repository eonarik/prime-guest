import { styled } from '@linaria/react'
import { theme } from 'app/Custom/theme'

export const FeatureCardStyled = styled.article`
  position: relative;
  min-width: 0;
  border: 1px solid ${theme.colors.divider};
  border-radius: 20px;
  background: ${theme.backgrounds.paper};
  box-shadow: 0 10px 30px rgba(32, 55, 44, 0.05);
  transition:
    transform ${theme.transitions.normal},
    box-shadow ${theme.transitions.normal},
    border-color ${theme.transitions.normal};
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    inset: 0 auto auto 0;
    width: 100%;
    height: 3px;
    background: linear-gradient(90deg, #10b981, #34d399, #fbbf24);
    opacity: 0;
    transition: opacity ${theme.transitions.normal};
  }

  &:hover {
    transform: translateY(-3px);
    border-color: rgba(23, 63, 46, 0.24);
    box-shadow: ${theme.shadows.lg};
  }

  &:hover::before {
    opacity: 1;
  }

  &[data-tone='amber']::before {
    background: linear-gradient(90deg, #f59e0b, #fbbf24, #fcd34d);
  }

  &[data-tone='blue']::before {
    background: linear-gradient(90deg, #3b82f6, #60a5fa, #93c5fd);
  }

  &[data-tone='rose']::before {
    background: linear-gradient(90deg, #f43f5e, #fb7185, #fda4af);
  }

  &[data-tone='violet']::before {
    background: linear-gradient(90deg, #8b5cf6, #a78bfa, #c4b5fd);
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
