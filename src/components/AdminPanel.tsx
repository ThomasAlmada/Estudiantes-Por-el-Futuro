import React, { useState } from 'react';
import { User, ProvinceDistrict, NewsArticle, ParliamentarySessionState } from '../types';
import { 
  ShieldCheck, 
  UserX, 
  UserCheck, 
  Edit3, 
  Image, 
  ListPlus, 
  Newspaper, 
  Save, 
  Trash2, 
  Sliders, 
  MapPin, 
  Users, 
  Check, 
  X, 
  FileJson, 
  Settings, 
  AlertTriangle, 
  ShieldAlert, 
  Award,
  BookOpen
} from 'lucide-react';

// List of 67 real Argentine student government, regional, and federal cargos representation list
const ARG_CARGOS_LIST = [
  "Presidente de la Mesa Federal RNCE",
  "Vicepresidente 1° de la Mesa Federal RNCE",
  "Vicepresidente 2° de la Mesa Federal RNCE",
  "Secretario Letrado del Congreso General Estudiantil",
  "Prosecretario de Actas y Archivo de Quórum",
  "Secretario Vocero de Prensa y Comunicación Nacional",
  "Tesorero Nacional de Fondo Común Escolar",
  "Protesorero Nacional de Administración Activa",
  "Coordinador General de Asuntos Técnicos",
  "Inspector General de Vínculos Institucionales",
  "Director de Articulación y Becas Progresar Argentina",
  "Asesor Pedagógico del Consejo de Delegados",
  "Vocal 1° de la Comisión Federal Revisora de Cuentas",
  "Vocal 2° de la Comisión Federal Revisora de Cuentas",
  "Vocal 3° de la Comisión Federal Revisora de Cuentas",
  "Coordinador Nacional de la Secretaría de Género y Diversidad",
  "Subcoordinador de la Secretaría de Género y Diversidad",
  "Coordinador Nacional de la Secretaría de Derechos Humanos",
  "Subcoordinador de la Secretaría de Derechos Humanos",
  "Coordinador Nacional de la Secretaría de Medioambiente y Ecología",
  "Coordinador Nacional de la Secretaría de Ciencia y Tecnología Estudiantil",
  "Coordinador Nacional de la Secretaría de Salud Integral y Deporte Escolar",
  "Coordinador Nacional de la Secretaría de Vinculación Superior",
  "Vocal Representante de Escuelas Técnicas (CONET/INET)",
  "Vocal Representante de Escuelas de Gestión Social y Cooperativa",
  "Vocal Representante de Escuelas Artísticas",
  "Vocal Representante de Escuelas Rurales de Frontera y Especiales",
  "Presidente de la Federación de Estudiantes Secundarios (FES)",
  "Vicepresidente de la Federación de Estudiantes Secundarios (FES)",
  "Delegado General de Distrito - Buenos Aires",
  "Delegado General de Distrito - CABA",
  "Delegado General de Distrito - Catamarca",
  "Delegado General de Distrito - Chaco",
  "Delegado General de Distrito - Chubut",
  "Delegado General de Distrito - Córdoba",
  "Delegado General de Distrito - Corrientes",
  "Delegado General de Distrito - Entre Ríos",
  "Delegado General de Distrito - Formosa",
  "Delegado General de Distrito - Jujuy",
  "Delegado General de Distrito - La Pampa",
  "Delegado General de Distrito - La Rioja",
  "Delegado General de Distrito - Mendoza",
  "Delegado General de Distrito - Misiones",
  "Delegado General de Distrito - Neuquén",
  "Delegado General de Distrito - Río Negro",
  "Delegado General de Distrito - Salta",
  "Delegado General de Distrito - San Juan",
  "Delegado General de Distrito - San Luis",
  "Delegado General de Distrito - Santa Cruz",
  "Delegado General de Distrito - Santa Fe",
  "Delegado General de Distrito - Santiago del Estero",
  "Delegado General de Distrito - Tierra del Fuego",
  "Delegado General de Distrito - Tucumán",
  "Presidente de Centro de Estudiantes Colegial",
  "Vicepresidente de Centro de Estudiantes Colegial",
  "Secretario General de Centro de Estudiantes",
  "Secretario de Actas y Prensa Escolar",
  "Tesorero del Centro de Estudiantes Escolar",
  "Vocal Titular de Comisión Directiva Escolar",
  "Delegado de Curso - Primer Año",
  "Delegado de Curso - Segundo Año",
  "Delegado de Curso - Tercer Año",
  "Delegado de Curso - Cuarto Año",
  "Delegado de Curso - Quinto Año",
  "Delegado de Curso - Sexto Año Técnico",
  "Consejero de Convivencia Escolar Estudiantil",
  "Vocero de Asamblea de Delegados por Turno"
];

