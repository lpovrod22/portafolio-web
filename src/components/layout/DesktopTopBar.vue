<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()

const rutaActual = computed(() => {
  if (route.path === '/') return '~/escritorio'
  return `~${route.path}`
})
</script>

<template>
  <header
    class="sticky top-0 z-30 flex items-center justify-between border-b border-border/70 bg-background/80 px-4 py-2.5 backdrop-blur-md sm:px-8"
  >
    <RouterLink
      to="/"
      class="flex items-center gap-2 text-xs font-semibold tracking-tight text-foreground transition-opacity hover:opacity-75 sm:text-sm"
    >
      <span class="size-2 rounded-full bg-folder-sage ring-2 ring-folder-sage/30" />
      <span>Laia Poveda</span>
    </RouterLink>

    <span
      class="hidden rounded-full border border-border/70 bg-card/80 px-3 py-0.5 font-mono text-[11px] text-muted-foreground md:inline-block"
    >
      {{ rutaActual }}
    </span>

    <div class="flex items-center gap-3 font-mono text-[11px] text-muted-foreground sm:text-xs">
      <span class="hidden sm:inline">Bellas Artes · UPV</span>
      <span class="rounded bg-secondary px-1.5 py-0.5 text-foreground">2026</span>
    </div>
  </header>
</template>