const PHONE_CHARS = /^[+\d\s()-]+$/

export function extractDigits(value: string): string {
  return value.replace(/\D/g, '')
}

export function isPhoneLike(value: string): boolean {
  const trimmed = value.trim()
  if (!trimmed || !PHONE_CHARS.test(trimmed)) {
    return false
  }
  return extractDigits(trimmed).length >= 6
}

export function formatPhoneInput(value: string): string {
  if (!isPhoneLike(value)) {
    return value
  }

  let digits = extractDigits(value)
  if (digits[0] === '8') {
    digits = `7${digits.slice(1)}`
  } else if (digits.length === 10) {
    digits = `7${digits}`
  } else if (digits[0] !== '7') {
    return value.trim()
  }
  digits = digits.slice(0, 11)

  if (digits.length <= 1) {
    return '+7'
  }

  const rest = digits.slice(1)
  const code = rest.slice(0, 3)
  const local = rest.slice(3, 10)
  let result = '+7'
  if (code) {
    result += ` (${code}`
    if (code.length === 3) {
      result += ')'
    }
  }
  if (local) {
    result += ` ${local.slice(0, 3)}`
    if (local.length > 3) {
      result += `-${local.slice(3, 5)}`
    }
    if (local.length > 5) {
      result += `-${local.slice(5, 7)}`
    }
  }
  return result
}
