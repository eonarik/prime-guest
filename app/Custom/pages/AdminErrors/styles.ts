import { styled } from '@linaria/react'
import { theme } from 'app/Custom/theme'

export const AdminErrorsStyled = styled.section`
  display: contents;

  .toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px;
  }
  select {
    padding: 8px;
  }
  .table-scroll {
    overflow-x: auto;
    padding: 8px 16px;
    border: 1px solid rgba(124, 108, 246, 0.16);
    border-radius: ${theme.radii.xl};
    background: ${theme.backgrounds.glass};
    backdrop-filter: blur(12px);
    box-shadow: 0 10px 26px rgba(49, 40, 116, 0.07);
  }
  table {
    width: 100%;
    border-collapse: collapse;
    text-align: left;
  }
  th,
  td {
    padding: 12px;
    border-bottom: 1px solid rgba(124, 108, 246, 0.14);
    vertical-align: top;
  }
  td:first-child {
    min-width: 180px;
    overflow-wrap: anywhere;
  }
  time {
    white-space: nowrap;
  }
  [role='alert'] {
    color: #a52424;
  }
  @media (min-width: 800px) {
    padding: 40px 24px;
  }
`
