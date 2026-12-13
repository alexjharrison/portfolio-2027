<script setup lang="ts">
// Decorative abstract SVG for the hero — token-driven colors only (semantic
// Nuxt UI utilities + currentColor), no hard-coded hex values. Motif: soft
// primary glow, concentric rings, a dot grid, and "code line" bars.
</script>

<template>
  <svg
    viewBox="0 0 320 320"
    role="img"
    aria-label="Abstract decorative graphic"
    class="size-full"
  >
    <!-- Soft primary glow -->
    <circle cx="210" cy="120" r="110" class="fill-primary opacity-10" />
    <circle cx="210" cy="120" r="70" class="fill-primary opacity-15" />

    <!-- Concentric rings -->
    <g fill="none" stroke-width="1.5">
      <circle cx="210" cy="120" r="95" class="stroke-border-accented" />
      <circle cx="210" cy="120" r="130" class="stroke-border-muted" stroke-dasharray="4 6" />
    </g>

    <!-- Dot grid (lower left) -->
    <g class="fill-primary opacity-30">
      <template v-for="row in 5" :key="'r' + row">
        <circle
          v-for="col in 7"
          :key="'c' + col"
          :cx="24 + (col - 1) * 18"
          :cy="216 + (row - 1) * 18"
          r="2.5"
        />
      </template>
    </g>

    <!-- "Code line" bars -->
    <g class="fill-primary">
      <rect x="32" y="48" width="96" height="10" rx="5" opacity="70" />
      <rect x="52" y="72" width="120" height="10" rx="5" opacity="45" />
      <rect x="32" y="96" width="72" height="10" rx="5" opacity="25" />
    </g>

    <!-- Accent node connecting bars to rings -->
    <circle cx="210" cy="120" r="8" class="fill-primary" />
  </svg>
</template>