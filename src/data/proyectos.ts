import type { CategoriaInfo, PerfilArtista, Proyecto } from '@/types/portfolio'

export const PERFIL_ARTISTA: PerfilArtista = {
  nombre: 'Laia Poveda Rodrigo',
  titular: 'Bellas Artes · Grabado, Escultura y Narrativa Visual',
  ubicacion: 'Valencia, España',
  formacion: 'Grado en Bellas Artes · Universidad Politécnica de Valencia (UPV)',
  parrafos: [
    'Vivo en Valencia y curso el Grado en Bellas Artes en la Universidad Politécnica de Valencia (UPV). Mi trabajo se centra en una investigación visual que utiliza el humor y la ironía como eje para observar lo cotidiano.',
    'Mi propuesta busca el equilibrio entre tradición y modernidad: integro técnicas de taller como la escultura y la xilografía con herramientas digitales como el vídeo y el stop motion, explorando ese punto de encuentro donde la materia cobra vida.',
    'En paralelo a mi formación académica, desarrollo proyectos de diseño gráfico e ilustración aplicada, entre los que destacan la identidad visual para el músico Maxxe (2024), el diseño textil personalizado en Valencia y proyectos editoriales y de indumentaria para agrupaciones festivas en la provincia de Cuenca (2023).'
  ],
  disciplinas: [
    'Xilografía y estampación',
    'Escultura y moldes',
    'Abstracción pictórica',
    'Vídeo y Stop Motion',
    'Diseño gráfico y textil'
  ],
  contacto: {
    email: 'laiapor22@gmail.com',
    telefono: '640 670 360',
    instagram: '@laieta_pr22',
    instagramUrl: 'https://www.instagram.com/laieta_pr22/'
  }
}

export const CATEGORIAS: CategoriaInfo[] = [
  {
    ruta: 'xilografia',
    nombre: 'Xilografía',
    subtitulo: 'Grabado en relieve, matrices de madera y experimentación de tintas',
    colorClase: 'bg-folder-sage',
    archivoExt: '.print'
  },
  {
    ruta: 'escultura',
    nombre: 'Escultura',
    subtitulo: 'Volumen, moldes de alginato, escayola y metal oxidado',
    colorClase: 'bg-folder-kraft',
    archivoExt: '.obj'
  },
  {
    ruta: 'abstraccion',
    nombre: 'Abstracción',
    subtitulo: 'Composición geométrica, ritmo cromático y estructura espacial',
    colorClase: 'bg-folder-terracotta',
    archivoExt: '.raw'
  },
  {
    ruta: 'video',
    nombre: 'Vídeo',
    subtitulo: 'Piezas audiovisuales, montaje experimental y narrativa cotidiana',
    colorClase: 'bg-folder-blue',
    archivoExt: '.mp4'
  },
  {
    ruta: 'stopmotion',
    nombre: 'Stopmotion',
    subtitulo: 'Animación fotograma a fotograma donde la materia cobra movimiento',
    colorClase: 'bg-folder-pink',
    archivoExt: '.mov'
  },
  {
    ruta: 'encargos',
    nombre: 'Encargos',
    subtitulo: 'Identidad visual, ilustración textil y diseño editorial aplicado',
    colorClase: 'bg-folder-kraft',
    archivoExt: '.ai'
  }
]

