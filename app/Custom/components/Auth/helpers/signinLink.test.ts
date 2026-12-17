import { describe, expect, it } from 'vitest'
import { resolveNextPath, signinLink } from './signinLink'

describe('resolveNextPath', () => {
  it('returns the fallback for missing or unsafe values', () => {
    expect(resolveNextPath(null)).toBe('/panel/profile')
    expect(resolveNextPath('')).toBe('/panel/profile')
    expect(resolveNextPath('https://evil.example')).toBe('/panel/profile')
    expect(resolveNextPath('//evil.example')).toBe('/panel/profile')
  })

  it('keeps local paths with query', () => {
    expect(resolveNextPath('/admin-panel/leads?view=kanban')).toBe(
      '/admin-panel/leads?view=kanban',
    )
  })
})

describe('signinLink', () => {
  it('builds signin url with encoded next', () => {
    expect(signinLink('/admin-panel/leads?view=kanban')).toBe(
      '/signin?next=%2Fadmin-panel%2Fleads%3Fview%3Dkanban',
    )
    expect(signinLink()).toBe('/signin')
  })
})
