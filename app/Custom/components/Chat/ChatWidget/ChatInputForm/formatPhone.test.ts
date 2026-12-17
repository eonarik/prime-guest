import { describe, expect, it } from 'vitest'
import { formatPhoneInput, isPhoneLike } from './formatPhone'

describe('formatPhoneInput', () => {
  it('formats Russian numbers in national and international forms', () => {
    expect(formatPhoneInput('89991234567')).toBe('+7 (999) 123-45-67')
    expect(formatPhoneInput('+7 999 123 45 67')).toBe('+7 (999) 123-45-67')
    expect(formatPhoneInput('9991234567')).toBe('+7 (999) 123-45-67')
  })

  it('formats a number while it is being typed', () => {
    expect(formatPhoneInput('+799912')).toBe('+7 (999) 12')
    expect(formatPhoneInput('+7999123')).toBe('+7 (999) 123')
  })

  it('does not touch regular messages', () => {
    expect(formatPhoneInput('Хочу демо')).toBe('Хочу демо')
    expect(formatPhoneInput('позвоните 8999')).toBe('позвоните 8999')
    expect(formatPhoneInput('12')).toBe('12')
  })
})

describe('isPhoneLike', () => {
  it('detects phone-shaped input', () => {
    expect(isPhoneLike('+7 (999) 123-45-67')).toBe(true)
    expect(isPhoneLike('999123')).toBe(true)
    expect(isPhoneLike('Хочу демо')).toBe(false)
    expect(isPhoneLike('12345')).toBe(false)
  })
})
