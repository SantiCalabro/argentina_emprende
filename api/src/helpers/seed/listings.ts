export interface JobSeed {
  posterEmail: string;
  categorySlug: string;
  locationName: string;
  title: string;
  description: string;
  deadline: string | null;
}

export const jobsData: JobSeed[] = [
  {
    posterEmail: "juan.perez@example.com",
    categorySlug: "plomeria",
    locationName: "San Clemente del Tuyú",
    title: "Pérdida de agua en la cocina",
    description: "Pérdida en la cañería de la cocina, es urgente.",
    deadline: null,
  },
  {
    posterEmail: "juan.perez@example.com",
    categorySlug: "electricidad",
    locationName: "San Clemente del Tuyú",
    title: "Cortocircuito en el tablero",
    description: "Salta la térmica cada vez que prendo el aire.",
    deadline: null,
  },
  {
    posterEmail: "camila.acosta@example.com",
    categorySlug: "electricidad",
    locationName: "Mar del Plata",
    title: "Instalar tomas nuevas en el living",
    description: "Necesito agregar tres tomas en la pared del living.",
    deadline: null,
  },
  {
    posterEmail: "camila.acosta@example.com",
    categorySlug: "diseno-web",
    locationName: "Mar del Plata",
    title: "Landing page para mi local",
    description: "Quiero una página simple para mostrar mis productos.",
    deadline: null,
  },
  {
    posterEmail: "sofia.herrera@example.com",
    categorySlug: "jardineria",
    locationName: "Batán",
    title: "Mantenimiento de jardín mensual",
    description: "Busco alguien que corte el pasto y pode una vez al mes.",
    deadline: null,
  },
  {
    posterEmail: "agustina.luna@example.com",
    categorySlug: "gasista",
    locationName: "Miramar",
    title: "Revisión de instalación de gas",
    description: "Mudanza reciente, quiero certificar la instalación.",
    deadline: "2026-12-20",
  },
  {
    posterEmail: "florencia.molina@example.com",
    categorySlug: "limpieza-del-hogar",
    locationName: "La Caleta",
    title: "Limpieza profunda antes de temporada",
    description: "Casa de verano, necesita limpieza a fondo.",
    deadline: "2026-12-15",
  },
  {
    posterEmail: "tomas.ferreyra@example.com",
    categorySlug: "reparacion-electrodomesticos",
    locationName: "Mar de Cobo",
    title: "Heladera no enfría",
    description: "Empezó a hacer ruido y ya no enfría bien.",
    deadline: null,
  },
  {
    posterEmail: "valentina.suarez@example.com",
    categorySlug: "clases-particulares",
    locationName: "San Bernardo del Tuyú",
    title: "Clases de apoyo de matemática",
    description: "Para mi hijo de 14 años, nivel secundario.",
    deadline: null,
  },
];

export interface ServiceSeed {
  providerEmail: string;
  categorySlug: string;
  locationNames: string[];
  title: string;
  description: string;
  price_from: number;
}

export const servicesData: ServiceSeed[] = [
  {
    providerEmail: "maria.gomez@example.com",
    categorySlug: "diseno-web",
    locationNames: ["San Clemente del Tuyú", "Santa Teresita"],
    title: "Diseño de sitios web a medida",
    description: "Sitios responsivos para emprendimientos locales.",
    price_from: 50000,
  },
  {
    providerEmail: "carlos.medina@example.com",
    categorySlug: "plomeria",
    locationNames: ["Mar de Ajó", "San Clemente del Tuyú", "Santa Teresita"],
    title: "Plomería residencial y urgencias",
    description: "Reparaciones, instalaciones y guardias de urgencia.",
    price_from: 15000,
  },
  {
    providerEmail: "diego.rojas@example.com",
    categorySlug: "electricidad",
    locationNames: ["Santa Teresita", "San Bernardo del Tuyú"],
    title: "Instalaciones y reparaciones eléctricas",
    description: "Tableros, tomas, iluminación y certificaciones.",
    price_from: 18000,
  },
  {
    providerEmail: "martin.ibanez@example.com",
    categorySlug: "gasista",
    locationNames: ["Mar del Plata", "Batán"],
    title: "Gasista matriculado",
    description: "Instalaciones y revisiones con certificado.",
    price_from: 20000,
  },
  {
    providerEmail: "nicolas.paz@example.com",
    categorySlug: "jardineria",
    locationNames: [
      "Santa Clara del Mar",
      "Mar del Plata",
      "Sierra de los Padres",
    ],
    title: "Mantenimiento de parques y jardines",
    description: "Poda, riego y diseño de espacios verdes.",
    price_from: 12000,
  },
  {
    providerEmail: "federico.castro@example.com",
    categorySlug: "limpieza-del-hogar",
    locationNames: ["Sierra de los Padres", "La Caleta"],
    title: "Limpieza integral de hogares",
    description: "Limpieza profunda, mudanzas y post-obra.",
    price_from: 10000,
  },
];

