<script setup lang="ts">
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  FolderOpen,
  Layers,
  Maximize2,
  X,
} from '@lucide/vue'
import { computed, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { usePortfolio } from '@/composables/usePortfolio'

const route = useRoute()
const { obtenerCategoria, obtenerProyecto, obtenerProyectosPorCategoria } = usePortfolio()

const rutaProyecto = computed(() => {
  return typeof route.params.proyecto === 'string' ? route.params.proyecto : ''
})

const proyecto = computed(() => obtenerProyecto(rutaProyecto.value))

const categoria = computed(() => {
  if (!proyecto.value) return undefined
  return obtenerCategoria(proyecto.value.categoria)
})

// Control de la galería de variantes / fotogramas y del visor ampliado
const indiceVariante = ref(0)
const errorImagen = ref(false)
const visorAmpliado = ref(false)

// Reiniciamos la galería cuando cambiamos de obra
watch(rutaProyecto, () => {
  indiceVariante.value = 0
  errorImagen.value = false
  visorAmpliado.value = false
})

const listaImagenes = computed(() => {
  if (!proyecto.value) return []
  if (proyecto.value.variantes && proyecto.value.variantes.length > 0) {
    return proyecto.value.variantes
  }
  return [
    {
      etiqueta: proyecto.value.titulo,
      imagen: proyecto.value.imagenPrincipal,
    },
  ]
})

const imagenActual = computed(() => {
  return listaImagenes.value[indiceVariante.value] ?? listaImagenes.value[0]
})

function seleccionarVariante(indice: number) {
  indiceVariante.value = indice
  errorImagen.value = false
}

function anteriorImagen() {
  if (listaImagenes.value.length <= 1) return
  indiceVariante.value =
    (indiceVariante.value - 1 + listaImagenes.value.length) % listaImagenes.value.length
  errorImagen.value = false
}

function siguienteImagen() {
  if (listaImagenes.value.length <= 1) return
  indiceVariante.value = (indiceVariante.value + 1) % listaImagenes.value.length
  errorImagen.value = false
}

// Obras anterior y siguiente dentro de la misma carpeta
const obrasDeCarpeta = computed(() => {
  if (!proyecto.value) return []
  return obtenerProyectosPorCategoria(proyecto.value.categoria)
})

const indiceEnCarpeta = computed(() => {
  if (!proyecto.value) return -1
  return obrasDeCarpeta.value.findIndex((item) => item.id === proyecto.value?.id)
})

const obraAnterior = computed(() => {
  if (indiceEnCarpeta.value <= 0) return undefined
  return obrasDeCarpeta.value[indiceEnCarpeta.value - 1]
})

const obraSiguiente = computed(() => {
  if (indiceEnCarpeta.value < 0 || indiceEnCarpeta.value >= obrasDeCarpeta.value.length - 1) {
    return undefined
  }
  return obrasDeCarpeta.value[indiceEnCarpeta.value + 1]
})
</script>

<template>
  <article v-if="proyecto" class="flex flex-col gap-8">
    <!-- Barra superior de navegación de vuelta a la carpeta -->
    <div
      class="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 pb-4"
    >
      <Button as-child variant="ghost" size="sm">
        <RouterLink
          :to="{ name: 'categoria', params: { categoria: proyecto.categoria } }"
        >
          <ArrowLeft class="size-4" />
          Volver a {{ categoria?.nombre ?? proyecto.categoria }}
        </RouterLink>
      </Button>

      <div class="flex items-center gap-2 font-mono text-xs text-muted-foreground">
        <span>{{ proyecto.categoria }}</span>
        <span>/</span>
        <span class="text-foreground">{{ proyecto.ruta }}</span>
      </div>
    </div>

    <!-- Contenido principal: Visor visual (izquierda) + Ficha técnica (derecha) -->
    <div class="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
      <!-- Columna visual -->
      <div class="flex flex-col gap-4 lg:col-span-7">
        <!-- Marco estilo ventana con imagen principal -->
        <div class="overflow-hidden rounded-2xl border border-border bg-background shadow-xs">
          <div
            class="flex items-center justify-between border-b border-border/70 bg-secondary/60 px-4 py-2"
          >
            <div class="flex items-center gap-1.5">
              <span class="size-2.5 rounded-full bg-rose-400/80" />
              <span class="size-2.5 rounded-full bg-amber-300/80" />
              <span class="size-2.5 rounded-full bg-emerald-400/80" />
            </div>

            <span class="truncate px-2 font-mono text-[11px] text-muted-foreground">
              {{ imagenActual?.etiqueta }}
            </span>

            <button
              type="button"
              aria-label="Ampliar imagen"
              class="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground transition-colors hover:bg-card hover:text-foreground"
              @click="visorAmpliado = true"
            >
              <Maximize2 class="size-3.5" />
              <span class="hidden sm:inline">Ampliar</span>
            </button>
          </div>

          <div class="relative flex aspect-4/3 items-center justify-center bg-muted/60">
            <img
              v-if="!errorImagen && imagenActual"
              :src="imagenActual.imagen"
              :alt="`${proyecto.titulo} - ${imagenActual.etiqueta}`"
              class="size-full cursor-zoom-in object-contain p-2 sm:p-4"
              @click="visorAmpliado = true"
              @error="errorImagen = true"
            />
            <div
              v-else
              class="flex flex-col items-center justify-center p-8 text-center font-mono text-xs text-muted-foreground"
            >
              <span>{{ proyecto.ruta }}.jpg</span>
              <span class="mt-1 text-[11px] opacity-75">
                Imagen pendiente en public/images/{{ proyecto.categoria }}/
              </span>
            </div>

            <!-- Flechas rápidas si hay varias variantes -->
            <template v-if="listaImagenes.length > 1">
              <button
                type="button"
                aria-label="Imagen anterior"
                class="absolute left-3 flex size-8 items-center justify-center rounded-full border border-border bg-card/90 text-foreground shadow-sm backdrop-blur-xs transition-transform hover:scale-105"
                @click="anteriorImagen"
              >
                <ChevronLeft class="size-4" />
              </button>
              <button
                type="button"
                aria-label="Imagen siguiente"
                class="absolute right-3 flex size-8 items-center justify-center rounded-full border border-border bg-card/90 text-foreground shadow-sm backdrop-blur-xs transition-transform hover:scale-105"
                @click="siguienteImagen"
              >
                <ChevronRight class="size-4" />
              </button>
            </template>
          </div>
        </div>

        <!-- Miniaturas si la obra tiene varias pruebas o fotogramas -->
        <div v-if="listaImagenes.length > 1" class="flex flex-col gap-2">
          <span class="font-mono text-[11px] text-muted-foreground">
            Pruebas y vistas del proceso ({{ indiceVariante + 1 }}/{{ listaImagenes.length }}):
          </span>

          <div class="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
            <button
              v-for="(variante, index) in listaImagenes"
              :key="variante.imagen"
              type="button"
              :class="[
                indiceVariante === index
                  ? 'ring-2 ring-foreground border-foreground'
                  : 'border-border/80 opacity-75 hover:opacity-100',
              ]"
              class="group flex flex-col overflow-hidden rounded-xl border bg-background text-left transition-all"
              @click="seleccionarVariante(index)"
            >
              <div class="aspect-4/3 w-full overflow-hidden bg-muted">
                <img
                  :src="variante.imagen"
                  :alt="variante.etiqueta"
                  class="size-full object-cover transition-transform duration-200 group-hover:scale-105"
                />
              </div>
              <span class="truncate px-2 py-1.5 font-mono text-[10px] text-foreground">
                {{ variante.etiqueta }}
              </span>
            </button>
          </div>
        </div>

        <!-- Reproductor de YouTube si se añade un ID de vídeo -->
        <div
          v-if="proyecto.youtubeId"
          class="overflow-hidden rounded-2xl border border-border bg-background shadow-xs"
        >
          <div class="aspect-video w-full">
            <iframe
              :src="`https://www.youtube.com/embed/${proyecto.youtubeId}`"
              :title="proyecto.titulo"
              class="size-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen
            />
          </div>
        </div>
      </div>

      <!-- Columna derecha: Ficha técnica y explicación -->
      <div class="flex flex-col gap-5 lg:col-span-5">
        <div class="flex flex-wrap items-center gap-2">
          <Badge
            v-if="categoria"
            :class="categoria.colorClase"
            variant="outline"
            class="gap-1.5 text-foreground"
          >
            <FolderOpen class="size-3.5" />
            {{ categoria.nombre }}
          </Badge>

          <Badge variant="mono" class="gap-1">
            <Calendar class="size-3" />
            {{ proyecto.anio }}
          </Badge>
        </div>

        <div>
          <h1 class="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {{ proyecto.titulo }}
          </h1>
          <p class="mt-2 flex items-center gap-2 text-xs font-medium text-muted-foreground sm:text-sm">
            <Layers class="size-4 shrink-0 text-foreground/70" />
            <span>{{ proyecto.tecnica }}</span>
          </p>
        </div>

        <div class="rounded-2xl border border-border/80 bg-background/75 p-5">
          <h2 class="font-mono text-xs tracking-wider text-muted-foreground uppercase">
            Sobre la pieza
          </h2>
          <p class="mt-2.5 text-sm leading-relaxed text-foreground/90">
            {{ proyecto.descripcion }}
          </p>

          <p
            v-if="proyecto.dimensiones"
            class="mt-4 border-t border-border/60 pt-3 font-mono text-xs text-muted-foreground"
          >
            Dimensiones: {{ proyecto.dimensiones }}
          </p>
        </div>
      </div>
    </div>

    <!-- Navegación inferior entre obras de la misma carpeta -->
    <nav
      v-if="obraAnterior || obraSiguiente"
      aria-label="Navegación entre proyectos"
      class="flex flex-col justify-between gap-3 border-t border-border/70 pt-6 sm:flex-row"
    >
      <Button
        v-if="obraAnterior"
        as-child
        variant="outline"
        class="justify-start"
      >
        <RouterLink
          :to="{
            name: 'proyecto',
            params: { categoria: obraAnterior.categoria, proyecto: obraAnterior.ruta },
          }"
        >
          <ArrowLeft class="size-4" />
          <span>Anterior: {{ obraAnterior.titulo }}</span>
        </RouterLink>
      </Button>
      <span v-else />

      <Button
        v-if="obraSiguiente"
        as-child
        variant="outline"
        class="justify-end"
      >
        <RouterLink
          :to="{
            name: 'proyecto',
            params: { categoria: obraSiguiente.categoria, proyecto: obraSiguiente.ruta },
          }"
        >
          <span>Siguiente: {{ obraSiguiente.titulo }}</span>
          <ArrowRight class="size-4" />
        </RouterLink>
      </Button>
    </nav>

    <!-- Modal / Visor ampliado a pantalla completa -->
    <div
      v-if="visorAmpliado && imagenActual"
      class="fixed inset-0 z-50 flex items-center justify-center bg-foreground/85 p-4 backdrop-blur-xs"
      @click.self="visorAmpliado = false"
    >
      <div class="relative flex max-h-[90vh] max-w-5xl flex-col items-center gap-3">
        <div class="flex w-full items-center justify-between text-background">
          <span class="font-mono text-xs">
            {{ proyecto.titulo }} — {{ imagenActual.etiqueta }}
          </span>
          <button
            type="button"
            aria-label="Cerrar visor"
            class="inline-flex items-center gap-1 rounded-full bg-background/15 px-3 py-1 font-mono text-xs text-background hover:bg-background/25"
            @click="visorAmpliado = false"
          >
            <X class="size-4" />
            Cerrar
          </button>
        </div>

        <img
          :src="imagenActual.imagen"
          :alt="imagenActual.etiqueta"
          class="max-h-[80vh] w-auto rounded-xl object-contain shadow-2xl"
        />
      </div>
    </div>
  </article>

  <!-- Si la URL del proyecto no existe -->
  <div
    v-else
    class="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border py-12 text-center"
  >
    <p class="text-sm font-medium text-foreground">
      No hemos encontrado esta obra en el archivo.
    </p>
    <Button as-child variant="outline" size="sm" class="mt-4">
      <RouterLink :to="{ name: 'trabajos' }">
        Volver al archivador
      </RouterLink>
    </Button>
  </div>
</template>