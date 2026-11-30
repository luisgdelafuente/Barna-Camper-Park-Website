/**
 * Barna Camper Park — the ONE source of brand text, data and colour.
 *
 * Every component reads from here. Nothing brand-specific is written in markup.
 * Names, address, GPS, prices, reviews and distances are invented placeholders
 * (credible, but to be confirmed by Luis) and can be swapped in this file alone.
 *
 * Copy is grouped under a locale key. Only `es` is built; add `en`, `fr`, `de`
 * with the same shape later and point `t` at the active one.
 */

/* ------------------------------------------------------------------ */
/* Colour tokens — wired into Tailwind as navy / green / amber / …     */
/* ------------------------------------------------------------------ */
export const colors = {
  navy: '#1B2F4B',
  navyHover: '#24406A',
  green: '#2F6B4F',
  greenSoft: '#E5EFE9',
  amber: '#F2A33A',
  amberHover: '#E8921F',
  amberSoft: '#FCEFD9',
  paper: '#F7F5F0',
  surface: '#FFFFFF',
  ink: '#475569',
  line: '#E2E8F0',
  danger: '#B42318',
  dangerSoft: '#FDECEA',
} as const

/* ------------------------------------------------------------------ */
/* Facts: place, contact, capacity, prices                             */
/* ------------------------------------------------------------------ */
const geo = { lat: 41.4196, lng: 2.2215 }
const geoText = `${geo.lat.toFixed(4)}, ${geo.lng.toFixed(4)}`

export const brand = {
  name: 'Barna Camper Park',
  shortName: 'Barna Camper',
  siteUrl: 'https://www.barnacamperpark.es',
  defaultLocale: 'es' as const,
  locales: ['es', 'en', 'fr', 'de'] as const,

  address: {
    street: 'Carrer de la Platja 12',
    postalCode: '08930',
    locality: 'Sant Adrià de Besòs',
    region: 'Barcelona',
    country: 'ES',
    full: 'Carrer de la Platja 12, 08930 Sant Adrià de Besòs, Barcelona',
  },

  geo: { ...geo, text: geoText },

  links: {
    googleMaps: `https://www.google.com/maps/dir/?api=1&destination=${geo.lat},${geo.lng}`,
    waze: `https://waze.com/ul?ll=${geo.lat},${geo.lng}&navigate=yes`,
    osmEmbed: `https://www.openstreetmap.org/export/embed.html?bbox=${geo.lng - 0.008},${geo.lat - 0.004},${geo.lng + 0.008},${geo.lat + 0.004}&layer=mapnik&marker=${geo.lat},${geo.lng}`,
    osm: `https://www.openstreetmap.org/?mlat=${geo.lat}&mlon=${geo.lng}#map=17/${geo.lat}/${geo.lng}`,
    googleReviews: 'https://g.page/r/barnacamperpark/review',
    park4night: 'https://park4night.com/es/lieu/000000',
    contactApi: '/api/contact',
  },

  contact: {
    phone: '+34 931 234 567',
    phoneHref: 'tel:+34931234567',
    whatsapp: '+34 612 345 678',
    whatsappHref: 'https://wa.me/34612345678',
    whatsappHrefWithText: (text: string) => `https://wa.me/34612345678?text=${encodeURIComponent(text)}`,
    email: 'hola@barnacamperpark.es',
    emailHref: 'mailto:hola@barnacamperpark.es',
  },

  /** Schema.org openingHours: the gate is open 24/7. */
  openingHoursSchema: 'Mo-Su 00:00-23:59',

  capacity: {
    total: 44,
    standard: { count: 32, size: '8 x 4 m' },
    xl: { count: 12, size: '10 x 5 m' },
    laneWidth: '8 m',
    maxLength: '10 m',
    maxHeight: '4 m',
  },

  /** Static for now — no live availability backend. */
  availabilityToday: 8,

  currency: 'EUR',
  priceRange: '32 € – 180 €',
  rates: {
    night: 32,
    weekend: 58,
    monthly: 180,
    xlSupplement: 5,
  },

  ratings: {
    google: { value: 4.8, count: 312, best: 5 },
    park4night: { value: 4.7, count: 186, best: 5 },
  },

  images: {
    hero: 'https://cdn.magicpatterns.com/patterns/generated-images/33155286-597b-4122-8c6a-0ead6c136cf8.jpg',
    entrance: 'https://cdn.magicpatterns.com/patterns/generated-images/68901762-6f10-4111-86f1-f8b023c89920.jpg',
    pitches: 'https://cdn.magicpatterns.com/patterns/generated-images/aaa1e4c7-7669-4dca-81d8-8ad4ef29d2d6.jpg',
    service: 'https://cdn.magicpatterns.com/patterns/generated-images/1be875ea-e948-4be6-b86b-3734538def02.jpg',
    electric: 'https://cdn.magicpatterns.com/patterns/generated-images/e8e7f81f-75cf-481b-aca1-6c7d46326c65.jpg',
    cctv: 'https://cdn.magicpatterns.com/patterns/generated-images/00176b12-1f41-4631-9a13-049e41740584.jpg',
    aerial: 'https://cdn.magicpatterns.com/patterns/generated-images/78a213fb-fe05-4e0a-8006-e83061c12671.jpg',
    team: 'https://cdn.magicpatterns.com/patterns/generated-images/b52d10f2-7b4a-4834-82b2-df2d4a8a7152.jpg',
  },

  /** Flags drawn as stripes, so no emoji or image is needed. */
  flags: {
    FR: { dir: 'v', stripes: ['#002395', '#FFFFFF', '#ED2939'] },
    DE: { dir: 'h', stripes: ['#000000', '#DD0000', '#FFCE00'] },
    NL: { dir: 'h', stripes: ['#AE1C28', '#FFFFFF', '#21468B'] },
    ES: { dir: 'h', stripes: ['#AA151B', '#F1BF00', '#F1BF00', '#AA151B'] },
  },

  colors,
}

