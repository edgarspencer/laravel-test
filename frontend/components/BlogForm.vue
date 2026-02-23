<script setup lang="ts">
import { reactive, watch } from 'vue'
import type { BlogPayload } from '~/types/blog'

const props = defineProps<{
  initialData?: BlogPayload
  submitLabel: string
  loading?: boolean
}>()

const emit = defineEmits<{
  submit: [payload: BlogPayload]
}>()

const form = reactive<BlogPayload>({
  title: props.initialData?.title ?? '',
  content: props.initialData?.content ?? '',
})

watch(
  () => props.initialData,
  (data) => {
    if (data) {
      form.title = data.title
      form.content = data.content
    }
  },
)

function handleSubmit() {
  emit('submit', { ...form })
}
</script>

<template>
  <form class="space-y-6" @submit.prevent="handleSubmit">
    <div>
      <label for="title" class="block text-sm font-medium text-gray-700">Title</label>
      <input
        id="title"
        v-model="form.title"
        type="text"
        required
        maxlength="255"
        placeholder="Enter blog title"
        class="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
      >
    </div>

    <div>
      <label for="content" class="block text-sm font-medium text-gray-700">Content</label>
      <textarea
        id="content"
        v-model="form.content"
        required
        rows="8"
        placeholder="Enter blog content"
        class="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
      />
    </div>

    <button
      type="submit"
      :disabled="loading"
      class="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {{ loading ? 'Saving...' : submitLabel }}
    </button>
  </form>
</template>
