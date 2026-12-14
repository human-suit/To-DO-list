import type { Todo } from '../types/todo.ts'

const STORAGE_KEY = 'demka.todos'
const STORAGE_VERSION = 1

type StoredTodos = {
  version: typeof STORAGE_VERSION
  todos: Todo[]
}

export type ReadTodosResult =
  | { status: 'empty' | 'ok'; todos: Todo[] }
  | { status: 'corrupt'; todos: [] }

export type StorageWriteResult =
  | { ok: true }
  | { ok: false; reason: 'quota' | 'unavailable' | 'unknown' }

function isTodo(value: unknown): value is Todo {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const record = value as Record<string, unknown>

  return (
    typeof record.id === 'string' &&
    record.id.length > 0 &&
    typeof record.title === 'string' &&
    record.title.trim().length > 0 &&
    typeof record.completed === 'boolean' &&
    typeof record.createdAt === 'number' &&
    Number.isFinite(record.createdAt)
  )
}

function isStoredTodos(value: unknown): value is StoredTodos {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const record = value as Record<string, unknown>
  return record.version === STORAGE_VERSION && Array.isArray(record.todos)
}

export function readTodos(): ReadTodosResult {
  let raw: string | null

  try {
    raw = localStorage.getItem(STORAGE_KEY)
  } catch {
    return { status: 'corrupt', todos: [] }
  }

  if (raw === null) {
    return { status: 'empty', todos: [] }
  }

  try {
    const parsed: unknown = JSON.parse(raw)

    if (!isStoredTodos(parsed)) {
      return { status: 'corrupt', todos: [] }
    }

    return { status: 'ok', todos: parsed.todos.filter(isTodo) }
  } catch {
    return { status: 'corrupt', todos: [] }
  }
}

export function writeTodos(todos: readonly Todo[]): StorageWriteResult {
  const payload: StoredTodos = {
    version: STORAGE_VERSION,
    todos: [...todos],
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
    return { ok: true }
  } catch (error) {
    if (error instanceof DOMException) {
      if (
        error.name === 'QuotaExceededError' ||
        error.name === 'NS_ERROR_DOM_QUOTA_REACHED'
      ) {
        return { ok: false, reason: 'quota' }
      }

      if (error.name === 'SecurityError') {
        return { ok: false, reason: 'unavailable' }
      }
    }

    return { ok: false, reason: 'unknown' }
  }
}

export function createTodoId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }

  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
}
