import { styled } from '@linaria/react'
import { theme } from 'app/Custom/theme'

export const MainPageViewStyled = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing['3xl']};
  padding: ${theme.spacing.lg} ${theme.spacing.lg} ${theme.spacing['4xl']};
  max-width: ${theme.container};
  margin: 0 auto;

  .hero {
    position: relative;
    display: grid;
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
    gap: ${theme.spacing['2xl']};
    align-items: center;
    padding: ${theme.spacing['3xl']};
    border-radius: ${theme.radii.xxl};
    background:
      radial-gradient(
        circle at 92% 8%,
        rgba(124, 58, 237, 0.16),
        transparent 42%
      ),
      radial-gradient(
        circle at 4% 96%,
        rgba(67, 56, 202, 0.12),
        transparent 46%
      ),
      ${theme.backgrounds.glass};
    border: 1px solid rgba(67, 56, 202, 0.14);
    backdrop-filter: blur(18px);
    box-shadow: ${theme.shadows.lg};
    overflow: hidden;

    h1 {
      margin-top: ${theme.spacing.lg};
      font-size: clamp(36px, 4.6vw, 58px);
      line-height: 1.06;
      letter-spacing: -0.03em;
      font-weight: 700;
      color: ${theme.colors.text.primary};
    }

    .lead {
      margin-top: ${theme.spacing.lg};
      max-width: 560px;
      font-size: ${theme.fontSizes.lg};
      line-height: 1.65;
      color: ${theme.colors.text.secondary};
    }

    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: ${theme.spacing.sm};
      margin-top: ${theme.spacing.xl};
    }

    .hint {
      margin-top: ${theme.spacing.md};
      font-size: ${theme.fontSizes.xs};
      color: ${theme.colors.text.secondary};
    }
  }

  .actions button,
  .actions a {
    display: inline-flex;
    align-items: center;
    gap: ${theme.spacing.xs};
    min-height: 52px;
    border: 1px solid transparent;
    border-radius: ${theme.radii.md};
    padding: 0 ${theme.spacing.xl};
    font-size: ${theme.fontSizes.md};
    font-weight: 600;
    text-decoration: none;
    transition:
      transform ${theme.transitions.fast},
      box-shadow ${theme.transitions.fast},
      background-color ${theme.transitions.fast},
      border-color ${theme.transitions.fast};
  }

  .actions button:hover,
  .actions a:hover {
    transform: translateY(-2px);
    text-decoration: none;
  }

  .actions .primary {
    background: ${theme.backgrounds.gradient};
    color: ${theme.colors.onPrimary};
    box-shadow: ${theme.shadows.primary};
  }

  .hero .actions .primary {
    animation: heroPulse 2.4s ease-in-out infinite;
  }

  .hero .actions .primary:hover {
    animation-play-state: paused;
  }

  @keyframes heroPulse {
    0%,
    100% {
      box-shadow: 0 0 0 0 rgba(67, 56, 202, 0.35);
    }
    50% {
      box-shadow: 0 0 0 10px rgba(67, 56, 202, 0);
    }
  }

  .actions .primary:hover {
    box-shadow: 0 12px 32px rgba(67, 56, 202, 0.36);
  }

  .actions .secondary {
    background: ${theme.colors.background};
    color: ${theme.colors.text.primary};
    border-color: ${theme.colors.borderStrong};
  }

  .actions .secondary:hover {
    border-color: ${theme.colors.primary};
    color: ${theme.colors.primary};
  }

  .actions .light {
    background: ${theme.colors.onPrimary};
    color: ${theme.colors.primary};
    box-shadow: ${theme.shadows.sm};
  }

  .actions .secondary.light {
    background: transparent;
    color: ${theme.colors.onPrimary};
    border-color: rgba(255, 255, 255, 0.38);
    box-shadow: none;
  }

  .actions .secondary.light:hover {
    border-color: ${theme.colors.onPrimary};
    color: ${theme.colors.onPrimary};
    background: rgba(255, 255, 255, 0.12);
  }

  .dialogue {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: ${theme.spacing.lg};
    border-radius: ${theme.radii.xl};
    background: rgba(255, 255, 255, 0.82);
    border: 1px solid rgba(255, 255, 255, 0.9);
    backdrop-filter: blur(16px);
    box-shadow: ${theme.shadows.md};
  }

  .dialogue-head {
    display: flex;
    align-items: center;
    gap: ${theme.spacing.xs};
    padding-bottom: ${theme.spacing.sm};
    font-weight: 600;
    color: ${theme.colors.text.primary};
  }

  .dialogue-head .dot {
    width: 9px;
    height: 9px;
    border-radius: ${theme.radii.full};
    background: ${theme.colors.success};
    box-shadow: 0 0 0 4px ${theme.colors.successSoft};
  }

  .dialogue-head .status {
    margin-left: auto;
    font-size: ${theme.fontSizes.xs};
    font-weight: 500;
    color: ${theme.colors.success};
  }

  .bubble {
    max-width: 92%;
    padding: 12px 14px;
    border-radius: ${theme.radii.lg};
    font-size: ${theme.fontSizes.sm};
    line-height: 1.5;
  }

  .bubble.visitor {
    align-self: flex-end;
    background: ${theme.backgrounds.gradient};
    color: ${theme.colors.onPrimary};
    border-bottom-right-radius: ${theme.radii.sm};
    box-shadow: ${theme.shadows.primary};
  }

  .bubble.agent {
    align-self: flex-start;
    background: ${theme.colors.background};
    color: ${theme.colors.text.primary};
    border: 1px solid ${theme.colors.border};
    border-bottom-left-radius: ${theme.radii.sm};
    box-shadow: ${theme.shadows.xs};
  }

  .booking {
    display: flex;
    align-items: center;
    gap: ${theme.spacing.sm};
    margin-top: ${theme.spacing.xs};
    padding: 12px 14px;
    border-radius: ${theme.radii.md};
    background: ${theme.colors.successSoft};
    color: ${theme.colors.success};
    border: 1px solid rgba(14, 159, 110, 0.22);

    div {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    strong {
      font-size: ${theme.fontSizes.sm};
    }
    span {
      font-size: ${theme.fontSizes.xs};
    }
  }

  .proof {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: ${theme.spacing.md};
  }

  .flow,
  .trust {
    display: flex;
    flex-direction: column;
    gap: ${theme.spacing.xl};
  }

  .flow ol {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: ${theme.spacing.md};
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .trust-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: ${theme.spacing.md};
  }

  .cta {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: ${theme.spacing.xl};
    padding: ${theme.spacing['3xl']};
    border-radius: ${theme.radii.xxl};
    background:
      radial-gradient(
        circle at 88% 10%,
        rgba(124, 58, 237, 0.42),
        transparent 46%
      ),
      linear-gradient(135deg, #1e1b4b 0%, #312e81 58%, #4338ca 100%);
    box-shadow: ${theme.shadows.lg};
    overflow: hidden;
  }

  .cta .actions {
    margin-top: 0;
  }

  @media (max-width: ${theme.breakpoints.md}px) {
    gap: ${theme.spacing['2xl']};

    .hero {
      grid-template-columns: 1fr;
      padding: ${theme.spacing.xl};
    }
    .proof,
    .trust-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .flow ol {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: ${theme.breakpoints.xs}px) {
    padding: ${theme.spacing.md} ${theme.spacing.md} ${theme.spacing['2xl']};

    .hero {
      padding: ${theme.spacing.lg};
      border-radius: ${theme.radii.xl};
    }
    .proof,
    .trust-grid,
    .flow ol {
      grid-template-columns: 1fr;
    }
    .actions {
      flex-direction: column;
      align-items: stretch;
    }
    .actions button,
    .actions a {
      justify-content: center;
    }
    .cta {
      padding: ${theme.spacing.xl};
    }
  }
`
