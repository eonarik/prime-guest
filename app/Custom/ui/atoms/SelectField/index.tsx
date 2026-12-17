import type React from 'react'
import { SelectFieldStyled } from './styles'

export const SelectField: React.FC<React.ComponentPropsWithRef<'select'>> = (
  props,
) => <SelectFieldStyled {...props} />
