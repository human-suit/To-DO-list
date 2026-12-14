import { useId, useState, type FormEvent } from 'react'
import { MAX_TODO_TITLE_LENGTH, validateTitle } from '../lib/todoRules.ts'
import styles from './TodoForm.module.css'

type TodoFormProps = {
  onAdd: (title: string) => boolean
}

const ERROR_MESSAGE = {
  empty: 'Введите текст задачи',
  'too-long': `Не длиннее ${MAX_TODO_TITLE_LENGTH} символов`,
} as const

export function TodoForm({ onAdd }: TodoFormProps) {
  const [title, setTitle] = useState('')
  const [error, setError] = useState<string | null>(null)
  const inputId = useId()
  const errorId = useId()

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const validation = validateTitle(title)

    if (validation !== 'ok') {
      setError(ERROR_MESSAGE[validation])
      return
    }

    if (!onAdd(title)) {
      setError(ERROR_MESSAGE.empty)
      return
    }

    setTitle('')
    setError(null)
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <label className={styles.label} htmlFor={inputId}>
        Новая задача
      </label>
      <div className={styles.row}>
        <input
          id={inputId}
          className={styles.input}
          value={title}
          maxLength={MAX_TODO_TITLE_LENGTH}
          placeholder="Например, купить молоко"
          autoComplete="off"
          enterKeyHint="done"
          aria-invalid={error !== null}
          aria-describedby={error ? errorId : undefined}
          onChange={(event) => {
            const nextValue = event.target.value
            setTitle(nextValue)

            if (error && validateTitle(nextValue) === 'ok') {
              setError(null)
            }
          }}
        />
        <button className={styles.submit} type="submit">
          Добавить
        </button>
      </div>
      <div className={styles.errorSlot}>
        {error ? (
          <p id={errorId} className={styles.error} role="alert">
            {error}
          </p>
        ) : null}
      </div>
    </form>
  )
}
