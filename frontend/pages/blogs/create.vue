<script setup lang="ts">
import type { Blog, BlogPayload } from '~/types/blog'

const api = useApi()
const router = useRouter()
const error = ref('')
const loading = ref(false)

async function handleSubmit(payload: BlogPayload) {
  loading.value = true
  error.value = ''

  try {
    const blog = await api.post<Blog>('/blogs', payload)
    router.push(`/blogs/${blog.id}`)
  } catch {
    error.value = 'Failed to create blog. Please check your input.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold text-gray-900">Create Blog</h1>

    <div class="mt-6 rounded-lg border border-gray-200 bg-white p-6">
      <ErrorAlert v-if="error" :message="error" class="mb-6" />

      <BlogForm
        submit-label="Create Blog"
        :loading="loading"
        @submit="handleSubmit"
      />
    </div>

    <NuxtLink to="/blogs" class="mt-4 inline-block text-sm text-gray-500 hover:text-gray-700">
      Back to list
    </NuxtLink>
  </div>
</template>
