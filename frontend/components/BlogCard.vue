<script setup lang="ts">
import type { Blog } from '~/types/blog'

defineProps<{
  blog: Blog
}>()

function truncate(text: string, length: number): string {
  if (text.length <= length) return text
  return text.substring(0, length) + '...'
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString()
}
</script>

<template>
  <article class="rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
    <h3 class="text-lg font-semibold">
      <NuxtLink :to="`/blogs/${blog.id}`" class="text-indigo-600 hover:text-indigo-800">
        {{ blog.title }}
      </NuxtLink>
    </h3>
    <p class="mt-2 text-gray-600">{{ truncate(blog.content, 150) }}</p>
    <small class="mt-3 block text-gray-400">{{ formatDate(blog.created_at) }}</small>
  </article>
</template>
