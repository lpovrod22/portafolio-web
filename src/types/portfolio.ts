export interface CategoriaInfo {
  ruta: string
  nombre: string
  subtitulo: string
  colorClase: string
  archivoExt: string
}

export interface VarianteObra {
  etiqueta: string
  imagen: string
}

export interface Proyecto {
  id: string
  ruta: string
  titulo: string
  categoria: string
  anio: string
  tecnica: string
  dimensiones?: string
  descripcion: string
  imagenPrincipal: string
  variantes?: VarianteObra[]
  youtubeId?: string
  destacado?: boolean
}

export interface PerfilArtista {
  nombre: string
  titular: string
  ubicacion: string
  formacion: string
  parrafos: string[]
  disciplinas: string[]
  contacto: {
    email: string
    telefono: string
    instagram: string
    instagramUrl: string
  }
}