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
    <div class="mt-4 grid grid-cols-3 gap-x-4 gap-y-4">
      <figure v-for="skill in group.skills" :key="skill.name" class="flex flex-col items-center gap-1">
        <component
          :is="skill.url ? 'a' : 'div'"
          :href="skill.url"
          :target="skill.url ? '_blank' : undefined"
          :rel="skill.url ? 'noopener noreferrer' : undefined"
          :class="[
            'h-16 w-auto rounded-md border border-muted bg-logo-chip-light dark:bg-logo-chip-dark p-2.5',
            skill.url ? 'cursor-pointer transition hover:border-primary' : '',
          ]"
        >
          <img
            :src="skill.logo"
            :alt="`${skill.name} logo`"
            class="h-full w-auto"
          >
        </component>
        <figcaption class="text-center text-xs leading-tight text-muted">{{ skill.name }}</figcaption>
      </figure>
    </div>
  </UCard>
</template>