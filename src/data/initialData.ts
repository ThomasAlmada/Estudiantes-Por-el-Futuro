import { 
  User, 
  ProvinceDistrict, 
  Secretariat, 
  NewsArticle, 
  AttendanceSession,
  Motion,
  ProjectLaw,
  Statute,
  SchoolAffiliation,
  Sanction,
  NationalSeat,
  AdvisoryNotice
} from '../types';

export const INITIAL_USERS: User[] = [
  {
    dni: "49993070",
    nombre: "Almada Eduardo Thomas",
    email: "almadathomas10@gmail.com",
    rol: "admin",
    provinciaId: "buenos_aires",
    aprobado: true,
    telefono: "+54 9 11 5555-8888",
    centroEstudiantes: "E.E.S. Nº 1 'Manuel Belgrano'",
    fechaRegistro: "2026-05-20T12:00:00Z",
    password: "admin" // Easy professional password
  }
];

export const INITIAL_PROVINCES: ProvinceDistrict[] = [
  { id: "buenos_aires", nombre: "Buenos Aires", codigo: "BA", numeroDistrito: 1, centrosActivos: 0, estudiantesRegistrados: 0, delegadoPrincipal: "49993070" },
  { id: "caba", nombre: "Ciudad Autónoma de Buenos Aires (CABA)", codigo: "CABA", numeroDistrito: 2, centrosActivos: 0, estudiantesRegistrados: 0 },
  { id: "catamarca", nombre: "Catamarca", codigo: "CT", numeroDistrito: 3, centrosActivos: 0, estudiantesRegistrados: 0 },
  { id: "chaco", nombre: "Chaco", codigo: "CC", numeroDistrito: 4, centrosActivos: 0, estudiantesRegistrados: 0 },
  { id: "chubut", nombre: "Chubut", codigo: "CH", numeroDistrito: 5, centrosActivos: 0, estudiantesRegistrados: 0 },
  { id: "cordoba", nombre: "Córdoba", codigo: "CB", numeroDistrito: 6, centrosActivos: 0, estudiantesRegistrados: 0 },
  { id: "corrientes", nombre: "Corrientes", codigo: "CR", numeroDistrito: 7, centrosActivos: 0, estudiantesRegistrados: 0 },
  { id: "entre_rios", nombre: "Entre Ríos", codigo: "ER", numeroDistrito: 8, centrosActivos: 0, estudiantesRegistrados: 0 },
  { id: "formosa", nombre: "Formosa", codigo: "FO", numeroDistrito: 9, centrosActivos: 0, estudiantesRegistrados: 0 },
  { id: "jujuy", nombre: "Jujuy", codigo: "JY", numeroDistrito: 10, centrosActivos: 0, estudiantesRegistrados: 0 },
  { id: "la_pampa", nombre: "La Pampa", codigo: "LP", numeroDistrito: 11, centrosActivos: 0, estudiantesRegistrados: 0 },
  { id: "la_rioja", nombre: "La Rioja", codigo: "LR", numeroDistrito: 12, centrosActivos: 0, estudiantesRegistrados: 0 },
  { id: "mendoza", nombre: "Mendoza", codigo: "MZ", numeroDistrito: 13, centrosActivos: 0, estudiantesRegistrados: 0 },
  { id: "misiones", nombre: "Misiones", codigo: "MN", numeroDistrito: 14, centrosActivos: 0, estudiantesRegistrados: 0 },
  { id: "neuquen", nombre: "Neuquén", codigo: "NQ", numeroDistrito: 15, centrosActivos: 0, estudiantesRegistrados: 0 },
  { id: "rio_negro", nombre: "Río Negro", codigo: "RN", numeroDistrito: 16, centrosActivos: 0, estudiantesRegistrados: 0 },
  { id: "salta", nombre: "Salta", codigo: "SA", numeroDistrito: 17, centrosActivos: 0, estudiantesRegistrados: 0 },
  { id: "san_juan", nombre: "San Juan", codigo: "SJ", numeroDistrito: 18, centrosActivos: 0, estudiantesRegistrados: 0 },
  { id: "san_luis", nombre: "San Luis", codigo: "SL", numeroDistrito: 19, centrosActivos: 0, estudiantesRegistrados: 0 },
  { id: "santa_cruz", nombre: "Santa Cruz", codigo: "SC", numeroDistrito: 20, centrosActivos: 0, estudiantesRegistrados: 0 },
  { id: "santa_fe", nombre: "Santa Fe", codigo: "SF", numeroDistrito: 21, centrosActivos: 0, estudiantesRegistrados: 0 },
  { id: "santiago_del_estero", nombre: "Santiago del Estero", codigo: "SE", numeroDistrito: 22, centrosActivos: 0, estudiantesRegistrados: 0 },
  { id: "tierra_del_fuego", nombre: "Tierra del Fuego", codigo: "TF", numeroDistrito: 23, centrosActivos: 0, estudiantesRegistrados: 0 },
  { id: "tucuman", nombre: "Tucumán", codigo: "TM", numeroDistrito: 24, centrosActivos: 0, estudiantesRegistrados: 0 }
];

