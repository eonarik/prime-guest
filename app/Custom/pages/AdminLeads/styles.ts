import { styled } from '@linaria/react'
import { theme } from 'app/Custom/theme'

export const AdminLeadsStyled = styled.section`
  display: contents;

  nav {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    margin: 16px 0;
  }

  .status-filter {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin: 16px 0;
  }

  .status-filter a[aria-current='true'] {
    font-weight: 700;
    text-decoration: underline;
  }

  .lead-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
  }

  article {
    min-width: 0;
    padding: 16px;
    border: 1px solid ${theme.colors.border};
    border-radius: 8px;
    overflow-wrap: anywhere;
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
    display: block;
    width: 100%;
    max-width: 640px;
    margin-bottom: 8px;
  }

  [role='alert'] {
    color: #a52424;
  }

  .lead-search {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
    margin: 16px 0;
  }

  .lead-search input {
    min-width: 260px;
    padding: 8px 12px;
    border: 1px solid ${theme.colors.border};
    border-radius: 6px;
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
    border: 1px solid ${theme.colors.border};
    border-radius: 8px;
  }

  .kanban-column h2 {
    margin: 0 0 8px;
    font-size: 14px;
  }

  .kanban-card {
    margin-bottom: 8px;
    padding: 10px;
    border: 1px solid ${theme.colors.border};
    border-radius: 6px;
    background: #fff;
    cursor: grab;
    overflow-wrap: anywhere;
  }

  .kanban-card p {
    margin: 4px 0 0;
    color: ${theme.colors.textMuted};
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
