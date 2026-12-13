<script setup lang="ts">
import type { ProjectEntry } from '~/data/portfolio'

defineProps<{
  project: ProjectEntry
}>()
</script>

<template>
  <UCard class="h-full">
    <!-- Screenshot slot: swap for a real image once one exists in public/. -->
    <ImageSlot :label="`${project.title} screenshot`" />
    <h3 class="mt-4 text-lg font-semibold text-highlighted">{{ project.title }}</h3>
    <p class="mt-2 text-sm text-default">{{ project.blurb }}</p>
    <ul class="mt-4 flex flex-wrap gap-2">
      <li v-for="tech in project.tech" :key="tech">
        <UBadge variant="subtle" color="neutral" size="sm">{{ tech }}</UBadge>
      </li>
    </ul>
  </UCard>
</template>