export interface PortfolioSeed {
  ownerEmail: string;
  title: string;
  description: string;
}

export const portfoliosData: PortfolioSeed[] = [
  {
    ownerEmail: "maria.gomez@example.com",
    title: "Rediseño de e-commerce",
    description: "Rediseño completo de tienda online para un cliente local.",
  },
  {
    ownerEmail: "carlos.medina@example.com",
    title: "Instalación de agua caliente central",
    description:
      "Cambio completo de termotanque y cañerías en una casa de dos plantas.",
  },
  {
    ownerEmail: "diego.rojas@example.com",
    title: "Tablero eléctrico completo",
    description:
      "Renovación de tablero y puesta a tierra en vivienda familiar.",
  },
  {
    ownerEmail: "martin.ibanez@example.com",
    title: "Instalación de gas en dúplex",
    description:
      "Instalación completa de gas natural en una vivienda de dos plantas.",
  },
  {
    ownerEmail: "nicolas.paz@example.com",
    title: "Diseño de jardín costero",
    description:
      "Diseño y plantación de un jardín resistente al viento y la sal.",
  },
  {
    ownerEmail: "federico.castro@example.com",
    title: "Limpieza integral post-obra",
    description:
      "Limpieza completa de una casa recién construida antes de la entrega.",
  },
];

export interface ApplicationSeed {
  jobTitle: string;
  applicantEmail: string;
  cover_letter: string;
}

export const applicationsData: ApplicationSeed[] = [
  {
    jobTitle: "Pérdida de agua en la cocina",
    applicantEmail: "lucia.fernandez@example.com",
    cover_letter: "Tengo experiencia en plomería residencial.",
  },
  {
    jobTitle: "Cortocircuito en el tablero",
    applicantEmail: "diego.rojas@example.com",
    cover_letter: "Puedo pasar hoy mismo a revisarlo.",
  },
  {
    jobTitle: "Instalar tomas nuevas en el living",
    applicantEmail: "martin.ibanez@example.com",
    cover_letter: "Trabajo con instalaciones eléctricas hace años.",
  },
  {
    jobTitle: "Landing page para mi local",
    applicantEmail: "maria.gomez@example.com",
    cover_letter: "Hago sitios web a medida, te puedo mostrar ejemplos.",
  },
  {
    jobTitle: "Mantenimiento de jardín mensual",
    applicantEmail: "nicolas.paz@example.com",
    cover_letter: "Hago mantenimiento mensual en la zona.",
  },
  {
    jobTitle: "Revisión de instalación de gas",
    applicantEmail: "martin.ibanez@example.com",
    cover_letter: "Soy gasista matriculado, puedo certificarla.",
  },
  {
    jobTitle: "Limpieza profunda antes de temporada",
    applicantEmail: "federico.castro@example.com",
    cover_letter: "Hago limpieza integral, puedo coordinar la fecha.",
  },
  {
    jobTitle: "Heladera no enfría",
    applicantEmail: "sofia.herrera@example.com",
    cover_letter: "Reparo electrodomésticos hace varios años.",
  },
  {
    jobTitle: "Clases de apoyo de matemática",
    applicantEmail: "lucia.fernandez@example.com",
    cover_letter: "Soy estudiante de ingeniería, doy clases hace dos años.",
  },
];

export interface ReviewSeed {
  serviceTitle: string;
  authorEmail: string;
  title: string;
  comment: string;
  rating: number;
}

