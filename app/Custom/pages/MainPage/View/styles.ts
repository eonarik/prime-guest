import { styled } from '@linaria/react'
import { theme } from 'app/Custom/theme'

export const MainPageViewStyled = styled.div`
  display: flex;
  flex-direction: column;
  gap: 96px;
  padding: 24px 24px 96px;
  max-width: 1200px;
  margin: 0 auto;

  .eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    margin: 0 0 16px;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: ${theme.colors.secondary};
  }

  .hero {
    position: relative;
    display: grid;
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
    gap: 56px;
    align-items: center;
    padding: 72px;
    border-radius: 32px;
    background:
      radial-gradient(
        circle at 88% 12%,
        rgba(251, 191, 36, 0.22),
        transparent 42%
      ),
      radial-gradient(
        circle at 8% 92%,
        rgba(16, 185, 129, 0.24),
        transparent 46%
      ),
      linear-gradient(135deg, #102a20 0%, #173f2e 55%, #1d4b37 100%);
    color: ${theme.colors.text.light};
    overflow: hidden;
    box-shadow: 0 32px 64px rgba(16, 42, 32, 0.22);

    .eyebrow {
      color: #a7f3d0;
    }

    h1 {
      font-size: clamp(34px, 4.4vw, 58px);
      line-height: 1.05;
      letter-spacing: -0.03em;
      font-weight: 700;
    }

    .lead {
      margin-top: 24px;
      max-width: 560px;
      font-size: 18px;
      line-height: 1.65;
      color: rgba(255, 255, 255, 0.78);
    }

    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      margin-top: 32px;
    }

    .hint {
      margin-top: 20px;
      font-size: 13px;
      color: rgba(255, 255, 255, 0.52);
    }
  }

  .actions button,
  .actions a {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    border: 0;
    border-radius: 999px;
    padding: 15px 24px;
    font-size: 15px;
    font-weight: 700;
    transition:
      transform 0.15s ease,
      box-shadow 0.15s ease,
      background 0.15s ease;
  }

  .actions button:hover,
  .actions a:hover {
    transform: translateY(-2px);
    text-decoration: none;
  }

  .actions .primary {
    background: #fbbf24;
    color: #102a20;
    box-shadow: 0 12px 28px rgba(251, 191, 36, 0.28);
  }

  .actions .primary:hover {
    background: #fcd34d;
  }

  .actions .secondary {
    background: rgba(255, 255, 255, 0.1);
    color: #fff;
    border: 1px solid rgba(255, 255, 255, 0.22);
  }

  .actions .secondary:hover {
    background: rgba(255, 255, 255, 0.16);
  }

  .dialogue {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 22px;
    border-radius: 24px;
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.16);
    backdrop-filter: blur(14px);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14);
  }

  .dialogue-head {
    display: flex;
    align-items: center;
    gap: 8px;
    padding-bottom: 12px;
    margin-bottom: 4px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.12);
    font-size: 13px;
    font-weight: 700;
  }

  .dialogue-head .dot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: #34d399;
    box-shadow: 0 0 0 4px rgba(52, 211, 153, 0.18);
  }

  .dialogue-head .status {
    margin-left: auto;
    font-weight: 600;
    color: rgba(255, 255, 255, 0.5);
  }

  .bubble {
    max-width: 88%;
    padding: 11px 14px;
    border-radius: 14px;
    font-size: 13.5px;
    line-height: 1.5;
  }

  .bubble.visitor {
    align-self: flex-end;
    background: rgba(255, 255, 255, 0.16);
    border-bottom-right-radius: 4px;
  }

  .bubble.agent {
    align-self: flex-start;
    background: rgba(16, 185, 129, 0.16);
    border: 1px solid rgba(52, 211, 153, 0.22);
    border-bottom-left-radius: 4px;
  }

  .booking {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-top: 8px;
    padding: 13px 14px;
    border-radius: 14px;
    background: #fbbf24;
    color: #102a20;
  }

  .booking div {
    display: flex;
    flex-direction: column;
    line-height: 1.35;
  }

  .booking strong {
    font-size: 13px;
  }

  .booking span {
    font-size: 11.5px;
    opacity: 0.72;
  }

  .proof {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 18px;
    margin-top: -64px;
    padding: 0 24px;
  }

  .proof article {
    padding: 26px;
    border-radius: 20px;
    background: ${theme.backgrounds.paper};
    border: 1px solid ${theme.colors.divider};
    box-shadow: 0 18px 40px rgba(32, 55, 44, 0.07);
  }

  .proof strong {
    display: block;
    font-size: 34px;
    line-height: 1;
    color: ${theme.colors.primary};
    letter-spacing: -0.02em;
  }

  .proof span {
    display: block;
    margin-top: 8px;
    font-weight: 700;
    font-size: 15px;
  }

  .proof p {
    margin-top: 8px;
    font-size: 14px;
    line-height: 1.55;
    color: ${theme.colors.text.secondary};
  }

  .section-head {
    max-width: 640px;
    margin-bottom: 40px;
  }

  .section-head h2,
  .cta h2 {
    font-size: clamp(28px, 3vw, 40px);
    line-height: 1.12;
    letter-spacing: -0.025em;
    color: ${theme.colors.primary};
  }

  .section-head > p:last-child {
    margin-top: 16px;
    font-size: 16px;
    line-height: 1.6;
    color: ${theme.colors.text.secondary};
  }

  .flow ol {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 18px;
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .flow li {
    position: relative;
    padding: 26px;
    border-radius: 20px;
    background: ${theme.backgrounds.paper};
    border: 1px solid ${theme.colors.divider};
    color: ${theme.colors.primary};
  }

  .flow li svg {
    margin-top: 34px;
  }

  .flow li .number {
    position: absolute;
    top: 20px;
    right: 22px;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: ${theme.colors.muted};
  }

  .flow h3 {
    margin-top: 16px;
    font-size: 17px;
    line-height: 1.3;
  }

  .flow li p {
    margin-top: 10px;
    font-size: 14px;
    line-height: 1.6;
    color: ${theme.colors.text.secondary};
  }

  .trust {
    padding: 56px;
    border-radius: 28px;
    background: #f1efe6;
    border: 1px solid #e3e0d2;
  }

  .trust-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 20px;
  }

  .trust-grid article {
    padding: 26px;
    border-radius: 18px;
    background: #fff;
    border: 1px solid #e7e4d7;
  }

  .trust-grid svg {
    color: ${theme.colors.primary};
  }

  .trust-grid h3 {
    margin-top: 14px;
    font-size: 17px;
    color: ${theme.colors.primary};
  }

  .trust-grid p {
    margin-top: 8px;
    font-size: 14px;
    line-height: 1.6;
    color: ${theme.colors.text.secondary};
  }

  .cta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 32px;
    padding: 48px 56px;
    border-radius: 28px;
    background:
      radial-gradient(
        circle at 92% 20%,
        rgba(251, 191, 36, 0.24),
        transparent 40%
      ),
      #173f2e;
    color: #fff;
  }

  .cta .eyebrow {
    color: #a7f3d0;
  }

  .cta h2 {
    color: #fff;
  }

  .cta p {
    margin-top: 14px;
    max-width: 620px;
    font-size: 15px;
    line-height: 1.6;
    color: rgba(255, 255, 255, 0.72);
  }

  .cta .actions {
    flex-shrink: 0;
  }

  .actions .primary.light {
    background: #fbbf24;
    color: #102a20;
  }

  .actions .secondary.light {
    background: transparent;
    border: 1px solid rgba(255, 255, 255, 0.32);
    color: #fff;
  }

  @media (max-width: ${theme.breakpoints.md}px) {
    gap: 64px;
    padding: 16px 16px 64px;

    .hero {
      grid-template-columns: 1fr;
      padding: 40px 28px;
      gap: 36px;
    }

    .proof {
      grid-template-columns: 1fr;
      margin-top: -32px;
      padding: 0;
    }

    .flow ol,
    .trust-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .trust {
      padding: 32px 24px;
    }

    .cta {
      flex-direction: column;
      align-items: flex-start;
      padding: 36px 28px;
    }
  }

  @media (max-width: ${theme.breakpoints.xs}px) {
    gap: 48px;

    .hero {
      padding: 32px 22px;
      border-radius: 22px;
    }

    .hero .actions {
      width: 100%;
    }

    .hero .actions button,
    .hero .actions a,
    .cta .actions button,
    .cta .actions a {
      width: 100%;
      justify-content: center;
    }

    .flow ol,
    .trust-grid {
      grid-template-columns: 1fr;
    }

    .cta {
      padding: 28px 22px;
    }
  }
`
