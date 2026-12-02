<script setup lang="ts">
import { Folder, FolderOpen, Layers } from '@lucide/vue'
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { Badge } from '@/components/ui/badge'
import { usePortfolio } from '@/composables/usePortfolio'

const route = useRoute()
const { categorias, obtenerCategoria, contarProyectos } = usePortfolio()

const categoriaActiva = computed(() => {
  const param = route.params.categoria
  if (typeof param === 'string') {
    return obtenerCategoria(param)
  }
  return undefined
})

const esVistaGeneral = computed(() => !route.params.categoria)
</script>

<template>
  <section class="flex flex-col gap-6">
    <!-- Cabecera de la sección -->
    <div class="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
      <div>
        <p class="font-mono text-xs tracking-widest text-muted-foreground uppercase">
          Archivo de obra · 2023—2026
        </p>
        <h1 class="mt-1 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Mis <span class="font-serif font-normal italic">trabajos.</span>
        </h1>
      </div>

      <!-- Ruta actual estilo archivador -->
      <div class="flex items-center gap-2">
        <Badge variant="mono">
          ~/trabajos{{ categoriaActiva ? `/${categoriaActiva.ruta}` : '' }}
        </Badge>
      </div>
    </div>

    <!-- Pestañas de carpetas estilo archivador -->
    <div>
      <nav
        aria-label="Carpetas por disciplina"
        class="flex flex-wrap items-end gap-1.5 px-1 sm:gap-2"
      >
        <!-- Pestaña: Todas las carpetas -->
        <RouterLink
          :to="{ name: 'trabajos' }"
          :class="[
            esVistaGeneral
              ? 'bg-card border-border translate-y-px font-semibold text-foreground shadow-xs'
              : 'bg-secondary/75 border-border/70 text-muted-foreground hover:bg-card/80 hover:text-foreground',
          ]"
          class="inline-flex items-center gap-2 rounded-t-xl border-x border-t px-3.5 py-2 text-xs transition-all sm:px-4 sm:py-2.5 sm:text-sm"
        >
          <Layers class="size-3.5 shrink-0" />
          <span>Todas</span>
        </RouterLink>

        <!-- Pestañas de las 6 disciplinas -->
        <RouterLink
          v-for="cat in categorias"
          :key="cat.ruta"
          :to="{ name: 'categoria', params: { categoria: cat.ruta } }"
          :class="[
            cat.colorClase,
            categoriaActiva?.ruta === cat.ruta
              ? 'border-border translate-y-px font-semibold text-foreground shadow-xs'
              : 'border-border/70 text-foreground/75 opacity-85 hover:opacity-100',
          ]"
          class="inline-flex items-center gap-2 rounded-t-xl border-x border-t px-3.5 py-2 text-xs transition-all sm:px-4 sm:py-2.5 sm:text-sm"
        >
          <FolderOpen
            v-if="categoriaActiva?.ruta === cat.ruta"
            class="size-3.5 shrink-0"
          />
          <Folder v-else class="size-3.5 shrink-0" />
          <span>{{ cat.nombre }}</span>
          <span class="hidden font-mono text-[10px] opacity-70 md:inline">
            ({{ contarProyectos(cat.ruta) }})
          </span>
        </RouterLink>
      </nav>

      <!-- Cuerpo de la carpeta abierta donde se cargan las rutas hijas -->
      <div
        class="rounded-2xl border border-border bg-card/95 p-5 shadow-sm backdrop-blur-xs sm:p-8"
      >
        <RouterView />
      </div>
    </div>
  </section>
</template>