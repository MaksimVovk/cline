import { ref, readonly } from 'vue';
import type { Todo } from '../types/todo';
import { todoApi } from '../services/api';

export function useTodos() {
  const todos = ref<Todo[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  // Debounce state to prevent rapid successive calls
  let fetchDebounce: ReturnType<typeof setTimeout> | null = null;

  const fetchTodos = async () => {
    // Clear any pending debounced fetch
    if (fetchDebounce) {
      clearTimeout(fetchDebounce);
    }

    loading.value = true;
    error.value = null;
    try {
      todos.value = await todoApi.getAllTodos();
    } catch (e) {
      error.value = 'Failed to fetch todos';
      console.error(e);
    } finally {
      loading.value = false;
    }
  };

  const addTodo = async (title: string, due_date: string) => {
    // Optimistic update
    const optimisticTodo: Todo = {
      id: Date.now(), // Temporary ID
      title,
      due_date,
      is_completed: false,
      created_at: new Date().toISOString(),
    };
    todos.value.push(optimisticTodo);

    try {
      const created = await todoApi.createTodo(title, due_date);
      // Replace optimistic with actual
      const index = todos.value.findIndex((t) => t.id === optimisticTodo.id);
      if (index !== -1) {
        todos.value[index] = created;
      }
    } catch (e) {
      // Rollback optimistic update
      todos.value = todos.value.filter((t) => t.id !== optimisticTodo.id);
      error.value = 'Failed to create todo';
      console.error(e);
    }
  };

  const toggleTodo = async (id: number) => {
    const todo = todos.value.find((t) => t.id === id);
    if (!todo) return;

    // Save original state for rollback
    const originalCompleted = todo.is_completed;

    // Optimistic update
    todo.is_completed = !originalCompleted;

    try {
      const updated = await todoApi.toggleTodoStatus(id);
      Object.assign(todo, updated);
    } catch (e) {
      // Rollback
      todo.is_completed = originalCompleted;
      error.value = 'Failed to toggle todo';
      console.error(e);
    }
  };

  const removeTodo = async (id: number) => {
    const index = todos.value.findIndex((t) => t.id === id);
    if (index === -1) return;

    // Save for rollback
    const removed = todos.value.splice(index, 1)[0];

    try {
      await todoApi.deleteTodo(id);
    } catch (e) {
      // Rollback
      todos.value.splice(index, 0, removed);
      error.value = 'Failed to delete todo';
      console.error(e);
    }
  };

  return {
    todos: readonly(todos),
    loading: readonly(loading),
    error: readonly(error),
    fetchTodos,
    addTodo,
    toggleTodo,
    removeTodo,
  };
}