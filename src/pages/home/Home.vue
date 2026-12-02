<script setup lang="ts">
import {
  ArrowUpRight,
  CheckSquare,
  FileText,
  FolderOpen,
  Sparkles,
  Square,
} from '@lucide/vue'
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { usePortfolio } from '@/composables/usePortfolio'

const { perfil, categorias, proyectosDestacados, contarProyectos } = usePortfolio()

// Estado reactivo para abrir/cerrar la ventana de bienvenida del escritorio
const ventanaAbierta = ref(true)

// Nota adhesiva interactiva en el escritorio
const notasEstudio = ref([
  { id: 1, texto: 'Revisar estampas de Xilografía', hecha: true },
  { id: 2, texto: 'Explorar piezas de Escultura y moldes', hecha: false },
  { id: 3, texto: 'Ver proyectos de Vídeo y Stop Motion', hecha: false },
  { id: 4, texto: 'Consultar encargos e ilustración textil', hecha: false },
])

// Control por si alguna imagen aún no se ha copiado a public/images/
const imagenesConError = ref<Record<string, boolean>>({})

function alternarNota(id: number) {
  const nota = notasEstudio.value.find((item) => item.id === id)
  if (nota) {
    nota.hecha = !nota.hecha
  }
}

function marcarErrorImagen(idProyecto: string) {
  imagenesConError.value[idProyecto] = true
}
</script>

