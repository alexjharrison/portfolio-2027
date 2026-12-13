<template>
  <UApp>
    <NuxtRouteAnnouncer />
    <NuxtPage />
  </UApp>
</template>

<script setup lang="ts">
// Favicon — the hero logo SVG (kept in sync with app/components/HeroArt.vue)
useHead({
  link: [{ rel: 'icon', type: 'image/svg+xml', href: '/hero-logo.svg' }]
})

useSeoMeta({
  title: 'Alexander Harrison | Full Stack Web Developer',
  description:
    'Portfolio of Alexander Harrison, a full stack web developer in Metuchen, NJ solving problems with code and tooling, from rough idea to shipped solution.',
  ogTitle: 'Alexander Harrison | Full Stack Web Developer',
  ogDescription:
    'Full stack web developer building solutions end-to-end, from rough idea to shipped product.'
})
</script>