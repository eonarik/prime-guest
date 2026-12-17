const FALLBACK_PATH = '/panel/profile'

export function resolveNextPath(raw: string | null | undefined): string {
  if (!raw || !raw.startsWith('/') || raw.startsWith('//')) {
    return FALLBACK_PATH
  }
  return raw
}

export function signinLink(next?: string): string {
  return next ? `/signin?next=${encodeURIComponent(next)}` : '/signin'
}
