<script setup lang="ts">
import type { SkillGroupData } from '~/data/portfolio'

defineProps<{
  group: SkillGroupData
}>()
</script>

<template>
  <UCard class="h-full">
    <h3 class="text-sm font-semibold uppercase tracking-wide text-toned">
      {{ group.category }}
    </h3>
    <div class="mt-4 flex flex-wrap items-start gap-x-6 gap-y-4">
      <figure v-for="skill in group.skills" :key="skill.name" class="flex flex-col items-center gap-1">
        <img
          :src="skill.logo"
          :alt="`${skill.name} logo`"
          class="h-16 w-auto rounded-md border border-muted bg-logo-chip-light dark:bg-logo-chip-dark p-2.5"
        >
        <figcaption class="text-xs text-muted">{{ skill.name }}</figcaption>
      </figure>
    </div>
  </UCard>
</template>