export const reviewsData: ReviewSeed[] = [
  {
    serviceTitle: "Diseño de sitios web a medida",
    authorEmail: "lucia.fernandez@example.com",
    title: "Excelente trabajo",
    comment: "María entendió exactamente lo que necesitaba.",
    rating: 5,
  },
  {
    serviceTitle: "Plomería residencial y urgencias",
    authorEmail: "juan.perez@example.com",
    title: "Rápido y prolijo",
    comment: "Vino el mismo día y solucionó todo.",
    rating: 5,
  },
  {
    serviceTitle: "Instalaciones y reparaciones eléctricas",
    authorEmail: "valentina.suarez@example.com",
    title: "Muy recomendable",
    comment: "Explica todo antes de hacerlo, da confianza.",
    rating: 4,
  },
  {
    serviceTitle: "Gasista matriculado",
    authorEmail: "camila.acosta@example.com",
    title: "Buena atención",
    comment: "Cumplió con el horario acordado.",
    rating: 4,
  },
  {
    serviceTitle: "Mantenimiento de parques y jardines",
    authorEmail: "sofia.herrera@example.com",
    title: "Quedó impecable",
    comment: "El jardín nunca estuvo tan prolijo.",
    rating: 5,
  },
  {
    serviceTitle: "Limpieza integral de hogares",
    authorEmail: "florencia.molina@example.com",
    title: "Muy buen servicio",
    comment: "Dejó la casa impecable antes de la temporada.",
    rating: 5,
  },
];

export interface FavoriteJobSeed {
  userEmail: string;
  jobTitle: string;
}

export const favoriteJobsData: FavoriteJobSeed[] = [
  {
    userEmail: "lucia.fernandez@example.com",
    jobTitle: "Pérdida de agua en la cocina",
  },
  {
    userEmail: "diego.rojas@example.com",
    jobTitle: "Cortocircuito en el tablero",
  },
  {
    userEmail: "martin.ibanez@example.com",
    jobTitle: "Instalar tomas nuevas en el living",
  },
  {
    userEmail: "sofia.herrera@example.com",
    jobTitle: "Mantenimiento de jardín mensual",
  },
];

export interface FavoriteServiceSeed {
  userEmail: string;
  serviceTitle: string;
}

export const favoriteServicesData: FavoriteServiceSeed[] = [
  {
    userEmail: "lucia.fernandez@example.com",
    serviceTitle: "Diseño de sitios web a medida",
  },
  {
    userEmail: "juan.perez@example.com",
    serviceTitle: "Plomería residencial y urgencias",
  },
  {
    userEmail: "camila.acosta@example.com",
    serviceTitle: "Gasista matriculado",
  },
  {
    userEmail: "florencia.molina@example.com",
    serviceTitle: "Limpieza integral de hogares",
  },
];

export interface JobImageSeed {
  jobTitle: string;
  url: string;
  position: number;
}

export const jobImagesData: JobImageSeed[] = [
  {
    jobTitle: "Pérdida de agua en la cocina",
    url: "https://picsum.photos/seed/job-1/600/400",
    position: 1,
  },
  {
    jobTitle: "Cortocircuito en el tablero",
    url: "https://picsum.photos/seed/job-2/600/400",
    position: 1,
  },
  {
    jobTitle: "Heladera no enfría",
    url: "https://picsum.photos/seed/job-3/600/400",
    position: 1,
  },
];

export interface PortfolioImageSeed {
  portfolioTitle: string;
  url: string;
  position: number;
}

export const portfolioImagesData: PortfolioImageSeed[] = [
  {
    portfolioTitle: "Rediseño de e-commerce",
    url: "https://picsum.photos/seed/portfolio-1/600/400",
    position: 1,
  },
  {
    portfolioTitle: "Tablero eléctrico completo",
    url: "https://picsum.photos/seed/portfolio-2/600/400",
    position: 1,
  },
  {
    portfolioTitle: "Diseño de jardín costero",
    url: "https://picsum.photos/seed/portfolio-3/600/400",
    position: 1,
  },
];

export interface ServicePortfolioSeed {
  serviceTitle: string;
  portfolioTitle: string;
}

export const servicePortfolioData: ServicePortfolioSeed[] = [
  {
    serviceTitle: "Diseño de sitios web a medida",
    portfolioTitle: "Rediseño de e-commerce",
  },
  {
    serviceTitle: "Plomería residencial y urgencias",
    portfolioTitle: "Instalación de agua caliente central",
  },
  {
    serviceTitle: "Instalaciones y reparaciones eléctricas",
    portfolioTitle: "Tablero eléctrico completo",
  },
  {
    serviceTitle: "Gasista matriculado",
    portfolioTitle: "Instalación de gas en dúplex",
  },
  {
    serviceTitle: "Mantenimiento de parques y jardines",
    portfolioTitle: "Diseño de jardín costero",
  },
  {
    serviceTitle: "Limpieza integral de hogares",
    portfolioTitle: "Limpieza integral post-obra",
  },
];
