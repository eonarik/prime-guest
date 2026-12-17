import { styled } from '@linaria/react'
import { theme } from 'app/Custom/theme'

export const CallInviteCardStyled = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 6px 20px;
  align-items: center;
  padding: 18px 20px;
  margin: 16px 0;
  border-radius: ${theme.radii.xxl};
  border: 1px solid rgba(124, 58, 237, 0.24);
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.9),
    rgba(239, 240, 255, 0.72)
  );
  backdrop-filter: blur(16px);
  box-shadow: 0 18px 44px rgba(67, 56, 202, 0.12);

  .eyebrow {
    font-size: ${theme.fontSizes.xs};
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: ${theme.colors.accent};
  }

  .slot {
    margin: 4px 0 0;
    font-weight: 700;
    color: ${theme.colors.foreground};
  }

  .code {
    margin: 2px 0 0;
    color: ${theme.colors.secondary};
    font-size: ${theme.fontSizes.sm};
  }

  .code strong {
    color: ${theme.colors.foreground};
    letter-spacing: 0.06em;
  }

  .start {
    display: inline-flex;
    gap: 8px;
    align-items: center;
    justify-content: center;
    min-height: 44px;
    padding: 0 18px;
    border-radius: ${theme.radii.full};
    background: ${theme.backgrounds.gradient};
    color: ${theme.colors.onPrimary};
    font-weight: 700;
    text-decoration: none;
    box-shadow: 0 10px 24px rgba(79, 70, 229, 0.3);
    transition:
      transform ${theme.transitions.fast},
      box-shadow ${theme.transitions.fast};
  }

  .start:hover,
  .start:focus-visible {
    transform: translateY(-1px);
    box-shadow: 0 14px 30px rgba(79, 70, 229, 0.36);
    color: ${theme.colors.onPrimary};
    text-decoration: none;
  }

  .hint {
    grid-column: 1 / -1;
    margin: 0;
    color: ${theme.colors.textMuted};
    font-size: ${theme.fontSizes.xs};
  }

  @media (max-width: ${theme.breakpoints.xs}px) {
    grid-template-columns: minmax(0, 1fr);

    .start {
      width: 100%;
    }
  }
`
