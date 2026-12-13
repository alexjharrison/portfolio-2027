<script setup lang="ts">
const links = [
  {
    label: 'Email',
    value: 'AlexJHarrison@gmail.com',
    href: 'mailto:AlexJHarrison@gmail.com',
    icon: 'i-lucide-mail',
    external: false,
  },
  {
    label: 'GitHub',
    value: 'github.com/alexjharrison',
    href: 'https://github.com/alexjharrison',
    icon: 'i-lucide-github',
    external: true,
    target: '_blank',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/alexanderjharrison',
    href: 'https://linkedin.com/in/alexanderjharrison',
    icon: 'i-lucide-linkedin',
    external: true,
    target: '_blank',
  },
]
</script>

<template>
  <section id="contact" class="site-section">
    <SectionHeading
      title="Contact"
      subtitle="Get in touch or grab a copy of my résumé."
    />
    <div class="flex flex-wrap items-center gap-3">
      <UButton
        v-for="link in links"
        :key="link.label"
        :to="link.href"
        :external="link.external"
        :target="link.target"
        color="neutral"
        variant="outline"
        size="lg"
        :icon="link.icon"
      >
        {{ link.value }}
      </UButton>
    </div>
    <div class="mt-6">
      <UButton
        href="/resume.pdf"
        target="_blank"
        color="primary"
        size="lg"
        icon="i-lucide-file-text"
      >View Résumé</UButton>
    </div>
  </section>
</template>