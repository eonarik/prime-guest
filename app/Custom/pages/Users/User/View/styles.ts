import { theme } from 'app/Custom/theme'
import { styled } from '@linaria/react'
export const UserPageActionsStyled = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`
export const UserPageViewToolbarStyled = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 20px;
  padding: 24px;
  border: 1px solid rgba(124, 108, 246, 0.18);
  border-radius: ${theme.radii.xxl};
  background: ${theme.backgrounds.glass};
  backdrop-filter: blur(14px);
  box-shadow: 0 14px 34px rgba(49, 40, 116, 0.08);
  .profile-heading {
    flex: 1 1 180px;
    min-width: 0;
  }
  h1 {
    margin: 0 0 8px;
    font-size: clamp(24px, 4vw, 32px);
    line-height: 1.2;
    overflow-wrap: anywhere;
  }
  .profile-meta {
    color: ${theme.colors.text.secondary};
    font-size: 13px;
    margin: 8px 0 0;
  }
`
export const UserPageViewInfoStyled = styled.section`
  padding: 24px;
  border: 1px solid rgba(124, 108, 246, 0.18);
  border-radius: ${theme.radii.xxl};
  background: ${theme.backgrounds.glass};
  backdrop-filter: blur(14px);
  box-shadow: 0 14px 34px rgba(49, 40, 116, 0.08);
  overflow-wrap: anywhere;
  h2 {
    margin: 0 0 16px;
    font-size: 18px;
  }
  .empty-profile {
    margin: 0;
    color: ${theme.colors.text.secondary};
  }
`
export const UserPageViewStyled = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
  gap: 20px;
  .back-link {
    font-size: 14px;
    color: ${theme.colors.text.secondary};
    align-self: flex-start;
    text-decoration: none;
  }
  .back-link:hover {
    color: ${theme.colors.primary};
    text-decoration: underline;
  }
`
