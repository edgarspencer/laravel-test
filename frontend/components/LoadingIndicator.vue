<script setup lang="ts">
withDefaults(defineProps<{
  message?: string
}>(), {
  message: 'Loading...',
})
</script>

<template>
  <p class="flex items-center gap-2 text-gray-500">
    <span class="inline-block h-4 w-4 animate-spin rounded-full border-2 border-gray-300 border-t-indigo-600"></span>
    {{ message }}
  </p>
</template>
