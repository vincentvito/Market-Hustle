export const USERNAME_RE = /^[a-z0-9_]{3,15}$/

export const RESERVED_USERNAMES = new Set([
  'admin',
  'moderator',
  'mod',
  'system',
  'support',
  'help',
  'official',
  'staff',
])

export type UsernameValidationResult =
  | { valid: true; normalized: string }
  | { valid: false; reason: string }

export function validateUsername(raw: unknown): UsernameValidationResult {
  if (!raw || typeof raw !== 'string') {
    return { valid: false, reason: 'Username is required' }
  }
  const normalized = raw.trim().toLowerCase()
  if (normalized.length < 3) {
    return { valid: false, reason: 'Username must be at least 3 characters' }
  }
  if (normalized.length > 15) {
    return { valid: false, reason: 'Username must be 15 characters or less' }
  }
  if (!USERNAME_RE.test(normalized)) {
    return { valid: false, reason: 'Username can only contain letters, numbers, and underscores' }
  }
  if (RESERVED_USERNAMES.has(normalized)) {
    return { valid: false, reason: 'This username is reserved' }
  }
  return { valid: true, normalized }
}

function normalizeCandidate(candidate: string): string {
  return candidate
    .trim()
    .toLowerCase()
    .replace(/[\s.\-]+/g, '_')
    .replace(/[^a-z0-9_]/g, '')
    .replace(/_+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 15)
    .replace(/_+$/g, '')
}

export function suggestUsernameCandidate(...sources: Array<string | null | undefined>): string {
  for (const raw of sources) {
    if (!raw || typeof raw !== 'string') continue
    const trimmed = raw.trim()
    if (!trimmed) continue

    const candidates: string[] = []
    if (trimmed.includes('@')) {
      const localPart = trimmed.split('@')[0] || ''
      if (localPart.includes('+')) {
        candidates.push(localPart.split('+')[0] || '')
      }
      candidates.push(localPart)
    } else {
      candidates.push(trimmed)
    }

    for (const candidate of candidates) {
      const cleaned = normalizeCandidate(candidate)
      const check = validateUsername(cleaned)
      if (check.valid) {
        return check.normalized
      }
    }
  }

  return ''
}
