<script setup lang="ts">
import type { Blog, BlogPayload } from '~/types/blog'

const route = useRoute()
const router = useRouter()
const api = useApi()
const blog = ref<Blog | null>(null)
const error = ref('')
const loading = ref(false)
const fetching = ref(true)

try {
  blog.value = await api.get<Blog>(`/blogs/${route.params.id}`)
} catch {
  error.value = 'Blog not found.'
} finally {
  fetching.value = false
}

async function handleSubmit(payload: BlogPayload) {
  loading.value = true
  error.value = ''

  try {
    await api.put<Blog>(`/blogs/${route.params.id}`, payload)
    router.push(`/blogs/${route.params.id}`)
  } catch {
    error.value = 'Failed to update blog. Please check your input.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold text-gray-900">Edit Blog</h1>

    <div class="mt-6 rounded-lg border border-gray-200 bg-white p-6">
      <LoadingIndicator v-if="fetching" />

      <ErrorAlert v-if="error" :message="error" class="mb-6" />

      <BlogForm
        v-if="blog"
        :initial-data="blog"
        submit-label="Update Blog"
        :loading="loading"
        @submit="handleSubmit"
      />
    </div>

    <div class="mt-4 flex items-center gap-4">
      <NuxtLink :to="`/blogs/${route.params.id}`" class="text-sm text-gray-500 hover:text-gray-700">
        Back to blog
      </NuxtLink>
      <NuxtLink to="/blogs" class="text-sm text-gray-500 hover:text-gray-700">
        Back to list
      </NuxtLink>
    </div>
  </div>
</template>
