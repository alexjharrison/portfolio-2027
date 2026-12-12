<script setup lang="ts">
import { experience, featuredExperience } from '~/data/portfolio'
</script>

<template>
  <section id="experience" class="site-section">
    <SectionHeading title="Work Experience" subtitle="From lab-floor automation to full-stack product work." />

    <div class="space-y-4">
      <FeaturedExperienceCard :entry="featuredExperience" />
      <ExperienceCard v-for="entry in experience" :key="entry.company" :entry="entry" />
    </div>
  </section>
</template>