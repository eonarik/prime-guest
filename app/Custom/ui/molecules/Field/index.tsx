import type React from 'react'
import { FieldStyled } from './styles'

export const Field: React.FC<{
  label: string
  className?: string
  children: React.ReactNode
}> = ({ label, className, children }) => (
  <FieldStyled className={className}>
    {label} {children}
  </FieldStyled>
)
