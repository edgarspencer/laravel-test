<script setup lang="ts">
import type { Blog, PaginatedResponse } from '~/types/blog'

const route = useRoute()
const router = useRouter()
const api = useApi()

const blogs = ref<Blog[]>([])
const currentPage = ref(1)
const lastPage = ref(1)
const error = ref('')
const loading = ref(true)

async function fetchBlogs(page: number) {
  loading.value = true
  error.value = ''
  try {
    const response = await api.get<PaginatedResponse<Blog>>(`/blogs?page=${page}`)
    blogs.value = response.data
    currentPage.value = response.current_page
    lastPage.value = response.last_page
  } catch {
    error.value = 'Failed to load blogs.'
  } finally {
    loading.value = false
  }
}

function onPageChange(page: number) {
  router.push({ query: { page } })
}

watch(
  () => route.query.page,
  (page) => fetchBlogs(Number(page) || 1),
  { immediate: true },
)
</script>

<template>
  <div>
    <div class="flex items-center justify-between">
      <h1 class="text-2xl font-bold text-gray-900">Blogs</h1>

      <NuxtLink
        to="/blogs/create"
        class="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700"
      >
        Create New Blog
      </NuxtLink>
    </div>

    <div class="mt-8">
      <LoadingIndicator v-if="loading" />

      <ErrorAlert v-else-if="error" :message="error" />

      <p v-else-if="blogs.length === 0" class="text-gray-500">No blogs found.</p>

      <template v-else>
        <div class="space-y-6">
          <BlogCard
            v-for="blog in blogs"
            :key="blog.id"
            :blog="blog"
          />
        </div>

        <PaginationControls
          v-if="lastPage > 1"
          :current-page="currentPage"
          :last-page="lastPage"
          @page-change="onPageChange"
        />
      </template>
    </div>
  </div>
</template>
