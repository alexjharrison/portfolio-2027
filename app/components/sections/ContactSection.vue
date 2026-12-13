<script setup lang="ts">
const email = 'AlexJHarrison@gmail.com'

const links = [
  {
    label: 'Email',
    value: email,
    href: `mailto:${email}`,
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

const copied = ref(false)
let copyTimer: ReturnType<typeof setTimeout> | undefined

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(email)
    copied.value = true
    clearTimeout(copyTimer)
    copyTimer = setTimeout(() => { copied.value = false }, 2000)
  } catch {
    // Clipboard blocked (insecure context / denied permission): the mailto link
    // on the same row still works, so nothing else to do.
  }
}

onUnmounted(() => clearTimeout(copyTimer))

const year = new Date().getFullYear()
</script>

<template>
  <section id="contact" class="site-section">
    <SectionHeading
      title="Contact"
      subtitle="Get in touch or grab a copy of my résumé."
    />

    <!-- CTA panel: gradient ring (main.css .cta-panel) + elevated body -->
    <div class="cta-panel mt-4">
      <div class="cta-panel-body p-6 sm:p-8">
        <h3 class="text-xl font-semibold text-highlighted">
          Let's build something.
        </h3>
        <p class="mt-2 max-w-prose text-base text-muted">
          Open to full stack roles and interesting side projects — email is the
          fastest way to reach me, and I usually reply within a day.
        </p>

        <!-- Link rows: pastel hover wash (hover-pastel tokens), icon nudges on hover -->
        <ul class="mt-6 divide-y divide-muted">
          <li v-for="link in links" :key="link.label">
            <a
              :href="link.href"
              :target="link.external ? link.target : undefined"
              :rel="link.external ? 'noreferrer' : undefined"
              class="group -mx-3 flex items-center gap-4 rounded-lg px-3 py-3 transition-colors hover:bg-hover-pastel-light dark:hover:bg-hover-pastel-dark"
            >
              <UIcon
                :name="link.icon"
                class="size-5 shrink-0 text-primary transition-transform group-hover:scale-110"
              />
              <span class="min-w-0 flex-1">
                <span class="block text-xs font-medium uppercase tracking-wide text-muted">
                  {{ link.label }}
                </span>
                <span class="block truncate text-base text-highlighted">
                  {{ link.value }}
                </span>
              </span>
              <UIcon
                :name="link.external ? 'i-lucide-arrow-up-right' : 'i-lucide-chevron-right'"
                class="size-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5"
              />
            </a>
          </li>

          <!-- Copy-to-clipboard row for the email address -->
          <li>
            <button
              type="button"
              class="-mx-3 flex w-[calc(100%+1.5rem)] items-center gap-4 rounded-lg px-3 py-2 text-left transition-colors hover:bg-hover-pastel-light dark:hover:bg-hover-pastel-dark"
              @click="copyEmail"
            >
              <UIcon name="i-lucide-copy" class="size-4 shrink-0 text-muted" />
              <span class="text-sm text-muted">
                {{ copied ? 'Copied to clipboard' : 'Copy email address' }}
              </span>
              <UIcon v-if="copied" name="i-lucide-check" class="size-4 shrink-0 text-primary" />
            </button>
          </li>
        </ul>

        <div class="mt-6 flex flex-wrap items-center gap-3">
          <UButton
            href="/resume.pdf"
            target="_blank"
            color="primary"
            size="lg"
            icon="i-lucide-file-text"
          >View Résumé</UButton>
          <span class="text-sm text-muted">PDF · updated 2026</span>
        </div>
      </div>
    </div>

    <!-- Footer line -->
    <p class="mt-8 text-center text-xs text-muted">
      © {{ year }} Alexander Harrison · Built with Nuxt &amp; Nuxt UI
    </p>
  </section>
</template>