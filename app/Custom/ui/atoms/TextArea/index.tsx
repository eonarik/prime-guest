import type React from 'react'
import { TextAreaStyled } from './styles'

export const TextArea: React.FC<React.ComponentPropsWithRef<'textarea'>> = (
  props,
) => <TextAreaStyled {...props} />
