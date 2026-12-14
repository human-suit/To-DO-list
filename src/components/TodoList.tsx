import { useCallback, useEffect, useRef, useState } from 'react'
import type { Todo, TodoFilter } from '../types/todo.ts'
import { EmptyState } from './EmptyState.tsx'
import { TodoItem } from './TodoItem.tsx'
import styles from './TodoList.module.css'

type TodoListProps = {
  todos: readonly Todo[]
  allCount: number
  filter: TodoFilter
  onToggle: (id: string) => void
  onRemove: (id: string) => void
}

export function TodoList({ todos, allCount, filter, onToggle, onRemove }: TodoListProps) {
  const [leavingId, setLeavingId] = useState<string | null>(null)
  const filterRef = useRef(filter)
  const leavingIdRef = useRef<string | null>(null)

  useEffect(() => {
    leavingIdRef.current = leavingId
  }, [leavingId])

  useEffect(() => {
    if (filterRef.current === filter) {
      return
    }

    filterRef.current = filter
    const pendingId = leavingIdRef.current

    if (pendingId) {
      onRemove(pendingId)
    }

    setLeavingId(null)
  }, [filter, onRemove])

  const handleRemoved = useCallback(
    (id: string) => {
      onRemove(id)
      setLeavingId((current) => (current === id ? null : current))
    },
    [onRemove],
  )

  if (todos.length === 0) {
    return <EmptyState filter={filter} hasTodos={allCount > 0} />
  }

  return (
    <ul className={styles.list} aria-label="Список задач">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          leaving={leavingId === todo.id}
          onToggle={onToggle}
          onRemoveRequest={setLeavingId}
          onRemoved={handleRemoved}
        />
      ))}
    </ul>
  )
}
