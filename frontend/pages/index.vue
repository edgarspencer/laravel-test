<template>
  <div class="flex flex-col items-center justify-center py-20 text-center">
    <h1 class="text-4xl font-bold text-gray-900">Blog Application</h1>
    <p class="mt-4 text-lg text-gray-500">A simple blog built with Nuxt 3 and Laravel 12.</p>
    <NuxtLink
      to="/blogs"
      class="mt-8 inline-block rounded-md bg-indigo-600 px-6 py-3 text-sm font-medium text-white shadow-sm hover:bg-indigo-700"
    >
      View All Blogs
    </NuxtLink>
  </div>
</template>
