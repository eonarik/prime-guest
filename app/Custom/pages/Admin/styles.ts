import { styled } from '@linaria/react'
import { theme } from 'app/Custom/theme'

export const AdminPageStyled = styled.section`
  display: contents;

  h1 {
    margin: 0 0 12px;
    font-size: 32px;
  }
  .intro {
    color: ${theme.colors.text.secondary};
    margin: 0 0 32px;
  }
  .section-links {
    display: grid;
    gap: 20px;
  }
  .section-card {
    display: flex;
    align-items: flex-start;
    gap: 16px;
    padding: 24px;
    background: ${theme.backgrounds.glass};
    backdrop-filter: blur(14px) saturate(140%);
    border: 1px solid rgba(124, 108, 246, 0.18);
    border-radius: ${theme.radii.xxl};
    color: ${theme.colors.primary};
    text-decoration: none;
    box-shadow: 0 14px 34px rgba(49, 40, 116, 0.08);
    transition:
      transform ${theme.transitions.fast},
      border-color ${theme.transitions.fast},
      box-shadow ${theme.transitions.fast};
  }
  .section-card:hover {
    border-color: rgba(124, 108, 246, 0.5);
    transform: translateY(-2px);
    box-shadow: 0 20px 44px rgba(49, 40, 116, 0.12);
  }
  .section-card strong {
    display: block;
    font-size: 20px;
    margin-bottom: 8px;
  }
  .description {
    display: block;
    color: ${theme.colors.text.secondary};
    line-height: 1.6;
  }
  .icon {
    font-size: 24px;
  }
  .arrow {
    margin-left: auto;
    font-size: 24px;
  }
  @media (min-width: 800px) {
    padding: 56px 32px 96px;
    h1 {
      font-size: 40px;
    }
    .section-links {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
`