export const INITIAL_SECRETARIATS: Secretariat[] = [
  {
    id: "general",
    nombre: "Presidencia e Integración General",
    descripcion: "La máxima conducción federal encargada de articular la red epef.arg en el territorio nacional, convocar debates sobre mociones ruidosas públicas y formalizar reclamos gremiales estudiantiles.",
    icono: "Shield",
    responsableDni: "49993070", // Almada Eduardo Thomas
    proyectosActivos: [
      "Bases Federales para Estatuto de epef.arg",
      "Pliego Unificado de Mociones Escolares 2026"
    ],
    tareas: [
      { id: "tg-1", titulo: "Redactar primer estatuto general de epef.arg", completada: true, responsable: "Almada Eduardo Thomas" },
      { id: "tg-2", titulo: "Homologar solicitudes de afiliación de colegios secundarios", completada: false, responsable: "Almada Eduardo Thomas" }
    ],
    propuesta: "Construir una red estudiantil inquebrantable, combatiendo la pasividad legislativa en las aulas y abogando por la participación democrática real y el presentismo auditado."
  },
  {
    id: "finanzas",
    nombre: "Secretaría de Finanzas Estudiantiles",
    descripcion: "Supervisación directa de la tesorería de epef.arg, compra de materiales y traslados para asambleas de distritos federales.",
    icono: "BadgeDollarSign",
    responsableDni: "49993070", // Thomas takes care since he is the sole admin
    proyectosActivos: [
      "Fondo Abierto Solidario"
    ],
    tareas: [
      { id: "tf-1", titulo: "Rendir balance de apertura con saldo 0", completada: true, responsable: "Almada Eduardo Thomas" }
    ],
    propuesta: "Administrar recursos con transparencia para eliminar el desvío de partidas destinadas a escuelas técnicas.",
    presupuesto: {
      total: 100000,
      gastado: 0,
      movimientos: []
    }
  },
  {
    id: "prensa",
    nombre: "Secretaría de Prensa Estudiantil",
    descripcion: "Llevar la voz de epef.arg a todo el territorio nacional, emitir comunicados y publicar avisos de urgencia frente a arbitrariedades escolares.",
    icono: "Megaphone",
    responsableDni: "49993070",
    proyectosActivos: [
      "Boletín Digital epef.arg"
    ],
    tareas: [
      { id: "tp-1", titulo: "Lanzamiento de plataforma epef.arg oficial", completada: true, responsable: "Almada Eduardo Thomas" }
    ],
    propuesta: "Difundir mociones, proyectos debatidos y comunicados críticos con rigurosidad profesional."
  }
];

export const INITIAL_NEWS: NewsArticle[] = [
  {
    id: "n-1",
    titulo: "Lanzamiento Oficial de la Plataforma de Defensa epef.arg",
    copete: "Bajo la dirección general de Thomas Almada, se pone en marcha la red unificada de estudiantes por el futuro.",
    contenido: "Hoy se ha oficializado el portal nacional 'epef.arg' (Estudiantes por el Futuro Argentina). Su meta principal es la descentralización de las decisiones escolares y la unificación de los pliegos de reclamos estudiantiles.\n\nEn este plenario inaugural, se detalló la incorporación del mapa interactivo por distritos y un sistema inviolable de asistencia que permite auditar el presentismo de las asambleas nacionales para evitar el fraude representativo. Thomas Almada declaró: 'Iniciamos esta red federal con un padrón limpio y transparente, donde cada banca representará la voz de estudiantes organizados y no de punteros'.",
    categoria: "Institucional",
    fecha: "2026-05-20",
    autor: "Almada Eduardo Thomas",
    imagenUrl: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&auto=format&fit=crop&q=60",
    visitas: 1,
    likes: 0,
    destacada: true
  }
];

