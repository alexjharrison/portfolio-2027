<script setup lang="ts">
// Styled placeholder for images that don't exist yet. When a real asset lands
// in public/, swap the slot for an <img>/NuxtImg with the same framing classes.
defineProps<{
  label?: string
}>()
</script>

<template>
  <div
    class="flex aspect-video w-full items-center justify-center rounded-md border border-dashed border-muted bg-elevated text-xs text-dimmed"
  >
    <UIcon name="i-lucide-image" class="mr-2 size-4 shrink-0" aria-hidden="true" />
    <span>{{ label ?? 'Image coming soon' }}</span>
  </div>
</template>