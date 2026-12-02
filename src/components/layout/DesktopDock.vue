<script setup lang="ts">
import { ArrowUpRight, Folder, Home, Mail, User } from '@lucide/vue'
import { RouterLink, useRoute } from 'vue-router'
import { PERFIL_ARTISTA } from '@/data/proyectos'

const route = useRoute()

const elementosDock = [
  {
    nombre: 'Escritorio',
    ruta: '/',
    icono: Home,
    color: 'bg-card text-foreground',
  },
  {
    nombre: 'Trabajos',
    ruta: '/trabajos',
    icono: Folder,
    color: 'bg-folder-kraft text-foreground',
  },
  {
    nombre: 'Sobre mí',
    ruta: '/sobre-mi',
    icono: User,
    color: 'bg-folder-pink text-foreground',
  },
  {
    nombre: 'Contacto',
    ruta: '/contacto',
    icono: Mail,
    color: 'bg-folder-blue text-foreground',
  },
]

function estaActivo(rutaItem: string) {
  if (rutaItem === '/') return route.path === '/'
  return route.path.startsWith(rutaItem)
}
</script>

<template>
  <nav
    aria-label="Navegación principal"
    class="fixed bottom-4 left-1/2 z-40 -translate-x-1/2"
  >
    <div
      class="flex items-center gap-2 rounded-2xl border border-border/80 bg-card/85 px-3 py-2 shadow-lg backdrop-blur-md sm:gap-3 sm:px-4"
    >
      <RouterLink
        v-for="item in elementosDock"
        :key="item.ruta"
        :to="item.ruta"
        class="group relative flex flex-col items-center"
      >
        <span
          class="pointer-events-none absolute -top-9 z-20 whitespace-nowrap rounded-md border border-border bg-foreground px-2.5 py-0.5 font-mono text-[10px] text-background opacity-0 shadow-sm transition-opacity group-hover:opacity-100"
        >
          {{ item.nombre }}
        </span>

        <div
          :class="[
            item.color,
            estaActivo(item.ruta) ? 'ring-2 ring-foreground/40 -translate-y-1' : '',
          ]"
          class="flex size-10 items-center justify-center rounded-xl border border-border/70 shadow-xs transition-all duration-200 group-hover:-translate-y-1.5 group-hover:scale-105 sm:size-11"
        >
          <component :is="item.icono" class="size-5" />
        </div>

        <span
          :class="estaActivo(item.ruta) ? 'opacity-100' : 'opacity-0'"
          class="mt-1 size-1 rounded-full bg-foreground transition-opacity"
        />
      </RouterLink>

      <div class="mx-0.5 h-7 w-px bg-border" />

      <a
        :href="PERFIL_ARTISTA.contacto.instagramUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="group relative flex flex-col items-center"
      >
        <span
          class="pointer-events-none absolute -top-9 z-20 whitespace-nowrap rounded-md border border-border bg-foreground px-2.5 py-0.5 font-mono text-[10px] text-background opacity-0 shadow-sm transition-opacity group-hover:opacity-100"
        >
          Instagram
        </span>

        <div
          class="flex size-10 items-center justify-center rounded-xl border border-border/70 bg-folder-sage text-foreground shadow-xs transition-all duration-200 group-hover:-translate-y-1.5 group-hover:scale-105 sm:size-11"
        >
          <ArrowUpRight class="size-5" />
        </div>

        <span class="mt-1 size-1 rounded-full opacity-0" />
      </a>
    </div>
  </nav>
</template>