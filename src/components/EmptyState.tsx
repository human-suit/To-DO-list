import type { TodoFilter } from '../types/todo.ts'
import styles from './EmptyState.module.css'

type EmptyStateProps = {
  filter: TodoFilter
  hasTodos: boolean
}

const COPY: Record<TodoFilter, { title: string; text: string }> = {
  all: {
    title: 'Список пуст',
    text: 'Добавьте первую задачу — она сохранится в этом браузере.',
  },
  active: {
    title: 'Нет активных задач',
    text: 'Новая задача появится здесь, пока вы её не выполните.',
  },
  completed: {
    title: 'Нет выполненных задач',
    text: 'Отметьте задачу галочкой, когда она будет готова.',
  },
}

export function EmptyState({ filter, hasTodos }: EmptyStateProps) {
  const copy =
    filter === 'active' && hasTodos
      ? {
          title: 'Все задачи выполнены',
          text: 'Можно добавить новую или посмотреть весь список.',
        }
      : COPY[filter]

  return (
    <div className={styles.empty}>
      <span className={styles.mark} aria-hidden="true">
        ✓
      </span>
      <p className={styles.title}>{copy.title}</p>
      <p className={styles.text}>{copy.text}</p>
    </div>
  )
}
