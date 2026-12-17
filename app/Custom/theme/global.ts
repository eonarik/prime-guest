import { styled } from '@linaria/react'
import { theme } from '.'

export const HtmlStyled = styled.html`
  font-family: ${theme.font};
  color: ${theme.colors.foreground};
  background:
    radial-gradient(
      1100px 620px at 50% -16%,
      rgba(67, 56, 202, 0.1),
      transparent 64%
    ),
    radial-gradient(
      820px 520px at 106% 2%,
      rgba(124, 58, 237, 0.09),
      transparent 60%
    ),
    radial-gradient(
      760px 560px at -6% 106%,
      rgba(124, 58, 237, 0.07),
      transparent 60%
    ),
    ${theme.backgrounds.page};
  background-attachment: fixed;
  line-height: 1.5;
  font-size: 16px;
  -webkit-font-smoothing: antialiased;
  scroll-padding-top: 112px;
  ::selection {
    background: rgba(124, 58, 237, 0.2);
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
  :where(h1, h2, h3, h4) {
    font-family: ${theme.fontDisplay};
    font-weight: 700;
    line-height: 1.2;
    letter-spacing: -0.02em;
  }
  :focus-visible {
    outline: 2px solid ${theme.colors.primary};
    outline-offset: 2px;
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
