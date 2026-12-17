<script setup lang="ts">
const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Interests', href: '#interests' },
  { label: 'Contact', href: '#contact' }
]
</script>

<template>
  <nav
    aria-label="Section navigation"
    class="sticky top-0 z-50 h-(--nav-height) border-b border-muted bg-elevated/90 backdrop-blur-sm"
  >
    <div class="site-container flex h-full items-center gap-x-6 overflow-x-auto">
      <a href="#home" class="shrink-0 text-lg font-bold text-highlighted">
        Alex Harrison
      </a>
      <ul class="flex items-center gap-x-4 text-sm">
        <li v-for="link in links.slice(1)" :key="link.href">
          <a
            :href="link.href"
            class="text-muted transition-colors hover:text-highlighted"
          >
            {{ link.label }}
          </a>
        </li>
      </ul>
      <!-- Color mode toggle: new visitors land on dark (see colorMode.preference
           in nuxt.config.ts); an explicit toggle is saved and respected. -->
      <UColorModeButton class="ml-auto shrink-0" />
    </div>
  </nav>
</template>