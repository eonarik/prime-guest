import { styled } from '@linaria/react'
import { FormStyled } from '../../../ui/atoms/Form'
import { SelectTriggerStyled } from '../../../ui/atoms/Select/styles'

export const CallRoomFormStyled = styled(FormStyled)`
  ${SelectTriggerStyled} {
    background: rgba(255, 255, 255, 0.82);
  }

  .code-actions {
    align-self: flex-start;
  }

  .form-actions {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-top: 14px;
    padding-top: 20px;
    border-top: 1px solid rgba(124, 108, 246, 0.16);
  }

  @media (min-width: 560px) {
    .form-actions {
      flex-direction: row;
      flex-wrap: wrap;
      align-items: center;
    }
  }
`
