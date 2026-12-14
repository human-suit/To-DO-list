import { useCallback, useEffect, useRef, useState } from 'react'
import { createTodoId, readTodos, writeTodos } from '../lib/storage.ts'
import { normalizeTitle } from '../lib/todoRules.ts'
import type { Todo } from '../types/todo.ts'

const CORRUPT_STORAGE_MESSAGE =
  'Сохранённый список повреждён. Измените его, чтобы записать данные заново.'

const WRITE_ERROR_MESSAGE = {
  quota: 'Не хватило места в браузере. Последние изменения могут не сохраниться.',
  unavailable:
    'Браузер не разрешает сохранение. Задачи пропадут после закрытия страницы.',
  unknown: 'Не удалось сохранить задачи в этом браузере.',
} as const

export function useTodos() {
  const [snapshot] = useState(readTodos)
  const [todos, setTodos] = useState<Todo[]>(snapshot.todos)
  const [storageWarning, setStorageWarning] = useState<string | null>(
    snapshot.status === 'corrupt' ? CORRUPT_STORAGE_MESSAGE : null,
  )
  const todosRef = useRef(todos)

  useEffect(() => {
    todosRef.current = todos
  }, [todos])

  const commit = useCallback((next: Todo[]) => {
    todosRef.current = next
    setTodos(next)

    const result = writeTodos(next)
    setStorageWarning(result.ok ? null : WRITE_ERROR_MESSAGE[result.reason])
  }, [])

  const addTodo = useCallback(
    (title: string) => {
      const normalized = normalizeTitle(title)

      if (!normalized) {
        return false
      }

      const todo: Todo = {
        id: createTodoId(),
        title: normalized,
        completed: false,
        createdAt: Date.now(),
      }

      commit([todo, ...todosRef.current])
      return true
    },
    [commit],
  )

  const toggleTodo = useCallback(
    (id: string) => {
      commit(
        todosRef.current.map((todo) =>
          todo.id === id ? { ...todo, completed: !todo.completed } : todo,
        ),
      )
    },
    [commit],
  )

  const removeTodo = useCallback(
    (id: string) => {
      commit(todosRef.current.filter((todo) => todo.id !== id))
    },
    [commit],
  )

  const activeCount = todos.reduce(
    (count, todo) => count + (todo.completed ? 0 : 1),
    0,
  )

  return {
    todos,
    addTodo,
    toggleTodo,
    removeTodo,
    totalCount: todos.length,
    activeCount,
    storageWarning,
  }
}
