import { styled } from '@linaria/react'
import { theme } from 'app/Custom/theme'

export const AdminAnalyticsStyled = styled.section`
  display: contents;

  .cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: 16px;
    margin: 24px 0;
  }

  .funnel {
    display: grid;
    gap: 8px;
    max-width: 720px;
  }

  .funnel-row {
    display: grid;
    grid-template-columns: 150px 1fr 48px;
    gap: 12px;
    align-items: center;
  }

  .funnel-bar {
    height: 16px;
    border-radius: 4px;
    background: ${theme.colors.border};
    overflow: hidden;
  }

  .funnel-bar > span {
    display: block;
    height: 100%;
    background: #3f6212;
  }

  .funnel-count {
    text-align: right;
    color: ${theme.colors.textMuted};
  }

  [role='alert'] {
    color: #a52424;
  }

  @media (min-width: 800px) {
    padding: 40px 24px;
  }
`
