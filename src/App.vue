<script setup lang="ts">
import DesktopDock from '@/components/layout/DesktopDock.vue'
import DesktopTopBar from '@/components/layout/DesktopTopBar.vue'
</script>

<template>
  <div class="bg-desktop-grid flex min-h-screen flex-col text-foreground">
    <DesktopTopBar />

    <main class="mx-auto w-full max-w-6xl flex-1 px-4 pt-6 pb-28 sm:px-8 sm:pt-10">
      <RouterView />
    </main>

    <DesktopDock />
  </div>
</template>