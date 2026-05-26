<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useTodos } from './composables/useTodos';
import TodoForm from './components/TodoForm.vue';
import TodoList from './components/TodoList.vue';
import Toast from './components/Toast.vue';
import ConfirmDialog from './components/ConfirmDialog.vue';
import LoadingSpinner from './components/LoadingSpinner.vue';

const { todos, loading, error, fetchTodos, addTodo, toggleTodo, removeTodo } =
  useTodos();

const toast = ref<{ message: string; type: 'success' | 'error' } | null>(null);
const deleteConfirm = ref<{
  isOpen: boolean;
  todoId: number;
  todoTitle: string;
}>({
  isOpen: false,
  todoId: 0,
  todoTitle: '',
});

const showToast = (message: string, type: 'success' | 'error') => {
  toast.value = { message, type };
  setTimeout(() => {
    toast.value = null;
  }, 3000);
};

onMounted(() => {
  fetchTodos();
});

const handleFormSubmit = (title: string, due_date: string) => {
  addTodo(title, due_date);
  showToast('Todo created successfully!', 'success');
};

const handleToggle = (id: number) => {
  toggleTodo(id);
  showToast('Todo status updated', 'success');
};

const handleDeleteRequest = (id: number) => {
  const todo = todos.value.find((t) => t.id === id);
  if (todo) {
    deleteConfirm.value = {
      isOpen: true,
      todoId: id,
      todoTitle: todo.title,
    };
  }
};

const confirmDelete = () => {
  removeTodo(deleteConfirm.value.todoId);
  deleteConfirm.value = { isOpen: false, todoId: 0, todoTitle: '' };
  showToast('Todo deleted', 'success');
};

const cancelDelete = () => {
  deleteConfirm.value = { isOpen: false, todoId: 0, todoTitle: '' };
};

const confirmMessage = computed(() => {
  return `Are you sure you want to delete "${deleteConfirm.value.todoTitle}"? This action cannot be undone.`;
});
</script>

<template>
  <div class="app">
    <header class="app__header">
      <h1 class="app__title">Todo List</h1>
      <p class="app__subtitle">Stay organized and productive</p>
    </header>

    <main class="app__main">
      <div class="app__container">
        <TodoForm @submit="handleFormSubmit" />

        <div v-if="loading" class="app__loading">
          <LoadingSpinner size="lg" />
          <p>Loading todos...</p>
        </div>

        <div v-else-if="error" class="app__error">
          {{ error }}
        </div>

        <TodoList
          v-else
          :todos="todos"
          @toggle="handleToggle"
          @delete="handleDeleteRequest"
        />
      </div>
    </main>

    <footer class="app__footer">
      <p>Full-Stack Todo App &bull; Vue 3 + NestJS</p>
    </footer>

    <Toast
      v-if="toast"
      :message="toast.message"
      :type="toast.type"
      @close="toast = null"
    />

    <ConfirmDialog
      :is-open="deleteConfirm.isOpen"
      title="Delete Todo?"
      :message="confirmMessage"
      confirm-text="Delete"
      cancel-text="Cancel"
      @confirm="confirmDelete"
      @cancel="cancelDelete"
    />
  </div>
</template>

<style>
/* Global Styles */
*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen,
    Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
  background-color: #f3f4f6;
  color: #111827;
  line-height: 1.5;
  min-height: 100vh;
}

#app {
  min-height: 100vh;
}
</style>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.app__header {
  background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
  color: white;
  padding: 2rem 1rem;
  text-align: center;
}

.app__title {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 0.25rem;
}

.app__subtitle {
  font-size: 1rem;
  opacity: 0.9;
}

.app__main {
  flex: 1;
  padding: 2rem 1rem;
}

.app__container {
  max-width: 600px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.app__loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  padding: 3rem;
  color: #6b7280;
  font-size: 1rem;
}

.app__error {
  text-align: center;
  padding: 1rem;
  background-color: #fef2f2;
  color: #ef4444;
  border: 1px solid #fecaca;
  border-radius: 0.5rem;
}

.app__footer {
  background-color: #1f2937;
  color: #9ca3af;
  padding: 1rem;
  text-align: center;
  font-size: 0.875rem;
}

/* Responsive adjustments */
@media (max-width: 640px) {
  .app__header {
    padding: 1.5rem 1rem;
  }

  .app__title {
    font-size: 1.5rem;
  }

  .app__main {
    padding: 1rem;
  }

  .app__container {
    gap: 1rem;
  }
}
</style>