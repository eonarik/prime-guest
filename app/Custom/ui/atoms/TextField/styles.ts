import { styled } from '@linaria/react'
import { theme } from '../../../theme'

export const TextFieldStyled = styled.span`
  display: block;
  position: relative;
  width: 100%;
  min-width: 0;

  input {
    width: 100%;
    box-sizing: border-box;
    min-height: ${theme.tapTarget};
    padding: 11px 14px;
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.radii.md};
    background: ${theme.backgrounds.paper};
    color: ${theme.colors.text.primary};
    font: inherit;
    font-size: ${theme.fontSizes.md};
    transition:
      border-color ${theme.transitions.fast},
      box-shadow ${theme.transitions.fast};
  }

  input::placeholder {
    color: ${theme.colors.textMuted};
  }

  input:hover:not(:disabled) {
    border-color: ${theme.colors.borderStrong};
  }

  input:focus-visible {
    border-color: ${theme.colors.primary};
    box-shadow: ${theme.shadows.focus};
    outline: none;
  }

  &&&& input {
    display: block;
    margin: 0;
  }

  &&[data-reveal] input {
    padding-right: 52px;
  }

  input[data-masked] {
    -webkit-text-security: disc;
  }

  input:disabled {
    background: ${theme.colors.gray[100]};
    opacity: 0.7;
  }

  input[type='search'] {
    appearance: none;
  }

  input[type='search']::-webkit-search-cancel-button {
    cursor: pointer;
  }

  && > button {
    position: absolute;
    right: 0;
    top: 0;
    bottom: 0;
    width: 46px;
    min-height: 0;
    padding: 0;
    border-radius: 0 ${theme.radii.md} ${theme.radii.md} 0;

    [data-icon='action'] {
      display: none;
    }

    &:focus-visible:not(:disabled) {
      [data-icon='state'] {
        display: none;
      }
      [data-icon='action'] {
        display: block;
      }
    }

    @media (hover: hover) {
      &:hover:not(:disabled) {
        [data-icon='state'] {
          display: none;
        }
        [data-icon='action'] {
          display: block;
        }
      }
    }
  }
`
