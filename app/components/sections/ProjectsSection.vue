<script setup lang="ts">
import { experiments, projects } from '~/data/portfolio'
</script>

<template>
  <section id="projects" class="site-section">
    <SectionHeading title="Personal Projects" subtitle="Side projects built for my community — and a shelf of experiments." />

    <div class="grid gap-4 sm:grid-cols-2">
      <ProjectCard v-for="project in projects" :key="project.title" :project="project" />
    </div>

    <div class="mt-8 rounded-lg border border-muted bg-elevated p-4">
      <h3 class="text-sm font-semibold uppercase tracking-wide text-toned">Experiments</h3>
      <ul class="mt-3 space-y-2">
        <li v-for="experiment in experiments" :key="experiment.title" class="flex flex-wrap items-baseline gap-x-2 text-sm">
          <span class="font-medium text-default">{{ experiment.title }}</span>
          <span aria-hidden="true" class="text-dimmed">—</span>
          <span class="font-mono text-xs text-muted">{{ experiment.note }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>