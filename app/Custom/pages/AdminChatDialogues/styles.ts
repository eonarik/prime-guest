import { styled } from '@linaria/react'
import { theme } from 'app/Custom/theme'

export const AdminChatDialoguesStyled = styled.section`
  display: contents;

  .dialogue-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
  }

  article {
    min-width: 0;
    padding: 16px;
    border: 1px solid rgba(124, 108, 246, 0.16);
    border-radius: ${theme.radii.xl};
    background: ${theme.backgrounds.glass};
    backdrop-filter: blur(12px);
    box-shadow: 0 10px 26px rgba(49, 40, 116, 0.07);
    overflow-wrap: anywhere;
    transition:
      transform ${theme.transitions.fast},
      box-shadow ${theme.transitions.fast};
  }

  article:hover {
    transform: translateY(-2px);
    box-shadow: 0 16px 34px rgba(49, 40, 116, 0.12);
  }

  .content {
    white-space: pre-wrap;
  }

  .dialogue-toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 16px;

    > a,
    > span {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }

    svg {
      flex-shrink: 0;
    }
  }

  [role='alert'],
  .error-count {
    color: #a52424;
  }

  @media (min-width: 800px) {
    padding: 40px 24px;
  }
`