/* ------------------------------------------------------------------ */
/* Routes — paths are code, labels are copy                            */
/* ------------------------------------------------------------------ */
export const paths = {
  home: '/',
  instalaciones: '/instalaciones',
  tarifas: '/tarifas',
  ubicacion: '/ubicacion',
  faq: '/faq',
  sobreNosotros: '/sobre-nosotros',
  reservar: '/reservar',
  avisoLegal: '/aviso-legal',
  privacidad: '/privacidad',
  cookies: '/cookies',
} as const

export type PathKey = keyof typeof paths

/* ------------------------------------------------------------------ */
/* Copy — es-ES                                                         */
/* ------------------------------------------------------------------ */
const es = {
  lang: 'es-ES',
  tagline: 'Área de autocaravanas segura en Barcelona, con acceso 24/7',

  common: {
    skipToContent: 'Saltar al contenido',
    ivaIncluded: 'IVA incluido',
    perNight: '/noche',
    perMonth: '/mes',
    currency: '€',
    seeMore: 'Ver más',
    included: 'Incluido',
    notIncluded: 'No incluido',
    photoTag: 'Foto real',
    homeLink: 'Ir al inicio',
  },

  header: {
    homeAria: 'Barna Camper Park, ir al inicio',
    nav: [
      { key: 'instalaciones', label: 'Instalaciones' },
      { key: 'tarifas', label: 'Tarifas' },
      { key: 'ubicacion', label: 'Ubicación' },
      { key: 'faq', label: 'FAQ' },
      { key: 'sobreNosotros', label: 'Sobre nosotros' },
    ] as { key: PathKey; label: string }[],
    navAria: 'Navegación principal',
    cta: 'Reservar plaza online',
    ctaShort: 'Reservar',
    languageAria: 'Idioma',
    languages: [
      { code: 'ES', label: 'Español' },
      { code: 'EN', label: 'English' },
      { code: 'FR', label: 'Français' },
      { code: 'DE', label: 'Deutsch' },
    ],
    activeLanguage: 'ES',
    menuOpen: 'Abrir menú',
    menuClose: 'Cerrar menú',
  },

  mobileBar: {
    aria: 'Acciones rápidas',
    book: 'Reservar',
    directions: 'Cómo llegar',
    whatsapp: 'WhatsApp',
  },

  cookieBar: {
    aria: 'Aviso de cookies',
    text: 'Usamos solo cookies técnicas y de estadística anónima.',
    more: 'Más información',
    accept: 'Aceptar',
    reject: 'Rechazar',
  },

  actions: {
    book: 'Reservar plaza',
    call: 'Llamar',
    whatsapp: 'WhatsApp',
    whatsappLong: 'Escribir por WhatsApp',
    whatsappMessage: 'Hola, quiero reservar una plaza en Barna Camper Park.',
    googleMaps: 'Abrir en Google Maps',
    waze: 'Abrir en Waze',
    googleMapsShort: 'Google Maps',
    wazeShort: 'Waze',
    directions: 'Cómo llegar',
    email: 'Enviar email',
  },

  availability: {
    today: (n: number) => `${n} plazas disponibles hoy`,
    note: 'Actualizado cada hora',
  },

  hours: {
    access: 'Entrada y salida 24/7 con QR o matrícula',
    accessShort: 'Acceso 24 h, todos los días',
    reception: 'Recepción: todos los días, 9:00–13:00 y 16:00–20:00',
    receptionShort: '9:00–13:00 · 16:00–20:00',
    receptionLabel: 'Recepción',
  },

  /* ---------------- Home ---------------- */
  home: {
    meta: {
      title: 'Parking de autocaravanas en Barcelona 24/7 | Barna Camper Park',
      description:
        'Área privada y vigilada para autocaravanas, caravanas y campers en Barcelona. Parcelas niveladas, vaciado, electricidad 16A, acceso QR 24/7 y metro a 400 m. Pernocta desde 32 €.',
    },
    h1: 'Parking seguro para autocaravanas en Barcelona – Reserva online y acceso 24/7',
    sub: 'Parcelas niveladas de hasta 10 x 5 m, estación de vaciado, electricidad 16A, entrada sin contacto con QR y el metro a 400 m.',
    fromPrice: 'Pernocta desde',
    heroPhoto: {
      tag: 'Foto real: vista general del área',
      alt: 'Vista general de Barna Camper Park con autocaravanas aparcadas en parcelas niveladas, junto a la Ronda Litoral y el mar en Sant Adrià de Besòs',
    },
    widget: {
      title: 'Consulta disponibilidad',
      arrival: 'Fecha de llegada',
      departure: 'Fecha de salida',
      vehicle: 'Tipo de vehículo',
      submit: 'Ver disponibilidad',
      note: 'Sin pago ahora. Te confirmamos en menos de 2 horas.',
    },
    trust: {
      aria: 'Servicios incluidos',
      items: [
        { icon: 'cctv', label: 'Videovigilancia 24/7' },
        { icon: 'qr', label: 'Acceso autónomo QR / matrícula' },
        { icon: 'disposal', label: 'Vaciado aguas grises y negras' },
        { icon: 'plug', label: 'Electricidad 16A' },
        { icon: 'paw', label: 'Se admiten mascotas' },
      ],
    },
    facilities: {
      h2: 'Todo lo que necesitas para visitar Barcelona tranquilo',
      cards: [
        {
          title: 'Parcelas niveladas',
          text: '44 parcelas planas, sin calzos. Estándar de 8 x 4 m y XL de 10 x 5 m.',
          image: 'pitches',
          alt: 'Fila de parcelas niveladas con autocaravanas aparcadas y postes eléctricos',
          tag: 'Foto real: parcelas',
        },
        {
          title: 'Estación de servicio',
          text: 'Vaciado de aguas grises y negras, cassette WC y agua potable. Incluido en tu estancia.',
          image: 'service',
          alt: 'Estación de servicio con rejilla de vaciado de aguas grises y negras y grifo de agua potable',
          tag: 'Foto real: estación de vaciado',
        },
        {
          title: 'Acceso sin esperas',
          text: 'La cámara lee tu matrícula o escaneas tu QR. La barrera se abre a cualquier hora.',
          image: 'entrance',
          alt: 'Entrada al área con barrera automática, lector de QR y cámara de matrículas',
          tag: 'Foto real: entrada y barrera',
        },
      ] as { title: string; text: string; image: keyof typeof brand.images; alt: string; tag: string }[],
      link: 'Ver todas las instalaciones',
    },
    how: {
      h2: 'Cómo funciona',
      steps: [
        { title: 'Reserva online', text: 'Elige fechas y vehículo. Tardas un minuto y no pagas nada por adelantado.' },
        { title: 'Recibe tu código QR', text: 'Te lo enviamos por email y WhatsApp junto con el número de tu parcela.' },
        { title: 'Entra a cualquier hora', text: 'La barrera se abre con tu QR o tu matrícula, también de madrugada.' },
      ],
    },
    rates: {
      h2: 'Precios claros, todo incluido',
      guarantee: 'Mejor precio garantizado reservando directamente aquí',
      link: 'Ver tarifas completas',
    },
    reviews: {
      h2: 'Lo que dicen otros viajeros',
      google: 'Google',
      park4night: 'Park4Night',
      reviewsWord: 'reseñas',
      opinionsWord: 'opiniones',
      verified: 'Reseñas verificadas',
      outOf: 'de 5',
    },
    location: {
      h2: 'En la entrada este de Barcelona, junto al Fòrum',
      link: 'Ver cómo llegar',
    },
    faq: {
      h2: 'Preguntas frecuentes',
      ids: ['noche', 'medidas', 'transporte', 'seguridad'],
      link: 'Ver todas las preguntas',
    },
    finalCta: {
      title: '¿Vienes a Barcelona en autocaravana? Reserva tu plaza en 1 minuto',
      text: 'Sin comisiones, sin pago por adelantado. Te confirmamos por WhatsApp.',
    },
  },

  vehicles: [
    { value: 'autocaravana', label: 'Autocaravana' },
    { value: 'caravana', label: 'Caravana' },
    { value: 'camper', label: 'Camper' },
  ],

  /* ---------------- Rates (shared by home teaser, tarifas, booking) ---------------- */
  rates: {
    plans: [
      {
        id: 'pernocta',
        name: 'Pernocta',
        duration: '24 h',
        price: 32,
        unit: '/noche',
        text: 'Una noche con todos los servicios. Ideal para una parada.',
        includes: { electricity: true, water: true, disposal: true, wifi: true, access: true, overnight: true },
        featured: true,
      },
      {
        id: 'finde',
        name: 'Fin de semana',
        duration: 'vie–dom, 2 noches',
        price: 58,
        unit: '',
        text: 'Llega el viernes, sal el domingo. Ahorras 6 €.',
        includes: { electricity: true, water: true, disposal: true, wifi: true, access: true, overnight: true },
        featured: false,
      },
      {
        id: 'guarderia',
        name: 'Larga estancia / Guardería',
        duration: 'mensual, sin pernocta',
        price: 180,
        unit: '/mes',
        text: 'Guarda tu vehículo vigilado entre viajes. Sin dormir dentro.',
        includes: { electricity: false, water: true, disposal: true, wifi: false, access: true, overnight: false },
        featured: false,
      },
    ],
    features: [
      { key: 'electricity', label: 'Electricidad 16A' },
      { key: 'water', label: 'Agua potable' },
      { key: 'disposal', label: 'Vaciado de aguas' },
      { key: 'wifi', label: 'Wi-Fi' },
      { key: 'access', label: 'Acceso 24/7' },
      { key: 'overnight', label: 'Pernocta' },
    ] as { key: 'electricity' | 'water' | 'disposal' | 'wifi' | 'access' | 'overnight'; label: string }[],
  },

  /* ---------------- Reviews ---------------- */
  reviews: [
    {
      name: 'Claire D.',
      country: 'FR',
      countryName: 'Francia',
      date: 'Octubre 2024',
      rating: 5,
      source: 'Google',
      text: 'Muy limpio, parcelas planas y la estación de vaciado impecable. Llegamos a las 23:30 y la barrera se abrió con la matrícula sin problema.',
    },
    {
      name: 'Jonas W.',
      country: 'DE',
      countryName: 'Alemania',
      date: 'Septiembre 2024',
      rating: 5,
      source: 'Park4Night',
      text: 'Dejamos la autocaravana tres días mientras visitábamos la ciudad. Cámaras, valla y personal atento: nos sentimos seguros. Metro a cinco minutos.',
    },
    {
      name: 'Marta y Pere',
      country: 'ES',
      countryName: 'España',
      date: 'Agosto 2024',
      rating: 5,
      source: 'Google',
      text: 'Reservar fue facilísimo y el QR llegó por WhatsApp al momento. Baños no hay, pero el resto, de diez. Volveremos.',
    },
  ] as { name: string; country: 'FR' | 'DE' | 'NL' | 'ES'; countryName: string; date: string; rating: number; source: string; text: string }[],

  /* ---------------- Distances ---------------- */
  distances: [
    { icon: 'road', key: true, text: '3 min de la Ronda Litoral (B-10, salida 25)' },
    { icon: 'metro', key: true, text: 'Metro L4 El Maresme|Fòrum a 400 m' },
    { icon: 'landmark', key: true, text: '20 min en metro a la Sagrada Família' },
    { icon: 'bike', key: true, text: '15 min en bici a la playa de la Barceloneta' },
    { icon: 'cart', key: false, text: 'Supermercado y gasolinera a 500 m' },
    { icon: 'tree', key: false, text: 'Parc del Fòrum a 5 min a pie' },
  ],

  /* ---------------- Instalaciones ---------------- */
  instalaciones: {
    meta: {
      title: 'Instalaciones: parcelas, vaciado y electricidad | Barna Camper Park',
      description:
        '44 parcelas niveladas (8 x 4 m y 10 x 5 m), estación de vaciado de aguas grises y negras, electricidad 16A, Wi-Fi, videovigilancia 24/7 y acceso automático en Barcelona.',
    },
    h1: 'Instalaciones del área de autocaravanas en Barcelona',
    intro: 'Un recinto vallado y llano de 44 parcelas, pensado para que aparques, conectes y te vayas a ver la ciudad.',
    plan: {
      h2: 'Plano del área',
      intro: 'Calles interiores de 8 m y zona de giro al fondo: entras y sales sin maniobras.',
      aria: 'Plano esquemático del área: entrada con barrera al sur, dos filas de parcelas a cada lado de la calle central, estación de servicio junto a la entrada y zona de giro al fondo.',
      entrance: 'Entrada y barrera',
      service: 'Estación de servicio',
      reception: 'Recepción',
      lane: 'Calle interior 8 m',
      turning: 'Zona de giro',
      standard: 'Estándar 8 x 4 m',
      xl: 'XL 10 x 5 m',
      pets: 'Zona perros',
      legendStandard: (n: number) => `${n} parcelas estándar · 8 x 4 m`,
      legendXl: (n: number) => `${n} parcelas XL · 10 x 5 m`,
      legendService: 'Vaciado, agua y cassette WC',
    },
    gallery: {
      h2: 'Fotos del área',
      items: [
        { image: 'entrance', tag: 'Foto real: entrada y barrera', caption: 'Entrada con barrera automática, lector QR y cámara de matrículas.', alt: 'Barrera automática de entrada con lector de códigos QR y cámara de lectura de matrículas junto a la valla verde' },
        { image: 'pitches', tag: 'Foto real: parcelas', caption: 'Parcelas niveladas y marcadas, con espacio para toldo y mesa.', alt: 'Parcelas niveladas con autocaravanas, toldo extendido, mesa y sillas' },
        { image: 'service', tag: 'Foto real: estación de vaciado', caption: 'Estación de servicio: aguas grises, negras, cassette y agua potable.', alt: 'Plataforma de vaciado de aguas grises y negras con grifo de agua potable y punto para cassette WC' },
        { image: 'electric', tag: 'Foto real: postes eléctricos', caption: 'Toma de 16A (CEE azul) en cada parcela.', alt: 'Poste eléctrico gris con tomas CEE azules de 16A y un cable conectado a una autocaravana' },
        { image: 'cctv', tag: 'Foto real: videovigilancia', caption: 'Cámaras 24/7 en todo el perímetro y la entrada.', alt: 'Cámaras de videovigilancia de cúpula y de tubo instaladas en una farola sobre las parcelas' },
        { image: 'aerial', tag: 'Foto real: vista aérea', caption: 'Vista aérea: dos filas de parcelas y calle central.', alt: 'Vista aérea del recinto vallado con dos filas de autocaravanas y una calle central amplia' },
      ] as { image: keyof typeof brand.images; tag: string; caption: string; alt: string }[],
    },
    amenities: {
      h2: 'Servicios incluidos',
      items: [
        { icon: 'water', title: 'Agua potable', text: 'Grifo con manguera en la estación de servicio.' },
        { icon: 'disposal', title: 'Vaciado de aguas grises y negras', text: 'Rejilla de vaciado y punto para cassette WC.' },
        { icon: 'plug', title: 'Electricidad 16A', text: 'Toma CEE en cada parcela, incluida en el precio.' },
        { icon: 'wifi', title: 'Wi-Fi', text: 'Gratis en todo el recinto.' },
        { icon: 'lamp', title: 'Iluminación toda la noche', text: 'Farolas LED en calles y entrada.' },
        { icon: 'fence', title: 'Valla perimetral', text: 'Recinto cerrado de 2 m de altura.' },
        { icon: 'cctv', title: 'Videovigilancia 24/7', text: 'Cámaras grabando día y noche.' },
        { icon: 'paw', title: 'Zona para mascotas', text: 'Espacio vallado para tu perro.' },
        { icon: 'recycle', title: 'Contenedores de reciclaje', text: 'Orgánico, envases, papel y vidrio.' },
      ],
    },
    access: {
      h2: 'Cómo funciona el acceso automático',
      steps: [
        { title: 'Reserva y recibe un QR', text: 'Te llega por email y por WhatsApp en cuanto confirmamos tu reserva.' },
        { title: 'Cámara o QR', text: 'La cámara lee tu matrícula o escaneas el QR en el lector de la entrada.' },
        { title: 'Se abre la barrera', text: 'Entra y ve a tu parcela asignada. El número está en tu QR.' },
        { title: 'Sal cuando quieras', text: 'Entra y sal tantas veces como necesites dentro de tu horario.' },
      ],
    },
    cta: {
      title: '¿Te encaja? Reserva tu parcela',
      text: 'Elige estándar o XL al reservar.',
    },
  },

  /* ---------------- Tarifas ---------------- */
  tarifas: {
    meta: {
      title: 'Tarifas: pernocta desde 32 €, todo incluido | Barna Camper Park',
      description:
        'Pernocta 32 €, fin de semana 58 €, guardería 180 €/mes. IVA, electricidad, agua y vaciado incluidos. Sin comisiones de plataformas.',
    },
    h1: 'Tarifas transparentes – sin comisiones de terceros',
    intro: 'El precio que ves es el que pagas: IVA, electricidad, agua y estación de servicio incluidos.',
    tableH2: 'Compara las tarifas',
    tableCaption: 'Tarifas y servicios incluidos en cada opción. Todos los precios con IVA incluido.',
    featureHeader: 'Qué incluye',
    highlight: {
      title: 'Mejor precio garantizado reservando directamente aquí',
      text: 'Sin comisiones de plataformas. Si lo encuentras más barato en otra web, te igualamos el precio.',
    },
    notesH2: 'A tener en cuenta',
    notes: [
      'Suplemento parcela XL (10 x 5 m): +5 €/noche.',
      'Mascotas: gratis.',
      'Sin tasa turística adicional ni gastos de gestión.',
    ],
    cta: { title: 'Reserva sin pagar nada ahora', text: 'Pagas al llegar, con tarjeta o en efectivo.' },
  },

  /* ---------------- Ubicación ---------------- */
  ubicacion: {
    meta: {
      title: 'Cómo llegar: GPS 41.4196, 2.2215 | Barna Camper Park',
      description:
        'Área de autocaravanas en Sant Adrià de Besòs, a 3 min de la Ronda Litoral (B-10, salida 25) y a 400 m del metro L4 El Maresme|Fòrum. Coordenadas GPS y rutas.',
    },
    h1: 'Cómo llegar al parking de autocaravanas en Barcelona',
    intro: 'Estamos en la entrada este de Barcelona, junto al Parc del Fòrum, sin pasar por el centro.',
    map: {
      title: 'Mapa de la ubicación de Barna Camper Park',
      placeholder: 'Mapa: Carrer de la Platja 12, Sant Adrià de Besòs',
    },
    gpsH2: 'Coordenadas GPS',
    gpsLabel: 'Latitud, longitud',
    copy: 'Copiar coordenadas',
    copied: 'Copiado',
    copiedAnnounce: 'Coordenadas copiadas al portapapeles',
    copyError: 'No se pudo copiar. Selecciona el texto y cópialo.',
    addressH2: 'Dirección',
    nearbyH2: 'Qué hay cerca',
    accessH2: 'Información de acceso',
    access: [
      { label: 'Longitud máxima', value: '10 m' },
      { label: 'Altura máxima', value: '4 m' },
      { label: 'Entrada', value: '24/7 con QR o matrícula' },
      { label: 'Recepción', value: '9:00–13:00 y 16:00–20:00' },
    ],
    route: {
      h2: 'Desde la Ronda Litoral (B-10)',
      text: 'Toma la salida 25 (Sant Adrià / Fòrum), sigue hacia el puerto deportivo y gira a la derecha en Carrer de la Platja. La entrada está a 200 m, a la izquierda.',
    },
  },

  /* ---------------- FAQ ---------------- */
  faq: {
    meta: {
      title: 'Preguntas frecuentes | Barna Camper Park',
      description:
        'Llegada de noche, medidas máximas, toldos, transporte al centro, mascotas, electricidad, vaciado sin pernoctar, cancelaciones y seguridad en nuestra área de autocaravanas en Barcelona.',
    },
    h1: 'Preguntas frecuentes sobre el área de autocaravanas',
    intro: '¿No encuentras tu respuesta? Escríbenos por WhatsApp y te contestamos en minutos.',
    items: [
      {
        id: 'noche',
        q: '¿Puedo llegar de noche?',
        a: 'Sí, puedes llegar a cualquier hora, las 24 horas.',
        detail: 'La barrera se abre automáticamente con tu código QR o leyendo tu matrícula. Las calles están iluminadas toda la noche y tu número de parcela viene en el QR, así que no necesitas pasar por recepción.',
      },
      {
        id: 'medidas',
        q: '¿Cuál es la longitud y altura máxima del vehículo?',
        a: 'Admitimos vehículos de hasta 10 m de largo y 4 m de alto.',
        detail: 'Las parcelas estándar miden 8 x 4 m y las XL 10 x 5 m. Si tu vehículo mide más de 8 m, elige parcela XL al reservar (+5 €/noche). Las calles interiores tienen 8 m de ancho y hay zona de giro.',
      },
      {
        id: 'toldo',
        q: '¿Se pueden sacar toldos, mesas y sillas?',
        a: 'Sí, puedes sacar toldo, mesa y sillas dentro de tu parcela.',
        detail: 'Te pedimos que no ocupes la calle interior ni la parcela vecina. No se permiten barbacoas ni fuego abierto.',
      },
      {
        id: 'transporte',
        q: '¿Hay transporte público para ir al centro de Barcelona?',
        a: 'Sí, el metro L4 (El Maresme|Fòrum) está a 400 m, unos 5 minutos a pie.',
        detail: 'En unos 20 minutos llegas a la Sagrada Família y en 25 a la Barceloneta. También hay tranvía T4 y estaciones de Bicing cerca. En bici, la playa de la Barceloneta está a 15 minutos por el paseo marítimo.',
      },
      {
        id: 'mascotas',
        q: '¿Se admiten mascotas?',
        a: 'Sí, las mascotas son bienvenidas y no pagan.',
        detail: 'Deben ir con correa dentro del recinto. Tienes una zona vallada para perros y bolsas en la entrada.',
      },
      {
        id: 'electricidad',
        q: '¿Está incluida la electricidad?',
        a: 'Sí, la electricidad de 16A está incluida en la pernocta y el fin de semana.',
        detail: 'Cada parcela tiene una toma CEE azul. Trae tu cable con conector CEE; si no lo tienes, te prestamos un adaptador en recepción.',
      },
      {
        id: 'vaciado',
        q: '¿Puedo vaciar aguas sin pernoctar?',
        a: 'Sí, puedes usar solo la estación de servicio por 8 €.',
        detail: 'Incluye vaciado de aguas grises y negras, cassette WC y llenado de agua potable. Escríbenos por WhatsApp antes de venir y te enviamos un QR de acceso de 30 minutos.',
      },
      {
        id: 'cancelar',
        q: '¿Cómo cancelo o modifico mi reserva?',
        a: 'Puedes cancelar o cambiar tu reserva gratis hasta 24 horas antes de la llegada.',
        detail: 'Responde al email de confirmación o escríbenos por WhatsApp con tu matrícula. Como no cobramos por adelantado, no hay reembolsos que tramitar.',
      },
      {
        id: 'seguridad',
        q: '¿Es seguro dejar la autocaravana mientras visito la ciudad?',
        a: 'Sí, el área está vallada, con videovigilancia 24/7 y acceso solo para clientes con reserva.',
        detail: 'La barrera solo se abre con un QR o una matrícula registrada, las cámaras graban todo el perímetro y la entrada, y el recinto está iluminado toda la noche. Muchos clientes dejan el vehículo varios días mientras visitan Barcelona.',
      },
    ],
  },

  /* ---------------- Sobre nosotros ---------------- */
  about: {
    meta: {
      title: 'Quiénes somos | Barna Camper Park',
      description: 'Barna Camper Park es un área de autocaravanas familiar en Sant Adrià de Besòs, Barcelona. Seguridad, limpieza y trato directo.',
    },
    h1: 'Quiénes somos',
    lead: 'Somos Jordi, Anna y Marc, una familia de autocaravanistas de Sant Adrià.',
    story: [
      'Durante años viajamos por Europa en autocaravana y siempre nos encontrábamos lo mismo al llegar a una gran ciudad: dónde dejarla segura, dónde vaciar, cómo llegar al centro.',
      'En 2019 convertimos un antiguo solar industrial junto al Fòrum en el área que nos habría gustado encontrar: llana, vallada, vigilada y con el metro al lado.',
      'Seguimos aquí cada día. Si nos escribes por WhatsApp, te contesta uno de nosotros.',
    ],
    photo: {
      tag: 'Foto real: el equipo',
      alt: 'Jordi, Anna y Marc, la familia que gestiona Barna Camper Park, frente a la recepción del área',
    },
    valuesH2: 'Lo que nos importa',
    values: [
      { icon: 'shield', title: 'Seguridad', text: 'Valla, cámaras y acceso solo con reserva. Duermes tranquilo y te vas a la ciudad tranquilo.' },
      { icon: 'sparkles', title: 'Limpieza', text: 'Revisamos la estación de servicio tres veces al día y las parcelas en cada salida.' },
      { icon: 'handshake', title: 'Trato directo', text: 'Sin plataformas ni centralitas. Hablas con nosotros, en español, catalán, inglés o francés.' },
    ],
    contactH2: 'Contacto',
  },

  /* ---------------- Reservar ---------------- */
  booking: {
    meta: {
      title: 'Reserva tu plaza | Barna Camper Park',
      description: 'Solicita tu plaza en el área de autocaravanas de Barcelona en 3 pasos. Sin pago por adelantado. Te enviamos tu QR por email y WhatsApp.',
    },
    h1: 'Reserva tu plaza',
    intro: 'Tres pasos, sin pago ahora. Te confirmamos en menos de 2 horas.',
    progress: (n: number, total: number) => `Paso ${n} de ${total}`,
    steps: ['Estancia', 'Tus datos', 'Revisa y confirma'],
    fields: {
      arrival: 'Llegada',
      departure: 'Salida',
      vehicle: 'Tipo de vehículo',
      length: 'Longitud del vehículo',
      electricity: '¿Necesitas electricidad?',
      name: 'Nombre y apellidos',
      email: 'Email',
      phone: 'Teléfono / WhatsApp',
      plate: 'Matrícula',
      plateHint: 'La usamos para abrirte la barrera automáticamente.',
      people: 'Nº de personas',
      pet: '¿Viajas con mascota?',
      comments: 'Comentarios',
      commentsHint: 'Opcional. Hora aproximada de llegada, necesidades especiales…',
      privacy: 'He leído y acepto la',
      privacyLink: 'política de privacidad',
    },
    lengthOptions: [
      { value: 'hasta8', label: 'Hasta 8 m', hint: 'Parcela estándar 8 x 4 m' },
      { value: '8a10', label: '8–10 m', hint: 'Parcela XL 10 x 5 m, +5 €/noche' },
    ],
    yes: 'Sí',
    no: 'No',
    next: 'Continuar',
    back: 'Atrás',
    edit: 'Editar',
    submit: 'Enviar solicitud de reserva',
    sending: 'Enviando solicitud…',
    errors: {
      dates: 'La salida tiene que ser posterior a la llegada.',
      required: 'Este campo es obligatorio.',
      email: 'Revisa el email, parece incompleto.',
      privacy: 'Tienes que aceptar la política de privacidad.',
      fixFields: 'Revisa los campos marcados.',
    },
    summary: {
      h2: 'Resumen',
      nights: (n: number) => (n === 1 ? '1 noche' : `${n} noches`),
      pitch: 'Parcela',
      pitchStandard: 'Estándar 8 x 4 m',
      pitchXl: 'XL 10 x 5 m',
      base: 'Estancia',
      weekend: 'Tarifa fin de semana',
      xl: 'Suplemento XL',
      total: 'Total',
      electricityIncluded: 'Electricidad incluida',
      noElectricity: 'Sin electricidad (mismo precio)',
      petFree: 'Mascota: gratis',
      payLater: 'No pagas nada ahora. Pagas al llegar.',
      empty: 'Elige fechas para ver el precio.',
      stay: 'Estancia',
      you: 'Tus datos',
    },
    review: {
      h2: 'Revisa tu solicitud',
    },
    success: {
      title: 'Solicitud recibida',
      text: 'Te enviaremos tu código QR por email y WhatsApp.',
      detail: 'Normalmente respondemos en menos de 2 horas, entre 9:00 y 20:00.',
      again: 'Volver al inicio',
    },
    error: {
      title: 'No hemos podido enviar tu solicitud',
      text: 'Comprueba tu conexión e inténtalo de nuevo, o escríbenos por WhatsApp con tus fechas.',
      retry: 'Reintentar',
    },
    contactH2: '¿Prefieres hablar con nosotros?',
    /** Example traveller, used only to preview steps 2–3 on the canvas. */
    sample: {
      name: 'Claire Dubois',
      email: 'claire.dubois@example.fr',
      phone: '+33 6 12 34 56 78',
      plate: 'FR-482-KL',
      people: '2',
      comments: 'Llegaremos hacia las 22:00.',
    },
  },

  /* ---------------- Footer ---------------- */
  footer: {
    crawler: `Barna Camper Park es un área privada de autocaravanas en Sant Adrià de Besòs, Barcelona (${geoText}), con 44 parcelas, electricidad 16A, vaciado de aguas, acceso 24/7 y pernocta desde 32 €. Está a 3 minutos de la Ronda Litoral (B-10, salida 25), a 400 m del metro L4 El Maresme|Fòrum y a 5 minutos a pie del Parc del Fòrum.`,
    contactH2: 'Contacto',
    sitemapH2: 'Páginas',
    legalH2: 'Legal',
    legal: [
      { key: 'avisoLegal', label: 'Aviso legal' },
      { key: 'privacidad', label: 'Privacidad' },
      { key: 'cookies', label: 'Cookies' },
    ] as { key: PathKey; label: string }[],
    sitemap: [
      { key: 'home', label: 'Inicio' },
      { key: 'instalaciones', label: 'Instalaciones' },
      { key: 'tarifas', label: 'Tarifas' },
      { key: 'ubicacion', label: 'Ubicación' },
      { key: 'faq', label: 'Preguntas frecuentes' },
      { key: 'sobreNosotros', label: 'Sobre nosotros' },
      { key: 'reservar', label: 'Reservar' },
    ] as { key: PathKey; label: string }[],
    copyright: (year: number) => `© ${year} Barna Camper Park. Todos los derechos reservados.`,
  },

  /* ---------------- Legal ---------------- */
  legal: {
    avisoLegal: {
      meta: { title: 'Aviso legal | Barna Camper Park', description: 'Aviso legal de Barna Camper Park.' },
      h1: 'Aviso legal',
      updated: 'Última actualización: enero de 2025',
      sections: [
        { h2: 'Titular del sitio web', p: 'Barna Camper Park, S.L. (texto provisional). NIF B00000000. Domicilio: Carrer de la Platja 12, 08930 Sant Adrià de Besòs, Barcelona. Inscrita en el Registro Mercantil de Barcelona.' },
        { h2: 'Objeto', p: 'Este sitio web informa sobre el área de autocaravanas y permite enviar solicitudes de reserva. Texto provisional pendiente de revisión legal.' },
        { h2: 'Propiedad intelectual', p: 'Los textos, fotografías y logotipos de este sitio pertenecen a su titular. Texto provisional pendiente de revisión legal.' },
      ],
    },
    privacidad: {
      meta: { title: 'Política de privacidad | Barna Camper Park', description: 'Cómo tratamos tus datos personales en Barna Camper Park.' },
      h1: 'Política de privacidad',
      updated: 'Última actualización: enero de 2025',
      sections: [
        { h2: 'Qué datos recogemos', p: 'Nombre, email, teléfono, matrícula y datos de tu estancia, solo para gestionar tu reserva y abrirte la barrera. Texto provisional pendiente de revisión legal.' },
        { h2: 'Cuánto tiempo los guardamos', p: 'Durante tu estancia y el plazo legal obligatorio. Las imágenes de videovigilancia se borran a los 30 días. Texto provisional.' },
        { h2: 'Tus derechos', p: 'Puedes acceder, rectificar o suprimir tus datos escribiendo a hola@barnacamperpark.es. Texto provisional pendiente de revisión legal.' },
      ],
    },
    cookies: {
      meta: { title: 'Política de cookies | Barna Camper Park', description: 'Qué cookies usa el sitio web de Barna Camper Park.' },
      h1: 'Política de cookies',
      updated: 'Última actualización: enero de 2025',
      sections: [
        { h2: 'Cookies técnicas', p: 'Necesarias para que el formulario de reserva funcione. No requieren consentimiento. Texto provisional.' },
        { h2: 'Cookies de estadística', p: 'Medición anónima de visitas, solo si las aceptas en la barra inferior. Texto provisional pendiente de revisión legal.' },
        { h2: 'Cómo desactivarlas', p: 'Puedes borrarlas o bloquearlas desde la configuración de tu navegador. Texto provisional.' },
      ],
    },
  },

  /* ---------------- Structured data labels ---------------- */
  schema: {
    description:
      'Área privada y vigilada para autocaravanas, caravanas y campers en Barcelona con 44 parcelas niveladas, electricidad 16A, vaciado de aguas y acceso automático 24/7.',
    amenities: [
      'Electricidad 16A',
      'Agua potable',
      'Vaciado de aguas grises y negras',
      'Wi-Fi',
      'Videovigilancia 24/7',
      'Acceso automático QR / matrícula',
      'Se admiten mascotas',
      'Iluminación nocturna',
    ],
  },
}

export type Copy = typeof es

/** All built locales. Add `en`, `fr`, `de` here with the same shape. */
export const copy: Record<'es', Copy> = { es }

/** Active locale copy. */
export const t = copy[brand.defaultLocale]

/** CSS variables that Tailwind's theme reads (see the prototype's index.css). */
export const cssVars = {
  '--brand-navy': colors.navy,
  '--brand-navy-hover': colors.navyHover,
  '--brand-green': colors.green,
  '--brand-green-soft': colors.greenSoft,
  '--brand-amber': colors.amber,
  '--brand-amber-hover': colors.amberHover,
  '--brand-amber-soft': colors.amberSoft,
  '--brand-paper': colors.paper,
  '--brand-surface': colors.surface,
  '--brand-ink': colors.ink,
  '--brand-line': colors.line,
  '--brand-danger': colors.danger,
  '--brand-danger-soft': colors.dangerSoft,
} as Record<string, string>
