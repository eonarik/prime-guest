import { styled } from '@linaria/react'
import { theme } from 'app/Custom/theme'

export const IconTileStyled = styled.span`
  display: inline-grid;
  place-items: center;
  flex-shrink: 0;
  border-radius: 14px;
  color: #0f5132;
  background: linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%);
  border: 1px solid rgba(16, 185, 129, 0.2);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.65);

  &[data-tone='amber'] {
    color: #92400e;
    background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
    border-color: rgba(245, 158, 11, 0.22);
  }

  &[data-tone='blue'] {
    color: #1e40af;
    background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%);
    border-color: rgba(59, 130, 246, 0.22);
  }

  &[data-tone='rose'] {
    color: #9f1239;
    background: linear-gradient(135deg, #ffe4e6 0%, #fecdd3 100%);
    border-color: rgba(244, 63, 94, 0.2);
  }

  &[data-tone='violet'] {
    color: #5b21b6;
    background: linear-gradient(135deg, #ede9fe 0%, #ddd6fe 100%);
    border-color: rgba(139, 92, 246, 0.22);
  }

  &[data-tone='slate'] {
    color: ${theme.colors.primary};
    background: linear-gradient(135deg, #eef2ea 0%, #e2e8dd 100%);
    border-color: rgba(23, 63, 46, 0.16);
  }
`
