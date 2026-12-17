import { styled } from '@linaria/react'
import { theme } from 'app/Custom/theme'

export const AdminChatDialogueStyled = styled.section`
  display: contents;

  code,
  .metadata {
    overflow-wrap: anywhere;
    color: ${theme.colors.text.secondary};
    font-size: 13px;
  }
  .content {
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    line-height: 1.6;
  }
  [role='alert'] {
    color: #a52424;
  }
  @media (min-width: 800px) {
    padding: 40px 32px 64px;
  }
`
