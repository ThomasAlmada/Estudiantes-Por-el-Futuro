export type UserRole = 'admin' | 'delegado' | 'estudiante';

export interface User {
  dni: string;
  nombre: string;
  email: string;
  rol: UserRole;
  provinciaId: string; // ID of province/district
  aprobado: boolean;
  telefono?: string;
  centroEstudiantes?: string; // Name of their school's student center
  fechaRegistro: string;
  password?: string; // Users need a password to login now!
  cargo?: string; // Federated specific role/cargo (60+ available roles)
  votoHabilitado?: boolean; // Admin/President can enable/suspend voting rights
  avatarUrl?: string; // Profile picture URL or selected design identifier
}

export interface ProvinceDistrict {
  id: string; // e.g., 'buenos_aires', 'cordoba'
  nombre: string;
  codigo: string; // e.g., 'BA', 'CB'
  numeroDistrito: number; // District number/index for national identification
  centrosActivos: number; // Number of registered student centers in this province
  estudiantesRegistrados: number; // Statistics
  delegadoPrincipal?: string; // DNI of the main regional delegate
  coordenadasSvg?: string; // Optional path coordinate for rendering or layout positioning
}

export interface AttendanceRecord {
  dni: string;
  nombre: string;
  provinciaId: string;
  rol: UserRole;
  presente: boolean;
  timestamp?: string;
}

export interface AttendanceSession {
  id: string;
  titulo: string;
  fecha: string;
  descripcion: string;
  estado: 'abierta' | 'cerrada';
  creadorDni: string;
  registros: { [dni: string]: AttendanceRecord }; // map of DNI -> AttendanceRecord
}

export type SecretariatId = 'general' | 'finanzas' | 'prensa' | 'cultura' | 'genero' | 'ambiente' | 'derechos_humanos';

export interface SecretariatTask {
  id: string;
  titulo: string;
  completada: boolean;
  responsable: string;
}

export interface FinancialMovement {
  id: string;
  descripcion: string;
  monto: number;
  tipo: 'ingreso' | 'egreso';
  fecha: string;
}

export interface Secretariat {
  id: string;
  nombre: string;
  descripcion: string;
  icono: string; // Lucide icon name
  responsableDni: string;
  proyectosActivos: string[];
  tareas: SecretariatTask[];
  propuesta: string;
  presupuesto?: {
    total: number;
    gastado: number;
    movimientos: FinancialMovement[];
  };
}

export interface NewsArticle {
  id: string;
  titulo: string;
  copete: string; // short summary
  contenido: string;
  categoria: 'Nacional' | 'Provincial' | 'Becas' | 'Cultura' | 'Institucional';
  fecha: string;
  autor: string;
  imagenUrl: string;
  visitas: number;
  likes: number;
  destacada: boolean;
}

// ---------------- NEW EPEF TECHNICAL SPECIFICATION TYPES ---------------- //

export interface Motion {
  id: string;
  titulo: string;
  descripcion: string;
  tipo: 'politica' | 'procedimiento' | 'urgencia' | 'presupuesto';
  proponenteDni: string;
  proponenteNombre: string;
  votosFavor: number;
  votosEnContra: number;
  votosAbstencion: number;
  fecha: string;
  estado: 'pendiente' | 'aprobada' | 'rechazada';
  votantesDnis?: string[]; // prevent duplicate voting and enforce voting checks
}

export interface ProjectLaw {
  id: string;
  titulo: string;
  copete: string;
  articulado: string; // Comprehensive description of the law articles
  creadorDni: string;
  creadorNombre: string;
  categoria: 'Educación' | 'Salud' | 'Derechas' | 'Medioambiente' | 'Presupuesto' | 'Institucional';
  fecha: string;
  estado: 'en_debate' | 'aprobado' | 'rechazado' | 'archivado';
}

export interface Statute {
  id: string;
  capitulo: string;
  articulo: string;
  titulo: string;
  contenido: string;
}

export interface SchoolAffiliation {
  id: string;
  nombre: string;
  provinciaId: string;
  localidad: string;
  director: string;
  telefono: string;
  delegadoDni: string;
  delegadoNombre: string;
  matriculaEstudiantes: number;
  estado: 'pendiente' | 'aprobada' | 'rechazada';
  fechaSolicitud: string;
}

export interface Sanction {
  id: string;
  afectadoDni: string;
  afectadoNombre: string;
  afectadoProvinciaId: string;
  motivo: string;
  gravedad: 'leve' | 'moderada' | 'grave';
  fechaSancion: string;
  emisorNombre: string;
  emisorDni: string;
  estado: 'vigente' | 'levantada' | 'bajo_apelacion';
}

export interface NationalSeat {
  id: string; // Unique seat ID, e.g., 'banca-1'
  numeroBanca: number;
  provinciaId: string;
  bloque: 'EPEF' | 'Frente Independiente' | 'Estudiantes Autoconvocados' | 'Sin Bloque';
  ocupanteDni?: string;
  ocupanteNombre?: string;
  estado: 'vacia' | 'ocupada';
}

export interface AdvisoryNotice {
  id: string;
  titulo: string;
  contenido: string;
  fecha: string;
  emisorDni: string;
  emisorNombre: string;
  prioridad: 'alta' | 'media' | 'baja';
}

export interface ParliamentarySessionState {
  titulo: string;
  estado: 'no_iniciada' | 'abierta' | 'cerrada' | 'cuarto_intermedio';
  inicio: string;
  cuartoIntermedioFin?: number; // timestamp ms
  oradorDni?: string | null; // active speaker DNI
  pedidosPalabra?: string[]; // array of DNIs requesting the floor
}

