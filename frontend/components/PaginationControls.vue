<script setup lang="ts">
const props = defineProps<{
  currentPage: number
  lastPage: number
}>()

const emit = defineEmits<{
  'page-change': [page: number]
}>()
</script>

<template>
  <div class="mt-8 flex items-center justify-between">
    <button
      :disabled="currentPage <= 1"
      class="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
      @click="emit('page-change', currentPage - 1)"
    >
      Previous
    </button>

    <span class="text-sm text-gray-700">
      Page {{ currentPage }} of {{ lastPage }}
    </span>

    <button
      :disabled="currentPage >= lastPage"
      class="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
      @click="emit('page-change', currentPage + 1)"
    >
      Next
    </button>
  </div>
</template>
