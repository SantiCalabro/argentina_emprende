export interface LocationSeed {
  name: string;
  province: string;
}

export interface CommunitySeed {
  name: string;
  slug: string;
  is_active: boolean;
  locations: LocationSeed[];
}

export const categoriesData = [
  { name: "Plomería", slug: "plomeria" },
  { name: "Electricidad", slug: "electricidad" },
  { name: "Gasista", slug: "gasista" },
  { name: "Diseño Web", slug: "diseno-web" },
  { name: "Jardinería", slug: "jardineria" },
  { name: "Limpieza del hogar", slug: "limpieza-del-hogar" },
  {
    name: "Reparación de electrodomésticos",
    slug: "reparacion-electrodomesticos",
  },
  { name: "Clases particulares", slug: "clases-particulares" },
];

export const communitiesData: CommunitySeed[] = [
  {
    name: "Partido de la Costa",
    slug: "partido-de-la-costa",
    is_active: true,
    locations: [
      { name: "San Clemente del Tuyú", province: "Buenos Aires" },
      { name: "Santa Teresita", province: "Buenos Aires" },
      { name: "Mar de Ajó", province: "Buenos Aires" },
      { name: "San Bernardo del Tuyú", province: "Buenos Aires" },
    ],
  },
  {
    name: "Mar del Plata y alrededores",
    slug: "mar-del-plata-y-alrededores",
    is_active: true,
    locations: [
      { name: "Mar del Plata", province: "Buenos Aires" },
      { name: "Batán", province: "Buenos Aires" },
      { name: "Santa Clara del Mar", province: "Buenos Aires" },
      { name: "Miramar", province: "Buenos Aires" },
      { name: "Sierra de los Padres", province: "Buenos Aires" },
      { name: "La Caleta", province: "Buenos Aires" },
      { name: "Mar de Cobo", province: "Buenos Aires" },
    ],
  },
];
