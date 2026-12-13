<script setup lang="ts">
import { interests } from '~/data/portfolio'
</script>

<template>
  <section id="interests" class="site-section">
    <SectionHeading title="Interests" subtitle="What I build when nobody's asking for it." />

    <div class="grid gap-4 sm:grid-cols-2">
      <InterestCard v-for="interest in interests" :key="interest.title" :interest="interest" />
    </div>
  </section>
</template>