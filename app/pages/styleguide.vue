<script setup lang="ts">
definePageMeta({ title: 'Style Guide | Alexander Harrison' })

const semanticBg = [
  { name: 'bg-default', class: 'bg-default border border-muted' },
  { name: 'bg-muted', class: 'bg-muted' },
  { name: 'bg-elevated', class: 'bg-elevated border border-muted' },
  { name: 'bg-accented', class: 'bg-accented' },
  { name: 'bg-inverted', class: 'bg-inverted text-inverted' }
]

const semanticText = [
  { name: 'text-default', class: 'text-default' },
  { name: 'text-muted', class: 'text-muted' },
  { name: 'text-toned', class: 'text-toned' },
  { name: 'text-dimmed', class: 'text-dimmed' },
  { name: 'text-highlighted', class: 'text-highlighted' }
]

const typeScale = [
  { token: '--text-xs (12px)', class: 'text-xs', sample: 'Meta labels, badges' },
  { token: '--text-sm (14px)', class: 'text-sm', sample: 'Secondary text, captions' },
  { token: '--text-base (16px)', class: 'text-base', sample: 'Body copy (the default)' },
  { token: '--text-lg (18px)', class: 'text-lg', sample: 'Lead paragraphs, card titles' },
  { token: '--text-xl (20px)', class: 'text-xl', sample: 'Subheadings' },
  { token: '--text-2xl (24px)', class: 'text-2xl font-bold', sample: 'Section headings' },
  { token: '--text-3xl (30px)', class: 'text-3xl font-bold', sample: 'Hero title (mobile)' },
  { token: '--text-4xl (36px)', class: 'text-4xl font-bold', sample: 'Hero title (desktop)' }
]

const spacingSamples = [
  { token: '--gutter (1rem)', width: 'var(--gutter)' },
  { token: '--nav-height (4rem)', width: 'var(--nav-height)' },
  { token: '--section-gap / 2 (3rem)', width: 'calc(var(--section-gap) / 2)' },
  { token: '--section-gap (6rem)', width: 'var(--section-gap)' }
]

const primaryShades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]
</script>

<template>
  <div class="site-container py-12">
    <header class="mb-10">
      <h1 class="text-3xl font-bold text-highlighted">Style Guide</h1>
      <p class="mt-2 text-muted">
        Dev-facing preview of every token and primitive. Components consume these; never hard-code values.
        Conventions are recorded in PLAN.md → “Style guide rules”.
      </p>
    </header>

    <!-- Brand palette -->
    <section class="mb-10">
      <h2 class="text-xl font-bold text-highlighted mb-3">Brand palette (primary: emerald)</h2>
      <div class="flex flex-wrap gap-2">
        <div v-for="shade in primaryShades" :key="shade" class="w-16">
          <div
            class="h-10 rounded border border-muted"
            :style="{ backgroundColor: `var(--ui-color-primary-${shade})` }"
          />
          <p class="mt-1 text-xs text-dimmed">{{ shade }}</p>
        </div>
      </div>
    </section>

    <!-- Semantic colors -->
    <section class="mb-10">
      <h2 class="text-xl font-bold text-highlighted mb-3">Semantic utilities</h2>
      <div class="grid gap-4 sm:grid-cols-2">
        <div>
          <h3 class="text-sm font-semibold text-toned mb-2">Backgrounds / borders</h3>
          <div class="space-y-2">
            <div v-for="swatch in semanticBg" :key="swatch.name" :class="['rounded p-3', swatch.class]">
              <span class="text-sm font-mono">{{ swatch.name }}</span>
            </div>
          </div>
        </div>
        <div>
          <h3 class="text-sm font-semibold text-toned mb-2">Text</h3>
          <div class="space-y-2">
            <p v-for="swatch in semanticText" :key="swatch.name" :class="[swatch.class, 'font-mono text-sm']">
              {{ swatch.name }}: the quick brown fox
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Type scale -->
    <section class="mb-10">
      <h2 class="text-xl font-bold text-highlighted mb-3">Type scale</h2>
      <div class="space-y-3">
        <div v-for="item in typeScale" :key="item.token" class="flex items-baseline gap-4 border-b border-muted pb-2">
          <span class="w-48 shrink-0 font-mono text-xs text-dimmed">{{ item.token }}</span>
          <span :class="[item.class, 'text-default']">{{ item.sample }}</span>
        </div>
      </div>
    </section>

    <!-- Spacing -->
    <section class="mb-10">
      <h2 class="text-xl font-bold text-highlighted mb-3">Spacing tokens</h2>
      <div class="space-y-2">
        <div v-for="item in spacingSamples" :key="item.token" class="flex items-center gap-4">
          <span class="w-48 shrink-0 font-mono text-xs text-dimmed">{{ item.token }}</span>
          <div class="h-3 rounded bg-primary" :style="{ width: item.width }" />
        </div>
      </div>
    </section>

    <!-- Layout primitives -->
    <section class="mb-10">
      <h2 class="text-xl font-bold text-highlighted mb-3">Layout primitives</h2>
      <ul class="list-disc pl-5 space-y-1 text-sm text-muted">
        <li><code class="font-mono">.site-container</code>: max content width (<code class="font-mono">--content-width: 64rem</code>) + gutter; this page uses it.</li>
        <li><code class="font-mono">.site-section</code>: vertical rhythm (<code class="font-mono">--section-gap / 2</code> padding) + <code class="font-mono">scroll-margin-top</code> clearing the sticky nav.</li>
        <li><code class="font-mono">.cta-panel</code> / <code class="font-mono">.cta-panel-body</code>: 1px gradient ring (primary → flame) around an elevated body — see sample below.</li>
      </ul>

      <!-- CTA panel primitive sample -->
      <div class="cta-panel mt-4">
        <div class="cta-panel-body p-6">
          <h3 class="text-xl font-semibold text-highlighted">Let's build something.</h3>
          <p class="mt-2 max-w-prose text-base text-muted">
            High-emphasis call-to-action block: gradient ring from
            <code class="font-mono text-sm">--cta-ring-start</code> to
            <code class="font-mono text-sm">--cta-ring-end</code>, elevated fill inside.
          </p>
        </div>
      </div>
    </section>

    <!-- Sample card -->
    <section>
      <h2 class="text-xl font-bold text-highlighted mb-3">Sample card (Nuxt UI, themed)</h2>
      <UCard>
        <template #header>
          <div class="flex items-center justify-between">
            <h3 class="text-lg font-semibold text-highlighted">Card title</h3>
            <UBadge color="primary" variant="soft">Featured</UBadge>
          </div>
        </template>
        <p class="text-muted">
          Body copy uses <code class="font-mono text-sm">text-default</code>/<code class="font-mono text-sm">text-muted</code>;
          radius comes from <code class="font-mono text-sm">--ui-radius: 0.5rem</code>.
        </p>
        <template #footer>
          <div class="flex gap-2">
            <UButton color="primary" label="Primary action" />
            <UButton color="neutral" variant="outline" label="Secondary" />
          </div>
        </template>
      </UCard>
    </section>
  </div>
</template>