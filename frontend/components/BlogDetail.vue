<script setup lang="ts">
import type { Blog } from '~/types/blog'

defineProps<{
  blog: Blog
}>()

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString()
}
</script>

<template>
  <article class="rounded-lg border border-gray-200 bg-white p-8">
    <h1 class="text-3xl font-bold text-gray-900">{{ blog.title }}</h1>

    <small class="mt-2 block text-gray-400">
      Created: {{ formatDate(blog.created_at) }}
      | Updated: {{ formatDate(blog.updated_at) }}
    </small>

    <p class="mt-6 text-gray-700 leading-relaxed" style="white-space: pre-wrap;">{{ blog.content }}</p>
  </article>
</template>
