import type { Todo, TodoFilter } from '../types/todo.ts'

export function filterTodos(todos: readonly Todo[], filter: TodoFilter): Todo[] {
  switch (filter) {
    case 'active':
      return todos.filter((todo) => !todo.completed)
    case 'completed':
      return todos.filter((todo) => todo.completed)
    case 'all':
      return [...todos]
    default: {
      const exhaustive: never = filter
      return exhaustive
    }
  }
}
