import { styled } from '@linaria/react'
import { theme } from '../../../theme'

export const ChatWidgetContainer = styled.div`
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 1000;
`

export const ChatContentContainer = styled.div`
  display: grid;
  flex: 1;
  min-height: 0;
  overflow: auto;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  box-sizing: border-box;

  /* 
    This is so the scroll is inside the container, not the entire view
  */
  height: 100%;
  overflow: auto;

  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: minmax(0, 1fr) auto;
  &[data-has-messages='true'] {
    grid-template-rows: minmax(0, 1fr) auto;
    align-content: start;
  }
`

export const ChatWindow = styled.div`
  position: fixed;
  z-index: 1000;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100%;
  height: 100%;
  max-height: 100dvh;
  border-radius: 0;
  background: rgba(255, 255, 255, 0.84);
  backdrop-filter: blur(24px) saturate(150%);
  border: 1px solid rgba(124, 58, 237, 0.2);
  box-shadow:
    0 30px 80px rgba(67, 56, 202, 0.24),
    inset 0 1px 0 rgba(255, 255, 255, 0.7);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  animation: chatFadeIn 0.2s ease-out;
  @keyframes chatFadeIn {
    from {
      opacity: 0;
      transform: translateY(20px) scale(0.95);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  @media (min-width: 480px) {
    top: auto;
    left: auto;
    bottom: 20px;
    right: 20px;
    width: 380px;
    height: min(500px, calc(100dvh - 80px));
    max-height: calc(100dvh - 80px);
    border-radius: 24px;
    &[data-expanded='true'] {
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      width: 100%;
      height: 100%;
      max-height: 100dvh;
      border-radius: 0;
      border: 0;
    }
  }
`

export const ChatHeader = styled.div`
  &[data-draggable='true'] {
    cursor: grab;
  }

  &[data-dragging='true'] {
    cursor: grabbing;
  }

  padding: 16px 20px;
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.9),
    rgba(238, 237, 255, 0.86)
  );
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  justify-content: space-between;
  border-bottom: 1px solid rgba(124, 58, 237, 0.16);
`

export const ChatHeaderAvatar = styled.span`
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  flex: 0 0 auto;
  border-radius: ${theme.radii.full};
  background: ${theme.backgrounds.gradient};
  color: ${theme.colors.onPrimary};
  font-size: 1rem;
  box-shadow: ${theme.shadows.primary};
`

export const ChatHeaderInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  margin-right: auto;
`

export const ChatTitle = styled.h3`
  margin: 0;
  font-size: ${theme.fontSizes.md};
  font-weight: 700;
  color: ${theme.colors.text.primary};
`

export const ChatSubtitle = styled.span`
  font-size: ${theme.fontSizes.xs};
  color: ${theme.colors.muted};
`

export const ChatOnlineBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: 0 0 auto;
  padding: 4px 10px;
  border-radius: ${theme.radii.full};
  background: ${theme.colors.successSoft};
  color: ${theme.colors.success};
  font-size: ${theme.fontSizes.xs};
  font-weight: 600;
  white-space: nowrap;

  &::before {
    content: '';
    width: 6px;
    height: 6px;
    border-radius: ${theme.radii.full};
    background: currentColor;
  }

  @media (max-width: 520px) {
    display: none;
  }
`

export const HeaderButtons = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`

export const HeaderButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${theme.colors.secondary};
  transition: color 0.2s;

  &:hover {
    color: ${theme.colors.primary};
  }

  svg {
    width: 20px;
    height: 20px;
  }
`

export const ExpandButton = styled(HeaderButton)`
  display: none;

  @media (min-width: 560px) {
    display: flex;
  }
`

export const CloseButton = styled(HeaderButton)``

