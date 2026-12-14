<script setup lang="ts">
import type { ExperienceEntry } from '~/data/portfolio'

defineProps<{
  entry: ExperienceEntry
}>()
</script>

<template>
  <UCard class="ring ring-primary/30">
    <UBadge color="primary" variant="subtle" size="sm" class="mb-4">Featured role</UBadge>

    <div class="flex items-center gap-4">
      <CompanyLogo :company="entry.company" :src="entry.logo" :bg-mode="entry.logoBg" />
      <div class="min-w-0 flex-1">
        <h3 class="text-lg font-semibold text-highlighted">{{ entry.role }}</h3>
        <p class="mt-1 text-sm text-muted">
          {{ entry.company }} · <span class="font-mono text-xs">{{ entry.dates }}</span>
        </p>
      </div>
    </div>

    <ul class="mt-4 space-y-2 border-t border-muted pt-4">
      <li v-for="bullet in entry.bullets" :key="bullet" class="flex gap-2 text-sm text-default">
        <span aria-hidden="true" class="text-primary">▹</span>
        <span>{{ bullet }}</span>
      </li>
    </ul>
  </UCard>
</template>