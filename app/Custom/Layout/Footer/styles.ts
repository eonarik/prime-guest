import { styled } from '@linaria/react'
import { theme } from '../../theme'

export const FooterStyled = styled.footer`
  position: relative;
  margin-top: auto;
  padding: 32px 24px 24px;
  overflow: hidden;
  border-top: 1px solid rgba(124, 58, 237, 0.16);
  background: linear-gradient(
    180deg,
    rgba(255, 255, 255, 0.55) 0%,
    rgba(245, 244, 255, 0.9) 100%
  );
  backdrop-filter: blur(18px);

  @media (min-width: ${theme.breakpoints.sm}px) {
    padding: 48px 40px 28px;
  }
`

export const FooterGlowStyled = styled.div`
  position: absolute;
  inset: -120px 10% auto;
  height: 240px;
  pointer-events: none;
  background: radial-gradient(
    circle at 50% 0%,
    rgba(124, 58, 237, 0.2),
    transparent 70%
  );
`

export const FooterInnerStyled = styled.div`
  position: relative;
  display: grid;
  gap: 32px;
  max-width: 1328px;
  margin: 0 auto;

  @media (min-width: ${theme.breakpoints.sm}px) {
    grid-template-columns: minmax(240px, 1.1fr) minmax(0, 2fr);
    gap: 48px;
  }
`

export const FooterBrandStyled = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;

  .logo {
    display: inline-flex;
    align-items: baseline;
    gap: 6px;
    font-size: 22px;
    font-weight: 800;
    letter-spacing: -0.02em;
    color: ${theme.colors.primary};
  }

  .logo:hover {
    text-decoration: none;
  }

  .logo span {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.14em;
    color: ${theme.colors.onPrimary};
    padding: 3px 7px;
    border-radius: 6px;
    background: ${theme.backgrounds.gradient};
    box-shadow: 0 6px 16px rgba(79, 70, 229, 0.28);
  }

  p {
    max-width: 320px;
    font-size: 14px;
    line-height: 1.6;
    color: ${theme.colors.text.secondary};
  }

  .status {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 12px;
    font-weight: 600;
    color: ${theme.colors.secondary};
  }

  .status i {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: ${theme.colors.success};
    box-shadow: 0 0 0 5px rgba(34, 197, 94, 0.14);
    animation: footerPulse 2.8s ease-in-out infinite;
  }

  @keyframes footerPulse {
    0%,
    100% {
      box-shadow: 0 0 0 5px rgba(34, 197, 94, 0.14);
    }
    50% {
      box-shadow: 0 0 0 8px rgba(34, 197, 94, 0);
    }
  }
`

export const FooterNavStyled = styled.nav`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;

  @media (min-width: ${theme.breakpoints.sm}px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`

export const FooterColumnStyled = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;

  h3 {
    margin: 0 0 2px;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: ${theme.colors.muted};
  }

  a,
  button {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 0;
    border: 0;
    background: none;
    font-size: 14px;
    line-height: 1.4;
    color: ${theme.colors.text.secondary};
    text-align: left;
    transition: color ${theme.transitions.fast};
  }

  a:hover,
  button:hover {
    color: ${theme.colors.primary};
    text-decoration: none;
  }
`

export const FooterBottomStyled = styled.div`
  position: relative;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px 24px;
  max-width: 1328px;
  margin: 32px auto 0;
  padding-top: 20px;
  border-top: 1px solid rgba(124, 58, 237, 0.12);
  font-size: 12px;
  color: ${theme.colors.muted};

  a {
    color: ${theme.colors.secondary};
  }
`
