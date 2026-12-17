import { styled } from '@linaria/react'
import { theme } from 'app/Custom/theme'

export const LeadSummaryCardStyled = styled.section`
  display: grid;
  gap: 14px;
  padding: 20px;
  margin: 16px 0;
  border-radius: ${theme.radii.xxl};
  border: 1px solid rgba(124, 108, 246, 0.2);
  background: ${theme.backgrounds.glass};
  backdrop-filter: blur(16px);
  box-shadow: 0 18px 44px rgba(49, 40, 116, 0.1);
  max-width: 760px;

  header {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    align-items: center;
  }

  .eyebrow {
    font-size: ${theme.fontSizes.xs};
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: ${theme.colors.accent};
  }

  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .tags li {
    display: inline-flex;
    gap: 6px;
    align-items: baseline;
    padding: 4px 10px;
    border-radius: ${theme.radii.full};
    background: ${theme.colors.accentSoft};
    color: ${theme.colors.secondary};
    font-size: ${theme.fontSizes.xs};
  }

  .tags strong {
    color: ${theme.colors.foreground};
    font-weight: 700;
  }

  .summary {
    margin: 0;
    white-space: pre-wrap;
    color: ${theme.colors.foreground};
    line-height: 1.6;
  }

  .signals {
    display: grid;
    gap: 8px;
  }

  .signals-title {
    font-size: ${theme.fontSizes.xs};
    font-weight: 700;
    color: ${theme.colors.secondary};
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }

  .signal-track {
    display: flex;
    gap: 3px;
    height: 10px;
  }

  .signal-track span {
    flex: 1;
    border-radius: ${theme.radii.full};
    background: ${theme.colors.border};
    min-width: 8px;
  }

  .signal-track span[data-tone='positive'],
  .signal-legend li[data-tone='positive'] span {
    background: ${theme.colors.success};
  }

  .signal-track span[data-tone='neutral'],
  .signal-legend li[data-tone='neutral'] span {
    background: ${theme.colors.accent};
  }

  .signal-track span[data-tone='attention'],
  .signal-legend li[data-tone='attention'] span {
    background: ${theme.colors.warning};
  }

  .signal-legend {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 16px;
    margin: 0;
    padding: 0;
    list-style: none;
    color: ${theme.colors.secondary};
    font-size: ${theme.fontSizes.xs};
  }

  .signal-legend li {
    display: inline-flex;
    gap: 6px;
    align-items: center;
  }

  .signal-legend li span {
    width: 8px;
    height: 8px;
    border-radius: ${theme.radii.full};
  }

  .signals-empty {
    margin: 0;
    color: ${theme.colors.textMuted};
    font-size: ${theme.fontSizes.sm};
  }
`
