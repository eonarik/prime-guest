import { styled } from '@linaria/react'
import { theme } from 'app/Custom/theme'

export const SignInPageStyled = styled.section`
  box-sizing: border-box;
  width: calc(100% - 32px);
  max-width: 460px;
  margin: 40px auto;
  padding: 28px;
  border: 1px solid rgba(124, 108, 246, 0.22);
  border-radius: ${theme.radii.xxl};
  background: ${theme.backgrounds.glass};
  backdrop-filter: blur(18px) saturate(140%);
  box-shadow: 0 24px 60px rgba(49, 40, 116, 0.12);
  h1 {
    margin: 0 0 12px;
  }
  > p {
    margin: 0 0 24px;
    color: ${theme.colors.text.secondary};
  }
  @media (min-width: 560px) {
    margin: 64px auto;
    padding: 36px;
  }
`

export const SignInRegistrationStyled = styled.div`
  margin-top: 24px;
  padding-top: 24px;
  border-top: 1px solid rgba(124, 108, 246, 0.16);
  text-align: center;

  > p {
    margin: 0 0 12px;
    color: ${theme.colors.text.primary};
  }

  > a {
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    min-height: 46px;
    padding: 10px 16px;
    border: 1px solid rgba(124, 108, 246, 0.35);
    border-radius: ${theme.radii.full};
    color: ${theme.colors.primary};
    font-weight: 700;
    background: rgba(255, 255, 255, 0.6);
    text-decoration: none;
    transition:
      border-color ${theme.transitions.fast},
      background ${theme.transitions.fast};

    &:hover {
      border-color: ${theme.colors.accent};
      background: ${theme.colors.accentSoft};
    }
  }
`