export const INITIAL_ATTENDANCE: AttendanceSession[] = [
  {
    id: "session-1",
    titulo: "Sesión Constitutiva de la Asamblea epef.arg 2026",
    fecha: "2026-05-20",
    descripcion: "Inauguración de la mesa representativa nacional y homologación del sistema de mociones extraordinarias.",
    estado: "abierta",
    creadorDni: "49993070",
    registros: {
      "49993070": { dni: "49993070", nombre: "Almada Eduardo Thomas", provinciaId: "buenos_aires", rol: "admin", presente: true, timestamp: "2026-05-20T12:00:00Z" }
    }
  }
];

// Estatutos Base para epef.arg
export const INITIAL_STATUTES: Statute[] = [
  {
    id: "stat-1",
    capitulo: "Capítulo I: De la Denominación y Metas",
    articulo: "Art. 1",
    titulo: "Denominación Oficial",
    contenido: "La organización adopta como nombre irrevocable 'Red Nacional Estudiantes por el Futuro - epef.arg.'. Consiste en una fuerza estudiantil democrática, de carácter federal e independiente de directivos escolares."
  },
  {
    id: "stat-2",
    capitulo: "Capítulo I: De la Denominación y Metas",
    articulo: "Art. 2",
    titulo: "Misión Nacional del Futuro",
    contenido: "Librar una lucha activa por becas dignas, contra las sanciones injustas, exigiendo presupuestos escolares transparentes y el boleto universal estudiantil sin trabas burocráticas."
  },
  {
    id: "stat-3",
    capitulo: "Capítulo II: De la Representación y Bancas",
    articulo: "Art. 3",
    titulo: "Distribución de Bancas Federales",
    contenido: "Se establece una estructura federal compuesta por 24 bancas de representación representativas de todas las provincias argentinas. Ninguna banca podrá ser usurpada sin elecciones correspondientes o delegación aprobada por el admin."
  },
  {
    id: "stat-4",
    capitulo: "Capítulo III: De las Mociones y Leyes Internas",
    articulo: "Art. 4",
    titulo: "Tipos de Mociones",
    contenido: "Se definen mociones de carácter político, ordinario, de urgencia parlamentaria o presupuestario. Requieren mayoría absoluta (más del 50%) de los delegados habilitados en la plataforma."
  }
];

// Bancas
export const INITIAL_SEATS: NationalSeat[] = (() => {
  const seatsList: NationalSeat[] = [];
  const provincesList = [
    { id: "buenos_aires", cod: "BA" },
    { id: "caba", cod: "CABA" },
    { id: "catamarca", cod: "CT" },
    { id: "chaco", cod: "CC" },
    { id: "chubut", cod: "CH" },
    { id: "cordoba", cod: "CB" },
    { id: "corrientes", cod: "CR" },
    { id: "entre_rios", cod: "ER" },
    { id: "formosa", cod: "FO" },
    { id: "jujuy", cod: "JY" },
    { id: "la_pampa", cod: "LP" },
    { id: "la_rioja", cod: "LR" },
    { id: "mendoza", cod: "MZ" },
    { id: "misiones", cod: "MN" },
    { id: "neuquen", cod: "NQ" },
    { id: "rio_negro", cod: "RN" },
    { id: "salta", cod: "SA" },
    { id: "san_juan", cod: "SJ" },
    { id: "san_luis", cod: "SL" },
    { id: "santa_cruz", cod: "SC" },
    { id: "santa_fe", cod: "SF" },
    { id: "santiago_del_estero", cod: "SE" },
    { id: "tierra_del_fuego", cod: "TF" },
    { id: "tucuman", cod: "TM" }
  ];
  
  let num = 1;
  provincesList.forEach((prov) => {
    // 7 seats for each province = 168 total seats!
    for (let i = 1; i <= 7; i++) {
      const isThomas = prov.id === "buenos_aires" && i === 1;
      seatsList.push({
        id: `seat-${prov.id}-${i}`,
        numeroBanca: num++,
        provinciaId: prov.id,
        bloque: isThomas ? "EPEF" : "Sin Bloque",
        ocupanteDni: isThomas ? "49993070" : undefined,
        ocupanteNombre: isThomas ? "Almada Eduardo Thomas" : undefined,
        estado: isThomas ? "ocupada" : "vacia"
      });
    }
  });
  return seatsList;
})();
