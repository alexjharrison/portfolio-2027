<script setup lang="ts">
import type { ProjectEntry } from '~/data/portfolio'

defineProps<{
  project: ProjectEntry
}>()
</script>

<template>
  <UCard class="h-full">
    <NuxtImg
      v-if="project.image"
      :src="project.image"
      :alt="`${project.title} screenshot`"
      class="aspect-video w-full rounded-md border object-cover"
    />
    <!-- Fallback slot for projects without a screenshot yet. -->
    <ImageSlot v-else :label="`${project.title} screenshot`" />
    <h3 class="mt-4 text-lg font-semibold text-highlighted">{{ project.title }}</h3>
    <p class="mt-2 text-sm text-default">{{ project.blurb }}</p>
    <ul class="mt-4 flex flex-wrap gap-2">
      <li v-for="tech in project.tech" :key="tech">
        <UBadge variant="subtle" color="neutral" size="sm">{{ tech }}</UBadge>
      </li>
    </ul>
  </UCard>
</template>