<script setup lang="ts">
import type { Todo } from '../types/todo';
import TodoItem from './TodoItem.vue';

defineProps<{
  todos: readonly Todo[];
}>();

const emit = defineEmits<{
  toggle: [id: number];
  delete: [id: number];
}>();
</script>

<template>
  <div class="todo-list">
    <div v-if="todos.length === 0" class="todo-list__empty">
      No todos yet. Add one above!
    </div>
    <div v-else class="todo-list__items">
      <TodoItem
        v-for="todo in todos"
        :key="todo.id"
        :todo="todo"
        @toggle="emit('toggle', $event)"
        @delete="emit('delete', $event)"
      />
    </div>
  </div>
</template>

<style scoped>
.todo-list {
  background-color: white;
  border-radius: 0.5rem;
  border: 1px solid #e5e7eb;
  overflow: hidden;
}

.todo-list__empty {
  padding: 3rem;
  text-align: center;
  color: #6b7280;
  font-size: 1rem;
}

.todo-list__items {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 1rem;
}
</style>