interface AdminPanelProps {
  users: User[];
  provinces: ProvinceDistrict[];
  news: NewsArticle[];
  currentUser: User | null;
  onApproveUser: (dni: string, customFields?: Partial<User>) => void;
  onRejectUser: (dni: string) => void;
  onPublishNews: (article: NewsArticle) => void;
  onDeleteNews: (id: string) => void;
  onUpdateProvince: (id: string, updatedProvince: Partial<ProvinceDistrict>) => void;
  onCreateUser: (newUser: User) => void;
  onDeleteUser: (dni: string) => void;
  onUpdateUser: (dni: string, updatedFields: Partial<User>) => void;
  parliSession: ParliamentarySessionState;
  onDarPalabra: (dni: string | null) => void;
  onSacarPalabra: () => void;
  onPedirPalabra: (dni: string) => void;
  onCambiarEstadoSesion: (estado: ParliamentarySessionState['estado']) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  users,
  provinces,
  news,
  currentUser,
  onApproveUser,
  onRejectUser,
  onPublishNews,
  onDeleteNews,
  onUpdateProvince,
  onCreateUser,
  onDeleteUser,
  onUpdateUser,
  parliSession,
  onDarPalabra,
  onSacarPalabra,
  onPedirPalabra,
  onCambiarEstadoSesion
}) => {
  // Determine role access rights
  const hasAdminAccess = currentUser?.rol === 'admin';
  const hasPresidentAccess = currentUser?.cargo?.toLowerCase().includes('presidente');

  // Default non-admins to the votes/quorum subtab which they can access
  const [activeSubTab, setActiveSubTab] = useState<'approvals' | 'users_mgmt' | 'news' | 'districts' | 'quorum_votes' | 'executive_console'>(
    hasAdminAccess ? 'approvals' : 'quorum_votes'
  );

  // Custom User Approval Flow Modal
  const [approvingUser, setApprovingUser] = useState<User | null>(null);
  const [aprRol, setAprRol] = useState<'admin' | 'delegado' | 'estudiante'>('estudiante');
  const [aprCargo, setAprCargo] = useState(ARG_CARGOS_LIST[52]); // defaults to "Presidente de Centro de Estudiantes Colegial"
  const [customCargoText, setCustomCargoText] = useState('');
  const [isCustomCargo, setIsCustomCargo] = useState(false);
  const [aprVotoHabilitado, setAprVotoHabilitado] = useState(true);

  // Quorum and votes filter query
  const [searchQuorumQuery, setSearchQuorumQuery] = useState('');
  const [searchUsersQuery, setSearchUsersQuery] = useState('');

  // News Form State
  const [newsTitle, setNewsTitle] = useState('');
  const [newsCopete, setNewsCopete] = useState('');
  const [newsContent, setNewsContent] = useState('');
  const [newsCat, setNewsCat] = useState<'Nacional' | 'Provincial' | 'Becas' | 'Cultura' | 'Institucional'>('Nacional');
  const [newsImg, setNewsImg] = useState('');

  // District Edit State
  const [editingDistrictId, setEditingDistrictId] = useState<string | null>(null);
  const [editCentros, setEditCentros] = useState(0);
  const [editEstudiantes, setEditEstudiantes] = useState(0);
  const [editDelegadoDni, setEditDelegadoDni] = useState('');

  // CREATE USER STATE
  const [crDni, setCrDni] = useState('');
  const [crNombre, setCrNombre] = useState('');
  const [crEmail, setCrEmail] = useState('');
  const [crTel, setCrTel] = useState('');
  const [crRol, setCrRol] = useState<'admin' | 'delegado' | 'estudiante'>('estudiante');
  const [crProv, setCrProv] = useState('buenos_aires');
  const [crCentro, setCrCentro] = useState('');
  const [crCargo, setCrCargo] = useState(ARG_CARGOS_LIST[52]);
  const [crPassword, setCrPassword] = useState('');

  // EDIT USER STATE
  const [editingUserDni, setEditingUserDni] = useState<string | null>(null);
  const [edNombre, setEdNombre] = useState('');
  const [edEmail, setEdEmail] = useState('');
  const [edTel, setEdTel] = useState('');
  const [edRol, setEdRol] = useState<'admin' | 'delegado' | 'estudiante'>('estudiante');
  const [edProv, setEdProv] = useState('buenos_aires');
  const [edCentro, setEdCentro] = useState('');
  const [edCargo, setEdCargo] = useState('');
  const [edVotoHabilitado, setEdVotoHabilitado] = useState(true);
  const [edPassword, setEdPassword] = useState('');

  // STATEFUL SYSTEM CONSOLES FOR INTERACTION
  const [quorumCriterion, setQuorumCriterion] = useState<'simple' | 'qualified' | 'absolute'>('simple');
  const [showJsonDump, setShowJsonDump] = useState(false);
  const [auditLogs, setAuditLogs] = useState<Array<{ time: string; action: string; actor: string; info: string }>>([
    { time: '10:15:32', action: 'APERTURA', actor: 'Thomas Almada', info: 'Se dio por iniciada la Sesión Plenaria Ordinaria' },
    { time: '10:18:04', action: 'QUÓRUM', actor: 'Congreso Fed.', info: 'Verificación automática: 24 provincias presentes en la banca virtual' },
    { time: '11:15:00', action: 'RECESO', actor: 'Presidencia', info: 'Cuarto intermedio técnico declarado por 15 minutos' }
  ]);

  // Handle access restrictions
  if (!currentUser || (!hasAdminAccess && !hasPresidentAccess)) {
    return (
      <div className="max-w-md mx-auto text-center py-20 space-y-4" id="admin-forbidden-view">
        <ShieldAlert className="w-16 h-16 text-rose-500 mx-auto" />
        <h2 className="text-2xl font-black text-slate-800">Acceso Denegado</h2>
        <p className="text-slate-500 text-sm leading-relaxed">
          Esta terminal de alta jerarquía requiere rol de <strong>Coordinador de Auditoría (Admin)</strong> o acreditar rango formal de <strong>Presidente de la Mesa Federal</strong> para la regulación de quórums.
        </p>
      </div>
    );
  }

  // Push interactive audit logs in local component state
  const logAction = (action: string, actor: string, info: string) => {
    const now = new Date();
    const timeStr = now.toTimeString().split(' ')[0];
    setAuditLogs(prev => [{ time: timeStr, action, actor, info }, ...prev]);
  };

  // Approval step launch
  const handleOpenApprovalModal = (user: User) => {
    setApprovingUser(user);
    setAprRol(user.rol as any);
    setAprCargo(user.cargo || (user.rol === 'delegado' ? ARG_CARGOS_LIST[29] : ARG_CARGOS_LIST[52]));
    setAprVotoHabilitado(true);
    setIsCustomCargo(false);
    setCustomCargoText('');
  };

  // Submit approved user with selected role and cargo
  const processApprovalConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!approvingUser) return;

    const finalCargo = isCustomCargo ? customCargoText.trim() : aprCargo;
    if (!finalCargo) {
      alert('Debe asignar o escribir un cargo oficial para el usuario.');
      return;
    }

    onApproveUser(approvingUser.dni, {
      rol: aprRol,
      cargo: finalCargo,
      votoHabilitado: aprVotoHabilitado
    });

    logAction('HOMOLOGACIÓN', currentUser.nombre, `Aprobó a ${approvingUser.nombre} con cargo de: "${finalCargo}". Derecho a voto: ${aprVotoHabilitado ? 'SÍ' : 'NO'}`);
    setApprovingUser(null);
  };

  // Toggle user voting privileges
  const handleToggleVoteRight = (user: User) => {
    const nextStatus = user.votoHabilitado === false ? true : false;
    onUpdateUser(user.dni, { votoHabilitado: nextStatus });
    
    logAction(
      nextStatus ? 'REVOCAR SUSPENSIÓN' : 'SUSPENSIÓN DE VOTO', 
      currentUser.nombre, 
      `${nextStatus ? 'Habilitó' : 'Suspendió'} el derecho electoral del DNI ${user.dni} (${user.nombre})`
    );
    
    alert(`Se ha ${nextStatus ? 'HABILITADO' : 'SUSPENDIDO'} el derecho a emitir votos del usuario ${user.nombre} en todas las mociones.`);
  };

  // Handle News Submission
  const handleNewsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsTitle.trim() || !newsContent.trim() || !newsCopete.trim()) return;

    const fallbackImages: string[] = [
      "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&auto=format&fit=crop&q=60"
    ];
    const imageToUse = newsImg.trim().startsWith('http') 
      ? newsImg.trim() 
      : fallbackImages[Math.floor(Math.random() * fallbackImages.length)];

    const newArticle: NewsArticle = {
      id: `news-${Date.now()}`,
      titulo: newsTitle.trim(),
      copete: newsCopete.trim(),
      contenido: newsContent.trim(),
      categoria: newsCat,
      fecha: new Date().toISOString().split('T')[0],
      autor: currentUser.nombre,
      imagenUrl: imageToUse,
      visitas: 1,
      likes: 0,
      destacada: false
    };

    onPublishNews(newArticle);
    logAction('NOTICIA', currentUser.nombre, `Publicó gaceta de prensa nacional: "${newsTitle.substring(0, 30)}..."`);

    // Reset Form
    setNewsTitle('');
    setNewsCopete('');
    setNewsContent('');
    setNewsImg('');
    alert('¡Noticia publicada federalmente con éxito! Ya se visualiza en la sección de inicio.');
  };

  // Start Editing District
  const startEditingDistrict = (province: ProvinceDistrict) => {
    setEditingDistrictId(province.id);
    setEditCentros(province.centrosActivos);
    setEditEstudiantes(province.estudiantesRegistrados);
    setEditDelegadoDni(province.delegadoPrincipal || '');
  };

  // Save District Edits
  const saveDistrictEdits = (id: string) => {
    onUpdateProvince(id, {
      centrosActivos: editCentros,
      estudiantesRegistrados: editEstudiantes,
      delegadoPrincipal: editDelegadoDni || undefined
    });
    setEditingDistrictId(null);
    logAction('DISTRITO', currentUser.nombre, `Modificó métricas de representación en el distrito provincial ${id}`);
  };

  // Start Editing User
  const handleStartEditUser = (u: User) => {
    setEditingUserDni(u.dni);
    setEdNombre(u.nombre);
    setEdEmail(u.email);
    setEdTel(u.telefono || '');
    setEdRol(u.rol as any);
    setEdProv(u.provinciaId);
    setEdCentro(u.centroEstudiantes || '');
    setEdCargo(u.cargo || 'Estudiante');
    setEdVotoHabilitado(u.votoHabilitado !== false);
    setEdPassword(u.password || u.dni);
  };

  const handleUpdateUserSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUserDni) return;
    if (!edNombre.trim() || !edEmail.trim()) {
      alert('Por favor complete todos los datos requeridos.');
      return;
    }
    onUpdateUser(editingUserDni, {
      nombre: edNombre.trim(),
      email: edEmail.trim(),
      telefono: edTel.trim(),
      rol: edRol,
      provinciaId: edProv,
      centroEstudiantes: edCentro.trim(),
      cargo: edCargo.trim(),
      votoHabilitado: edVotoHabilitado,
      password: edPassword.trim()
    });
    
    logAction('PADRÓN EDIT', currentUser.nombre, `Editó ficha técnica de padrón correspondiente al DNI ${editingUserDni}`);
    setEditingUserDni(null);
    alert('Usuario actualizado en el padrón nacional con éxito.');
  };

  // Submit User Creation
  const handleCreateUserSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!crDni.trim() || !crNombre.trim() || !crEmail.trim() || !crPassword.trim()) {
      alert('Por favor complete todos los campos obligatorios (*).');
      return;
    }
    const exists = users.some(u => u.dni.trim() === crDni.trim());
    if (exists) {
      alert('Este número de DNI ya se encuentra registrado en el padrón federal.');
      return;
    }
    const newUser: User = {
      dni: crDni.trim(),
      nombre: crNombre.trim(),
      email: crEmail.trim(),
      rol: crRol,
      provinciaId: crProv,
      aprobado: true, // Created by ADMIN = approved instantly
      telefono: crTel.trim(),
      centroEstudiantes: crCentro.trim(),
      cargo: crCargo,
      votoHabilitado: true,
      fechaRegistro: new Date().toISOString(),
      password: crPassword.trim()
    };
    onCreateUser(newUser);
    logAction('PADRÓN CREAR', currentUser.nombre, `Creó alta manual para ${crNombre} (DNI ${crDni}) con cargo de "${crCargo}"`);
    
    setCrDni('');
    setCrNombre('');
    setCrEmail('');
    setCrTel('');
    setCrRol('estudiante');
    setCrProv('buenos_aires');
    setCrCentro('');
    setCrPassword('');
    alert(`¡Usuario ${newUser.nombre} creado con éxito y habilitado con rol: ${newUser.rol}!`);
  };

  const pendingUsers = users.filter(u => !u.aprobado);
  const approvedUsers = users.filter(u => u.aprobado);

  const getProvinceName = (id: string) => {
    return provinces.find(p => p.id === id)?.nombre || id;
  };

  // Filters
  const filteredUsersForQuorum = approvedUsers.filter(u => {
    const q = searchQuorumQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      u.nombre.toLowerCase().includes(q) ||
      u.dni.includes(q) ||
      getProvinceName(u.provinciaId).toLowerCase().includes(q) ||
      (u.cargo || '').toLowerCase().includes(q)
    );
  });

  const filteredGeneralUsers = users.filter(u => {
    const q = searchUsersQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      u.nombre.toLowerCase().includes(q) ||
      u.dni.includes(q) ||
      getProvinceName(u.provinciaId).toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6 animate-fade-in" id="admin-panel-container">
      
      {/* PATRIOTIC FLAG HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-900 text-white rounded-3xl p-6 border border-slate-800 shadow-xl overflow-hidden relative">
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-indigo-500/10 to-transparent pointer-events-none hidden md:block"></div>
        <div className="z-10 space-y-1">
          <div className="flex items-center space-x-2.5">
            {/* Celeste/Blanco Ribbon Graphic */}
            <div className="flex flex-col w-5 h-5 rounded overflow-hidden shrink-0 shadow-xs border border-white/20">
              <div className="h-1.5 bg-[#75AADB]"></div>
              <div className="h-2 bg-white flex items-center justify-center text-[5px] text-amber-500 font-bold">☀️</div>
              <div className="h-1.5 bg-[#75AADB]"></div>
            </div>
            <span className="text-[10px] font-black uppercase text-[#75AADB] tracking-widest">Confederación Estudiantil Argentina</span>
          </div>

          <h2 className="text-2xl font-black text-white tracking-tight flex items-center">
            Mesa Directiva Nacional & Control de Quórum
          </h2>
          <p className="text-slate-400 text-xs font-light">
            Sesión en Curso • Operador: <strong className="text-amber-400">{currentUser.nombre} ({currentUser.cargo || 'Coordinador General'})</strong>
          </p>
        </div>

        {/* Local Admin Subtoggles */}
        <div className="flex bg-slate-800 p-1 rounded-2xl self-stretch md:self-auto flex-wrap gap-1 md:gap-0 z-10 border border-slate-700/60 max-w-full">
          {hasAdminAccess && (
            <>
              <button
                id="subtab_approvals"
                onClick={() => setActiveSubTab('approvals')}
                className={`px-3 py-1.5 rounded-xl font-bold text-[11px] transition-all cursor-pointer ${
                  activeSubTab === 'approvals' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-205'
                }`}
              >
                Aprobaciones ({pendingUsers.length})
              </button>
              <button
                id="subtab_users_mgmt"
                onClick={() => setActiveSubTab('users_mgmt')}
                className={`px-3 py-1.5 rounded-xl font-bold text-[11px] transition-all cursor-pointer ${
                  activeSubTab === 'users_mgmt' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-205'
                }`}
              >
                Gestionar Padrón
              </button>
              <button
                id="subtab_news"
                onClick={() => setActiveSubTab('news')}
                className={`px-3 py-1.5 rounded-xl font-bold text-[11px] transition-all cursor-pointer ${
                  activeSubTab === 'news' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-205'
                }`}
              >
                Noticias
              </button>
              <button
                id="subtab_districts"
                onClick={() => setActiveSubTab('districts')}
                className={`px-3 py-1.5 rounded-xl font-bold text-[11px] transition-all cursor-pointer ${
                  activeSubTab === 'districts' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-205'
                }`}
              >
                Distritos
              </button>
            </>
          )}

          {/* President & Admin can both access Quorum & Voting Rights Suspension Panel */}
          <button
            id="subtab_quorum_votes"
            onClick={() => setActiveSubTab('quorum_votes')}
            className={`px-3 py-1.5 rounded-xl font-bold text-[11px] transition-all cursor-pointer flex items-center space-x-1 ${
              activeSubTab === 'quorum_votes' ? 'bg-amber-500 text-slate-950 shadow-md' : 'text-amber-400 hover:text-amber-300'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>Inscripción y Votos ({approvedUsers.length})</span>
          </button>

          {hasAdminAccess && (
            <button
              id="subtab_executive_console"
              onClick={() => setActiveSubTab('executive_console')}
              className={`px-3 py-1.5 rounded-xl font-bold text-[11px] transition-all cursor-pointer flex items-center space-x-1 ${
                activeSubTab === 'executive_console' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-205'
              }`}
            >
              <Settings className="w-3.5 h-3.5" />
              <span>Consola Ejecutiva</span>
            </button>
          )}
        </div>
      </div>

      {/* EMBEDDED FLAG SYMBOL BANNER */}
      <div className="flex items-center space-x-3 bg-gradient-to-r from-sky-50 via-white to-sky-50 border border-sky-100 p-3 rounded-2xl" id="patriotic-badge-line">
        <div className="w-10 h-7 rounded border border-white flex flex-col overflow-hidden shadow-xs shrink-0">
          <div className="h-2 bg-[#75AADB]"></div>
          <div className="h-3 bg-white flex items-center justify-center text-[7px] text-amber-500 font-bold leading-none select-none">☀️</div>
          <div className="h-2 bg-[#75AADB]"></div>
        </div>
        <div>
          <span className="font-extrabold text-[10px] text-slate-800 uppercase tracking-wide block">Garante de Legitimidad Federal Estudiantil</span>
          <span className="text-[10px] text-slate-500 block leading-tight">Mesa de Conducción Nacional Unificada • Control y transparencia democrática en el padrón</span>
        </div>
      </div>

      {/* SECCIÓN MESA REDONDA: CONTROL GLOBAL DE ORADORES (PRESIDENTE O ADMIN) */}
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl text-slate-100 shadow-xl space-y-4" id="mesa-directiva-speakers-control">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-800 pb-3">
          <div className="flex items-center space-x-2">
            <span className="p-1.5 rounded-lg bg-indigo-600/20 text-indigo-400 text-sm">🎙️</span>
            <div>
              <h3 className="font-extrabold text-sm text-white">Mesa de Conducción: Control de Palabra y Estado de Sesión</h3>
              <p className="text-[10px] text-slate-400">Herramientas soberanas para el Presidente de la Mesa Directiva y el Administrador.</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2 shrink-0">
            <span className="text-[10px] uppercase font-mono text-slate-400 font-bold">Estado de Sesión:</span>
            <select
              value={parliSession?.estado || 'abierta'}
              onChange={(e) => onCambiarEstadoSesion(e.target.value as any)}
              className="px-2.5 py-1 bg-slate-950 border border-slate-800 text-teal-400 rounded-lg text-xs font-mono font-bold focus:outline-none focus:ring-1 focus:ring-teal-500"
            >
              <option value="no_iniciada">Planificada (Sin Iniciar)</option>
              <option value="abierta">🟢 SESIÓN ABIERTA (ACTIVA)</option>
              <option value="cuarto_intermedio">🟡 CUARTO INTERMEDIO (RECESO)</option>
              <option value="cerrada">🔴 SESIÓN CERRADA / CONCLUIDA</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* ORADOR ACTIVO CARD */}
          <div className="p-4 bg-slate-950/60 rounded-2xl border border-slate-800 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-mono text-indigo-450 text-indigo-400 font-extrabold tracking-wider flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 rounded bg-indigo-500 animate-ping mr-1"></span>
                  <span>En el Uso de la Palabra (Micrófono Abierto)</span>
                </span>
                
                {parliSession?.oradorDni && (
                  <button
                    type="button"
                    onClick={() => onSacarPalabra()}
                    className="text-[10px] bg-red-950/40 hover:bg-red-900 border border-red-500/30 text-rose-300 hover:text-white px-2 py-1 rounded-lg font-bold transition-all cursor-pointer"
                  >
                    🚫 Retirar Palabra
                  </button>
                )}
              </div>

              {(() => {
                const activeSpeaker = parliSession?.oradorDni ? users.find(u => u.dni === parliSession.oradorDni) : null;
                if (activeSpeaker) {
                  return (
                    <div className="flex items-center space-x-3 p-2 bg-slate-850 rounded-xl border border-slate-800">
                      {activeSpeaker.avatarUrl ? (
                        <img 
                          src={activeSpeaker.avatarUrl} 
                          alt={activeSpeaker.nombre} 
                          className="w-10 h-10 rounded-xl object-cover border border-slate-700 bg-slate-900"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center font-black text-sm uppercase">
                          {activeSpeaker.nombre.substring(0, 2)}
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="font-bold text-xs text-slate-100 truncate">{activeSpeaker.nombre}</p>
                        <p className="text-[10px] text-slate-400 truncate">{activeSpeaker.cargo || 'Delegado Asambleísta'}</p>
                        <p className="text-[9px] text-indigo-400 font-mono font-bold leading-none mt-1">{getProvinceName(activeSpeaker.provinciaId)}</p>
                      </div>
                    </div>
                  );
                }
                return (
                  <div className="flex flex-col items-center justify-center py-6 text-center text-slate-500 space-y-1">
                    <span className="text-xl">🔇</span>
                    <p className="text-xs font-bold">Micrófono Libre</p>
                    <p className="text-[10px] text-slate-600">Nadie está hablando en este momento. El presidente puede dar la palabra a cualquiera que la solicite.</p>
                  </div>
                );
              })()}
            </div>
          </div>

          {/* LISTA DE SOLICITUDES PENDIENTES */}
          <div className="p-4 bg-slate-950/60 rounded-2xl border border-slate-800 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex justify-between items-center pb-1">
                <span className="text-[10px] uppercase font-mono text-amber-400 font-extrabold tracking-wider">
                  Oradores en Espera ({(parliSession?.pedidosPalabra || []).length})
                </span>
                {(parliSession?.pedidosPalabra || []).length > 0 && (
                  <span className="text-[9px] font-mono text-slate-500 uppercase">Solicitudes en cola</span>
                )}
              </div>

              {(() => {
                const pendingRequests = parliSession?.pedidosPalabra || [];
                const requestedUsers = pendingRequests.map(dni => users.find(u => u.dni === dni)).filter(Boolean) as User[];
                if (requestedUsers.length > 0) {
                  return (
                    <div className="space-y-2 max-h-[120px] overflow-y-auto pr-1">
                      {requestedUsers.map((reqUser) => (
                        <div key={reqUser.dni} className="flex items-center justify-between p-2 bg-slate-800/20 rounded-xl border border-slate-850 hover:bg-slate-800/40 transition-colors">
                          <div className="flex items-center space-x-2 min-w-0 flex-1 pr-2">
                            {reqUser.avatarUrl ? (
                              <img 
                                src={reqUser.avatarUrl} 
                                alt={reqUser.nombre} 
                                className="w-7 h-7 rounded-lg object-cover bg-slate-900 border border-slate-700"
                                referrerPolicy="no-referrer"
                              />
                            ) : (
                              <div className="w-7 h-7 rounded-lg bg-amber-600/20 text-amber-500 flex items-center justify-center font-bold text-[10px] uppercase border border-slate-800">
                                {reqUser.nombre.substring(0, 2)}
                              </div>
                            )}
                            <div className="min-w-0 flex-1 flex flex-col">
                              <p className="font-extrabold text-[11px] text-slate-200 truncate leading-tight">{reqUser.nombre}</p>
                              <span className="text-[9px] text-[#75AADB] font-semibold block uppercase leading-none mt-1">{getProvinceName(reqUser.provinciaId)}</span>
                            </div>
                          </div>

                          <div className="flex items-center space-x-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => {
                                onDarPalabra(reqUser.dni);
                                logAction('APROBO PALABRA', currentUser.nombre, `Cedió palabra a ${reqUser.nombre}`);
                              }}
                              className="bg-indigo-650 hover:bg-indigo-600 bg-indigo-700 text-white font-extrabold text-[10px] px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                            >
                              🎤 Dar Palabra
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                onPedirPalabra(reqUser.dni); // acts as toggle, removing them from queue!
                              }}
                              title="Retirar de lista de oradores"
                              className="text-slate-400 hover:text-red-400 p-1 text-xs font-bold font-mono"
                            >
                              ✕
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  );
                }
                return (
                  <div className="flex flex-col items-center justify-center py-6 text-center text-slate-500">
                    <span className="text-lg">📢</span>
                    <p className="text-xs">No hay solicitudes de palabra pendientes</p>
                    <p className="text-[9px] text-slate-600 max-w-[280px]">Los delegados y estudiantes verán un botón de "Pedir Palabra" en sus respectivas pestañas para anotarse.</p>
                  </div>
                );
              })()}
            </div>
          </div>
        </div>
      </div>

      {/* SUB PANELS CONTENT */}

      {/* TAB A: DETAILED APPROVALS WITH ROLE & CARGO SETTING (ADMIN ONLY) */}
      {activeSubTab === 'approvals' && hasAdminAccess && (
        <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-4" id="admin-approvals-workspace">
          <div className="flex justify-between items-center pb-2 border-b border-slate-150">
            <h3 className="font-extrabold text-xs text-slate-400 uppercase tracking-wider">Acreditaciones Pendientes por Validar</h3>
            <span className="text-[11px] font-bold text-[#75AADB] bg-sky-50 border border-sky-100 px-2.5 py-1 rounded-full">
              Solicitudes activas: {pendingUsers.length}
            </span>
          </div>

          <div className="space-y-4">
            {pendingUsers.map((user) => (
              <div 
                id={`pending-row-${user.dni}`}
                key={user.dni} 
                className="p-4 rounded-2xl bg-slate-50 border border-slate-200/60 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:shadow-xs transition-shadow"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center space-x-2">
                    <h4 className="font-bold text-slate-800 text-sm leading-tight">{user.nombre}</h4>
                    <span className="font-mono text-[9px] bg-slate-150 text-slate-600 px-2 py-0.5 rounded font-black uppercase">
                      Rol Registro: {user.rol}
                    </span>
                  </div>
                  <div className="text-xs text-slate-400 font-medium space-y-1 leading-none">
                    <p>• DNI Nacional: <span className="font-mono text-slate-700">{user.dni}</span></p>
                    <p>• Teléfono: <span className="text-slate-700">{user.telefono || 'No provisto'}</span></p>
                    <p>• Escuela/Centro: <span className="text-slate-700 font-bold">{user.centroEstudiantes}</span></p>
                    <p>• Provincia/Sección: <span className="text-slate-700 font-bold text-indigo-600">{getProvinceName(user.provinciaId)}</span></p>
                  </div>
                </div>

                <div className="flex space-x-2 self-stretch md:self-auto">
                  <button
                    id={`approve-modal-btn-${user.dni}`}
                    onClick={() => handleOpenApprovalModal(user)}
                    className="flex-1 md:flex-none px-4 py-2.5 bg-emerald-500 hover:bg-emerald-600 font-bold text-xs text-white rounded-xl flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
                  >
                    <UserCheck className="w-4 h-4" />
                    <span>Homologar Rol y Cargo...</span>
                  </button>

                  <button
                    id={`reject-user-btn-${user.dni}`}
                    onClick={() => {
                      if (confirm(`¿Está seguro de que desea rechazar y descartar permanentemente la solicitud de ${user.nombre}?`)) {
                        onRejectUser(user.dni);
                        logAction('RECHAZO', currentUser.nombre, `Rechazó la petición de ingreso de ${user.nombre} (DNI ${user.dni})`);
                      }
                    }}
                    className="flex-1 md:flex-none px-3.5 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold text-xs rounded-xl flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
                  >
                    <UserX className="w-4 h-4" />
                    <span>Rechazar</span>
                  </button>
                </div>
              </div>
            ))}

            {pendingUsers.length === 0 && (
              <p className="text-center py-12 text-slate-400 text-xs italic">
                No hay solicitudes de registro pendientes. ¡Todo el padrón de la Confederación se encuentra al día!
              </p>
            )}
          </div>
        </div>
      )}

      {/* APPROVAL CONFIGURATION COMPONENT FLOW INLINE MODAL */}
      {approvingUser && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in" id="approval-modal">
          <div className="bg-white rounded-3xl border border-slate-100 p-6 max-w-lg w-full shadow-2xl space-y-4">
            
            {/* Header Ribbon Celestial */}
            <div className="flex items-center space-x-2 pb-3 border-b border-slate-150">
              <div className="flex flex-col w-4 h-4 rounded overflow-hidden shrink-0 border border-slate-200">
                <div className="h-1 bg-[#75AADB]"></div>
                <div className="h-2 bg-white flex items-center justify-center text-[4px] text-amber-500">☀️</div>
                <div className="h-1 bg-[#75AADB]"></div>
              </div>
              <h3 className="font-extrabold text-sm text-slate-800">
                Configurar Credencial Nacional de Ingreso
              </h3>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200/60 text-xs">
              <p className="text-slate-500">Postulante:</p>
              <p className="font-black text-slate-800 text-sm mt-0.5">{approvingUser.nombre}</p>
              <p className="text-slate-400 mt-1">DNI: {approvingUser.dni} • Provincia: {getProvinceName(approvingUser.provinciaId)} • Centro: {approvingUser.centroEstudiantes}</p>
            </div>

            <form onSubmit={processApprovalConfirm} className="space-y-4 text-xs font-semibold text-slate-700">
              
              {/* Select Platform Role */}
              <div className="space-y-1">
                <label className="text-slate-500 block">Establecer Rol de Sistema *</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['estudiante', 'delegado', 'admin'] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setAprRol(r)}
                      className={`py-2 px-3 rounded-lg border font-bold text-center capitalize transition-colors ${
                        aprRol === r 
                          ? 'bg-indigo-600 border-indigo-600 text-white' 
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {r === 'admin' ? 'Auditor / Cood' : r === 'delegado' ? 'Delegado' : 'Estudiante'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Select Precise Representation Cargo from 60+ Options */}
              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <label className="text-slate-500 block">Seleccionar Cargo Federal Presets ({ARG_CARGOS_LIST.length} opciones) *</label>
                  <button
                    type="button"
                    onClick={() => {
                      setIsCustomCargo(!isCustomCargo);
                      setCustomCargoText('');
                    }}
                    className="text-[10px] text-indigo-600 hover:underline"
                  >
                    {isCustomCargo ? "Volver a Presets" : "Escribir Cargo Manual"}
                  </button>
                </div>

                {isCustomCargo ? (
                  <input
                    type="text"
                    required
                    placeholder="Escriba el cargo a asignar (Ej: Delegado de curso 4to 2da)"
                    value={customCargoText}
                    onChange={(e) => setCustomCargoText(e.target.value)}
                    className="w-full px-3 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800"
                  />
                ) : (
                  <select
                    value={aprCargo}
                    onChange={(e) => setAprCargo(e.target.value)}
                    className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-xs bg-white text-slate-800"
                  >
                    {ARG_CARGOS_LIST.map((cargo, idx) => (
                      <option key={idx} value={cargo}>{cargo}</option>
                    ))}
                  </select>
                )}
              </div>

              {/* Toggle Voting Enable Right */}
              <div className="bg-amber-50/50 rounded-2xl p-3 border border-amber-100 flex items-center justify-between">
                <div>
                  <span className="font-extrabold text-slate-800 block text-[11px]">Habilitar sufragio inicial</span>
                  <span className="text-[10px] text-slate-500 block leading-tight font-light">¿Este usuario cuenta con representatividad legal para emitir votos en mociones?</span>
                </div>
                <input
                  type="checkbox"
                  checked={aprVotoHabilitado}
                  onChange={(e) => setAprVotoHabilitado(e.target.checked)}
                  className="w-5 h-5 accent-emerald-600 cursor-pointer"
                />
              </div>

              {/* Buttons Actions */}
              <div className="flex space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setApprovingUser(null)}
                  className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold rounded-xl transition-colors cursor-pointer text-center"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-md transition-colors cursor-pointer text-center"
                >
                  Confirmar Homologación
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* TAB B: ADVANCED INDIVIDUAL VOTING RIGHTS & CRITERIA CONTROL (PRESIDENT & ADMIN) */}
      {activeSubTab === 'quorum_votes' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-6 animate-fade-in" id="admin-quorum-votes-workspace">
          
          {/* Section banner */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-slate-150">
            <div>
              <h3 className="font-extrabold text-sm text-slate-800">Oficina Federal de Registro de Firmas y Sufragio</h3>
              <p className="text-xs text-slate-400">Canal legal exclusivo para que el Presidente o Administrador suspenda o rehabilite votos.</p>
            </div>
            
            {/* Quick search */}
            <input
              type="text"
              placeholder="Buscar por DNI, Nombre, Cargo o Provincia..."
              value={searchQuorumQuery}
              onChange={(e) => setSearchQuorumQuery(e.target.value)}
              className="px-3 py-1.8 border border-slate-200 rounded-lg text-xs font-medium w-full sm:w-72 text-slate-800"
            />
          </div>

          {/* Quick Statistics cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4" id="quorum-stats-block">
            <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-2xl">
              <span className="text-[10px] uppercase font-black text-indigo-700 block">Homologados Totales</span>
              <div className="text-2xl font-black text-slate-800 mt-1">{approvedUsers.length}</div>
              <span className="text-[10px] text-slate-500 block mt-0.5">Integrantes habilitados en padrón</span>
            </div>

            <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-2xl">
              <span className="text-[10px] uppercase font-black text-emerald-700 block">Voto Autorizado (Activos)</span>
              <div className="text-2xl font-black text-emerald-800 mt-1">
                {approvedUsers.filter(u => u.votoHabilitado !== false).length}
              </div>
              <span className="text-[10px] text-slate-500 block mt-0.5">Voz y voto activo en Congreso virtual</span>
            </div>

            <div className="bg-rose-50 border border-rose-100 p-4 rounded-2xl">
              <span className="text-[10px] uppercase font-black text-rose-700 block">Voto Restringido / Suspendido</span>
              <div className="text-2xl font-black text-rose-800 mt-1">
                {approvedUsers.filter(u => u.votoHabilitado === false).length}
              </div>
              <span className="text-[10px] text-slate-500 block mt-0.5">Membresías suspendidas por la Mesa Directiva</span>
            </div>

            <div className="bg-amber-50 border border-amber-100 p-4 rounded-2xl">
              <span className="text-[10px] uppercase font-black text-amber-700 block">Quórum de Conducción</span>
              <div className="text-md font-extrabold text-slate-800 mt-2">
                {approvedUsers.filter(u => u.votoHabilitado !== false).length >= approvedUsers.length / 2 ? '🔋 ALCANZADO (CONSENSO)' : '🪫 QUÓRUM ESTRECHO'}
              </div>
              <span className="text-[10px] text-slate-500 block mt-0.5">Condicionado a la asunción activa</span>
            </div>
          </div>

          {/* Table of active voters */}
          <div className="border border-slate-150 rounded-2xl overflow-hidden bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-600">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-150 text-slate-500 font-extrabold text-[10px] uppercase tracking-wider">
                    <th className="py-3 px-4">Integrante</th>
                    <th className="py-3 px-4">DNI / Provincia</th>
                    <th className="py-3 px-4">Rango / Rol</th>
                    <th className="py-3 px-4">Cargo Federal Asignado</th>
                    <th className="py-3 px-4 text-center">Derecho de Sufragio</th>
                    <th className="py-3 px-4 text-right">Acción de Gobierno</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsersForQuorum.map((user) => {
                    const isVoteActive = user.votoHabilitado !== false;
                    return (
                      <tr key={user.dni} className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                        <td className="py-3 px-4 font-bold text-slate-850">
                          <p>{user.nombre}</p>
                          <span className="text-[10px] text-slate-400 font-medium font-mono">DNI {user.dni}</span>
                        </td>
                        <td className="py-3 px-4 text-slate-500 font-medium">
                          <span className="font-extrabold text-indigo-600 block">{getProvinceName(user.provinciaId)}</span>
                          <span className="text-[9px] text-slate-400 block break-all">{user.centroEstudiantes || 'Sin Escuela'}</span>
                        </td>
                        <td className="py-3 px-4 uppercase font-black text-[9px]">
                          <span className={`px-2 py-0.5 rounded-full ${
                            user.rol === 'admin' ? 'bg-indigo-100 text-indigo-800' : user.rol === 'delegado' ? 'bg-[#75AADB]/20 text-[#2563EB]' : 'bg-slate-200 text-slate-700'
                          }`}>
                            {user.rol === 'admin' ? 'Coordinador' : user.rol === 'delegado' ? 'Delegado' : 'Estudiante'}
                          </span>
                        </td>
                        <td className="py-3 px-4 font-bold text-slate-700 text-xs">
                          {user.cargo || <span className="text-slate-450 italic text-[11px]">Asambleísta de Base</span>}
                        </td>
                        <td className="py-3 px-4 text-center">
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-[10px] font-extrabold uppercase ${
                            isVoteActive 
                              ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' 
                              : 'bg-rose-100 text-rose-800 border border-rose-200'
                          }`}>
                            {isVoteActive ? '🟢 AUTORIZADO' : '🔴 SANCIONADO/SUSPENDIDO'}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          {user.dni === currentUser.dni ? (
                            <span className="text-[10px] text-slate-400 italic">No aplicable sobre ti</span>
                          ) : (
                            <button
                              onClick={() => handleToggleVoteRight(user)}
                              className={`px-3 py-1.5 font-extrabold text-[10px] rounded-lg cursor-pointer max-w-full transition-all flex items-center space-x-1 ml-auto text-right ${
                                isVoteActive 
                                  ? 'bg-rose-50 text-rose-600 hover:bg-rose-100/80 border border-rose-200' 
                                  : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100/80 border border-emerald-200'
                              }`}
                            >
                              <span>{isVoteActive ? '⚠️ Suspender Voto' : '✅ Habilitar Voto'}</span>
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}

                  {filteredUsersForQuorum.length === 0 && (
                    <tr>
                      <td colSpan={6} className="text-center py-10 text-slate-400 text-xs italic">
                        No se encontraron homologados activos bajo ese criterio de búsqueda.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB C: GENERAL USERS MANAGEMENTS PANEL (ADMIN ONLY) */}
      {activeSubTab === 'users_mgmt' && hasAdminAccess && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="admin-users-workspace">
          
          {/* Left Block: Add or Edit profile */}
          <div className="lg:col-span-4 space-y-6">
            {editingUserDni ? (
              /* EDIT USER CONSOLETTE */
              <div className="bg-slate-900 border border-slate-800 text-white rounded-3xl p-6 shadow-xl space-y-4">
                <div className="border-b border-slate-805 pb-3 border-slate-800">
                  <span className="text-[8px] uppercase font-black text-amber-400 bg-amber-500/15 px-2 py-0.5 rounded border border-amber-500/20 block w-max">Consola Federal</span>
                  <h3 className="font-extrabold text-lg mt-1 text-white">Editar Perfil</h3>
                  <p className="text-xs text-slate-400">Modificando DNI: {editingUserDni}</p>
                </div>

                <form onSubmit={handleUpdateUserSubmit} className="space-y-3.5 text-xs font-semibold">
                  <div>
                    <label className="text-slate-450 font-bold block mb-1 text-slate-350">Nombre Completo *</label>
                    <input
                      type="text"
                      required
                      value={edNombre}
                      onChange={(e) => setEdNombre(e.target.value)}
                      className="w-full px-3 py-2.5 bg-slate-800 border border-slate-700 rounded-lg text-white text-xs placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-slate-450 font-bold block mb-1 text-slate-350">Correo *</label>
                      <input
                        type="email"
                        required
                        value={edEmail}
                        onChange={(e) => setEdEmail(e.target.value)}
                        className="w-full px-2.5 py-2.5 bg-slate-800 border border-slate-700 rounded-lg text-white text-xs focus:outline-none focus:ring-1 focus:ring-amber-500"
                      />
                    </div>
                    <div>
                      <label className="text-slate-450 font-bold block mb-1 text-slate-350">Teléfono</label>
                      <input
                        type="text"
                        placeholder="Ej: +5411..."
                        value={edTel}
                        onChange={(e) => setEdTel(e.target.value)}
                        className="w-full px-2.5 py-2.5 bg-slate-800 border border-slate-700 rounded-lg text-white text-xs focus:outline-none focus:ring-1 focus:ring-amber-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-slate-450 font-bold block mb-1 text-slate-350">Rol de Sistema</label>
                      <select
                        value={edRol}
                        onChange={(e) => setEdRol(e.target.value as any)}
                        className="w-full px-2.5 py-2.5 bg-slate-800 border border-slate-700 rounded-lg text-white text-xs focus:outline-none focus:ring-1 focus:ring-amber-500 bg-slate-900"
                      >
                        <option value="estudiante">Estudiante de base</option>
                        <option value="delegado">Delegado regional</option>
                        <option value="admin">Administrador global</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-slate-450 font-bold block mb-1 text-slate-350">Provincia Id</label>
                      <select
                        value={edProv}
                        onChange={(e) => setEdProv(e.target.value)}
                        className="w-full px-2.5 py-2.5 bg-slate-800 border border-slate-700 rounded-lg text-white text-xs focus:outline-none focus:ring-1 focus:ring-amber-500 bg-slate-900"
                      >
                        {provinces.map(p => (
                          <option key={p.id} value={p.id}>{p.nombre}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-slate-450 font-bold block mb-1 text-slate-350">Gabinete / Cargo Asignado</label>
                    <input
                      type="text"
                      placeholder="Ej: Presidente Centro"
                      value={edCargo}
                      onChange={(e) => setEdCargo(e.target.value)}
                      className="w-full px-3 py-2.5 bg-slate-800 border border-slate-700 rounded-lg text-white text-xs placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>

                  <div>
                    <label className="text-slate-450 font-bold block mb-1 text-slate-350">Escuela O Centro de Estudiantes</label>
                    <input
                      type="text"
                      value={edCentro}
                      onChange={(e) => setEdCentro(e.target.value)}
                      className="w-full px-3 py-2.5 bg-slate-800 border border-slate-700 rounded-lg text-white text-xs focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-slate-450 font-bold block mb-1 text-slate-350">Clave Privada</label>
                      <input
                        type="text"
                        value={edPassword}
                        onChange={(e) => setEdPassword(e.target.value)}
                        className="w-full px-2.5 py-2.5 bg-slate-800 border border-slate-700 rounded-lg text-white text-xs focus:outline-none focus:ring-1 focus:ring-amber-500"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-slate-450 block text-slate-355 font-bold mb-1">Derecho Voto</label>
                      <div className="flex items-center space-x-2 bg-slate-800 p-2 rounded-lg border border-slate-700">
                        <input
                          type="checkbox"
                          checked={edVotoHabilitado}
                          onChange={(e) => setEdVotoHabilitado(e.target.checked)}
                          className="w-4 h-4 cursor-pointer accent-amber-500"
                        />
                        <span className="text-[10px] text-slate-300 font-bold">Habilitar</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex space-x-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setEditingUserDni(null)}
                      className="flex-1 py-2 bg-slate-800 hover:bg-slate-750 text-slate-400 font-bold rounded-lg cursor-pointer"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-lg cursor-pointer"
                    >
                      Guardar Ficha
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              /* CREATE USER CARD CONSOLETTE */
              <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-4">
                <h3 className="font-extrabold text-xs text-indigo-700 uppercase tracking-wider pb-2 border-b border-slate-150">Inscribir Integrante en el Padrón Manual</h3>
                
                <form onSubmit={handleCreateUserSubmit} className="space-y-3.5 text-xs font-semibold text-slate-600">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-slate-450 block mb-1 text-slate-500">DNI Nacional *</label>
                      <input
                        type="text"
                        required
                        placeholder="Sin puntos"
                        value={crDni}
                        onChange={(e) => setCrDni(e.target.value)}
                        className="w-full px-2.5 py-2.2 border border-slate-200 rounded-lg text-slate-800 focus:ring-1 focus:ring-indigo-500 focus:outline-none text-xs"
                      />
                    </div>
                    <div>
                      <label className="text-slate-450 block mb-1 text-slate-500">Clave de Acceso *</label>
                      <input
                        type="password"
                        required
                        placeholder="Contraseña"
                        value={crPassword}
                        onChange={(e) => setCrPassword(e.target.value)}
                        className="w-full px-2.5 py-2.2 border border-slate-200 rounded-lg text-slate-800 focus:ring-1 focus:ring-indigo-500 focus:outline-none text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-slate-450 block mb-1 text-slate-500">Nombre Completo *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ej: Mercedes Sosa"
                      value={crNombre}
                      onChange={(e) => setCrNombre(e.target.value)}
                      className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-slate-800 focus:ring-1 focus:ring-indigo-500 focus:outline-none text-xs"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-slate-450 block mb-1 text-slate-500">Correo Electrónico *</label>
                      <input
                        type="email"
                        required
                        placeholder="ejemplo@clase.edu.ar"
                        value={crEmail}
                        onChange={(e) => setCrEmail(e.target.value)}
                        className="w-full px-2.5 py-2.5 border border-slate-200 rounded-lg text-slate-800 focus:ring-1 focus:ring-indigo-500 focus:outline-none text-xs"
                      />
                    </div>
                    <div>
                      <label className="text-slate-450 block mb-1 text-slate-500">Teléfono Enlace</label>
                      <input
                        type="text"
                        placeholder="Ej: +549..."
                        value={crTel}
                        onChange={(e) => setCrTel(e.target.value)}
                        className="w-full px-2.5 py-2.5 border border-slate-200 rounded-lg text-slate-800 focus:ring-1 focus:ring-indigo-500 focus:outline-none text-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-slate-450 block mb-1 text-slate-500">Rol de Sistema</label>
                      <select
                        value={crRol}
                        onChange={(e) => setCrRol(e.target.value as any)}
                        className="w-full px-2.5 py-2.5 border border-slate-200 rounded-lg text-slate-800 focus:ring-1 focus:ring-indigo-500 focus:outline-none text-xs bg-white"
                      >
                        <option value="estudiante">Estudiante base</option>
                        <option value="delegado">Delegado regional</option>
                        <option value="admin">Administrador</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-slate-450 block mb-1 text-slate-500">Provincia Asignada</label>
                      <select
                        value={crProv}
                        onChange={(e) => setCrProv(e.target.value)}
                        className="w-full px-2.5 py-2.5 border border-slate-200 rounded-lg text-slate-800 focus:ring-1 focus:ring-indigo-500 focus:outline-none text-xs bg-white"
                      >
                        {provinces.map(p => (
                          <option key={p.id} value={p.id}>{p.nombre}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-slate-450 block mb-1 text-slate-500">Asignar Cargo Oficial presets *</label>
                    <select
                      value={crCargo}
                      onChange={(e) => setCrCargo(e.target.value)}
                      className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-xs bg-white text-slate-850"
                    >
                      {ARG_CARGOS_LIST.map((c, i) => (
                        <option key={i} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-slate-450 block mb-1 text-slate-500">Escuela Secundaria / Colegio</label>
                    <input
                      type="text"
                      placeholder="Ej: Colegio Mayor N° 1 de Córdoba"
                      value={crCentro}
                      onChange={(e) => setCrCentro(e.target.value)}
                      className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-slate-850 focus:ring-1 focus:ring-indigo-500 focus:outline-none text-xs"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-indigo-650 hover:bg-indigo-700 bg-indigo-600 text-white font-bold rounded-xl shadow-md transition-all cursor-pointer text-center"
                  >
                    Inscribir con Voto Habilitado
                  </button>
                </form>
              </div>
            )}
          </div>

          {/* Right Block: General users catalog */}
          <div className="lg:col-span-8 bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-2 border-b border-slate-150">
              <h3 className="font-extrabold text-xs text-slate-400 uppercase tracking-wider">Padrón Nacional Completo ({users.length} Registros)</h3>
              <input
                type="text"
                placeholder="Filtrar integrantes por texto..."
                value={searchUsersQuery}
                onChange={(e) => setSearchUsersQuery(e.target.value)}
                className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-medium w-full sm:w-60 text-slate-850 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-600" id="users-general-table">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-400 font-extrabold">
                    <th className="py-2 px-2">Datos Personales / DNI</th>
                    <th className="py-2 px-2">Provincia y Base</th>
                    <th className="py-2 px-2">Cargo / Rol</th>
                    <th className="py-2 px-2">Ingreso</th>
                    <th className="py-2 px-2 text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredGeneralUsers.map((u) => (
                    <tr key={u.dni} className="border-b border-slate-100 hover:bg-slate-50/50">
                      <td className="py-3 px-2 font-bold text-slate-800">
                        <p>{u.nombre}</p>
                        <span className="font-mono text-[9px] text-[#2563EB] bg-[#2563EB]/5 border border-[#2563EB]/10 px-1.5 py-0.2 rounded mt-0.5 inline-block">DNI {u.dni}</span>
                      </td>
                      <td className="py-3 px-2">
                        <p className="font-semibold text-slate-700">{getProvinceName(u.provinciaId)}</p>
                        <p className="text-[10px] text-slate-450 line-clamp-1">{u.centroEstudiantes}</p>
                      </td>
                      <td className="py-3 px-2">
                        <span className="text-slate-800 font-bold block text-[11px] truncate max-w-[150px]" title={u.cargo}>
                          {u.cargo || 'Asambleísta de base'}
                        </span>
                        <span className={`px-1.5 py-0.2 rounded text-[10px] font-bold ${
                          u.rol === 'admin' ? 'bg-indigo-100 text-indigo-800' : u.rol === 'delegado' ? 'bg-[#75AADB]/20 text-[#2563EB]' : 'bg-slate-100 text-slate-600'
                        }`}>
                          {u.rol === 'admin' ? 'Coordinador' : u.rol === 'delegado' ? 'Delegado' : 'Estudiante'}
                        </span>
                      </td>
                      <td className="py-3 px-2">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          u.aprobado 
                            ? 'bg-emerald-100 text-emerald-800' 
                            : 'bg-amber-50 text-amber-600 italic border border-amber-100'
                        }`}>
                          {u.aprobado ? 'Homologado' : 'Pendiente'}
                        </span>
                        {u.votoHabilitado === false && (
                          <span className="text-[10px] text-rose-500 font-extrabold block mt-0.5 uppercase tracking-wider">Voto Suspendido</span>
                        )}
                      </td>
                      <td className="py-3 px-2 text-right">
                        <div className="flex justify-end space-x-1.5">
                          <button
                            onClick={() => handleStartEditUser(u)}
                            className="p-1.5 bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-lg transition-colors cursor-pointer text-center"
                            title="Editar Datos"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          {u.dni !== currentUser?.dni && (
                            <button
                              onClick={() => {
                                if (confirm(`¿Está seguro de que desea eliminar permanentemente al usuario ${u.nombre} (DNI ${u.dni}) del padrón federal?`)) {
                                  onDeleteUser(u.dni);
                                  logAction('ELIMINAR PADRÓN', currentUser.nombre, `Eliminó registro definitivo del DNI ${u.dni}`);
                                }
                              }}
                              className="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg transition-colors cursor-pointer text-center"
                              title="Eliminar"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB D: NEWS MANAGEMENT WORKSPACE (ADMIN ONLY) */}
      {activeSubTab === 'news' && hasAdminAccess && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="admin-news-workspace">
          {/* Form write block */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-5">
            <h3 className="font-extrabold text-xs text-slate-400 uppercase tracking-wider pb-2 border-b border-slate-150">Redactar Comunicado de Prensa Nacional</h3>
            
            <form onSubmit={handleNewsSubmit} className="space-y-4 text-xs font-semibold">
              <div className="space-y-1">
                <label htmlFor="ns-titulo" className="text-slate-500 block">Título del Artículo *</label>
                <input
                  id="ns-titulo"
                  type="text"
                  required
                  placeholder="Ej: Confederación lanza primer pliego nacional de becas técnicas..."
                  value={newsTitle}
                  onChange={(e) => setNewsTitle(e.target.value)}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-xs font-medium focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label htmlFor="ns-cap" className="text-slate-500 block">Categoría Editorial *</label>
                  <select
                    id="ns-cap"
                    value={newsCat}
                    onChange={(e) => setNewsCat(e.target.value as any)}
                    className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-xs bg-white focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800"
                  >
                    <option value="Nacional">Nacional (Todo el País)</option>
                    <option value="Provincial">Provincial</option>
                    <option value="Becas">Informativo Becas</option>
                    <option value="Cultura">Cultura y Deporte</option>
                    <option value="Institucional">Institucional / Internas</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label htmlFor="ns-img" className="text-slate-500 block">URL de Imagen Ilustrativa (Unsplash)</label>
                  <input
                    id="ns-img"
                    type="text"
                    placeholder="https://images.unsplash.com/..."
                    value={newsImg}
                    onChange={(e) => setNewsImg(e.target.value)}
                    className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-xs font-medium focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-850"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="ns-copete" className="text-slate-500 block">Copete (Resumen Breve) *</label>
                <input
                  id="ns-copete"
                  type="text"
                  required
                  placeholder="Escribe un resumen de una sola línea para llamar la atención en el grid..."
                  value={newsCopete}
                  onChange={(e) => setNewsCopete(e.target.value)}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-xs font-medium focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-855"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="ns-content" className="text-slate-500 block">Contenido del Comunicado (Párrafos) *</label>
                <textarea
                  id="ns-content"
                  required
                  rows={6}
                  placeholder="Toda la investigación o crónica informativa..."
                  value={newsContent}
                  onChange={(e) => setNewsContent(e.target.value)}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-xs font-light focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800 leading-relaxed"
                />
              </div>

              <button
                id="news-publish-btn"
                type="submit"
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs shadow-md transition-all cursor-pointer"
              >
                Publicar Comunicado de Prensa Oficial
              </button>
            </form>
          </div>

          {/* List existing articles to delete */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-4">
            <h3 className="font-extrabold text-xs text-slate-400 uppercase tracking-wider pb-2 border-b border-slate-150">Gacetas de Prensa Históricas</h3>
            <div className="space-y-3 max-h-[450px] overflow-y-auto pr-1">
              {news.map((item) => (
                <div key={item.id} className="flex justify-between items-center p-3 bg-slate-50 rounded-xl border border-slate-150 text-xs text-slate-750">
                  <div className="max-w-[80%]">
                    <div className="font-semibold text-slate-800 line-clamp-1">{item.titulo}</div>
                    <div className="text-[10px] text-slate-400 mt-1">{item.fecha} • {item.categoria}</div>
                  </div>
                  <button
                    id={`delete-news-btn-${item.id}`}
                    onClick={() => {
                      if (confirm('¿Desea dar de baja esta gaceta definitivamente de los registros?')) {
                        onDeleteNews(item.id);
                        logAction('NOTICIA_BAJA', currentUser.nombre, `Dio de baja el artículo N° ${item.id}`);
                      }
                    }}
                    className="p-1.5 text-rose-500 hover:bg-rose-50 hover:text-rose-750 duration-150 rounded-lg cursor-pointer animate-pulse"
                    title="Eliminar Noticia"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB E: PROVINCES AND SECTORS RATIFICATION (ADMIN ONLY) */}
      {activeSubTab === 'districts' && hasAdminAccess && (
        <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-4 animate-fade-in" id="admin-districts-workspace">
          <div className="flex justify-between items-center pb-2 border-b border-slate-150">
            <h3 className="font-extrabold text-xs text-slate-400 uppercase tracking-wider">Bases del Consorcio por Distrito Federal (Provincias 1 a 24)</h3>
            <span className="text-[10px] text-slate-505 font-bold text-slate-400">Modifica el recuento de asambleas escolares asignadas</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600" id="districts-admin-table">
              <thead>
                <tr className="border-b border-slate-200 text-slate-400 font-extrabold text-[10px] uppercase">
                  <th className="py-2.5 px-3">N° Distrito</th>
                  <th className="py-2.5 px-3">Nombre de Provincia</th>
                  <th className="py-2.5 px-3 text-center">Centros Activos</th>
                  <th className="py-2.5 px-3 text-center">Estudiantes Registrados</th>
                  <th className="py-2.5 px-3">Delegación Enlace</th>
                  <th className="py-2.5 px-3 text-center">Configurar</th>
                </tr>
              </thead>
              <tbody>
                {provinces.map((prov) => {
                  const isEditing = editingDistrictId === prov.id;
                  const currentDelegate = users.find(u => u.dni === prov.delegadoPrincipal);

                  return (
                    <tr key={prov.id} className="border-b border-slate-100 hover:bg-slate-50/50">
                      <td className="py-3 px-3 font-mono font-bold text-slate-400">{prov.numeroDistrito}</td>
                      <td className="py-3 px-3 font-semibold text-slate-800">{prov.nombre}</td>
                      
                      {/* Active centers edit */}
                      <td className="py-3 px-3 text-center font-mono">
                        {isEditing ? (
                          <input
                            id={`edit-centros-${prov.id}`}
                            type="number"
                            value={editCentros}
                            onChange={(e) => setEditCentros(Number(e.target.value))}
                            className="w-14 rounded border border-slate-300 py-0.5 px-1 bg-white text-slate-850 text-center text-xs"
                          />
                        ) : (
                          prov.centrosActivos
                        )}
                      </td>

                      {/* Registered pupils count */}
                      <td className="py-3 px-3 text-center font-mono">
                        {isEditing ? (
                          <input
                            id={`edit-estudiantes-${prov.id}`}
                            type="number"
                            value={editEstudiantes}
                            onChange={(e) => setEditEstudiantes(Number(e.target.value))}
                            className="w-20 rounded border border-slate-300 py-0.5 px-1 bg-white text-slate-855 text-center text-xs"
                          />
                        ) : (
                          prov.estudiantesRegistrados
                        )}
                      </td>

                      {/* Delegation direct link */}
                      <td className="py-3 px-3 text-slate-700 font-medium">
                        {isEditing ? (
                          <select
                            id={`edit-delegado-${prov.id}`}
                            value={editDelegadoDni}
                            onChange={(e) => setEditDelegadoDni(e.target.value)}
                            className="rounded border border-slate-200 py-0.5 px-1 bg-white text-slate-800 text-xs"
                          >
                            <option value="">Sin designado</option>
                            {users
                              .filter(u => u.aprobado && u.rol === 'delegado' && u.provinciaId === prov.id)
                              .map(u => (
                                <option key={u.dni} value={u.dni}>{u.nombre} (DNI {u.dni})</option>
                              ))
                            }
                          </select>
                        ) : (
                          currentDelegate ? (
                            <span className="font-extrabold text-blue-700">{currentDelegate.nombre}</span>
                          ) : (
                            <span className="text-slate-400 italic">No designado</span>
                          )
                        )}
                      </td>

                      {/* Action save/cancel */}
                      <td className="py-3 px-3 text-center">
                        {isEditing ? (
                          <div className="flex justify-center space-x-1.5">
                            <button
                              id={`save-dist-btn-${prov.id}`}
                              onClick={() => saveDistrictEdits(prov.id)}
                              className="p-1 text-emerald-600 hover:bg-emerald-50 rounded"
                              title="Guardar cambios"
                            >
                              <Save className="w-4 h-4" />
                            </button>
                            <button
                              id={`cancel-dist-edit-${prov.id}`}
                              onClick={() => setEditingDistrictId(null)}
                              className="p-1 text-slate-400 hover:bg-slate-100 rounded text-xs font-bold"
                            >
                              X
                            </button>
                          </div>
                        ) : (
                          <button
                            id={`edit-dist-trigger-${prov.id}`}
                            onClick={() => startEditingDistrict(prov)}
                            className="px-2 py-1 bg-indigo-50 border border-indigo-100 hover:bg-indigo-100/70 text-indigo-600 font-extrabold text-[10px] rounded"
                          >
                            Editar
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB F: SYSTEM FUNCTIONS & EXECUTIVE LOGS CONSOLE (ADMIN ONLY) */}
      {activeSubTab === 'executive_console' && hasAdminAccess && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fade-in" id="executive-system-console">
          
          {/* Action trigger deck */}
          <div className="lg:col-span-12 xl:col-span-8 bg-slate-900 text-slate-100 rounded-3xl p-6 border border-slate-800 shadow-xl space-y-6">
            <div className="border-b border-slate-800 pb-3 flex justify-between items-center">
              <div>
                <h3 className="text-md font-black text-amber-400 flex items-center space-x-2">
                  <ShieldCheck className="w-5 h-5" />
                  <span>Consola Gubernamental de Simulación y Protocolo Avanzado</span>
                </h3>
                <p className="text-xs text-slate-400">Controles analíticos de contingencia federal.</p>
              </div>
              <span className="text-[9px] font-mono bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded border border-amber-500/20 uppercase tracking-widest font-black animate-pulse">SISTEMA CONCORDIA</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              
              {/* Emergency suspension */}
              <div className="bg-slate-800/80 p-4 rounded-2xl border border-slate-750 flex flex-col justify-between">
                <div className="space-y-1">
                  <span className="font-extrabold text-xs text-red-400 uppercase tracking-wide block">Intervención Sanitaria</span>
                  <p className="text-[10px] text-slate-400 leading-tight">Establecer receso extraordinario de debates por 15 minutos de forma automática.</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    logAction('CUARTO INTERMEDIO', currentUser.nombre, 'Mesa Directiva decretó cuarto intermedio preventivo de 15 minutos');
                    alert('⚠️ SISTEMA DE ASAMBLEA: Se ha emitido el alerta de Cuarto Intermedio Emergente de 15 minutos por el sistema general de altoparlantes virtuales.');
                  }}
                  className="mt-3 w-full py-2 bg-red-650 hover:bg-red-750 bg-rose-600 font-bold text-[10px] uppercase text-white rounded-lg cursor-pointer"
                >
                  Decretar 15 min Receso
                </button>
              </div>

              {/* Set Quorum Criteria dropdown */}
              <div className="bg-slate-800/80 p-4 rounded-2xl border border-slate-750 flex flex-col justify-between text-xs">
                <div className="space-y-1">
                  <span className="font-extrabold text-xs text-amber-400 uppercase tracking-wide block">Criterio Electoral</span>
                  <p className="text-[10px] text-slate-400 leading-tight">Configura la regla matemática para sancionar leyes federales.</p>
                </div>
                <div className="space-y-2 mt-3">
                  <select
                    value={quorumCriterion}
                    onChange={(e) => {
                      const choice = e.target.value as any;
                      setQuorumCriterion(choice);
                      logAction('REGLA CÓMPUTO', currentUser.nombre, `Estableció criterio de votación a: ${choice.toUpperCase()}`);
                      alert(`Criterio de quórum parlamentario reconfigurado a: ${choice === 'simple' ? 'Unidad Simple (50%+1)' : choice === 'qualified' ? 'Mayoría Calificada (2/3 de Bancas)' : 'Mayoría Absoluta'}`);
                    }}
                    className="w-full px-2 py-1.5 bg-slate-900 border border-slate-700 text-white rounded-md text-[11px]"
                  >
                    <option value="simple">Mayoría Simple (50% + 1)</option>
                    <option value="qualified">Mayoría Calificada (2/3 de bancas)</option>
                    <option value="absolute">Mayoría Absoluta Federal</option>
                  </select>
                </div>
              </div>

              {/* Export padrón database as JSON credential file */}
              <div className="bg-slate-800/80 p-4 rounded-2xl border border-slate-750 flex flex-col justify-between">
                <div className="space-y-1">
                  <span className="font-extrabold text-[#75AADB] text-xs uppercase tracking-wide block">Padrón Digital Dump</span>
                  <p className="text-[10px] text-slate-400 leading-tight">Respaldar los DNIs habilitados y cargos para auditorías de la Dirección de Educación.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowJsonDump(!showJsonDump)}
                  className="mt-3 w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-[10px] rounded-lg cursor-pointer"
                >
                  {showJsonDump ? 'Ocultar Respaldo' : 'Descargar JSON Dump'}
                </button>
              </div>

            </div>

            {/* Simulated Live Action Log stream */}
            <div className="space-y-2">
              <h4 className="text-xs font-black text-slate-350 uppercase tracking-widest flex items-center">
                <span>Registro de Eventos en Tiempo Real (Mesa de Control)</span>
              </h4>
              <div className="bg-slate-950 p-4 rounded-2xl font-mono text-[10px] text-[#A7F3D0] space-y-1.5 max-h-52 overflow-y-auto border border-slate-800">
                {auditLogs.map((log, idx) => (
                  <p key={idx} className="leading-relaxed border-b border-white/5 pb-1">
                    <span className="text-slate-500 font-semibold mr-1">[{log.time}]</span>
                    <span className="text-yellow-400 font-extrabold py-0.5 px-1 rounded uppercase bg-yellow-405/5 text-[9px] mr-1.5 inline-block">{log.action}</span>
                    <span className="text-white font-bold mr-1.5">{log.actor}:</span>
                    <span className="text-slate-300 italic">{log.info}</span>
                  </p>
                ))}
              </div>
            </div>

            {/* JSON Dump Area collapse */}
            {showJsonDump && (
              <div className="space-y-2 animate-fade-in" id="json-backup-view text-xs">
                <h4 className="text-xs font-extrabold text-indigo-400">Padrón Federal Serializado</h4>
                <textarea
                  readOnly
                  rows={8}
                  value={JSON.stringify(users.map(u => ({ nombre: u.nombre, DNI: u.dni, cargo: u.cargo, rol: u.rol, aprobado: u.aprobado, votoHabilitado: u.votoHabilitado !== false })), null, 2)}
                  className="w-full p-3 bg-slate-950 font-mono text-[10px] rounded-xl text-indigo-300 border border-slate-800"
                />
                <p className="text-[10px] text-slate-500">Puedes copiar este JSON de respaldo para archivar en registros de asambleas zonales.</p>
              </div>
            )}
          </div>

          {/* Statistics summary with circle */}
          <div className="lg:col-span-12 xl:col-span-4 bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-4 text-slate-700">
            <h3 className="font-extrabold text-xs text-slate-400 uppercase tracking-wider pb-2 border-b border-slate-150">Auditoría Gráfica Padrón</h3>
            
            <div className="p-4 bg-indigo-50/50 rounded-2xl border border-indigo-100/60 space-y-3">
              <span className="block text-xs font-black text-indigo-900 uppercase">Métricas de Concurrencia</span>
              
              <div className="flex justify-between items-center text-xs">
                <span>Homologados (Ingreso)</span>
                <span className="font-mono font-bold text-slate-800">{approvedUsers.length}</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-1.5">
                <div 
                  className="bg-indigo-600 h-1.5 rounded-full" 
                  style={{ width: `${(approvedUsers.length / (users.length || 1)) * 100}%` }}
                ></div>
              </div>

              <div className="flex justify-between items-center text-xs">
                <span>Sufragantes con Voto Suspendido</span>
                <span className="font-mono font-bold text-rose-600">{approvedUsers.filter(u => u.votoHabilitado === false).length}</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-1.5">
                <div 
                  className="bg-rose-500 h-1.5 rounded-full" 
                  style={{ width: `${(approvedUsers.filter(u => u.votoHabilitado === false).length / (approvedUsers.length || 1)) * 100}%` }}
                ></div>
              </div>

              <div className="text-[10px] text-slate-400 font-light leading-tight pt-2">
                * Por disposición del Congreso, todas las tasas de suspensiones deben registrarse bajo conformidad de un acta grabada por el Presidente Técnico de Mesa o Delegado.
              </div>
            </div>

            <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100 flex items-start space-x-2">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div className="text-[11px] text-amber-800 font-medium leading-relaxed">
                <strong>Advertencia de Seguridad Federal:</strong> El borrado persistente de miembros o la revocación del sufragio inhabilitará la capacidad del delegado afectado de responder mociones, votar propuestas parlamentarias o ratificar secretarías.
              </div>
            </div>

          </div>

        </div>
      )}

    </div>
  );
};
