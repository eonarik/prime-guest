import { styled } from '@linaria/react'
import { theme } from '../../theme'

export const CallsHeaderStyled = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  flex-shrink: 0;
  gap: 4px;
  margin-left: auto;
  &[hidden] {
    display: none;
  }
  .call-item {
    font-size: 14px;
  }
  summary {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border: 1px solid rgba(124, 108, 246, 0.2);
    border-radius: ${theme.radii.xl};
    background: ${theme.backgrounds.glass};
    backdrop-filter: blur(12px);
    list-style: none;
    cursor: pointer;
  }
  summary::-webkit-details-marker {
    display: none;
  }
  summary:hover,
  .call-item[open] summary {
    border-color: rgba(124, 108, 246, 0.5);
    background: ${theme.colors.accentSoft};
  }
  .call-dropdown {
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    width: min(300px, calc(100vw - 32px));
    max-height: calc(100dvh - 72px);
    overflow-y: auto;
    padding: 8px;
    border: 1px solid rgba(124, 108, 246, 0.2);
    border-radius: ${theme.radii.xl};
    background: rgba(255, 255, 255, 0.94);
    backdrop-filter: blur(18px) saturate(140%);
    box-shadow: 0 18px 40px rgba(49, 40, 116, 0.16);
  }
  .call-link,
  .call-status,
  button {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    padding: 10px;
    border-radius: 8px;
    color: inherit;
    text-align: left;
    overflow-wrap: anywhere;
  }
  svg {
    flex-shrink: 0;
  }
  .call-link {
    font-weight: 700;
    text-decoration: none;
  }
  .call-status {
    font-size: 12px;
    color: ${theme.colors.text.secondary};
  }
  button {
    border: 0;
    background: transparent;
    font: inherit;
    cursor: pointer;
  }
  .call-link:hover,
  button:hover {
    background: ${theme.colors.accentSoft};
  }
  button[aria-pressed='true'] {
    background: rgba(124, 108, 246, 0.16);
  }
  .call-leave,
  [data-error='true'] {
    color: #a52d28;
  }
  button:disabled {
    opacity: 0.5;
    cursor: default;
  }
  :focus-visible {
    outline: 2px solid ${theme.colors.accent};
    outline-offset: 2px;
  }
`
