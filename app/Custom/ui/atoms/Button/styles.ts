import { styled } from '@linaria/react'
import { theme } from '../../../theme'

export const ButtonStyled = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${theme.spacing.xs};
  min-height: ${theme.tapTarget};
  padding: 0 ${theme.spacing.lg};
  border: 1px solid transparent;
  border-radius: ${theme.radii.md};
  font: inherit;
  font-size: ${theme.fontSizes.sm};
  line-height: 1.4;
  font-weight: 600;
  white-space: nowrap;
  background: ${theme.backgrounds.gradient};
  color: ${theme.colors.onPrimary};
  box-shadow: ${theme.shadows.primary};
  cursor: pointer;
  transition:
    transform ${theme.transitions.fast},
    box-shadow ${theme.transitions.fast},
    background-color ${theme.transitions.fast},
    border-color ${theme.transitions.fast},
    color ${theme.transitions.fast};

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 12px 30px rgba(67, 56, 202, 0.36);
  }
  &:active:not(:disabled) {
    transform: translateY(0);
    background: ${theme.colors.primaryActive};
  }
  &:focus-visible {
    outline: 2px solid ${theme.colors.primary};
    outline-offset: 3px;
  }

  &[data-variant='secondary'] {
    background: ${theme.colors.background};
    color: ${theme.colors.text.primary};
    border-color: ${theme.colors.borderStrong};
    box-shadow: none;
    &:hover:not(:disabled) {
      transform: translateY(-2px);
      border-color: ${theme.colors.primary};
      color: ${theme.colors.primary};
      box-shadow: ${theme.shadows.sm};
    }
  }
  &[data-variant='ghost'] {
    background: transparent;
    color: ${theme.colors.primary};
    box-shadow: none;
    &:hover:not(:disabled) {
      transform: none;
      background: ${theme.colors.primarySoft};
      box-shadow: none;
    }
  }
  &[data-variant='danger'] {
    background: ${theme.colors.danger};
    color: ${theme.colors.onPrimary};
    box-shadow: none;
    &:hover:not(:disabled) {
      background: #b91c1c;
    }
  }
  &[data-variant='warning'] {
    background: ${theme.colors.warningSoft};
    color: ${theme.colors.warning};
    border-color: rgba(217, 119, 6, 0.28);
    box-shadow: none;
  }
  &[data-variant='success'] {
    background: ${theme.colors.successSoft};
    color: ${theme.colors.success};
    border-color: rgba(14, 159, 110, 0.28);
    box-shadow: none;
  }
  &[data-size='small'] {
    min-height: 36px;
    padding: 0 ${theme.spacing.md};
    font-size: ${theme.fontSizes.xs};
  }
  &[data-size='large'] {
    min-height: 52px;
    padding: 0 ${theme.spacing.xl};
    font-size: ${theme.fontSizes.md};
  }
  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`
