export interface UserSeed {
  email: string;
  first_name: string;
  last_name: string;
  whatsapp: string;
  birth_date: string;
  role: string;
  locationName: string;
}

export const usersData: UserSeed[] = [
  // Partido de la Costa
  {
    email: "juan.perez@example.com",
    first_name: "Juan",
    last_name: "Pérez",
    whatsapp: "+5492257000001",
    birth_date: "1990-05-10",
    role: "user",
    locationName: "San Clemente del Tuyú",
  },
  {
    email: "maria.gomez@example.com",
    first_name: "María",
    last_name: "Gómez",
    whatsapp: "+5492257000002",
    birth_date: "1988-03-22",
    role: "user",
    locationName: "San Clemente del Tuyú",
  },
  {
    email: "lucia.fernandez@example.com",
    first_name: "Lucía",
    last_name: "Fernández",
    whatsapp: "+5492257000003",
    birth_date: "1995-11-02",
    role: "user",
    locationName: "Santa Teresita",
  },
  {
    email: "carlos.medina@example.com",
    first_name: "Carlos",
    last_name: "Medina",
    whatsapp: "+5492257000004",
    birth_date: "1985-07-18",
    role: "user",
    locationName: "Mar de Ajó",
  },
  {
    email: "valentina.suarez@example.com",
    first_name: "Valentina",
    last_name: "Suárez",
    whatsapp: "+5492257000005",
    birth_date: "1998-01-30",
    role: "user",
    locationName: "San Bernardo del Tuyú",
  },
  {
    email: "diego.rojas@example.com",
    first_name: "Diego",
    last_name: "Rojas",
    whatsapp: "+5492257000006",
    birth_date: "1983-09-14",
    role: "user",
    locationName: "Santa Teresita",
  },
  // Mar del Plata y alrededores
  {
    email: "camila.acosta@example.com",
    first_name: "Camila",
    last_name: "Acosta",
    whatsapp: "+5492235000001",
    birth_date: "1992-04-05",
    role: "user",
    locationName: "Mar del Plata",
  },
  {
    email: "martin.ibanez@example.com",
    first_name: "Martín",
    last_name: "Ibáñez",
    whatsapp: "+5492235000002",
    birth_date: "1987-12-19",
    role: "user",
    locationName: "Mar del Plata",
  },
  {
    email: "sofia.herrera@example.com",
    first_name: "Sofía",
    last_name: "Herrera",
    whatsapp: "+5492235000003",
    birth_date: "1996-06-27",
    role: "user",
    locationName: "Batán",
  },
  {
    email: "nicolas.paz@example.com",
    first_name: "Nicolás",
    last_name: "Paz",
    whatsapp: "+5492235000004",
    birth_date: "1984-02-11",
    role: "user",
    locationName: "Santa Clara del Mar",
  },
  {
    email: "agustina.luna@example.com",
    first_name: "Agustina",
    last_name: "Luna",
    whatsapp: "+5492235000005",
    birth_date: "1999-08-23",
    role: "user",
    locationName: "Miramar",
  },
  {
    email: "federico.castro@example.com",
    first_name: "Federico",
    last_name: "Castro",
    whatsapp: "+5492235000006",
    birth_date: "1986-10-07",
    role: "user",
    locationName: "Sierra de los Padres",
  },
  {
    email: "florencia.molina@example.com",
    first_name: "Florencia",
    last_name: "Molina",
    whatsapp: "+5492235000007",
    birth_date: "1994-03-15",
    role: "user",
    locationName: "La Caleta",
  },
  {
    email: "tomas.ferreyra@example.com",
    first_name: "Tomás",
    last_name: "Ferreyra",
    whatsapp: "+5492235000008",
    birth_date: "1991-07-29",
    role: "user",
    locationName: "Mar de Cobo",
  },
];

export interface ProviderProfileSeed {
  userEmail: string;
  description: string;
}

export const providerProfilesData: ProviderProfileSeed[] = [
  {
    userEmail: "maria.gomez@example.com",
    description: "Diseñadora web freelance con 5 años de experiencia.",
  },
  {
    userEmail: "carlos.medina@example.com",
    description: "Plomero matriculado, atiendo urgencias e instalaciones.",
  },
  {
    userEmail: "diego.rojas@example.com",
    description: "Electricista con más de 10 años en la zona.",
  },
  {
    userEmail: "martin.ibanez@example.com",
    description: "Gasista matriculado, instalaciones y revisiones de rutina.",
  },
  {
    userEmail: "nicolas.paz@example.com",
    description: "Mantenimiento de parques y jardines, poda y riego.",
  },
  {
    userEmail: "federico.castro@example.com",
    description: "Limpieza de hogares y espacios post-obra.",
  },
];
