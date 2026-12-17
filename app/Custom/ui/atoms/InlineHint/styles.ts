import { styled } from '@linaria/react'
import { theme } from 'app/Custom/theme'

export const InlineHintStyled = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 24px;
  padding: 4px 10px;
  border-radius: ${theme.radii.full};
  background: rgba(124, 108, 246, 0.1);
  border: 1px solid rgba(124, 108, 246, 0.18);
  color: ${theme.colors.secondary};
  font-size: ${theme.fontSizes.xs};
  line-height: 1.4;

  svg {
    flex: none;
    color: ${theme.colors.accent};
  }

  &[data-tone='warning'] {
    background: ${theme.colors.warningBg};
    border-color: rgba(245, 158, 11, 0.28);
  }

  &[data-tone='warning'] svg {
    color: ${theme.colors.warning};
  }

  &[data-tone='success'] {
    background: ${theme.colors.successBg};
    border-color: rgba(16, 185, 129, 0.28);
  }

  &[data-tone='success'] svg {
    color: ${theme.colors.success};
  }
`
