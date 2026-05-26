<script setup lang="ts">
import { computed } from 'vue';
import { useDateUtils } from '../composables/useDateUtils';

const props = defineProps<{
  date: string;
  showTime?: boolean;
  showRelative?: boolean;
}>();

const { formatDate, formatDateTime, isOverdue, getRelativeTime } =
  useDateUtils();

const formattedDate = computed(() => {
  return props.showTime ? formatDateTime(props.date) : formatDate(props.date);
});

const relativeTime = computed(() => {
  return props.showRelative ? getRelativeTime(props.date) : '';
});

const isPastDue = computed(() => {
  return isOverdue(props.date);
});
</script>

<template>
  <span class="date-display" :class="{ 'date-display--overdue': isPastDue }">
    <span class="date-display__date">{{ formattedDate }}</span>
    <span v-if="relativeTime" class="date-display__relative">
      {{ relativeTime }}
    </span>
  </span>
</template>

<style scoped>
.date-display {
  display: inline-flex;
  flex-direction: column;
  gap: 0.25rem;
}

.date-display__date {
  font-size: 0.875rem;
  color: #4b5563;
}

.date-display__relative {
  font-size: 0.75rem;
  color: #6b7280;
}

.date-display--overdue .date-display__date {
  color: #ef4444;
  font-weight: 500;
}

.date-display--overdue .date-display__relative {
  color: #ef4444;
}
</style>