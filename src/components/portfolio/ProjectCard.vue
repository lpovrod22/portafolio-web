<script setup lang="ts">
import { Film, Images } from '@lucide/vue'
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { Badge } from '@/components/ui/badge'
import type { Proyecto } from '@/types/portfolio'

interface Props {
  proyecto: Proyecto
  mostrarCategoria?: boolean
}

defineProps<Props>()

const errorImagen = ref(false)
</script>

<template>
  <RouterLink
    :to="{
      name: 'proyecto',
      params: { categoria: proyecto.categoria, proyecto: proyecto.ruta },
    }"
    class="group flex flex-col overflow-hidden rounded-2xl border border-border bg-background/70 transition-all duration-200 hover:-translate-y-0.5 hover:bg-card hover:shadow-md"
  >
    <!-- Miniatura de la obra -->
    <div class="relative aspect-4/3 overflow-hidden bg-muted">
      <img
        v-if="!errorImagen"
        :src="proyecto.imagenPrincipal"
        :alt="proyecto.titulo"
        loading="lazy"
        class="size-full object-cover transition-transform duration-300 group-hover:scale-105"
        @error="errorImagen = true"
      />
      <div
        v-else
        class="flex size-full flex-col items-center justify-center p-4 text-center font-mono text-xs text-muted-foreground"
      >
        <span>{{ proyecto.ruta }}.jpg</span>
        <span class="mt-1 text-[10px] opacity-75">Imagen pendiente en public/</span>
      </div>

      <!-- Etiquetas superiores -->
      <div class="absolute top-3 right-3 left-3 flex items-center justify-between gap-2">
        <Badge
          v-if="mostrarCategoria"
          variant="secondary"
          class="font-mono text-[10px] capitalize shadow-xs"
        >
          {{ proyecto.categoria }}
        </Badge>
        <span v-else />

        <Badge variant="outline" class="font-mono text-[10px] shadow-xs">
          {{ proyecto.anio }}
        </Badge>
      </div>

      <!-- Indicador si tiene varias pruebas/fotos o vídeo -->
      <div
        v-if="(proyecto.variantes && proyecto.variantes.length > 1) || proyecto.youtubeId !== undefined"
        class="absolute right-3 bottom-3 flex items-center gap-1.5"
      >
        <span
          v-if="proyecto.variantes && proyecto.variantes.length > 1"
          class="inline-flex items-center gap-1 rounded-full border border-border/80 bg-card/90 px-2 py-0.5 font-mono text-[10px] text-foreground backdrop-blur-xs"
        >
          <Images class="size-3" />
          {{ proyecto.variantes.length }}
        </span>
        <span
          v-if="proyecto.youtubeId !== undefined"
          class="inline-flex items-center gap-1 rounded-full border border-border/80 bg-card/90 px-2 py-0.5 font-mono text-[10px] text-foreground backdrop-blur-xs"
        >
          <Film class="size-3" />
          Vídeo
        </span>
      </div>
    </div>

    <!-- Información de la tarjeta -->
    <div class="flex flex-1 flex-col justify-between p-4">
      <div>
        <h3 class="font-semibold text-foreground group-hover:underline">
          {{ proyecto.titulo }}
        </h3>
        <p class="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
          {{ proyecto.tecnica }}
        </p>
      </div>
    </div>
  </RouterLink>
</template>