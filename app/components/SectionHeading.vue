<script setup lang="ts">
defineProps<{
  title: string
  subtitle?: string
}>()
</script>

<template>
  <div class="py-8">
    <h2 class="text-2xl font-bold">{{ title }}</h2>
    <p v-if="subtitle" class="mt-1 text-sm opacity-70">{{ subtitle }}</p>
  </div>
</template>