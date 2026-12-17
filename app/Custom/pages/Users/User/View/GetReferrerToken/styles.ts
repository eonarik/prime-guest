import { theme } from 'app/Custom/theme'
import { styled } from '@linaria/react'

export const GetReferrerTokenTextStyled = styled.div`
  margin: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1 1 100%;
  @media (min-width: 560px) {
    flex: 1;
  }
  min-width: 0;
`

export const GetReferrerTokenRowStyled = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  min-width: 0;
  gap: 10px;
`

export const GetReferrerTokenStyled = styled.section`
  padding: 24px;
  border: 1px solid rgba(124, 108, 246, 0.18);
  border-radius: ${theme.radii.xxl};
  background: ${theme.backgrounds.glass};
  backdrop-filter: blur(14px);
  box-shadow: 0 14px 34px rgba(49, 40, 116, 0.08);
  h2 {
    margin: 0;
    font-size: 18px;
  }
  .section-description {
    margin: 0;
    color: ${theme.colors.text.secondary};
    font-size: 14px;
  }
  display: flex;
  flex-direction: column;
  min-width: 0;
  gap: 15px;
`
