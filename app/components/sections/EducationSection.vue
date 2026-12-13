<script setup lang="ts">
// Deliberately quiet section: no card, no highlight — education is context,
// not an accolade. Plain token-styled rows keep it consistent with the rest.
const education = [
  {
    school: 'Rutgers University',
    detail: 'Full Stack Web Development Bootcamp (2018)',
    note: 'A three-month intensive covering React, Node, SQL/NoSQL, and build pipelines.',
  },
  {
    school: 'Lehigh University',
    detail: 'Electrical engineering coursework (2005–2009)',
    note: 'Studied electrical engineering with a minor in economics.',
  },
]
</script>

<template>
  <section id="education" class="site-section">
    <SectionHeading title="Education" subtitle="Where the fundamentals came from." />

    <ul class="max-w-prose space-y-4">
      <li v-for="item in education" :key="item.school">
        <p class="text-base font-medium text-default">{{ item.school }}</p>
        <p class="mt-0.5 text-sm text-muted">{{ item.detail }} — {{ item.note }}</p>
      </li>
    </ul>
  </section>
</template>