export const ChatMessages = styled.div`
  box-sizing: border-box;
  flex: 1;
  overflow-y: auto;
  overflow-anchor: none;
  padding: 24px;
  padding-bottom: calc(24px + var(--chat-response-space, 0px));

  > * {
    flex-shrink: 0;
  }
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin: 0 auto;
  width: 100%;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background: rgba(0, 0, 0, 0.1);
    border-radius: 3px;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: rgba(0, 0, 0, 0.2);
  }
`

export const ChatPrivacyNote = styled.p`
  margin: ${theme.spacing.xs} auto 0;
  max-width: 560px;
  text-align: center;
  font-size: ${theme.fontSizes.xs};
  line-height: 1.4;
  color: ${theme.colors.muted};
`

export const ChatInputContainer = styled.div`
  box-sizing: border-box;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 16px 24px 24px;
  background: linear-gradient(
    180deg,
    rgba(255, 255, 255, 0),
    rgba(255, 255, 255, 0.72) 32%
  );
  grid-row: 2;
`

export const ChatField = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: flex-start;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
`

export const ChatForm = styled.form`
  display: flex;
  gap: 12px;
  align-items: center;
  margin: 0 auto;
  background: rgba(255, 255, 255, 0.78);
  backdrop-filter: blur(14px);
  border-radius: 24px;
  padding: 8px 8px 8px 16px;
  box-shadow: 0 14px 34px rgba(67, 56, 202, 0.12);
  border: 1px solid rgba(124, 58, 237, 0.22);

  &:focus-within {
    border-color: rgba(124, 58, 237, 0.5);
    box-shadow:
      0 14px 34px rgba(67, 56, 202, 0.14),
      ${theme.shadows.focus};
  }
`

export const ChatTextarea = styled.textarea`
  flex: 1;
  min-width: 0;
  padding: 12px 0;
  border: none;
  border-radius: 0;
  background: transparent;
  color: ${theme.colors.foreground};
  font-size: 1rem;
  font-family: inherit;
  resize: none;
  min-height: 24px;
  max-height: 200px;
  line-height: 1.5;

  &::placeholder {
    color: ${theme.colors.muted};
  }
`

export const SendButton = styled.button`
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  border-radius: 50%;
  background: rgba(124, 58, 237, 0.24);
  &[data-has-text='true'] {
    background: ${theme.backgrounds.gradient};
  }
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
  font-size: 0;

  &:hover {
    background: rgba(124, 58, 237, 0.36);
    &[data-has-text='true'] {
      background: linear-gradient(
        135deg,
        ${theme.colors.accent},
        ${theme.colors.primaryHover}
      );
    }
    transform: scale(1.05);
  }

  svg {
    width: 20px;
    height: 20px;
    fill: ${theme.colors.onPrimary};
    margin-left: 2px;
  }
`

export const StopButton = styled.button`
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  border-radius: 50%;
  background: ${theme.backgrounds.gradient};
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
  font-size: 0;

  &:hover {
    background: linear-gradient(
      135deg,
      ${theme.colors.accent},
      ${theme.colors.primaryHover}
    );
    transform: scale(1.05);
  }

  svg {
    width: 20px;
    height: 20px;
    fill: ${theme.colors.onPrimary};
  }
`

export const TypingIndicator = styled.div`
  display: flex;
  gap: 5px;
  padding: 14px 18px;
  align-self: flex-start;
  background: ${theme.backgrounds.paper};
  border-radius: 20px;
  border-bottom-left-radius: 6px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);

  span {
    width: 8px;
    height: 8px;
    background: ${theme.colors.text.disabled};
    border-radius: 50%;
    animation: bounce 1.4s infinite ease-in-out both;

    &:nth-child(1) {
      animation-delay: -0.32s;
    }
    &:nth-child(2) {
      animation-delay: -0.16s;
    }
  }

  @keyframes bounce {
    0%,
    80%,
    100% {
      transform: scale(0);
    }
    40% {
      transform: scale(1);
    }
  }
