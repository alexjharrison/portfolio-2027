<script setup lang="ts">
// Company logo for experience cards. Until a real asset lands in public/logos/,
// renders a token-styled monogram placeholder (initials tile). Pass `src` to
// swap in the real logo without touching the card layout.
const props = defineProps<{
  company: string
  src?: string
}>()

const initials = computed(() =>
  props.company
    .split(/\s+/)
    .map((word) => word[0] ?? '')
    .slice(0, 2)
    .join('')
    .toUpperCase(),
)
</script>

<template>
  <img
    v-if="src"
    :src="src"
    :alt="`${company} logo`"
    class="size-10 shrink-0 rounded-md object-contain"
  />
  <div
    v-else
    aria-hidden="true"
    class="flex size-10 shrink-0 items-center justify-center rounded-md border border-muted bg-elevated font-mono text-sm font-semibold text-dimmed"
  >
    {{ initials }}
  </div>
</template>