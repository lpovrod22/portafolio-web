<script setup lang="ts">
import { ArrowLeft, FolderOpen } from '@lucide/vue'
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import ProjectCard from '@/components/portfolio/ProjectCard.vue'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { usePortfolio } from '@/composables/usePortfolio'

const route = useRoute()
const { obtenerCategoria, obtenerProyectosPorCategoria } = usePortfolio()

// Leemos el parámetro :categoria de la URL de forma reactiva
const rutaCategoria = computed(() => {
  return typeof route.params.categoria === 'string' ? route.params.categoria : ''
})

// Buscamos los datos de la carpeta y sus obras
const categoria = computed(() => obtenerCategoria(rutaCategoria.value))
const obras = computed(() => obtenerProyectosPorCategoria(rutaCategoria.value))

// Comprobamos si hay un proyecto concreto abierto en la ruta anidada (:proyecto)
const hayProyectoAbierto = computed(() => Boolean(route.params.proyecto))
</script>

<template>
  <!-- Si hay un proyecto concreto seleccionado, renderizamos la ruta hija Proyecto.vue -->
  <RouterView v-if="hayProyectoAbierto" />

  <!-- Si estamos viendo la carpeta completa -->
  <div v-else-if="categoria" class="flex flex-col gap-6">
    <!-- Cabecera de la carpeta abierta -->
    <div
      class="flex flex-col justify-between gap-4 border-b border-border/70 pb-5 sm:flex-row sm:items-center"
    >
      <div class="flex items-start gap-3.5">
        <div
          :class="categoria.colorClase"
          class="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-border/80 shadow-xs"
        >
          <FolderOpen class="size-6 text-foreground/85" />
        </div>

        <div>
          <div class="flex flex-wrap items-center gap-2">
            <h2 class="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
              {{ categoria.nombre }}
            </h2>
            <Badge variant="mono">*{{ categoria.archivoExt }}</Badge>
          </div>
          <p class="mt-1 text-xs text-muted-foreground sm:text-sm">
            {{ categoria.subtitulo }}
          </p>
        </div>
      </div>

      <div class="flex items-center gap-2.5 self-start sm:self-center">
        <Badge variant="outline" class="font-mono text-xs">
          {{ obras.length }} {{ obras.length === 1 ? 'obra' : 'obras' }}
        </Badge>

        <Button as-child variant="ghost" size="sm">
          <RouterLink :to="{ name: 'trabajos' }">
            <ArrowLeft class="size-4" />
            Todas
          </RouterLink>
        </Button>
      </div>
    </div>

    <!-- Cuadrícula de proyectos de esta carpeta -->
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <ProjectCard
        v-for="obra in obras"
        :key="obra.id"
        :proyecto="obra"
      />
    </div>
  </div>

  <!-- Aviso por si alguien escribe una URL de carpeta que no existe -->
  <div
    v-else
    class="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border py-12 text-center"
  >
    <p class="text-sm font-medium text-foreground">
      No hemos encontrado esa carpeta en el archivo.
    </p>
    <Button as-child variant="outline" size="sm" class="mt-4">
      <RouterLink :to="{ name: 'trabajos' }">
        Volver a trabajos
      </RouterLink>
    </Button>
  </div>
</template>