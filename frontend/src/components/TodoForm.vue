<script setup lang="ts">
import { ref, computed } from 'vue';
import LoadingSpinner from './LoadingSpinner.vue';

const emit = defineEmits<{
  (e: 'submit', title: string, due_date: string): void;
}>();

const title = ref('');
const due_date = ref('');
const isSubmitting = ref(false);

const errors = computed(() => {
  const errs: string[] = [];
  if (!title.value.trim()) {
    errs.push('Title is required');
  } else if (title.value.length > 255) {
    errs.push('Title must be less than 255 characters');
  }
  if (!due_date.value) {
    errs.push('Due date is required');
  }
  return errs;
});

const isValid = computed(() => errors.value.length === 0);

const formatDateForInput = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const handleSubmit = async () => {
  if (!isValid.value || isSubmitting.value) return;

  isSubmitting.value = true;

  // Convert date to ISO string at midnight UTC
  const isoDate = new Date(due_date.value + 'T00:00:00Z').toISOString();

  emit('submit', title.value.trim(), isoDate);

  // Reset form
  title.value = '';
  due_date.value = '';
  isSubmitting.value = false;
};
</script>

<template>
  <form @submit.prevent="handleSubmit" class="todo-form">
    <div class="todo-form__fields">
      <div class="todo-form__field">
        <label for="title" class="todo-form__label">Title</label>
        <input
          id="title"
          v-model="title"
          type="text"
          placeholder="What needs to be done?"
          class="todo-form__input"
          :class="{ 'todo-form__input--error': !title.trim() && errors.length }"
        />
      </div>
      <div class="todo-form__field">
        <label for="due_date" class="todo-form__label">Due Date</label>
        <input
          id="due_date"
          v-model="due_date"
          type="date"
          :min="formatDateForInput(new Date())"
          class="todo-form__input todo-form__input--date"
          :class="{ 'todo-form__input--error': !due_date && errors.length }"
        />
      </div>
      <button type="submit" class="todo-form__submit" :disabled="isSubmitting">
        <LoadingSpinner v-if="isSubmitting" size="sm" />
        <span v-else>Add Todo</span>
      </button>
    </div>
    <div v-if="errors.length" class="todo-form__errors">
      <div v-for="error in errors" :key="error" class="todo-form__error">
        {{ error }}
      </div>
    </div>
  </form>
</template>

<style scoped>
.todo-form {
  background-color: white;
  padding: 1.5rem;
  border-radius: 0.5rem;
  border: 1px solid #e5e7eb;
}

.todo-form__fields {
  display: flex;
  gap: 1rem;
  align-items: flex-end;
  margin-bottom: 1rem;
}

.todo-form__field {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.todo-form__label {
  font-size: 0.875rem;
  font-weight: 500;
  color: #374151;
}

.todo-form__input {
  padding: 0.625rem 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 0.375rem;
  font-size: 1rem;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.todo-form__input:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.todo-form__input--error {
  border-color: #ef4444;
}

.todo-form__input--error:focus {
  border-color: #ef4444;
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
}

.todo-form__input--date {
  max-width: 200px;
}

.todo-form__submit {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.625rem 1.5rem;
  background-color: #3b82f6;
  color: white;
  border: none;
  border-radius: 0.375rem;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s ease;
  white-space: nowrap;
  height: 42px;
}

.todo-form__submit:hover:not(:disabled) {
  background-color: #2563eb;
}

.todo-form__submit:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.todo-form__errors {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.todo-form__error {
  color: #ef4444;
  font-size: 0.875rem;
}
</style>