import { styled } from '@linaria/react'
import { theme } from 'app/Custom/theme'

export const AdminChatMessagesStyled = styled.section`
  display: contents;

  .message-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
    margin-top: 20px;
  }
  .message-card {
    min-width: 0;
    padding: 16px;
    border: 1px solid rgba(124, 108, 246, 0.16);
    border-radius: ${theme.radii.xl};
    background: ${theme.backgrounds.glass};
    backdrop-filter: blur(12px);
    box-shadow: 0 10px 26px rgba(49, 40, 116, 0.07);
  }
  .message-meta,
  .message-usage,
  .usage-summary {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 8px 20px;
    overflow-wrap: anywhere;
  }
  .message-meta {
    padding-bottom: 12px;
    border-bottom: 1px solid rgba(124, 108, 246, 0.14);
  }
  .message-usage {
    margin: 12px 0;
    font-size: 13px;
  }
  .usage-summary {
    padding: 16px;
    background: rgba(255, 255, 255, 0.6);
    border: 1px solid rgba(124, 108, 246, 0.16);
    border-radius: ${theme.radii.xl};
  }
  .usage-summary strong,
  .usage-summary small {
    flex-basis: 100%;
  }
  .content {
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    min-width: 0;
  }
  code {
    display: block;
    overflow-wrap: anywhere;
    font-size: 12px;
  }
  .dialogue {
    margin-top: 32px;
    padding: 16px;
    border: 1px solid rgba(124, 108, 246, 0.16);
    border-radius: ${theme.radii.xl};
    background: ${theme.backgrounds.glass};
    backdrop-filter: blur(12px);
  }
  .dialogue article {
    margin-top: 20px;
    border-top: 1px solid rgba(124, 108, 246, 0.14);
    padding-top: 16px;
  }
  .dialogue > button {
    margin: 12px 0;
  }
  [role='alert'] {
    color: #a52424;
  }
  [data-success='false'] {
    color: #a52424;
    font-weight: 700;
  }
  [data-success='true'] {
    color: #287143;
  }
  @media (min-width: 800px) {
    padding: 40px 24px;
  }
`
