<script setup lang="ts">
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
  <section id="about" class="site-section">
    <SectionHeading title="About" subtitle="Who I am and how I got here." />

    <div class="max-w-prose space-y-4 text-base text-default">
      <p>
        I'm a full stack web developer with 8+ years of production experience, drawn to
        solving problems with code and tooling — from rough idea to shipped solution. My
        career started in scientific testing and manufacturing automation, where I wrote C#
        and VBA automations for quality-control equipment; that habit of building tools to
        replace manual work is what pulled me into web development full time. These days I
        work across the stack — TypeScript on the front with Vue/Nuxt and React, Node and
        Python on the back — and enjoy owning a feature all the way from schema to UI.
      </p>
    </div>

    <UCard class="mt-8">
      <h3 class="text-lg font-semibold text-highlighted">Education</h3>
      <ul class="mt-4 space-y-3">
        <li v-for="item in education" :key="item.school">
          <p class="text-base font-medium text-default">
            {{ item.school }} — {{ item.detail }}
          </p>
          <p class="mt-0.5 text-sm text-muted">{{ item.note }}</p>
        </li>
      </ul>
    </UCard>
  </section>
</template>