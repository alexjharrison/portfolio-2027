<script setup lang="ts">
import type { ExperienceEntry } from '~/data/portfolio'

defineProps<{
  entry: ExperienceEntry
}>()
</script>

<template>
  <UCard>
    <UCollapsible>
      <!-- Trigger: role / company / dates, click toggles the bullets. -->
      <template #default="{ open }">
        <button
          type="button"
          class="group -m-4 flex w-[calc(100%+2rem)] items-center justify-between gap-4 px-4 py-3 text-left transition-colors duration-300 hover:bg-hover-pastel-light dark:hover:bg-hover-pastel-dark focus-visible:bg-hover-pastel-light dark:focus-visible:bg-hover-pastel-dark sm:-m-6 sm:w-[calc(100%+3rem)] sm:px-6 focus-visible:outline-none"
        >
          <CompanyLogo :company="entry.company" :src="entry.logo" :bg-mode="entry.logoBg" />
          <div class="min-w-0 flex-1">
            <h3 class="text-lg font-semibold text-highlighted">{{ entry.role }}</h3>
            <p class="mt-1 text-sm text-muted">
              {{ entry.company }} · <span class="font-mono text-xs">{{ entry.dates }}</span>
            </p>
          </div>
          <UIcon
            name="i-lucide-chevron-down"
            class="shrink-0 text-dimmed transition-transform duration-200 group-hover:text-highlighted"
            :class="open ? 'rotate-180' : ''"
          />
        </button>
      </template>

      <template #content>
        <ul class="mt-6 space-y-2 border-t border-muted pt-4">
          <li v-for="bullet in entry.bullets" :key="bullet" class="flex gap-2 text-sm text-default">
            <span aria-hidden="true" class="text-primary">▹</span>
            <span>{{ bullet }}</span>
          </li>
        </ul>
      </template>
    </UCollapsible>
  </UCard>
</template>