`

export const WelcomeMessage = styled.div`
  text-align: center;
  padding: 48px 24px;
  color: ${theme.colors.secondary};
  font-size: 1rem;
  line-height: 1.6;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  grid-row: 1;

  h4 {
    color: ${theme.colors.primary};
    margin: 0 0 12px;
    font-size: 1.75rem;
    font-weight: 650;
    letter-spacing: -0.01em;
  }

  p {
    max-width: 400px;
  }
`

export const QuickReplies = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  margin-top: 24px;
`

export const QuickReplyButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 10px 18px;
  border-radius: ${theme.radii.full};
  border: 1px solid rgba(124, 58, 237, 0.28);
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(14px);
  box-shadow: 0 10px 24px rgba(67, 56, 202, 0.1);
  color: ${theme.colors.primary};
  font: 600 0.9375rem/1.2 ${theme.font};
  cursor: pointer;
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    background 0.18s ease,
    border-color 0.18s ease;

  span {
    color: ${theme.colors.accent};
    transition: transform 0.18s ease;
  }

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    background: linear-gradient(
      135deg,
      rgba(255, 255, 255, 0.95),
      rgba(238, 237, 255, 0.92)
    );
    border-color: rgba(124, 58, 237, 0.5);
    box-shadow: 0 16px 32px rgba(67, 56, 202, 0.16);

    span {
      transform: translateX(2px);
    }
  }

  &:active:not(:disabled) {
    transform: translateY(0);
  }

  &:focus-visible {
    outline: none;
    box-shadow:
      0 10px 24px rgba(67, 56, 202, 0.1),
      ${theme.shadows.focus};
  }

  &:disabled {
    opacity: 0.55;
    cursor: default;
  }
`

export const ChatButton = styled.button`
  min-height: 52px;
  padding: 14px 20px;
  gap: 10px;
  border-radius: ${theme.radii.full};
  background: ${theme.colors.primary};
  color: ${theme.colors.text.light};
  font: 700 16px/1.25 ${theme.font};
  white-space: nowrap;

  @media (min-width: 560px) {
    min-height: 60px;
    padding: 16px 26px;
    font-size: 18px;
  }
  border: 1px solid transparent;
  cursor: grab;
  touch-action: none;
  user-select: none;

  &[data-dragging='true'] {
    cursor: grabbing;
    animation: none;
  }
  display: flex;
  &[data-open='true'] {
    visibility: hidden;
    pointer-events: none;
  }
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px
    color-mix(in srgb, ${theme.colors.primary} 24%, transparent);
  transition:
    transform 0.2s,
    box-shadow 0.2s;

  &[data-animated='true'] {
    animation: chatButtonPulse 2.6s ease-in-out infinite;
  }

  @keyframes chatButtonPulse {
    0%,
    100% {
      box-shadow:
        0 8px 24px color-mix(in srgb, ${theme.colors.primary} 24%, transparent),
        0 0 0 0 color-mix(in srgb, ${theme.colors.primary} 30%, transparent);
    }
    50% {
      box-shadow:
        0 10px 28px color-mix(in srgb, ${theme.colors.primary} 30%, transparent),
        0 0 0 12px color-mix(in srgb, ${theme.colors.primary} 0%, transparent);
    }
  }

  &:focus-visible {
    border-color: ${theme.colors.primary};
  }

  &:hover:not(:disabled) {
    background: color-mix(in srgb, ${theme.colors.primary} 80%, black);
    box-shadow: 0 6px 16px
      color-mix(in srgb, ${theme.colors.primary} 32%, transparent);
  }

  &:disabled {
    cursor: wait;
    opacity: 0.65;
  }

  &[aria-busy='true'] svg {
    animation: chatButtonLoading 1s ease-in-out infinite alternate;
  }

  @keyframes chatButtonLoading {
    from {
      opacity: 0.35;
      transform: scale(0.85);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    &[data-animated='true'],
    &[aria-busy='true'] svg {
      animation: none;
    }
  }

  svg {
    width: 24px;
    height: 24px;
    flex-shrink: 0;
    display: block;
  }
`
