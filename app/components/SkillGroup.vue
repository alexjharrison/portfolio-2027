<script setup lang="ts">
import type { SkillGroupData } from '~/data/portfolio'

defineProps<{
  group: SkillGroupData
}>()
</script>

<template>
  <div class="rounded-lg border border-muted bg-elevated p-4">
    <h3 class="text-sm font-semibold uppercase tracking-wide text-toned">
      {{ group.category }}
    </h3>
    <ul class="mt-3 flex flex-wrap gap-2">
      <li v-for="skill in group.skills" :key="skill">
        <UBadge variant="subtle" color="primary" size="sm">{{ skill }}</UBadge>
      </li>
    </ul>
  </div>
</template>