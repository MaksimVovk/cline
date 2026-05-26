<script setup lang="ts">
defineProps<{
  size?: 'sm' | 'md' | 'lg';
}>();
</script>

<template>
  <div class="spinner" :class="`spinner--${size || 'md'}`">
    <div class="spinner__circle"></div>
  </div>
</template>

<style scoped>
.spinner {
  display: flex;
  align-items: center;
  justify-content: center;
}

.spinner__circle {
  border: 2px solid #e5e7eb;
  border-top-color: #3b82f6;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

.spinner--sm .spinner__circle {
  width: 1rem;
  height: 1rem;
  border-width: 1px;
}

.spinner--md .spinner__circle {
  width: 1.5rem;
  height: 1.5rem;
}

.spinner--lg .spinner__circle {
  width: 2.5rem;
  height: 2.5rem;
  border-width: 3px;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>