import { useEffect, useRef, useState, type AnimationEvent } from 'react'
import type { Todo } from '../types/todo.ts'
import styles from './TodoItem.module.css'

type TodoItemProps = {
  todo: Todo
  leaving: boolean
  onToggle: (id: string) => void
  onRemoveRequest: (id: string) => void
  onRemoved: (id: string) => void
}

export function TodoItem({
  todo,
  leaving,
  onToggle,
  onRemoveRequest,
  onRemoved,
}: TodoItemProps) {
  const [confirming, setConfirming] = useState(false)
  const confirmButtonRef = useRef<HTMLButtonElement>(null)
  const reportedRef = useRef(false)

  useEffect(() => {
    if (!confirming) {
      return
    }

    confirmButtonRef.current?.focus()

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setConfirming(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [confirming])

  useEffect(() => {
    if (!leaving) {
      return
    }

    const media = window.matchMedia('(prefers-reduced-motion: reduce)')

    if (!media.matches) {
      return
    }

    if (reportedRef.current) {
      return
    }

    reportedRef.current = true
    onRemoved(todo.id)
  }, [leaving, onRemoved, todo.id])

  function handleAnimationEnd(event: AnimationEvent<HTMLLIElement>) {
    if (
      !leaving ||
      event.target !== event.currentTarget ||
      reportedRef.current ||
      !event.animationName.includes('leave')
    ) {
      return
    }

    reportedRef.current = true
    onRemoved(todo.id)
  }

  function confirmRemoval() {
    setConfirming(false)
    onRemoveRequest(todo.id)
  }

  return (
    <li
      className={leaving ? `${styles.item} ${styles.leaving}` : styles.item}
      onAnimationEnd={handleAnimationEnd}
    >
      <label className={todo.completed ? styles.taskDone : styles.task}>
        <span className={styles.check}>
          <input
            className={styles.input}
            type="checkbox"
            checked={todo.completed}
            disabled={leaving}
            onChange={() => onToggle(todo.id)}
          />
          <span className={styles.box} aria-hidden="true" />
        </span>
        <span className={styles.title}>{todo.title}</span>
      </label>

      {confirming ? (
        <div className={styles.confirm} role="group" aria-label="Подтверждение удаления">
          <button
            ref={confirmButtonRef}
            className={styles.danger}
            type="button"
            onClick={confirmRemoval}
          >
            Удалить
          </button>
          <button className={styles.quiet} type="button" onClick={() => setConfirming(false)}>
            Отмена
          </button>
        </div>
      ) : (
        <button
          className={styles.quiet}
          type="button"
          disabled={leaving}
          aria-label={`Удалить задачу: ${todo.title}`}
          onClick={() => setConfirming(true)}
        >
          Удалить
        </button>
      )}
    </li>
  )
}
