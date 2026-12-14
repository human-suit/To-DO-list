import { useMemo, useState } from 'react'
import { filterTodos } from '../lib/filterTodos.ts'
import { useTodos } from '../hooks/useTodos.ts'
import type { TodoFilter } from '../types/todo.ts'
import { TodoForm } from './TodoForm.tsx'
import { TodoList } from './TodoList.tsx'
import { TodoToolbar } from './TodoToolbar.tsx'
import styles from './TodoBoard.module.css'

export function TodoBoard() {
  const { todos, addTodo, toggleTodo, removeTodo, totalCount, activeCount, storageWarning } =
    useTodos()
  const [filter, setFilter] = useState<TodoFilter>('all')
  const visibleTodos = useMemo(() => filterTodos(todos, filter), [todos, filter])

  return (
    <main className={styles.page}>
      <section className={styles.card} aria-labelledby="todo-heading">
        <header className={styles.header}>
          <p className={styles.eyebrow}>Личный список</p>
          <h1 id="todo-heading" className={styles.title}>
            Задачи
          </h1>
          <p className={styles.lead}>
            Список хранится в этом браузере и остаётся после перезагрузки.
          </p>
        </header>

        {storageWarning ? (
          <p className={styles.warning} role="status">
            {storageWarning}
          </p>
        ) : null}

        <TodoForm onAdd={addTodo} />
        <TodoToolbar
          filter={filter}
          totalCount={totalCount}
          activeCount={activeCount}
          onFilterChange={setFilter}
        />
        <TodoList
          todos={visibleTodos}
          allCount={totalCount}
          filter={filter}
          onToggle={toggleTodo}
          onRemove={removeTodo}
        />
      </section>
    </main>
  )
}
