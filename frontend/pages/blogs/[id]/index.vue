<script setup lang="ts">
import type { Blog } from '~/types/blog'

const route = useRoute()
const api = useApi()
const blog = ref<Blog | null>(null)
const error = ref('')
const loading = ref(true)

try {
  blog.value = await api.get<Blog>(`/blogs/${route.params.id}`)
} catch {
  error.value = 'Blog not found.'
} finally {
  loading.value = false
}
</script>

<template>
  <div>
    <LoadingIndicator v-if="loading" />

    <ErrorAlert v-else-if="error" :message="error" />

    <template v-else-if="blog">
      <BlogDetail :blog="blog" />

      <div class="mt-6 flex items-center gap-4">
        <NuxtLink
          :to="`/blogs/${blog.id}/edit`"
          class="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700"
        >
          Edit this blog
        </NuxtLink>
        <NuxtLink to="/blogs" class="text-sm text-gray-500 hover:text-gray-700">
          Back to list
        </NuxtLink>
      </div>
    </template>
  </div>
</template>
