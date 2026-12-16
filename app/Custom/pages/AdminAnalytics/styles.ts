import { styled } from '@linaria/react'
import { theme } from 'app/Custom/theme'

export const AdminAnalyticsStyled = styled.section`
  display: contents;

  nav {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    margin: 16px 0;
  }

  .cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: 16px;
    margin: 24px 0;
  }

  .card {
    padding: 16px;
    border: 1px solid ${theme.colors.border};
    border-radius: 8px;
  }

  .card strong {
    display: block;
    font-size: 28px;
    line-height: 1.2;
  }

  .card span {
    color: ${theme.colors.textMuted};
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
