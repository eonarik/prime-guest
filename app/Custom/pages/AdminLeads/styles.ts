import { styled } from '@linaria/react'
import { theme } from 'app/Custom/theme'

export const AdminLeadsStyled = styled.section`
  display: contents;

  .view-tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin: 0 0 16px;
  }

  .view-tabs a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding: 0 14px;
    border: 1px solid rgba(124, 108, 246, 0.18);
    border-radius: ${theme.radii.full};
    background: ${theme.backgrounds.glass};
    backdrop-filter: blur(12px);
    color: ${theme.colors.text.secondary};
    font-weight: 600;
    text-decoration: none;
  }

  .view-tabs a:hover {
    border-color: rgba(124, 108, 246, 0.5);
    color: ${theme.colors.text.primary};
    text-decoration: none;
  }

  .view-tabs a[aria-current='true'] {
    border-color: ${theme.colors.accent};
    background: ${theme.colors.accentSoft};
    color: ${theme.colors.primary};
  }

  .status-filter {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin: 16px 0;
  }

  .lead-grid {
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

  .lead-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    color: ${theme.colors.textMuted};
  }

  .lead-summary {
    white-space: pre-wrap;
  }

  .lead-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    align-items: center;
    margin: 16px 0;
  }

  textarea {
    max-width: 640px;
    margin-bottom: 8px;
  }

  [role='alert'] {
    color: ${theme.colors.danger};
  }

  .lead-search {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
    margin: 16px 0;
  }

  .lead-search input {
    flex: 1 1 220px;
    min-width: 0;
  }

  .lead-filters {
    display: flex;
    flex-wrap: wrap;
    gap: 12px 20px;
    margin: 0 0 12px;
  }

  .kanban {
    display: flex;
    gap: 12px;
    padding-bottom: 8px;
    overflow-x: auto;
    align-items: flex-start;
  }

  .kanban-column {
    flex: 0 0 240px;
    padding: 12px;
    border: 1px solid rgba(124, 108, 246, 0.16);
    border-radius: ${theme.radii.xl};
    background: ${theme.backgrounds.glass};
    backdrop-filter: blur(12px);
  }

  .kanban-column h2 {
    margin: 0 0 8px;
    font-size: 14px;
  }

  .kanban-card {
    margin-bottom: 8px;
    padding: 10px;
    border: 1px solid rgba(124, 108, 246, 0.16);
    border-radius: ${theme.radii.xl};
    background: rgba(255, 255, 255, 0.72);
    box-shadow: 0 8px 20px rgba(49, 40, 116, 0.06);
    cursor: grab;
    overflow-wrap: anywhere;
    transition:
      transform ${theme.transitions.fast},
      box-shadow ${theme.transitions.fast};
  }

  .kanban-card:hover {
    transform: translateY(-1px);
    box-shadow: 0 12px 26px rgba(49, 40, 116, 0.1);
  }

  .kanban-card p {
    margin: 4px 0 0;
    color: ${theme.colors.textMuted};
  }

  .kanban-status {
    display: block;
    margin-top: 8px;
  }

  .kanban-status span {
    display: block;
    font-size: 12px;
    color: ${theme.colors.textMuted};
  }

  .kanban-status select {
    width: 100%;
  }

  .kanban-summary {
    white-space: pre-wrap;
  }

  .kanban-empty {
    color: ${theme.colors.textMuted};
    font-size: 14px;
  }

  @media (min-width: 800px) {
    padding: 40px 24px;
  }
`
