<script setup lang="ts">
import {
  ArrowUpRight,
  FolderOpen,
  GraduationCap,
  Layers,
  MapPin,
  Sparkles,
} from '@lucide/vue'
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { usePortfolio } from '@/composables/usePortfolio'

const { perfil, categorias, proyectos } = usePortfolio()

const enfoques = [
  {
    titulo: 'Taller y materia',
    etiqueta: '01 · Tradición',
    descripcion:
      'Trabajo directo con matrices de madera en xilografía, pruebas de entintado, moldes de alginato, vaciado en escayola y estructuras metálicas donde la huella física del proceso forma parte de la obra.',
  },
  {
    titulo: 'Imagen y movimiento',
    etiqueta: '02 · Lenguaje digital',
    descripcion:
      'Exploración audiovisual mediante vídeo experimental, pantalla partida y animación stop motion fotograma a fotograma para dar ritmo narrativo y humor a objetos y escenas cotidianas.',
  },
  {
    titulo: 'Diseño aplicado',
    etiqueta: '03 · Encargos',
    descripcion:
      'Desarrollo de identidad visual, ilustración vectorial, diseño textil y maquetación editorial adaptada a proyectos culturales, musicales y festivos.',
  },
]

const enfoqueActivo = ref(0)

const enfoqueActual = computed(() => {
  return enfoques[enfoqueActivo.value] ?? enfoques[0]
})
</script>

<template>
  <section class="flex flex-col gap-8">
    <!-- Cabecera de la sección -->
    <div class="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
      <div>
        <p class="font-mono text-xs tracking-widest text-muted-foreground uppercase">
          Perfil y trayectoria · Bellas Artes
        </p>
        <h1 class="mt-1 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Sobre <span class="font-serif font-normal italic">mí.</span>
        </h1>
      </div>

      <Badge variant="mono">~/sobre-mi</Badge>
    </div>

    <!-- Bloque principal: Ventana biográfica (izquierda) + Ficha de estudio (derecha) -->
    <div class="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
      <!-- Ventana estilo Finder con biografía -->
      <article
        class="overflow-hidden rounded-2xl border border-border bg-card shadow-sm lg:col-span-7"
      >
        <div
          class="flex items-center justify-between border-b border-border/80 bg-secondary/70 px-4 py-2.5"
        >
          <div class="flex items-center gap-1.5">
            <span class="size-3 rounded-full bg-rose-400" />
            <span class="size-3 rounded-full bg-amber-300" />
            <span class="size-3 rounded-full bg-emerald-400" />
          </div>
          <span class="font-mono text-[11px] text-muted-foreground">
            biografia.txt
          </span>
          <span class="w-8" />
        </div>

        <div class="flex flex-col gap-5 p-6 sm:p-8">
          <div>
            <Badge variant="outline" class="mb-3 gap-1.5 font-mono text-[11px]">
              <Sparkles class="size-3.5" />
              {{ perfil.ubicacion }}
            </Badge>

            <h2 class="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {{ perfil.nombre }}
            </h2>
            <p class="mt-1 text-sm font-medium text-muted-foreground">
              {{ perfil.titular }}
            </p>
          </div>

          <div class="space-y-3.5 text-sm leading-relaxed text-foreground/90 sm:text-base">
            <p v-for="(parrafo, index) in perfil.parrafos" :key="index">
              {{ parrafo }}
            </p>
          </div>

          <!-- Botones de acción -->
          <div class="flex flex-wrap gap-3 border-t border-border/70 pt-5">
            <Button as-child>
              <RouterLink to="/trabajos">
                <FolderOpen class="size-4" />
                Explorar archivador
              </RouterLink>
            </Button>

            <Button as-child variant="outline">
              <RouterLink to="/contacto">
                Contactar
              </RouterLink>
            </Button>

            <Button as-child variant="ghost">
              <a
                :href="perfil.contacto.instagramUrl"
                target="_blank"
                rel="noopener noreferrer"
              >
                {{ perfil.contacto.instagram }}
                <ArrowUpRight class="size-4" />
              </a>
            </Button>
          </div>
        </div>
      </article>

      <!-- Columna derecha: Datos académicos, métricas y disciplinas -->
      <div class="flex flex-col gap-5 lg:col-span-5">
        <!-- Tarjeta de formación y resumen de archivo -->
        <aside class="rounded-2xl border border-border bg-card p-6 shadow-xs">
          <h2 class="font-mono text-xs tracking-wider text-muted-foreground uppercase">
            Ficha de estudio
          </h2>

          <div class="mt-4 space-y-3.5 text-sm">
            <div class="flex items-start gap-3">
              <GraduationCap class="mt-0.5 size-4 shrink-0 text-foreground/75" />
              <div>
                <p class="font-medium text-foreground">Formación</p>
                <p class="text-xs leading-relaxed text-muted-foreground">
                  {{ perfil.formacion }}
                </p>
              </div>
            </div>

            <div class="flex items-start gap-3">
              <MapPin class="mt-0.5 size-4 shrink-0 text-foreground/75" />
              <div>
                <p class="font-medium text-foreground">Base de trabajo</p>
                <p class="text-xs text-muted-foreground">
                  {{ perfil.ubicacion }}
                </p>
              </div>
            </div>

            <div class="flex items-start gap-3">
              <Layers class="mt-0.5 size-4 shrink-0 text-foreground/75" />
              <div>
                <p class="font-medium text-foreground">Archivo digital</p>
                <p class="text-xs text-muted-foreground">
                  {{ proyectos.length }} proyectos repartidos en {{ categorias.length }} carpetas
                </p>
              </div>
            </div>
          </div>

          <!-- Lista de disciplinas -->
          <div class="mt-5 border-t border-border/70 pt-4">
            <p class="mb-2.5 font-mono text-[11px] text-muted-foreground">
              Disciplinas principales:
            </p>
            <div class="flex flex-wrap gap-1.5">
              <Badge
                v-for="disciplina in perfil.disciplinas"
                :key="disciplina"
                variant="secondary"
              >
                {{ disciplina }}
              </Badge>
            </div>
          </div>
        </aside>

        <!-- Selector interactivo de metodología -->
        <aside class="rounded-2xl border border-border bg-card p-6 shadow-xs">
          <div class="flex items-center justify-between">
            <h2 class="font-mono text-xs tracking-wider text-muted-foreground uppercase">
              Enfoque de trabajo
            </h2>
            <span class="font-mono text-[11px] text-muted-foreground">
              {{ enfoqueActual?.etiqueta }}
            </span>
          </div>

          <div class="mt-3 flex flex-wrap gap-1.5">
            <button
              v-for="(item, index) in enfoques"
              :key="item.titulo"
              type="button"
              :class="[
                enfoqueActivo === index
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-background text-muted-foreground border-border hover:text-foreground',
              ]"
              class="rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors"
              @click="enfoqueActivo = index"
            >
              {{ item.titulo }}
            </button>
          </div>

          <p
            v-if="enfoqueActual"
            class="mt-4 rounded-xl border border-border/70 bg-background/70 p-4 text-xs leading-relaxed text-foreground/90 sm:text-sm"
          >
            {{ enfoqueActual.descripcion }}
          </p>
        </aside>
      </div>
    </div>
  </section>
</template>
