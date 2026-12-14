<script setup lang="ts">
// Company logo for experience cards. Until a real asset lands in public/experience/,
// renders a token-styled monogram placeholder (initials tile). Pass `src` to
// swap in the real logo without touching the card layout.
const props = defineProps<{
  company: string
  src?: string
  /** Artwork tone: 'light' = white/light logo on an off-black plate,
   *  'dark' = dark logo on an off-white plate. Fixed in both color schemes. */
  bgMode?: 'light' | 'dark'
}>()

// Every logo gets a fixed-contrast plate so they read consistently against
// the card surface in light and dark mode alike.
const imgClass = computed(() => {
  if (props.bgMode === 'light') return 'bg-logo-plate-off-black p-1'
  if (props.bgMode === 'dark') return 'bg-logo-plate-off-white p-1'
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
    class="h-10 w-20 shrink-0 rounded-md object-contain" :class="imgClass"
  >
  <div
    v-else
    aria-hidden="true"
    class="flex h-10 w-20 shrink-0 items-center justify-center rounded-md border border-muted bg-elevated font-mono text-sm font-semibold text-dimmed"
  >
    {{ initials }}
  </div>
</template>