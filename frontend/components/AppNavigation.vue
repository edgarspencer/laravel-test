<script setup lang="ts">
const links = [
  { to: '/', label: 'Home' },
  { to: '/blogs', label: 'Blogs' },
  { to: '/blogs/create', label: 'Create Blog' },
]
</script>

<template>
  <nav class="flex items-center gap-6">
    <NuxtLink
      v-for="link in links"
      :key="link.to"
      :to="link.to"
      class="text-sm font-medium text-gray-600 transition-colors hover:text-indigo-600"
    >
      {{ link.label }}
    </NuxtLink>
  </nav>
</template>
