<script setup lang="ts">
import { FolderOpen, Search, X } from '@lucide/vue'
import { RouterLink } from 'vue-router'
import ProjectCard from '@/components/portfolio/ProjectCard.vue'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { usePortfolio } from '@/composables/usePortfolio'

const {
  categorias,
  proyectosFiltrados,
  busqueda,
  contarProyectos,
  limpiarFiltros,
} = usePortfolio()
</script>

<template>
  <div class="flex flex-col gap-10">
    <!-- Bloque 1: Acceso directo a las 6 carpetas -->
    <div>
      <div class="mb-4 flex items-center justify-between">
        <div>
          <h2 class="text-base font-semibold text-foreground sm:text-lg">
            Carpetas por disciplina
          </h2>
          <p class="text-xs text-muted-foreground">
            Selecciona una carpeta para ver únicamente las obras de esa técnica
          </p>
        </div>
        <Badge variant="mono">{{ categorias.length }} carpetas</Badge>
      </div>

      <div class="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        <RouterLink
          v-for="cat in categorias"
          :key="cat.ruta"
          :to="{ name: 'categoria', params: { categoria: cat.ruta } }"
          class="group flex items-start gap-3.5 rounded-xl border border-border/80 bg-background/60 p-4 transition-all hover:-translate-y-0.5 hover:bg-background hover:shadow-sm"
        >
          <div
            :class="cat.colorClase"
            class="flex size-11 shrink-0 items-center justify-center rounded-xl border border-border/70 transition-transform group-hover:scale-105"
          >
            <FolderOpen class="size-5 text-foreground/85" />
          </div>

          <div class="min-w-0 flex-1">
            <div class="flex items-center justify-between gap-2">
              <h3 class="font-semibold text-foreground group-hover:underline">
                {{ cat.nombre }}
              </h3>
              <span class="font-mono text-[11px] text-muted-foreground">
                {{ contarProyectos(cat.ruta) }}
              </span>
            </div>
            <p class="mt-1 line-clamp-2 text-xs text-muted-foreground">
              {{ cat.subtitulo }}
            </p>
          </div>
        </RouterLink>
      </div>
    </div>

    <!-- Bloque 2: Explorador completo con buscador reactivo -->
    <div class="border-t border-border/70 pt-8">
      <div class="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 class="text-base font-semibold text-foreground sm:text-lg">
            Todos los proyectos
          </h2>
          <p class="text-xs text-muted-foreground">
            Mostrando {{ proyectosFiltrados.length }} obras del archivo
          </p>
        </div>

        <!-- Buscador con v-model -->
        <div class="relative w-full sm:w-72">
          <Search
            class="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <input
            v-model="busqueda"
            type="text"
            placeholder="Buscar obra, técnica, material..."
            class="h-9 w-full rounded-xl border border-input bg-background pr-8 pl-9 text-xs text-foreground placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/30 focus:outline-none sm:text-sm"
          />
          <button
            v-if="busqueda"
            type="button"
            aria-label="Limpiar búsqueda"
            class="absolute top-1/2 right-2.5 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            @click="limpiarFiltros"
          >
            <X class="size-3.5" />
          </button>
        </div>
      </div>

      <!-- Grid de resultados -->
      <div
        v-if="proyectosFiltrados.length > 0"
        class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        <ProjectCard
          v-for="obra in proyectosFiltrados"
          :key="obra.id"
          :proyecto="obra"
          :mostrar-categoria="true"
        />
      </div>

      <!-- Estado vacío si no hay coincidencias -->
      <div
        v-else
        class="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border py-12 text-center"
      >
        <p class="text-sm font-medium text-foreground">
          No hay obras que coincidan con "{{ busqueda }}"
        </p>
        <p class="mt-1 text-xs text-muted-foreground">
          Prueba con otra palabra clave como madera, escayola o textil.
        </p>
        <Button variant="outline" size="sm" class="mt-4" @click="limpiarFiltros">
          Mostrar todas las obras
        </Button>
      </div>
    </div>
  </div>
</template>