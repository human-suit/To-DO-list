import { useEffect, useRef, type KeyboardEvent } from 'react'
import { remainingLabel, totalLabel } from '../lib/pluralize.ts'
import type { TodoFilter } from '../types/todo.ts'
import styles from './TodoToolbar.module.css'

const FILTERS: readonly { id: TodoFilter; label: string }[] = [
  { id: 'all', label: 'Все' },
  { id: 'active', label: 'Активные' },
  { id: 'completed', label: 'Выполненные' },
]

type TodoToolbarProps = {
  filter: TodoFilter
  totalCount: number
  activeCount: number
  onFilterChange: (filter: TodoFilter) => void
}

export function TodoToolbar({
  filter,
  totalCount,
  activeCount,
  onFilterChange,
}: TodoToolbarProps) {
  const groupRef = useRef<HTMLDivElement>(null)
  const completedCount = totalCount - activeCount
  const progress = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100)

  useEffect(() => {
    const group = groupRef.current

    if (!group || !group.contains(document.activeElement)) {
      return
    }

    group.querySelector<HTMLButtonElement>('[aria-checked="true"]')?.focus()
  }, [filter])

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const currentIndex = FILTERS.findIndex((item) => item.id === filter)
    let nextIndex = currentIndex

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (currentIndex + 1) % FILTERS.length
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (currentIndex - 1 + FILTERS.length) % FILTERS.length
    } else {
      return
    }

    event.preventDefault()
    const nextFilter = FILTERS[nextIndex]

    if (nextFilter) {
      onFilterChange(nextFilter.id)
    }
  }

  return (
    <div className={styles.toolbar}>
      <div className={styles.stats}>
        <p className={styles.stat}>{totalLabel(totalCount)}</p>
        <p className={styles.stat}>{remainingLabel(activeCount)}</p>
      </div>
      {totalCount > 0 ? (
        <div
          className={styles.progress}
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={totalCount}
          aria-valuenow={completedCount}
          aria-label="Выполненные задачи"
        >
          <span className={styles.progressValue} style={{ width: `${progress}%` }} />
        </div>
      ) : (
        <div className={styles.progress} />
      )}
      <div
        ref={groupRef}
        className={styles.filters}
        role="radiogroup"
        aria-label="Фильтр задач"
        onKeyDown={handleKeyDown}
      >
        {FILTERS.map((item) => {
          const selected = filter === item.id

          return (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={selected}
              tabIndex={selected ? 0 : -1}
              className={selected ? styles.filterActive : styles.filter}
              onClick={() => onFilterChange(item.id)}
            >
              {item.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