export const PROYECTOS: Proyecto[] = [
  // --- XILOGRAFÍA ---
  {
    id: 'xilo-1',
    ruta: 'shut-up',
    titulo: 'Shut up',
    categoria: 'xilografia',
    anio: '2024',
    tecnica: 'Xilografía sobre papel · Pruebas de color',
    descripcion:
      'Estampa xilográfica que juega con la tipografía bloqueada y el gesto irónico de un personaje central. El proyecto explora cómo varía la fuerza gráfica de una misma matriz mediante distintas pruebas de entintado sobre papel.',
    imagenPrincipal: '/images/xilografia/shut-up-negro.jpg',
    destacado: true,
    variantes: [
      { etiqueta: 'Tinta negra', imagen: '/images/xilografia/shut-up-negro.jpg' },
      {
        etiqueta: 'Experimentación con restos de negro y rojo',
        imagen: '/images/xilografia/shut-up-rojo.jpg'
      },
      {
        etiqueta: 'Experimentación con azul y verde',
        imagen: '/images/xilografia/shut-up-azul-verde.jpg'
      }
    ]
  },
  {
    id: 'xilo-2',
    ruta: 'dick-head',
    titulo: 'Dick head',
    categoria: 'xilografia',
    anio: '2024',
    tecnica: 'Xilografía a una tinta sobre papel amarillo',
    descripcion:
      'Caricatura grabada en madera de trazo expresivo y alto contraste. La elección del soporte amarillo intenso potencia el carácter satírico del personaje y resalta la huella de la gubia.',
    imagenPrincipal: '/images/xilografia/dick-head.jpg'
  },
  {
    id: 'xilo-3',
    ruta: 'fumeta',
    titulo: 'Fumeta',
    categoria: 'xilografia',
    anio: '2024',
    tecnica: 'Xilografía a tinta negra sobre papel',
    descripcion:
      'Estudio de luces, sombras y volúmenes de humo resuelto mediante tallado directo en plancha de madera, jugando con el vacío del papel como elemento compositivo.',
    imagenPrincipal: '/images/xilografia/fumeta.jpg'
  },
  {
    id: 'xilo-4',
    ruta: 'casas',
    titulo: 'Casas',
    categoria: 'xilografia',
    anio: '2024',
    tecnica: 'Xilografía a dos tintas (gama azul)',
    descripcion:
      'Interpretación arquitectónica de fachadas urbanas trabajada por planos de color en tonos azules, sintetizando la perspectiva y el ritmo geométrico de las ventanas.',
    imagenPrincipal: '/images/xilografia/casas.jpg',
    destacado: true
  },
  {
    id: 'xilo-5',
    ruta: 'just-do-it',
    titulo: 'Just do it',
    categoria: 'xilografia',
    anio: '2024',
    tecnica: 'Xilografía a tres tintas y degradados',
    descripcion:
      'Relectura humorística de un eslogan icónico mediante superposición de planchas y degradados de rodillo. Cada prueba modifica la atmósfera cromática manteniendo la silueta protagonista.',
    imagenPrincipal: '/images/xilografia/just-do-it-degradado.jpg',
    variantes: [
      { etiqueta: 'Tres tintas (violeta y amarillo)', imagen: '/images/xilografia/just-do-it-1.jpg' },
      {
        etiqueta: 'Dos tintas y degradado',
        imagen: '/images/xilografia/just-do-it-degradado.jpg'
      },
      { etiqueta: 'Tres tintas (verde y rojo)', imagen: '/images/xilografia/just-do-it-3.jpg' }
    ]
  },
  {
    id: 'xilo-6',
    ruta: 'lunes',
    titulo: 'Lunes (Más Café)',
    categoria: 'xilografia',
    anio: '2024',
    tecnica: 'Xilografía con degradado cálido',
    descripcion:
      'Escena cotidiana centrada en el cansancio matinal y el humor doméstico, combinando ilustración narrativa y tipografía tallada sobre un degradado amarillo-naranja.',
    imagenPrincipal: '/images/xilografia/lunes.jpg'
  },

  // --- ESCULTURA ---
  {
    id: 'esc-1',
    ruta: 'mentiras',
    titulo: 'Mentiras',
    categoria: 'escultura',
    anio: '2024',
    tecnica: 'Moldes con alginato, escayola y estructura de metal oxidado',
    descripcion:
      'Estructura vertical de metal oxidado que articula distintos fragmentos faciales obtenidos mediante moldes de alginato y vaciado en escayola sobre diferentes modelos, reflexionando sobre el gesto y la palabra.',
    imagenPrincipal: '/images/escultura/mentiras-conjunto.jpg',
    destacado: true,
    variantes: [
      { etiqueta: 'Conjunto escultórico', imagen: '/images/escultura/mentiras-conjunto.jpg' },
      { etiqueta: 'Detalle moldes 1', imagen: '/images/escultura/mentiras-detalle-1.jpg' },
      { etiqueta: 'Detalle moldes 2', imagen: '/images/escultura/mentiras-detalle-2.jpg' },
      {
        etiqueta: 'Detalle estructura de metal oxidado',
        imagen: '/images/escultura/mentiras-detalle-3.jpg'
      }
    ]
  },
  {
    id: 'esc-2',
    ruta: 'recuerdos-imperdibles',
    titulo: 'Recuerdos imperdibles',
    categoria: 'escultura',
    anio: '2024',
    tecnica: 'Instalación objetual · Metal y archivo fotográfico',
    descripcion:
      'Pieza escultórica de carácter íntimo que transforma un soporte metálico cotidiano en un dispositivo de memoria donde se suspenden imágenes familiares.',
    imagenPrincipal: '/images/escultura/recuerdos-imperdibles-1.jpg',
    variantes: [
      { etiqueta: 'Vista general', imagen: '/images/escultura/recuerdos-imperdibles-1.jpg' },
      { etiqueta: 'Detalle de archivo', imagen: '/images/escultura/recuerdos-imperdibles-2.jpg' }
    ]
  },
  {
    id: 'esc-3',
    ruta: 'sombreros',
    titulo: 'Sombreros',
    categoria: 'escultura',
    anio: '2024',
    tecnica: 'Modelado y reproducción volumétrica',
    descripcion:
      'Exploración formal y de textura alrededor de un objeto reconocible, trabajando el diálogo entre el original y su réplica escultórica.',
    imagenPrincipal: '/images/escultura/sombreros.jpg'
  },
  {
    id: 'esc-4',
    ruta: 'waazzuup',
    titulo: 'Waazzuup',
    categoria: 'escultura',
    anio: '2024',
    tecnica: 'Relieve tallado en madera',
    descripcion:
      'Pieza de talla directa que traslada un icono de la cultura pop y el humor cinematográfico al lenguaje matérico de la madera.',
    imagenPrincipal: '/images/escultura/waazzuup.jpg'
  },
  {
    id: 'esc-5',
    ruta: 'estudios-fotografia-serie',
    titulo: 'Estudios fotografía',
    categoria: 'escultura',
    anio: '2024',
    tecnica: 'Fotografía escultórica y luz',
    descripcion:
      'Investigación visual sobre color, textura orgánica y punto de vista aplicada al registro de objetos y materia.',
    imagenPrincipal: '/images/escultura/estudio-fotografico-1.jpg'
  },
  {
    id: 'esc-6',
    ruta: 'estudio-de-fotografia-proceso',
    titulo: 'Estudio de fotografía',
    categoria: 'escultura',
    anio: '2024',
    tecnica: 'Composición de taller y documentación',
    descripcion:
      'Registro cenital de herramientas, pigmentos y materiales de trabajo como extensión visual del proceso escultórico en el aula.',
    imagenPrincipal: '/images/escultura/estudio-fotografico-2.jpg'
  },

  // --- ABSTRACCIÓN ---
  {
    id: 'abs-1',
    ruta: 'sunset',
    titulo: 'Sunset',
    categoria: 'abstraccion',
    anio: '2024',
    tecnica: 'Acrílico sobre lienzo · Díptico',
    descripcion:
      'Composición dividida en dos campos cromáticos complementarios (azul nocturno y naranja cálido) articulados por una retícula en perspectiva hacia un horizonte circular.',
    imagenPrincipal: '/images/abstraccion/sunset.jpg'
  },
  {
    id: 'abs-2',
    ruta: 'retrato',
    titulo: 'Retrato',
    categoria: 'abstraccion',
    anio: '2024',
    tecnica: 'Acrílico sobre lienzo',
    descripcion:
      'Traducción abstracta del retrato mediante módulos ortogonales negros, planos orgánicos en verde y acentos circulares con gradación lumínica.',
    imagenPrincipal: '/images/abstraccion/retrato.jpg',
    destacado: true
  },

  // --- VÍDEO ---
  {
    id: 'vid-1',
    ruta: 'viaje',
    titulo: 'Viaje',
    categoria: 'video',
    anio: '2024',
    tecnica: 'Vídeo experimental y edición digital',
    descripcion:
      'Pieza audiovisual que explora la percepción sensorial, el desplazamiento y el tratamiento gráfico de la imagen en movimiento.',
    imagenPrincipal: '/images/video/viaje-portada.jpg',
    youtubeId: 'wht2OWxn_5A',
    variantes: [
      { etiqueta: 'Portada', imagen: '/images/video/viaje-portada.jpg' },
      { etiqueta: 'Fotograma 1', imagen: '/images/video/viaje-1.jpg' },
      { etiqueta: 'Fotograma 2', imagen: '/images/video/viaje-2.jpg' },
      { etiqueta: 'Fotograma 3', imagen: '/images/video/viaje-3.jpg' },
      { etiqueta: 'Fotograma 4', imagen: '/images/video/viaje-4.jpg' },
      { etiqueta: 'Fotograma 5', imagen: '/images/video/viaje-5.jpg' },
      { etiqueta: 'Fotograma 6', imagen: '/images/video/viaje-6.jpg' },
      { etiqueta: 'Fotograma 7', imagen: '/images/video/viaje-7.jpg' }
    ]
  },
  {
    id: 'vid-2',
    ruta: '2-por-1',
    titulo: '2 por 1',
    categoria: 'video',
    anio: '2024',
    tecnica: 'Vídeo narrativo · Pantalla partida',
    descripcion:
      'Relato audiovisual en formato pantalla dividida que contrapone acciones cotidianas con ritmo humorístico y montaje paralelo.',
    imagenPrincipal: '/images/video/2-por-1-portada.jpg',
    youtubeId: 'dHM5wrz65Rw'
  },

  // --- STOPMOTION ---
  {
    id: 'stop-1',
    ruta: 'paseo',
    titulo: 'Paseo',
    categoria: 'stopmotion',
    anio: '2024',
    tecnica: 'Animación Stop Motion',
    descripcion:
      'Pieza de animación fotograma a fotograma donde tipografía, objetos y recortes cobran movimiento físico siguiendo el recorrido de un paseo.',
    imagenPrincipal: '/images/stopmotion/paseo-portada.jpg',
    youtubeId: '50OYsqAF7Dk',
    destacado: true,
    variantes: [
      { etiqueta: 'Portada', imagen: '/images/stopmotion/paseo-portada.jpg' },
      { etiqueta: 'Secuencia 1', imagen: '/images/stopmotion/paseo-1.jpg' },
      { etiqueta: 'Secuencia 2', imagen: '/images/stopmotion/paseo-2.jpg' },
      { etiqueta: 'Secuencia 3', imagen: '/images/stopmotion/paseo-3.jpg' },
      { etiqueta: 'Secuencia 4', imagen: '/images/stopmotion/paseo-4.jpg' }
    ]
  },

  // --- ENCARGOS ---
  {
    id: 'enc-1',
    ruta: 'salidas',
    titulo: 'Salidas (27/08/23)',
    categoria: 'encargos',
    anio: '2023',
    tecnica: 'Diseño gráfico e impresión textil',
    descripcion:
      'Diseño de camiseta conmemorativa inspirado en los paneles de salidas aeroportuarias, adaptando horarios y destinos reales a una tipografía limpia de lectura inmediata.',
    imagenPrincipal: '/images/encargos/salidas-1.jpg',
    variantes: [
      { etiqueta: 'Diseño principal', imagen: '/images/encargos/salidas-1.jpg' },
      { etiqueta: 'Detalle gráfico', imagen: '/images/encargos/salidas-2.jpg' },
      { etiqueta: 'Aplicación textil', imagen: '/images/encargos/salidas-3.jpg' }
    ]
  },
  {
    id: 'enc-2',
    ruta: 'la-fumiga',
    titulo: 'La Fúmiga · No et falte jo',
    categoria: 'encargos',
    anio: '2024',
    tecnica: 'Ilustración vectorial y diseño textil',
    descripcion:
      'Propuesta de ilustración personaje-mascota y lettering para camiseta inspirada en el universo festivo de La Fúmiga ("No et falte jo / No em faltes tu").',
    imagenPrincipal: '/images/encargos/la-fumiga-1.jpg',
    destacado: true,
    variantes: [
      { etiqueta: 'Ilustración final', imagen: '/images/encargos/la-fumiga-1.jpg' },
      { etiqueta: 'Detalle trazo y color', imagen: '/images/encargos/la-fumiga-2.jpg' },
      { etiqueta: 'Propuesta sobre prenda', imagen: '/images/encargos/la-fumiga-3.jpg' }
    ]
  },
  {
    id: 'enc-3',
    ruta: 'valdemoro-sierra',
    titulo: 'Valdemoro Sierra · Fiestas 2023',
    categoria: 'encargos',
    anio: '2023',
    tecnica: 'Identidad visual, indumentaria y diseño editorial',
    descripcion:
      'Proyecto integral para la comisión de fiestas de Valdemoro Sierra (Cuenca): creación de emblema, diseño de sudaderas personalizadas y maquetación del programa oficial de fiestas (11 al 15 de agosto).',
    imagenPrincipal: '/images/encargos/valdemoro-sierra-1.jpg',
    variantes: [
      { etiqueta: 'Identidad principal', imagen: '/images/encargos/valdemoro-sierra-1.jpg' },
      { etiqueta: 'Diseño sudadera', imagen: '/images/encargos/valdemoro-sierra-2.jpg' },
      { etiqueta: 'Programa de fiestas 1', imagen: '/images/encargos/valdemoro-sierra-3.jpg' },
      { etiqueta: 'Programa de fiestas 2', imagen: '/images/encargos/valdemoro-sierra-4.jpg' },
      { etiqueta: 'Detalle maquetación', imagen: '/images/encargos/valdemoro-sierra-5.jpg' }
    ]
  }
]