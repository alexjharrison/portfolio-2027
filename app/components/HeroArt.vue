<script setup lang="ts">
// Hero logo — retro CRT computer with tooth, flame, and oil derrick icons on
// screen (ported from public/hero-logo.svg). Token-driven colors only: Nuxt UI
// semantic utilities + the brand accent tokens defined in main.css. No
// hard-coded hex values; adapts to light/dark mode automatically.
</script>

<template>
  <svg
    viewBox="0 0 256 256"
    role="img"
    aria-label="Retro computer logo with tooth, flame, and oil derrick icons"
    class="size-full"
  >
    <!-- Soft primary glow behind the monitor -->
    <circle cx="128" cy="112" r="104" class="fill-primary opacity-7" />

    <!-- ===== Big old computer (CRT) — neutral chrome ===== -->
    <g fill="none" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" class="stroke-muted">
      <!-- Monitor body -->
      <rect x="48" y="36" width="160" height="124" rx="14" />
      <!-- Neck -->
      <path d="M104 160 L96 192 H160 L152 160" />
      <!-- Base -->
      <rect x="84" y="192" width="88" height="14" rx="7" />
    </g>

    <!-- Screen tint + bezel details -->
    <rect x="66" y="54" width="124" height="88" rx="8" class="fill-primary opacity-10" />
    <circle cx="192" cy="151" r="3.5" class="fill-primary" />
    <!-- Bezel vent lines — thinner, evenly spaced within the visible bezel
         strip (y=142 screen edge to ~y=157 inner body stroke), centered at 149.5 -->
    <g stroke-width="2.5" stroke-linecap="round" opacity="60" class="stroke-muted">
      <line x1="72" y1="146.5" x2="88" y2="146.5" />
      <line x1="72" y1="152.5" x2="96" y2="152.5" />
    </g>

    <!-- ===== Icons on screen ===== -->
    <!-- Tooth (Ivoclar Vivadent) — primary with elevated inner tooth,
         bottom-left of the triangle layout, centered at (96, 117), bottom edge
         aligned with the derrick's base at y=132 -->
    <g transform="translate(75.6,96.3) scale(1.7)">
      <path class="fill-primary" d="M5 9 C5 5 8 3 12 3 C16 3 19 5 19 9
             C19 12 17.8 14.5 17 17 C16.4 18.9 16 21 14.8 21
             C13.6 21 13.4 18.5 13 16.5 C12.8 15.4 11.2 15.4 11 16.5
             C10.6 18.5 10.4 21 9.2 21 C8 21 7.6 18.9 7 17
             C6.2 14.5 5 12 5 9 Z" />
      <!-- Inner tooth (same silhouette, scaled down and lifted so it keeps an
           even margin from the outer outline and clears the root notch) -->
      <!-- Intentionally white in both light and dark mode (fixed brand detail,
           not a theme token) -->
      <path class="fill-white" transform="translate(6,4) scale(0.5)"
            d="M5 9 C5 5 8 3 12 3 C16 3 19 5 19 9
             C19 12 17.8 14.5 17 17 C16.4 18.9 16 21 14.8 21
             C13.6 21 13.4 18.5 13 16.5 C12.8 15.4 11.2 15.4 11 16.5
             C10.6 18.5 10.4 21 9.2 21 C8 21 7.6 18.9 7 17
             C6.2 14.5 5 12 5 9 Z" />
    </g>

    <!-- Flame (Specified Technologies / STIFirestop) — brand flame accent,
         top-middle of the triangle layout, centered at (128, 78) -->
    <g transform="translate(107.6,59.7) scale(1.7)">
      <path class="fill-flame" d="M12 2 C9.5 5.5 6 8.5 6 13.5 a6 6 0 0 0 12 0
             C18 10.5 16.5 8.5 15 6.5 C14.5 8 13.6 9 12.5 9.7
             C13.2 7 12.8 4.5 12 2 Z" />
      <!-- Inner highlight — warm off-white reads best against the flame on the
           emerald-tinted screen (a green core would fight the palette) -->
      <path class="fill-flame-light" d="M12 11 c-1.6 2 -3 3.2 -3 5.3 a3 3 0 0 0 6 0
             c0 -1.9 -1.3 -3.1 -2.1 -4.3 -.4 .8 -1 1.4 -1.6 1.9 Z" />
    </g>

    <!-- Oil derrick shooting oil (replaces stethoscope) — bottom-right of the
         triangle layout, centered at (160, 114), base aligned with the tooth's
         bottom edge at y=132 -->
    <g transform="translate(136.9,96.3) scale(1.7)">
      <!-- Tower: legs + top beam -->
      <path fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="stroke-primary"
            d="M7.5 21 L10.5 6 H13.5 L16.5 21" />
      <!-- Cross braces -->
      <g fill="none" stroke-width="1.6" stroke-linecap="round" class="stroke-primary">
        <path d="M8.9 16.5 H15.1" />
        <path d="M9.9 11.5 H14.1" />
      </g>
      <!-- Oil geyser bursting out of the top — intentionally black in both
           light and dark mode (fixed brand detail, not a theme token) -->
      <g fill="none" stroke-width="2" stroke-linecap="round" class="stroke-black">
        <!-- Main plume, arcing right -->
        <path d="M12 5 C10.4 2.6 11.8 0.6 14.2 0.9 C16.4 1.2 17.6 3 17.4 5.2" />
        <!-- Smaller flick, arcing left -->
        <path d="M12 5 C10.9 3.6 9.7 2.8 8.5 3.2" />
      </g>
      <!-- Oil droplets -->
      <circle cx="18.9" cy="7.2" r="1.2" class="fill-black" />
      <circle cx="19.8" cy="3.2" r="0.9" class="fill-black" />
      <circle cx="7.4" cy="5" r="1" class="fill-black" />
    </g>
  </svg>
</template>