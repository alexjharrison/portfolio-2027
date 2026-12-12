<script setup lang="ts">
import { skillGroups } from '~/data/portfolio'
</script>

<template>
  <section id="skills" class="site-section">
    <SectionHeading title="Skills" subtitle="Tools I reach for, grouped by where they fit." />

    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <SkillGroup v-for="group in skillGroups" :key="group.category" :group="group" />
    </div>
  </section>
</template>