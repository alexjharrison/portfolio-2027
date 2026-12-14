<script setup lang="ts">
import type { InterestEntry, InterestImage } from '~/data/portfolio'

const props = defineProps<{
  interest: InterestEntry
}>()

// Photos open in a large gallery overlay; logos are static chips.
const photos = computed(() =>
  (props.interest.images ?? []).filter((image) => image.variant === 'photo'),
)

const galleryOpen = ref(false)
const activeIndex = ref(0)

function openGallery(image: InterestImage) {
  const index = photos.value.findIndex((photo) => photo.src === image.src)
  if (index < 0) return
  activeIndex.value = index
  galleryOpen.value = true
}

function showPrevious() {
  activeIndex.value = (activeIndex.value - 1 + photos.value.length) % photos.value.length
}

function showNext() {
  activeIndex.value = (activeIndex.value + 1) % photos.value.length
}

// Arrow-key navigation while the gallery is open. The listener lives for the
// component's lifetime and no-ops when the modal is closed.
if (import.meta.client) {
  window.addEventListener('keydown', (event: KeyboardEvent) => {
    if (!galleryOpen.value || photos.value.length < 2) return
    if (event.key === 'ArrowLeft') showPrevious()
    else if (event.key === 'ArrowRight') showNext()
  })
}

const activePhoto = computed(() => photos.value[activeIndex.value])

// Logo captions: strip the trailing "logo" from alt text (e.g. "LM Studio logo" → "LM Studio").
function captionFor(image: InterestImage) {
  return image.alt.replace(/\s+logo$/i, '')
}
</script>

<template>
  <UCard class="h-full">
    <h3 class="text-lg font-semibold text-highlighted">{{ interest.title }}</h3>
    <p class="mt-2 text-sm text-default">{{ interest.blurb }}</p>
    <div v-if="interest.images?.length" class="mt-4 flex flex-wrap items-start gap-x-6 gap-y-4">
      <template v-for="image in interest.images" :key="image.src">
        <button
          v-if="image.variant === 'photo'"
          type="button"
          class="cursor-zoom-in rounded-md focus-visible:outline-2 focus-visible:outline-primary"
          :aria-label="`View ${image.alt} in gallery`"
          @click="openGallery(image)"
        >
          <img
            :src="image.src"
            :alt="image.alt"
            class="h-16 w-auto rounded-md border border-muted object-cover"
          >
        </button>
        <figure v-else class="flex flex-col items-center gap-1">
          <component
            :is="image.url ? 'a' : 'div'"
            :href="image.url"
            :target="image.url ? '_blank' : undefined"
            :rel="image.url ? 'noopener noreferrer' : undefined"
            :class="[
              'h-16 w-auto rounded-md border border-muted bg-logo-chip-light dark:bg-logo-chip-dark p-2.5',
              image.url ? 'cursor-pointer transition hover:border-primary' : '',
            ]"
          >
            <img
              :src="image.src"
              :alt="image.alt"
              class="h-full w-auto"
            >
          </component>
          <figcaption class="text-xs text-muted">{{ captionFor(image) }}</figcaption>
        </figure>
      </template>
    </div>

    <UModal v-model:open="galleryOpen" :ui="{ content: 'sm:max-w-5xl' }">
      <template #content>
        <div class="flex flex-col gap-3 p-4 sm:p-6">
          <div class="relative">
            <img
              :src="activePhoto?.src"
              :alt="activePhoto?.alt"
              class="max-h-[75vh] w-full rounded-md object-contain"
            >
            <template v-if="photos.length > 1">
              <UButton
                icon="i-lucide-chevron-left"
                color="neutral"
                variant="soft"
                aria-label="Previous photo"
                class="absolute start-2 top-1/2 -translate-y-1/2 rounded-full"
                @click="showPrevious"
              />
              <UButton
                icon="i-lucide-chevron-right"
                color="neutral"
                variant="soft"
                aria-label="Next photo"
                class="absolute end-2 top-1/2 -translate-y-1/2 rounded-full"
                @click="showNext"
              />
            </template>
          </div>

          <div v-if="photos.length > 1" class="flex items-center justify-between gap-3">
            <p class="text-sm text-muted">{{ activePhoto?.alt }}</p>
            <div class="flex items-center gap-2">
              <button
                v-for="(photo, index) in photos"
                :key="photo.src"
                type="button"
                class="rounded-md focus-visible:outline-2 focus-visible:outline-primary"
                :aria-label="`Show photo ${index + 1}: ${photo.alt}`"
                @click="activeIndex = index"
              >
                <img
                  :src="photo.src"
                  alt=""
                  class="h-12 w-auto rounded border object-cover transition-opacity"
                  :class="index === activeIndex ? 'border-primary opacity-100' : 'border-muted opacity-60 hover:opacity-100'"
                >
              </button>
            </div>
          </div>
        </div>
      </template>
    </UModal>
  </UCard>
</template>