<script setup lang="ts">
// Company logo for experience cards. Until a real asset lands in public/experience/,
// renders a token-styled monogram placeholder (initials tile). Pass `src` to
// swap in the real logo without touching the card layout.
const props = defineProps<{
  company: string
  src?: string
  /** Color scheme in which the logo needs a contrasting background chip. */
  bgMode?: 'light' | 'dark'
}>()

// Semantic inverted surface flips with the color scheme, so each mode only
// gets a chip where its logo would otherwise disappear against the card.
const imgClass = computed(() => {
  if (props.bgMode === 'light') return 'bg-inverted p-1 dark:bg-transparent'
  if (props.bgMode === 'dark') return 'p-1 bg-transparent dark:bg-inverted'
  return ''
})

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
    class="size-10 shrink-0 rounded-md object-contain" :class="imgClass"
  >
  <div
    v-else
    aria-hidden="true"
    class="flex size-10 shrink-0 items-center justify-center rounded-md border border-muted bg-elevated font-mono text-sm font-semibold text-dimmed"
  >
    {{ initials }}
  </div>
</template>