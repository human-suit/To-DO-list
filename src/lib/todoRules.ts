export const MAX_TODO_TITLE_LENGTH = 200

export type TitleValidation = 'ok' | 'empty' | 'too-long'

export function validateTitle(value: string): TitleValidation {
  const trimmed = value.trim()

  if (trimmed.length === 0) {
    return 'empty'
  }

  if (trimmed.length > MAX_TODO_TITLE_LENGTH) {
    return 'too-long'
  }

  return 'ok'
}

export function normalizeTitle(value: string): string | null {
  if (validateTitle(value) !== 'ok') {
    return null
  }

  return value.trim()
}
