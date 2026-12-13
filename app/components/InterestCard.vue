<script setup lang="ts">
import type { InterestEntry } from '~/data/portfolio'

defineProps<{
  interest: InterestEntry
}>()
</script>

<template>
  <UCard class="h-full">
    <h3 class="text-lg font-semibold text-highlighted">{{ interest.title }}</h3>
    <p class="mt-2 text-sm text-default">{{ interest.blurb }}</p>
  </UCard>
</template>