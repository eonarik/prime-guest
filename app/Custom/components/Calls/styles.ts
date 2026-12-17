import { styled } from '@linaria/react'
import { theme } from 'app/Custom/theme'
import { ButtonStyled } from '../../ui/atoms/Button/styles'
export const CallsStyled = styled.section`
  box-sizing: border-box;
  width: 100%;
  margin: 0 auto;
  min-width: 0;
  nav,
  .actions {
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
    align-items: center;
    margin: 16px 0;
  }
  nav a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding: 0 14px;
    border: 1px solid rgba(124, 108, 246, 0.18);
    border-radius: ${theme.radii.full};
    background: ${theme.backgrounds.glass};
    color: ${theme.colors.primary};
    font-weight: 600;
    text-decoration: none;
    backdrop-filter: blur(12px);
    transition:
      border-color ${theme.transitions.fast},
      transform ${theme.transitions.fast};
  }
  nav a:hover {
    border-color: rgba(124, 108, 246, 0.5);
    transform: translateY(-1px);
    text-decoration: none;
  }
  .panel {
    border: 1px solid rgba(124, 108, 246, 0.18);
    background: ${theme.backgrounds.glass};
    backdrop-filter: blur(16px);
    box-shadow: 0 16px 38px rgba(49, 40, 116, 0.09);
    padding: 20px;
    border-radius: ${theme.radii.xxl};
    margin: 20px 0;
    min-width: 0;
  }
  .grid {
    display: grid;
    gap: 16px;
    grid-template-columns: minmax(0, 1fr);
  }
  video {
    width: 100%;
    max-height: 440px;
    background: #162d26;
    border-radius: 12px;
    object-fit: contain;
  }
  audio {
    width: 100%;
  }
  select,
  input:not([type='checkbox']) {
    max-width: 100%;
    min-height: 44px;
    padding: 10px 14px;
    border: 1px solid rgba(124, 108, 246, 0.22);
    border-radius: ${theme.radii.xl};
    font: inherit;
    transition:
      border-color ${theme.transitions.fast},
      box-shadow ${theme.transitions.fast};
  }
  select:focus-visible,
  input:not([type='checkbox']):focus-visible {
    outline: none;
    border-color: ${theme.colors.accent};
    box-shadow: ${theme.shadows.focus};
  }
  label {
    display: block;
    margin: 12px 0;
  }
  label select {
    display: block;
    width: 100%;
    margin-top: 6px;
  }
  meter {
    width: 100%;
    height: 24px;
  }
  [role='alert'] {
    color: #9e2929;
    overflow-wrap: anywhere;
  }
  .hint {
    color: ${theme.colors.text.secondary};
    font-size: 0.9rem;
  }
  .invitation {
    width: 100%;
    box-sizing: border-box;
  }
  h1 {
    font-size: clamp(1.8rem, 4vw, 2.8rem);
    margin: 16px 0;
    color: ${theme.colors.foreground};
  }
  h2 {
    margin: 0 0 14px;
  }
  h3 {
    margin: 12px 0;
  }
  p {
    line-height: 1.65;
  }
  summary {
    cursor: pointer;
    font-weight: 700;
    padding: 4px 0;
  }
  ${ButtonStyled} {
    display: inline-flex;
    gap: 8px;
    align-items: center;
    justify-content: center;
  }
  input,
  select {
    box-sizing: border-box;
    background: rgba(255, 255, 255, 0.82);
    color: ${theme.colors.foreground};
  }
  .eyebrow {
    display: block;
    color: ${theme.colors.primary};
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    margin-bottom: 12px;
  }
  .calls-content {
    padding: 12px 0 40px;
    width: 100%;
    display: grid;
    gap: 24px;
  }
  .page-card {
    padding: 28px;
    border-radius: ${theme.radii.xxl};
    border: 1px solid rgba(124, 108, 246, 0.2);
    background: ${theme.backgrounds.glass};
    backdrop-filter: blur(18px) saturate(140%);
    box-shadow: 0 20px 48px rgba(49, 40, 116, 0.1);
  }
  .page-card > p {
    color: ${theme.colors.text.secondary};
    max-width: 680px;
  }
  .page-group {
    display: grid;
    gap: 12px;
  }
  .create-room {
    margin: 0 auto 32px;
  }
  .call-invite {
    display: flex;
    gap: 16px;
    padding: 20px;
    background: linear-gradient(
      135deg,
      rgba(255, 255, 255, 0.9),
      rgba(239, 240, 255, 0.7)
    );
    border: 1px solid rgba(124, 108, 246, 0.16);
    border-radius: ${theme.radii.xl};
    margin-top: 24px;
  }
  .call-invite svg {
    flex-shrink: 0;
    color: ${theme.colors.primary};
  }
  .call-invite p {
    margin: 6px 0 0;
  }
  .feature-grid {
    display: grid;
    gap: 16px;
  }
  .feature {
    padding: 24px;
    border: 1px solid rgba(124, 108, 246, 0.16);
    border-radius: ${theme.radii.xxl};
    background: ${theme.backgrounds.glass};
    backdrop-filter: blur(14px);
    transition:
      transform ${theme.transitions.fast},
      box-shadow ${theme.transitions.fast};
  }
  .feature:hover {
    transform: translateY(-2px);
    box-shadow: 0 16px 34px rgba(49, 40, 116, 0.12);
  }
  .feature svg {
    color: ${theme.colors.primary};
  }
  .feature p {
    margin-bottom: 0;
  }
  .device-preview {
    position: relative;
  }
  .device-preview video {
    display: block;
    aspect-ratio: 16 / 9;
  }
  .preview-off {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    gap: 12px;
    align-items: center;
    justify-content: center;
    color: #e8d3ba;
    pointer-events: none;
  }
  .device-selects {
    display: grid;
    gap: 12px;
  }
  .device-selects label {
    min-width: 0;
  }
  .device-toggles button {
    flex: 1;
  }
  .prejoin-layout {
    display: grid;
    gap: 24px;
    align-items: start;
    margin: 28px 0;
  }
  .prejoin-layout .panel {
    margin: 0;
  }
  .prejoin-preview video {
    aspect-ratio: 16 / 9;
    display: block;
  }
  .prejoin-preview .grid {
    grid-template-columns: minmax(0, 1fr);
  }
  .join-panel {
    padding: 28px;
  }
  .invitation-panel .panel {
    padding: 16px 0 0;
    border: 0;
    margin: 0;
  }
  @media (min-width: 800px) {
    .device-selects {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .feature-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .prejoin-layout {
      grid-template-columns: minmax(0, 1.4fr) minmax(280px, 1fr);
    }
    .join-panel {
      position: sticky;
      top: 24px;
    }
    .grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
`

export const CallRoomListStyled = styled.section`
  h2 {
    margin: 0 0 8px;
  }
  ul {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  li {
    padding: 12px 0;
  }
  li + li {
    border-top: 1px solid #d8ddd7;
  }
  li:last-child {
    padding-bottom: 0;
  }
  .room-row {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px 16px;
  }
  .room-info {
    flex: 1 1 160px;
    min-width: 0;
    overflow-wrap: anywhere;
  }
  .room-details,
  .room-actions {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
  }
  .room-details {
    margin-top: 4px;
  }
  .room-details span + span::before {
    content: '·';
    margin-right: 8px;
  }
  .room-settings {
    max-width: 560px;
    margin-top: 16px;
  }
  .room-details {
    color: #58665e;
    font-size: 0.9rem;
  }
  .room-confirmation {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
  }
  .room-confirmation p {
    flex-basis: 100%;
    margin: 0;
  }
`
