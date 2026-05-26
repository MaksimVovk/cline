<script setup lang="ts">
defineProps<{
  message: string;
  type: 'success' | 'error' | 'info';
}>();

defineEmits<{
  close: [];
}>();
</script>

<template>
  <div class="toast" :class="`toast--${type}`">
    <span class="toast__message">{{ message }}</span>
    <button class="toast__close" @click="$emit('close')" aria-label="Close">
      &times;
    </button>
  </div>
</template>

<style scoped>
.toast {
  position: fixed;
  top: 1rem;
  right: 1rem;
  padding: 1rem 1.5rem;
  border-radius: 0.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1),
    0 2px 4px -1px rgba(0, 0, 0, 0.06);
  z-index: 1000;
  animation: slideIn 0.3s ease-out;
}

.toast__message {
  font-size: 0.875rem;
  font-weight: 500;
}

.toast__close {
  background: none;
  border: none;
  font-size: 1.25rem;
  cursor: pointer;
  opacity: 0.7;
  transition: opacity 0.2s;
  color: inherit;
  line-height: 1;
}

.toast__close:hover {
  opacity: 1;
}

.toast--success {
  background-color: #ecfdf5;
  color: #059669;
  border: 1px solid #a7f3d0;
}

.toast--error {
  background-color: #fef2f2;
  color: #dc2626;
  border: 1px solid #fecaca;
}

.toast--info {
  background-color: #eff6ff;
  color: #2563eb;
  border: 1px solid #bfdbfe;
}

@keyframes slideIn {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}
</style>