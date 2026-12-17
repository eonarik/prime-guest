import type React from 'react'
import { Link } from 'react-router'
import { PillLinkStyled } from './styles'

export const PillLink: React.FC<React.ComponentPropsWithRef<typeof Link>> = (
  props,
) => <PillLinkStyled {...props} />
