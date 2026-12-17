import { styled } from '@linaria/react'
import { theme } from '../../../theme'

export const SlotPickerCard = styled.section`
  display: grid;
  gap: 12px;
  padding: 16px 18px;
  border-radius: 20px;
  background: ${theme.backgrounds.glass};
  backdrop-filter: blur(18px) saturate(140%);
  border: 1px solid rgba(124, 58, 237, 0.22);
  box-shadow: 0 16px 40px rgba(67, 56, 202, 0.12);
  animation: slotPickerIn 0.22s ease-out;
  @keyframes slotPickerIn {
    from {
      opacity: 0;
      transform: translateY(8px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`

export const SlotPickerHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 6px 12px;
`

export const SlotPickerTitle = styled.h4`
  margin: 0;
  font-size: 0.95rem;
  font-weight: 650;
  color: ${theme.colors.foreground};
`

export const SlotPickerDate = styled.span`
  font-size: 0.85rem;
  color: ${theme.colors.secondary};
`

export const SlotPickerLegend = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.75rem;
  color: ${theme.colors.secondary};

  span[data-dot='peak'] {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${theme.backgrounds.gradient};
    box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.16);
  }
`

export const SlotGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(72px, 1fr));
  gap: 8px;
`

export const SlotButton = styled.button`
  position: relative;
  min-height: 44px;
  padding: 8px 10px;
  border-radius: 14px;
  border: 1px solid rgba(124, 58, 237, 0.24);
  background: rgba(255, 255, 255, 0.72);
  color: ${theme.colors.foreground};
  font-size: 0.9rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  transition:
    transform ${theme.transitions.fast},
    box-shadow ${theme.transitions.fast},
    border-color ${theme.transitions.fast};

  &[data-peak='true'] {
    border-color: rgba(124, 58, 237, 0.48);
    background: linear-gradient(
      135deg,
      rgba(124, 58, 237, 0.16),
      rgba(79, 70, 229, 0.1)
    );
  }

  &::after {
    content: '';
    position: absolute;
    top: 6px;
    right: 6px;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: ${theme.colors.accent};
    opacity: 0;
  }

  &[data-peak='true']::after {
    opacity: 1;
  }

  &:hover:enabled {
    transform: translateY(-2px);
    border-color: rgba(124, 58, 237, 0.6);
    box-shadow: 0 10px 24px rgba(67, 56, 202, 0.16);
  }

  &:focus-visible {
    outline: none;
    box-shadow: ${theme.shadows.focus};
  }
`

export const SlotHint = styled.p`
  margin: 0;
  font-size: 0.78rem;
  color: ${theme.colors.secondary};
`
