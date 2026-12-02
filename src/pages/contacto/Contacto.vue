<script setup lang="ts">
import {
  ArrowUpRight,
  AtSign,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from '@lucide/vue'
import { ref } from 'vue'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { usePortfolio } from '@/composables/usePortfolio'

const { perfil } = usePortfolio()

// Control de copiado al portapapeles
const copiado = ref<'email' | 'telefono' | null>(null)

async function copiarDato(texto: string, tipo: 'email' | 'telefono') {
  try {
    await navigator.clipboard.writeText(texto)
    copiado.value = tipo
    setTimeout(() => {
      if (copiado.value === tipo) {
        copiado.value = null
      }
    }, 2000)
  } catch {
    copiado.value = null
  }
}

// Variables reactivas del formulario de contacto
const nombre = ref('')
const emailRemitente = ref('')
const asunto = ref('Encargo artístico o diseño')
const mensaje = ref('')
const errorFormulario = ref('')
const enviado = ref(false)

const opcionesAsunto = [
  'Encargo artístico o diseño',
  'Exposición o proyecto cultural',
  'Consulta sobre una obra',
  'Otro motivo',
]

function enviarConsulta() {
  if (!nombre.value.trim() || !emailRemitente.value.trim() || !mensaje.value.trim()) {
    errorFormulario.value = 'Por favor, rellena tu nombre, correo y mensaje antes de enviar.'
    return
  }

  errorFormulario.value = ''
  enviado.value = true
}

function reiniciarFormulario() {
  nombre.value = ''
  emailRemitente.value = ''
  asunto.value = 'Encargo artístico o diseño'
  mensaje.value = ''
  errorFormulario.value = ''
  enviado.value = false
}
</script>

<template>
  <section class="flex flex-col gap-8">
    <!-- Cabecera de la sección -->
    <div class="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
      <div>
        <p class="font-mono text-xs tracking-widest text-muted-foreground uppercase">
          Encargos, colaboraciones y consultas
        </p>
        <h1 class="mt-1 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Hablemos <span class="font-serif font-normal italic">pronto.</span>
        </h1>
      </div>

      <Badge variant="mono">~/contacto</Badge>
    </div>

    <!-- Contenido principal: Vías directas (izquierda) + Ventana de mensaje (derecha) -->
    <div class="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
      <!-- Columna izquierda: Tarjetas de contacto directo -->
      <div class="flex flex-col gap-4 lg:col-span-5">
        <div class="rounded-2xl border border-border bg-card p-6 shadow-xs">
          <h2 class="font-mono text-xs tracking-wider text-muted-foreground uppercase">
            Contacto directo
          </h2>
          <p class="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
            Disponible para proyectos de ilustración, diseño gráfico, textil o consultas sobre obra original desde {{ perfil.ubicacion }}.
          </p>

          <div class="mt-5 flex flex-col gap-3">
            <!-- Correo electrónico -->
            <div
              class="flex items-center justify-between gap-3 rounded-xl border border-border/80 bg-background/70 p-3.5"
            >
              <div class="flex min-w-0 items-center gap-3">
                <div
                  class="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border/70 bg-folder-blue/60"
                >
                  <Mail class="size-4 text-foreground" />
                </div>
                <div class="min-w-0">
                  <p class="font-mono text-[10px] text-muted-foreground uppercase">Correo</p>
                  <a
                    :href="`mailto:${perfil.contacto.email}`"
                    class="block truncate text-xs font-medium text-foreground hover:underline sm:text-sm"
                  >
                    {{ perfil.contacto.email }}
                  </a>
                </div>
              </div>

              <Button
                type="button"
                variant="outline"
                size="xs"
                @click="copiarDato(perfil.contacto.email, 'email')"
              >
                <Check v-if="copiado === 'email'" class="size-3.5 text-emerald-600" />
                <Copy v-else class="size-3.5" />
                <span>{{ copiado === 'email' ? 'Copiado' : 'Copiar' }}</span>
              </Button>
            </div>

            <!-- Teléfono -->
            <div
              class="flex items-center justify-between gap-3 rounded-xl border border-border/80 bg-background/70 p-3.5"
            >
              <div class="flex min-w-0 items-center gap-3">
                <div
                  class="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border/70 bg-folder-sage/60"
                >
                  <Phone class="size-4 text-foreground" />
                </div>
                <div class="min-w-0">
                  <p class="font-mono text-[10px] text-muted-foreground uppercase">Teléfono</p>
                  <a
                    :href="`tel:+34${perfil.contacto.telefono.replace(/\s+/g, '')}`"
                    class="block truncate text-xs font-medium text-foreground hover:underline sm:text-sm"
                  >
                    {{ perfil.contacto.telefono }}
                  </a>
                </div>
              </div>

              <Button
                type="button"
                variant="outline"
                size="xs"
                @click="copiarDato(perfil.contacto.telefono, 'telefono')"
              >
                <Check v-if="copiado === 'telefono'" class="size-3.5 text-emerald-600" />
                <Copy v-else class="size-3.5" />
                <span>{{ copiado === 'telefono' ? 'Copiado' : 'Copiar' }}</span>
              </Button>
            </div>

            <!-- Instagram -->
            <a
              :href="perfil.contacto.instagramUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="group flex items-center justify-between gap-3 rounded-xl border border-border/80 bg-background/70 p-3.5 transition-colors hover:bg-background"
            >
              <div class="flex min-w-0 items-center gap-3">
                <div
                  class="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border/70 bg-folder-pink/70"
                >
                  <AtSign class="size-4 text-foreground" />
                </div>
                <div class="min-w-0">
                  <p class="font-mono text-[10px] text-muted-foreground uppercase">Instagram</p>
                  <p class="truncate text-xs font-medium text-foreground group-hover:underline sm:text-sm">
                    {{ perfil.contacto.instagram }}
                  </p>
                </div>
              </div>

              <ArrowUpRight class="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
            </a>
          </div>

          <div class="mt-5 flex items-center gap-2 border-t border-border/70 pt-4 font-mono text-xs text-muted-foreground">
            <MapPin class="size-3.5 shrink-0" />
            <span>{{ perfil.ubicacion }}</span>
          </div>
        </div>
      </div>

      <!-- Columna derecha: Ventana estilo Finder con formulario interactivo -->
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
            nuevo_mensaje.mail
          </span>
          <span class="w-8" />
        </div>

        <!-- Estado confirmado tras enviar -->
        <div
          v-if="enviado"
          class="flex flex-col items-center justify-center p-8 text-center sm:p-10"
        >
          <div
            class="flex size-12 items-center justify-center rounded-2xl border border-emerald-600/25 bg-emerald-500/15 text-emerald-600"
          >
            <CheckCircle2 class="size-6" />
          </div>
          <h2 class="mt-4 text-lg font-semibold text-foreground sm:text-xl">
            Mensaje recibido, {{ nombre }}
          </h2>
          <p class="mt-2 max-w-md text-xs leading-relaxed text-muted-foreground sm:text-sm">
            Gracias por escribir.
          </p>

          <div class="mt-6">
            <Button type="button" size="sm" @click="reiniciarFormulario">
              Escribir otro mensaje
            </Button>
          </div>
        </div>

        <!-- Formulario interactivo -->
        <form v-else class="flex flex-col gap-4 p-6 sm:p-8" @submit.prevent="enviarConsulta">
          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div class="flex flex-col gap-1.5">
              <label for="nombre" class="font-mono text-xs text-muted-foreground">
                Nombre *
              </label>
              <input
                id="nombre"
                v-model="nombre"
                type="text"
                placeholder="Tu nombre"
                class="h-9 rounded-xl border border-input bg-background px-3 text-xs text-foreground placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/30 focus:outline-none sm:text-sm"
              />
            </div>

            <div class="flex flex-col gap-1.5">
              <label for="email" class="font-mono text-xs text-muted-foreground">
                Correo electrónico *
              </label>
              <input
                id="email"
                v-model="emailRemitente"
                type="email"
                placeholder="tu@correo.com"
                class="h-9 rounded-xl border border-input bg-background px-3 text-xs text-foreground placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/30 focus:outline-none sm:text-sm"
              />
            </div>
          </div>

          <div class="flex flex-col gap-1.5">
            <label for="asunto" class="font-mono text-xs text-muted-foreground">
              Motivo de consulta
            </label>
            <select
              id="asunto"
              v-model="asunto"
              class="h-9 rounded-xl border border-input bg-background px-3 text-xs text-foreground focus:border-ring focus:ring-2 focus:ring-ring/30 focus:outline-none sm:text-sm"
            >
              <option v-for="opcion in opcionesAsunto" :key="opcion" :value="opcion">
                {{ opcion }}
              </option>
            </select>
          </div>

          <div class="flex flex-col gap-1.5">
            <label for="mensaje" class="font-mono text-xs text-muted-foreground">
              Mensaje *
            </label>
            <textarea
              id="mensaje"
              v-model="mensaje"
              rows="4"
              placeholder="Cuéntame tu idea, fechas o proyecto..."
              class="rounded-xl border border-input bg-background p-3 text-xs text-foreground placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/30 focus:outline-none sm:text-sm"
            />
          </div>

          <p v-if="errorFormulario" class="text-xs font-medium text-destructive">
            {{ errorFormulario }}
          </p>

          <div class="flex items-center justify-between gap-4 pt-2">
            <span class="font-mono text-[11px] text-muted-foreground">
              * Campos obligatorios
            </span>
            <Button type="submit" size="sm">
              <Send class="size-4" />
              Enviar consulta
            </Button>
          </div>
        </form>
      </article>
    </div>
  </section>
</template>