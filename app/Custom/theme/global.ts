import { styled } from '@linaria/react'
import { theme } from '.'

export const HtmlStyled = styled.html`
  font-family: ${theme.font};
  color: ${theme.colors.foreground};
  background:
    radial-gradient(
      1200px 680px at 50% -18%,
      rgba(124, 108, 246, 0.16),
      transparent 62%
    ),
    radial-gradient(
      980px 560px at 104% 4%,
      rgba(56, 189, 248, 0.1),
      transparent 58%
    ),
    radial-gradient(
      900px 620px at -6% 108%,
      rgba(167, 139, 250, 0.12),
      transparent 58%
    ),
    ${theme.backgrounds.page};
  background-attachment: fixed;
  line-height: 1.5;
  font-size: 16px;
  -webkit-font-smoothing: antialiased;
  scroll-padding-top: 112px;
  ::selection {
    background: rgba(124, 108, 246, 0.22);
    color: ${theme.colors.primary};
  }
  body {
    margin: 0;
  }
  &,
  *,
  *::before,
  *::after {
    box-sizing: border-box;
    outline: ${theme.outline};
  }
  :where(h1, h2, h3, h4, p, ul) {
    margin: 0;
    padding: 0;
  }
  button,
  input,
  textarea,
  select {
    font: inherit;
  }
  button {
    touch-action: manipulation;
  }
  button:enabled {
    cursor: pointer;
  }
  button:disabled {
    cursor: not-allowed;
    opacity: 0.7;
  }
  img {
    max-width: 100%;
  }
  :where(&) a {
    color: ${theme.colors.link};
    text-decoration: none;
  }
  :where(&) a:hover {
    text-decoration: underline;
  }
  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      scroll-behavior: auto !important;
      animation-duration: 0.01ms !important;
      transition-duration: 0.01ms !important;
    }
  }
`
