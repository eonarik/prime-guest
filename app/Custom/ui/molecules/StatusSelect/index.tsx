import type React from 'react'
import { SelectField } from '../../atoms/SelectField'
import { StatusSelectLabelStyled, StatusSelectTextStyled } from './styles'

export interface StatusOption {
  value: string
  label: string
}

export const StatusSelect: React.FC<{
  label: string
  ariaLabel: string
  value: string
  options: readonly StatusOption[]
  disabled?: boolean
  className?: string
  testId?: string
  leadId?: string
  onChange: React.ChangeEventHandler<HTMLSelectElement>
  onPointerDown?: React.PointerEventHandler<HTMLSelectElement>
}> = ({
  label,
  ariaLabel,
  value,
  options,
  disabled,
  className,
  testId,
  leadId,
  onChange,
  onPointerDown,
}) => (
  <StatusSelectLabelStyled className={className}>
    <StatusSelectTextStyled>{label}</StatusSelectTextStyled>
    <SelectField
      value={value}
      disabled={disabled}
      aria-label={ariaLabel}
      data-testid={testId}
      data-lead-id={leadId}
      onChange={onChange}
      onPointerDown={onPointerDown}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </SelectField>
  </StatusSelectLabelStyled>
)