<template>
  <div class="flex flex-col gap-10">
    <!-- Cabecera editorial estilo escritorio -->
    <section class="relative flex flex-col items-center pt-4 text-center sm:pt-8">
      <Badge variant="outline" class="mb-4 gap-1.5 font-mono text-[11px]">
        <Sparkles class="size-3.5" />
        {{ perfil.ubicacion }} · Archivo artístico
      </Badge>

      <p class="font-mono text-xs tracking-widest text-muted-foreground uppercase sm:text-sm">
        bienvenida a mi
      </p>

      <h1
        class="mt-1 font-serif text-6xl leading-none tracking-tight text-foreground italic sm:text-8xl"
      >
        portfolio.
      </h1>

      <p class="mt-4 max-w-xl text-sm text-muted-foreground sm:text-base">
        {{ perfil.titular }}
      </p>

      <!-- Botón para reabrir la ventana si el usuario la cierra -->
      <div v-if="!ventanaAbierta" class="mt-5">
        <Button variant="outline" size="sm" @click="ventanaAbierta = true">
          <FileText class="size-4" />
          Abrir nota de presentación
        </Button>
      </div>
    </section>

    <!-- Zona interactiva: Carpetas del escritorio + Ventana estilo Finder -->
    <section class="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
      <!-- Columna izquierda: Acceso directo a las 6 carpetas -->
      <div class="lg:col-span-7">
        <div class="mb-3 flex items-center justify-between">
          <span class="font-mono text-xs text-muted-foreground">
            /trabajos — carpetas por disciplina
          </span>
          <RouterLink
            to="/trabajos"
            class="inline-flex items-center gap-1 font-mono text-xs text-foreground underline-offset-4 hover:underline"
          >
            Ver archivador completo
            <ArrowUpRight class="size-3.5" />
          </RouterLink>
        </div>

        <div class="grid grid-cols-2 gap-4 sm:grid-cols-3">
          <RouterLink
            v-for="cat in categorias"
            :key="cat.ruta"
            :to="{ name: 'categoria', params: { categoria: cat.ruta } }"
            class="group flex flex-col transition-transform duration-200 hover:-translate-y-1"
          >
            <!-- Pestaña superior de carpeta -->
            <div
              :class="cat.colorClase"
              class="h-3 w-20 rounded-t-lg border-x border-t border-border/80"
            />
            <!-- Cuerpo de la carpeta -->
            <div
              :class="cat.colorClase"
              class="flex flex-1 flex-col justify-between rounded-b-xl rounded-tr-xl border border-border/80 p-4 shadow-xs transition-shadow group-hover:shadow-md"
            >
              <div class="flex items-start justify-between">
                <FolderOpen class="size-5 text-foreground/80" />
                <span class="font-mono text-[11px] text-foreground/75">
                  {{ contarProyectos(cat.ruta) }} arch.
                </span>
              </div>

              <div class="mt-5">
                <h2 class="text-sm font-semibold text-foreground sm:text-base">
                  {{ cat.nombre }}
                </h2>
                <p class="mt-0.5 font-mono text-[11px] text-foreground/70">
                  *{{ cat.archivoExt }}
                </p>
              </div>
            </div>
          </RouterLink>
        </div>
      </div>

      <!-- Columna derecha: Ventana Finder + Nota adhesiva -->
      <div class="flex flex-col gap-5 lg:col-span-5">
        <!-- Ventana de presentación con cierre dinámico (v-if) -->
        <article
          v-if="ventanaAbierta"
          class="overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
        >
          <!-- Barra superior de ventana -->
          <div
            class="flex items-center justify-between border-b border-border/80 bg-secondary/70 px-4 py-2.5"
          >
            <div class="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Cerrar ventana"
                class="size-3 rounded-full bg-rose-400 transition-transform hover:scale-110"
                @click="ventanaAbierta = false"
              />
              <span class="size-3 rounded-full bg-amber-300" />
              <span class="size-3 rounded-full bg-emerald-400" />
            </div>
            <span class="font-mono text-[11px] text-muted-foreground">
              presentacion.txt
            </span>
            <span class="w-8" />
          </div>

          <!-- Contenido de la ventana -->
          <div class="p-5">
            <h2 class="text-lg font-semibold tracking-tight text-foreground">
              Hola, soy {{ perfil.nombre }}
            </h2>
            <p class="mt-2 text-sm leading-relaxed text-muted-foreground">
              {{ perfil.parrafos[0] }}
            </p>
            <p class="mt-2 text-sm leading-relaxed text-muted-foreground">
              {{ perfil.parrafos[1] }}
            </p>

            <div class="mt-5 flex flex-wrap gap-2.5">
              <Button as-child size="sm">
                <RouterLink to="/trabajos">
                  Explorar trabajos
                </RouterLink>
              </Button>
              <Button as-child variant="outline" size="sm">
                <RouterLink to="/sobre-mi">
                  Sobre mí
                </RouterLink>
              </Button>
            </div>
          </div>
        </article>

        <!-- Nota adhesiva interactiva -->
        <aside
          class="rounded-2xl border border-border/80 bg-sticky-yellow/75 p-4 shadow-xs"
        >
          <div class="mb-2.5 flex items-center justify-between">
            <span class="font-mono text-xs font-medium text-foreground">
              notas_estudio.todo
            </span>
            <span class="font-mono text-[11px] text-muted-foreground">
              clic para marcar
            </span>
          </div>

          <ul class="space-y-2">
            <li v-for="nota in notasEstudio" :key="nota.id">
              <button
                type="button"
                class="flex w-full items-center gap-2.5 text-left text-xs text-foreground transition-opacity hover:opacity-80 sm:text-sm"
                @click="alternarNota(nota.id)"
              >
                <CheckSquare v-if="nota.hecha" class="size-4 shrink-0 text-foreground" />
                <Square v-else class="size-4 shrink-0 text-muted-foreground" />
                <span :class="nota.hecha ? 'line-through opacity-60' : ''">
                  {{ nota.texto }}
                </span>
              </button>
            </li>
          </ul>
        </aside>
      </div>
    </section>

    <!-- Selección de obras destacadas en el escritorio -->
    <section>
      <div class="mb-4 flex items-center justify-between">
        <div>
          <h2 class="text-lg font-semibold tracking-tight text-foreground">
            Archivos destacados
          </h2>
          <p class="text-xs text-muted-foreground">
            Selección rápida de proyectos recientes por disciplina
          </p>
        </div>
        <Badge variant="mono">{{ proyectosDestacados.length }} seleccionados</Badge>
      </div>

      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <RouterLink
          v-for="obra in proyectosDestacados"
          :key="obra.id"
          :to="{
            name: 'proyecto',
            params: { categoria: obra.categoria, proyecto: obra.ruta },
          }"
          class="group overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-0.5 hover:shadow-md"
        >
          <div class="relative aspect-4/3 overflow-hidden bg-muted">
            <img
              v-if="!imagenesConError[obra.id]"
              :src="obra.imagenPrincipal"
              :alt="obra.titulo"
              class="size-full object-cover transition-transform duration-300 group-hover:scale-105"
              @error="marcarErrorImagen(obra.id)"
            />
            <div
              v-else
              class="flex size-full flex-col items-center justify-center p-4 text-center font-mono text-xs text-muted-foreground"
            >
              <span>{{ obra.ruta }}.jpg</span>
              <span class="mt-1 text-[10px] opacity-75">Pendiente de imagen en public/</span>
            </div>

            <Badge variant="outline" class="absolute top-3 right-3 font-mono text-[10px]">
              {{ obra.anio }}
            </Badge>
          </div>

          <div class="p-4">
            <div class="flex items-center justify-between gap-2">
              <h3 class="font-semibold text-foreground group-hover:underline">
                {{ obra.titulo }}
              </h3>
              <span class="font-mono text-[11px] text-muted-foreground capitalize">
                {{ obra.categoria }}
              </span>
            </div>
            <p class="mt-1 line-clamp-2 text-xs text-muted-foreground">
              {{ obra.tecnica }}
            </p>
          </div>
        </RouterLink>
      </div>
    </section>
  </div>
</template>