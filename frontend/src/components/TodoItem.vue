<script setup lang="ts">
import type { Todo } from '../types/todo';
import DateDisplay from './DateDisplay.vue';

defineProps<{
  todo: Todo;
}>();

const emit = defineEmits<{
  toggle: [id: number];
  delete: [id: number];
}>();
</script>

<template>
  <div class="todo-item" :class="{ 'todo-item--completed': todo.is_completed }">
    <input
      type="checkbox"
      :checked="todo.is_completed"
      @change="emit('toggle', todo.id)"
      class="todo-item__checkbox"
    />
    <div class="todo-item__content">
      <span class="todo-item__title">{{ todo.title }}</span>
      <DateDisplay
        :date="todo.due_date"
        show-relative
        class="todo-item__date"
      />
    </div>
    <button
      @click="emit('delete', todo.id)"
      class="todo-item__delete"
      aria-label="Delete todo"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M3 6h18" />
        <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
        <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
      </svg>
    </button>
  </div>
</template>

<style scoped>
.todo-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem;
  border: 1px solid #e5e7eb;
  border-radius: 0.5rem;
  background-color: white;
  transition: all 0.2s ease;
}

.todo-item:hover {
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.todo-item--completed {
  opacity: 0.6;
}

.todo-item--completed .todo-item__title {
  text-decoration: line-through;
  color: #9ca3af;
}

.todo-item__checkbox {
  width: 1.25rem;
  height: 1.25rem;
  cursor: pointer;
  accent-color: #3b82f6;
}

.todo-item__content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 0;
}

.todo-item__title {
  font-size: 1rem;
  color: #111827;
  word-break: break-word;
}

.todo-item__date {
  align-self: flex-start;
}

.todo-item__delete {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border: none;
  background: transparent;
  color: #9ca3af;
  cursor: pointer;
  border-radius: 0.25rem;
  transition: all 0.2s ease;
}

.todo-item__delete:hover {
  background-color: #fef2f2;
  color: #ef4444;
}
</style>