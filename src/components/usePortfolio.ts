import { computed, ref } from 'vue'
import { CATEGORIAS, PERFIL_ARTISTA, PROYECTOS } from '@/data/proyectos'

export function usePortfolio() {
  // Variables reactivas para buscar y filtrar obras
  const busqueda = ref('')
  const categoriaSeleccionada = ref('todas')

  // Obras marcadas como destacadas (para mostrar en el escritorio de inicio)
  const proyectosDestacados = computed(() => {
    return PROYECTOS.filter((proyecto) => proyecto.destacado)
  })

  // Lista filtrada dinámicamente según la categoría activa y el texto buscado
  const proyectosFiltrados = computed(() => {
    const texto = busqueda.value.trim().toLowerCase()

    return PROYECTOS.filter((proyecto) => {
      const coincideCategoria =
        categoriaSeleccionada.value === 'todas' ||
        proyecto.categoria === categoriaSeleccionada.value

      const coincideTexto =
        texto === '' ||
        proyecto.titulo.toLowerCase().includes(texto) ||
        proyecto.tecnica.toLowerCase().includes(texto) ||
        proyecto.descripcion.toLowerCase().includes(texto)

      return coincideCategoria && coincideTexto
    })
  })

  // Funciones de ayuda para las rutas de carpetas y proyectos
  function obtenerCategoria(rutaCategoria: string) {
    return CATEGORIAS.find((cat) => cat.ruta === rutaCategoria)
  }

  function obtenerProyectosPorCategoria(rutaCategoria: string) {
    return PROYECTOS.filter((proyecto) => proyecto.categoria === rutaCategoria)
  }

  function obtenerProyecto(rutaProyecto: string) {
    return PROYECTOS.find((proyecto) => proyecto.ruta === rutaProyecto)
  }

  function contarProyectos(rutaCategoria: string) {
    return PROYECTOS.filter((proyecto) => proyecto.categoria === rutaCategoria).length
  }

  function limpiarFiltros() {
    busqueda.value = ''
    categoriaSeleccionada.value = 'todas'
  }

  return {
    perfil: PERFIL_ARTISTA,
    categorias: CATEGORIAS,
    proyectos: PROYECTOS,
    busqueda,
    categoriaSeleccionada,
    proyectosDestacados,
    proyectosFiltrados,
    obtenerCategoria,
    obtenerProyectosPorCategoria,
    obtenerProyecto,
    contarProyectos,
    limpiarFiltros
  }
}