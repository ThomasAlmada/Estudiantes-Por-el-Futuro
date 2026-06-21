import { useState, useEffect } from 'react';
import { 
  User, 
  ProvinceDistrict, 
  Secretariat, 
  NewsArticle, 
  AttendanceSession, 
  FinancialMovement, 
  SecretariatTask,
  Motion,
  ProjectLaw,
  SchoolAffiliation,
  Sanction,
  NationalSeat,
  Statute,
  ParliamentarySessionState
} from './types';
import {
  INITIAL_USERS,
  INITIAL_PROVINCES,
  INITIAL_SECRETARIATS,
  INITIAL_NEWS,
  INITIAL_ATTENDANCE,
  INITIAL_SEATS,
  INITIAL_STATUTES
} from './data/initialData';

// Component imports
import { MapArgentina } from './components/MapArgentina';
import { WelcomePanel } from './components/WelcomePanel';
import { AuthPanel } from './components/AuthPanel';
import { AttendancePanel } from './components/AttendancePanel';
import { SecretariatPanel } from './components/SecretariatPanel';
import { AdminPanel } from './components/AdminPanel';
import { ProfilePanel } from './components/ProfilePanel';
import { LegislativePanel } from './components/LegislativePanel';
import { ColegiosPanel } from './components/ColegiosPanel';
import { BancasEstatutoPanel } from './components/BancasEstatutoPanel';
import { SancionesPanel } from './components/SancionesPanel';

// Icons
import {
  Newspaper,
  Map,
  Users,
  Briefcase,
  Shield,
  LogOut,
  Award,
  Menu,
  X,
  MapPin,
  CheckCircle,
  Scale,
  Vote,
  Compass,
  School,
  FileText
} from 'lucide-react';

import { motion } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('inicio');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // States with Local Storage Lazy-Loads
  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('renace_users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  const [provinces, setProvinces] = useState<ProvinceDistrict[]>(() => {
    const saved = localStorage.getItem('renace_provinces');
    return saved ? JSON.parse(saved) : INITIAL_PROVINCES;
  });

  const [secretariats, setSecretariats] = useState<Secretariat[]>(() => {
    const saved = localStorage.getItem('renace_secretariats');
    return saved ? JSON.parse(saved) : INITIAL_SECRETARIATS;
  });

  const [news, setNews] = useState<NewsArticle[]>(() => {
    const saved = localStorage.getItem('renace_news');
    return saved ? JSON.parse(saved) : INITIAL_NEWS;
  });

  const [sessions, setSessions] = useState<AttendanceSession[]>(() => {
    const saved = localStorage.getItem('renace_sessions');
    return saved ? JSON.parse(saved) : INITIAL_ATTENDANCE;
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('renace_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  // NEW EPEF STATES
  const [motions, setMotions] = useState<Motion[]>(() => {
    const saved = localStorage.getItem('renace_motions');
    return saved ? JSON.parse(saved) : [];
  });

  const [laws, setLaws] = useState<ProjectLaw[]>(() => {
    const saved = localStorage.getItem('renace_laws');
    return saved ? JSON.parse(saved) : [];
  });

  const [statutes, setStatutes] = useState<Statute[]>(() => {
    const saved = localStorage.getItem('renace_statutes');
    return saved ? JSON.parse(saved) : INITIAL_STATUTES;
  });

  const [affiliations, setAffiliations] = useState<SchoolAffiliation[]>(() => {
    const saved = localStorage.getItem('renace_affiliations');
    return saved ? JSON.parse(saved) : [];
  });

  const [sanctions, setSanctions] = useState<Sanction[]>(() => {
    const saved = localStorage.getItem('renace_sanctions');
    return saved ? JSON.parse(saved) : [];
  });

  const [seats, setSeats] = useState<NationalSeat[]>(() => {
    const saved = localStorage.getItem('renace_seats');
    return saved ? JSON.parse(saved) : INITIAL_SEATS;
  });

  const [parliSession, setParliSession] = useState<ParliamentarySessionState>(() => {
    const saved = localStorage.getItem('renace_parli_session');
    const parsed = saved ? JSON.parse(saved) : null;
    return {
      titulo: parsed?.titulo || 'Sesión Legislativa Federal Activa epef.arg.',
      estado: parsed?.estado || 'abierta',
      inicio: parsed?.inicio || new Date().toISOString(),
      oradorDni: parsed?.oradorDni || null,
      pedidosPalabra: parsed?.pedidosPalabra || []
    };
  });

  // Keep Local Storage synced
  useEffect(() => {
    localStorage.setItem('renace_parli_session', JSON.stringify(parliSession));
  }, [parliSession]);

  useEffect(() => {
    localStorage.setItem('renace_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('renace_provinces', JSON.stringify(provinces));
  }, [provinces]);

  useEffect(() => {
    localStorage.setItem('renace_secretariats', JSON.stringify(secretariats));
  }, [secretariats]);

  useEffect(() => {
    localStorage.setItem('renace_news', JSON.stringify(news));
  }, [news]);

  useEffect(() => {
    localStorage.setItem('renace_sessions', JSON.stringify(sessions));
  }, [sessions]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('renace_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('renace_current_user');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('renace_motions', JSON.stringify(motions));
  }, [motions]);

  useEffect(() => {
    localStorage.setItem('renace_laws', JSON.stringify(laws));
  }, [laws]);

  useEffect(() => {
    localStorage.setItem('renace_statutes', JSON.stringify(statutes));
  }, [statutes]);

  useEffect(() => {
    localStorage.setItem('renace_affiliations', JSON.stringify(affiliations));
  }, [affiliations]);

  useEffect(() => {
    localStorage.setItem('renace_sanctions', JSON.stringify(sanctions));
  }, [sanctions]);

  useEffect(() => {
    localStorage.setItem('renace_seats', JSON.stringify(seats));
  }, [seats]);

  // Handle selected province from map tab
  const [activeProv, setActiveProv] = useState<ProvinceDistrict | null>(null);

  const handleSelectProvinceOnMap = (p: ProvinceDistrict) => {
    setActiveProv(p);
  };

  // State modification Handlers

  // 1. Auth handlers
  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setActiveTab('inicio');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveTab('inicio');
  };

  const handleRegisterUser = (newUser: User) => {
    setUsers(prev => [...prev, newUser]);
  };

  // Update contact information from perfil
  const handleUpdateContactInfo = (dni: string, email: string, telefono: string) => {
    setUsers(prev => prev.map(u => u.dni === dni ? { ...u, email, telefono } : u));
    if (currentUser && currentUser.dni === dni) {
      setCurrentUser(prev => prev ? { ...prev, email, telefono } : null);
    }
  };

  const handleUpdateAvatar = (dni: string, avatarUrl: string) => {
    setUsers(prev => prev.map(u => u.dni === dni ? { ...u, avatarUrl } : u));
    if (currentUser && currentUser.dni === dni) {
      setCurrentUser(prev => prev ? { ...prev, avatarUrl } : null);
    }
  };

  const handlePedirPalabra = (dni: string) => {
    setParliSession(prev => {
      const queue = prev.pedidosPalabra || [];
      const updated = queue.includes(dni)
        ? queue.filter(d => d !== dni)
        : [...queue, dni];
      return {
        ...prev,
        pedidosPalabra: updated
      };
    });
  };

  const handleDarPalabra = (dni: string | null) => {
    setParliSession(prev => {
      const queue = prev.pedidosPalabra || [];
      const updated = dni ? queue.filter(d => d !== dni) : queue;
      return {
        ...prev,
        oradorDni: dni,
        pedidosPalabra: updated
      };
    });
  };

  const handleSacarPalabra = () => {
    setParliSession(prev => ({
      ...prev,
      oradorDni: null
    }));
  };

  const handleCambiarEstadoSesion = (estado: ParliamentarySessionState['estado']) => {
    setParliSession(prev => ({
      ...prev,
      estado
    }));
  };

  // 2. News/Likes handlers
  const handleLikeNews = (id: string) => {
    setNews(prev => prev.map(n => n.id === id ? { ...n, likes: n.likes + 1 } : n));
  };

  const handlePublishNews = (article: NewsArticle) => {
    setNews(prev => [article, ...prev]);
  };

  const handleDeleteNews = (id: string) => {
    setNews(prev => prev.filter(n => n.id !== id));
  };

  // 3. Attendance handlers
  const handleAddSession = (newSession: AttendanceSession) => {
    setSessions(prev => [newSession, ...prev]);
  };

  const handleToggleSessionState = (sessionId: string) => {
    setSessions(prev => prev.map(s => {
      if (s.id === sessionId) {
        return {
          ...s,
          estado: s.estado === 'abierta' ? 'cerrada' : 'abierta'
        };
      }
      return s;
    }));
  };

  const handleToggleUserAttendance = (sessionId: string, dni: string, user: User, isPresent: boolean) => {
    setSessions(prev => prev.map(s => {
      if (s.id === sessionId) {
        const records = { ...s.registros };
        records[dni] = {
          dni,
          nombre: user.nombre,
          provinciaId: user.provinciaId,
          rol: user.rol,
          presente: isPresent,
          timestamp: new Date().toISOString()
        };
        return { ...s, registros: records };
      }
      return s;
    }));
  };

  const handleUpdateSessionRecords = (sessionId: string, records: { [dni: string]: any }) => {
    setSessions(prev => prev.map(s => s.id === sessionId ? { ...s, registros: records } : s));
  };

  // 4. Secretariat handlers
  const handleAddFinancialMovement = (secretariatId: string, movement: FinancialMovement) => {
    setSecretariats(prev => prev.map(sec => {
      if (sec.id === secretariatId && sec.presupuesto) {
        const updatedMvt = [movement, ...sec.presupuesto.movimientos];
        const updatedSpent = movement.tipo === 'egreso' 
          ? sec.presupuesto.gastado + movement.monto 
          : sec.presupuesto.gastado - movement.monto;

        return {
          ...sec,
          presupuesto: {
            ...sec.presupuesto,
            gastado: Math.max(0, updatedSpent),
            movimientos: updatedMvt
          }
        };
      }
      return sec;
    }));
  };

  const handleToggleTaskState = (secretariatId: string, taskId: string) => {
    setSecretariats(prev => prev.map(sec => {
      if (sec.id === secretariatId) {
        const updatedTasks = sec.tareas.map(t => t.id === taskId ? { ...t, completada: !t.completada } : t);
        return { ...sec, tareas: updatedTasks };
      }
      return sec;
    }));
  };

  const handleAddTask = (secretariatId: string, task: SecretariatTask) => {
    setSecretariats(prev => prev.map(sec => {
      if (sec.id === secretariatId) {
        return { ...sec, tareas: [...sec.tareas, task] };
      }
      return sec;
    }));
  };

  const handleAddProject = (secretariatId: string, projectNameValue: string) => {
    setSecretariats(prev => prev.map(sec => {
      if (sec.id === secretariatId) {
        return { ...sec, proyectosActivos: [...sec.proyectosActivos, projectNameValue] };
      }
      return sec;
    }));
  };

  // 5. Admin handlers
  const handleApproveUser = (dni: string, customFields?: Partial<User>) => {
    setUsers(prev => prev.map(u => u.dni === dni ? { ...u, aprobado: true, ...customFields } : u));
    alert('Usuario homologado en el padrón nacional con éxito.');
  };

  const handleRejectUser = (dni: string) => {
    setUsers(prev => prev.filter(u => u.dni !== dni));
    alert('Solicitud de usuario descartada.');
  };

  const handleUpdateProvince = (id: string, updatedProvince: Partial<ProvinceDistrict>) => {
    setProvinces(prev => prev.map(p => p.id === id ? { ...p, ...updatedProvince } : p));
  };

  const handleCreateUser = (newUser: User) => {
    setUsers(prev => [...prev, newUser]);
  };

  const handleDeleteUser = (dni: string) => {
    setUsers(prev => prev.filter(u => u.dni !== dni));
  };

  const handleUpdateUser = (dni: string, updatedFields: Partial<User>) => {
    setUsers(prev => prev.map(u => u.dni === dni ? { ...u, ...updatedFields } : u));
    if (currentUser && currentUser.dni === dni) {
      setCurrentUser(prev => prev ? { ...prev, ...updatedFields } : null);
    }
  };

  // NEW EPEF HANDLERS
  const handleAddMotion = (newMotion: Motion) => {
    setMotions(prev => [newMotion, ...prev]);
  };

  const handleVoteMotion = (id: string, voteType: 'favor' | 'contra' | 'abstencion') => {
    if (!currentUser) {
      alert('Debe iniciar sesión para emitir su voto.');
      return;
    }

    if (currentUser.votoHabilitado === false) {
      alert('⚠️ Su derecho al voto ha sido suspendido temporalmente por el Administrador o Presidente de Mesa. Por favor póngase en contacto con la Mesa Federal para regularizar su estado de Representación.');
      return;
    }

    const targetMotion = motions.find(m => m.id === id);
    if (!targetMotion) return;

    const voters = targetMotion.votantesDnis || [];
    if (voters.includes(currentUser.dni)) {
      alert('⚠️ Ya ha registrado su voto para esta moción. El sistema EPEF prohíbe el voto múltiple para asegurar la transparencia democrática.');
      return;
    }

    setMotions(prev => prev.map(m => {
      if (m.id === id) {
        const detail = {
          dni: currentUser.dni,
          nombre: currentUser.nombre,
          provinciaId: currentUser.provinciaId,
          tipoVoto: voteType,
          fecha: new Date().toISOString()
        };
        return {
          ...m,
          votosFavor: voteType === 'favor' ? m.votosFavor + 1 : m.votosFavor,
          votosEnContra: voteType === 'contra' ? m.votosEnContra + 1 : m.votosEnContra,
          votosAbstencion: voteType === 'abstencion' ? (m.votosAbstencion || 0) + 1 : (m.votosAbstencion || 0),
          votantesDnis: [...voters, currentUser.dni],
          votosDetallados: [...(m.votosDetallados || []), detail]
        };
      }
      return m;
    }));

    alert('¡Tu voto fue ponderado y registrado exitosamente en la asamblea virtual!');
  };

  const handleFinalizeMotion = (id: string, estado: 'aprobada' | 'rechazada') => {
    setMotions(prev => prev.map(m => {
      if (m.id === id) {
        return { ...m, estado };
      }
      return m;
    }));
  };

  const handleDeleteMotion = (id: string) => {
    setMotions(prev => prev.filter(m => m.id !== id));
  };

  const handleAddLaw = (newLaw: ProjectLaw) => {
    setLaws(prev => [newLaw, ...prev]);
  };

  const handleUpdateLawStatus = (id: string, newStatus: ProjectLaw['estado']) => {
    setLaws(prev => prev.map(l => l.id === id ? { ...l, estado: newStatus } : l));
  };

  const handleDeleteLaw = (id: string) => {
    setLaws(prev => prev.filter(l => l.id !== id));
  };

  const handleAddAffiliation = (newAff: SchoolAffiliation) => {
    setAffiliations(prev => [newAff, ...prev]);
  };

  const handleApproveAffiliation = (id: string) => {
    const targetAff = affiliations.find(a => a.id === id);
    if (!targetAff) return;
    
    setAffiliations(prev => prev.map(a => a.id === id ? { ...a, estado: 'aprobada' } : a));
    
    // Update province/district stats
    setProvinces(prev => prev.map(p => {
      if (p.id === targetAff.provinciaId) {
        return {
          ...p,
          centrosActivos: p.centrosActivos + 1,
          estudiantesRegistrados: p.estudiantesRegistrados + targetAff.matriculaEstudiantes
        };
      }
      return p;
    }));
  };

  const handleRejectAffiliation = (id: string) => {
    setAffiliations(prev => prev.map(a => a.id === id ? { ...a, estado: 'rechazada' } : a));
  };

  const handleDisaffiliateSchool = (id: string) => {
    const targetAff = affiliations.find(a => a.id === id);
    if (!targetAff) return;
    setAffiliations(prev => prev.filter(a => a.id !== id));
    if (targetAff.estado === 'aprobada') {
      setProvinces(prev => prev.map(p => {
        if (p.id === targetAff.provinciaId) {
          return {
            ...p,
            centrosActivos: Math.max(0, p.centrosActivos - 1),
            estudiantesRegistrados: Math.max(0, p.estudiantesRegistrados - targetAff.matriculaEstudiantes)
          };
        }
        return p;
      }));
    }
  };

  const handleCreateSecretariat = (newSec: Secretariat) => {
    setSecretariats(prev => [...prev, newSec]);
  };

  const handleAddSanction = (newSanction: Sanction) => {
    setSanctions(prev => [newSanction, ...prev]);
  };

  const handleUpdateSanctionStatus = (id: string, newStatus: Sanction['estado']) => {
    setSanctions(prev => prev.map(s => s.id === id ? { ...s, estado: newStatus } : s));
  };

  const handleDeleteSanction = (id: string) => {
    setSanctions(prev => prev.filter(s => s.id !== id));
  };

  const handleAssignSeat = (id: string, userDni?: string, userName?: string, block?: NationalSeat['bloque']) => {
    setSeats(prev => prev.map(s => {
      if (s.id === id) {
        return {
          ...s,
          ocupanteDni: userDni,
          ocupanteNombre: userName,
          bloque: block || 'Sin Bloque',
          estado: userDni ? 'ocupada' : 'vacia'
        };
      }
      return s;
    }));
  };
  if (!currentUser) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center font-sans text-slate-100 antialiased relative overflow-hidden" id="login-guard-page">
        {/* Sky blue and white Argentine flag top decoration */}
        <div className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-r from-sky-400 via-white to-sky-400 z-10" />
        
        {/* Background ambient lighting */}
        <div className="absolute -right-40 -top-40 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-40 -bottom-40 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="w-full max-w-lg px-4 py-8 z-10 space-y-8">
          {/* Logo / Sol de Mayo Header */}
          <div className="text-center space-y-3">
             <div className="inline-flex w-16 h-16 rounded-2xl bg-amber-500 text-slate-950 items-center justify-center shadow-2xl scale-110 relative">
               <span className="absolute animate-ping w-full h-full bg-amber-500/30 rounded-2xl" />
               <Award className="w-9 h-9 text-slate-950" />
             </div>
             
             <div className="space-y-1">
               <h1 className="text-3xl font-black text-white tracking-tight leading-none">epef.arg.</h1>
               <p className="text-xs text-sky-300 font-bold uppercase tracking-widest">Estudiantes por el Futuro</p>
               <p className="text-[11px] text-slate-450 font-mono">República Argentina • Red Nacional de Centros</p>
             </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl shadow-2xl space-y-6">
            <AuthPanel
              provinces={provinces}
              users={users}
              onLogin={handleLogin}
              onRegister={handleRegisterUser}
              currentUser={currentUser}
              onLogout={handleLogout}
              affiliations={affiliations}
              onAddAffiliation={handleAddAffiliation}
            />
          </div>

          {/* Patriotic Footer signature */}
          <div className="text-center font-mono text-[10px] text-slate-500 space-y-1">
            <p className="text-slate-400">Plataforma Homologada y Auditada por Thomas Almada DNI 49993070</p>
            <p>© 2026 epef.arg. Todos los derechos reservados de soberanía estudiantil.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col font-sans text-slate-100 antialiased" id="main-app-container">
      {/* Top Banner Warning for DNI Admin indicator */}
      <div className="bg-slate-900 border-b border-slate-800 text-white py-1 px-4 text-center text-xs flex justify-center items-center space-x-2 font-mono">
        <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse"></span>
        <p>
          epef.arg. Estudiantes por el Futuro Argentina • Admin General: <span className="text-amber-400 font-bold">Thomas Almada DNI 49993070</span>
        </p>
      </div>

      {/* Primary Header/Navbar */}
      <header className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md border-b border-slate-800/80 shadow-md" id="primary-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo / Bandera */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('inicio')} id="branding-logo">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-indigo-700 to-indigo-600 text-white flex items-center justify-center shadow-lg shadow-sky-500/10">
              <Award className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <div className="font-extrabold text-white tracking-tight leading-none text-base">epef.arg.</div>
              <div className="text-[10px] text-slate-400 uppercase tracking-widest font-bold mt-1">Estudiantes organizados</div>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden xl:flex items-center space-x-0.5 overflow-x-auto py-2" id="desktop-navbar">
            <button
              onClick={() => setActiveTab('inicio')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'inicio' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Inicio
            </button>
            <button
              onClick={() => setActiveTab('mapa')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'mapa' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Mapa Distrital
            </button>
            <button
              onClick={() => setActiveTab('mociones_leyes')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'mociones_leyes' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Mociones y Proyectos
            </button>
            <button
              onClick={() => setActiveTab('bancas_estatutos')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'bancas_estatutos' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Bancas y Estatuto
            </button>
            <button
              onClick={() => setActiveTab('colegios_padron')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'colegios_padron' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Centros y DNI
            </button>
            <button
              onClick={() => setActiveTab('sanciones')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'sanciones' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Sanciones
            </button>
            <button
              onClick={() => setActiveTab('asistencia')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'asistencia' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Asistencia
            </button>
            <button
              onClick={() => setActiveTab('secretarias')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'secretarias' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Secretarías
            </button>
            <button
              onClick={() => setActiveTab('perfil')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'perfil' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Mi Perfil
            </button>

            {(currentUser?.rol === 'admin' || currentUser?.cargo?.toLowerCase().includes('presidente')) && (
              <button
                onClick={() => setActiveTab('admin')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center space-x-1 border ${
                  activeTab === 'admin' 
                    ? 'bg-amber-500 text-slate-950 border-amber-500 shadow-md' 
                    : 'text-amber-400 border-amber-500/20 hover:bg-amber-500/10'
                }`}
              >
                <Shield className="w-3.5 h-3.5" />
                <span>Mesa de Control {currentUser.rol === 'admin' ? '(Thomas)' : '(Presidente)'}</span>
              </button>
            )}
          </nav>

          {/* User Session Indicators */}
          <div className="hidden xl:flex items-center space-x-3" id="user-actions-desk">
            <div className="flex items-center space-x-3 bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-305">
              <span className="font-bold text-white max-w-[130px] truncate">{currentUser.nombre}</span>
              <span className="text-slate-705 text-slate-500">|</span>
              <button
                onClick={handleLogout}
                className="text-red-400 hover:text-red-300 font-bold flex items-center cursor-pointer text-xs"
                title="Cerrar sesión"
              >
                <LogOut className="w-3.5 h-3.5 mr-1" />
                <span>Salir</span>
              </button>
            </div>
          </div>

          {/* Mobile hamburger menu trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 text-slate-450 hover:bg-slate-800 rounded-xl"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile responsive navigation drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-slate-900 border-b border-slate-800 p-4 space-y-1.5 text-xs font-bold shadow-md z-30" id="mobile-navigation-drawer">
          <button
            onClick={() => { setActiveTab('inicio'); setMobileMenuOpen(false); }}
            className={`w-full text-left p-2.5 rounded-lg ${activeTab === 'inicio' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
          >
            Inicio
          </button>
          <button
            onClick={() => { setActiveTab('mapa'); setMobileMenuOpen(false); }}
            className={`w-full text-left p-2.5 rounded-lg ${activeTab === 'mapa' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
          >
            Mapa Distrital
          </button>
          <button
            onClick={() => { setActiveTab('mociones_leyes'); setMobileMenuOpen(false); }}
            className={`w-full text-left p-2.5 rounded-lg ${activeTab === 'mociones_leyes' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
          >
            Mociones y Proyectos
          </button>
          <button
            onClick={() => { setActiveTab('bancas_estatutos'); setMobileMenuOpen(false); }}
            className={`w-full text-left p-2.5 rounded-lg ${activeTab === 'bancas_estatutos' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
          >
            Bancas y Estatuto
          </button>
          <button
            onClick={() => { setActiveTab('colegios_padron'); setMobileMenuOpen(false); }}
            className={`w-full text-left p-2.5 rounded-lg ${activeTab === 'colegios_padron' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
          >
            Centros y DNI
          </button>
          <button
            onClick={() => { setActiveTab('sanciones'); setMobileMenuOpen(false); }}
            className={`w-full text-left p-2.5 rounded-lg ${activeTab === 'sanciones' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
          >
            Sanciones
          </button>
          <button
            onClick={() => { setActiveTab('asistencia'); setMobileMenuOpen(false); }}
            className={`w-full text-left p-2.5 rounded-lg ${activeTab === 'asistencia' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
          >
            Asistencia
          </button>
          <button
            onClick={() => { setActiveTab('secretarias'); setMobileMenuOpen(false); }}
            className={`w-full text-left p-2.5 rounded-lg ${activeTab === 'secretarias' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
          >
            Secretarías
          </button>
          <button
            onClick={() => { setActiveTab('perfil'); setMobileMenuOpen(false); }}
            className={`w-full text-left p-2.5 rounded-lg ${activeTab === 'perfil' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
          >
            Mi Perfil
          </button>

          {(currentUser?.rol === 'admin' || currentUser?.cargo?.toLowerCase().includes('presidente')) && (
            <button
              onClick={() => { setActiveTab('admin'); setMobileMenuOpen(false); }}
              className={`w-full text-left p-2.5 rounded-lg text-amber-500 border border-amber-500/25 bg-amber-500/5`}
            >
              ★ Mesa de Control {currentUser.rol === 'admin' ? '(Thomas)' : '(Presidente)'}
            </button>
          )}

          <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-[11px]">
            <span className="text-slate-400 truncate max-w-[150px]">{currentUser.nombre}</span>
            <button
              onClick={() => { handleLogout(); setMobileMenuOpen(false); }}
              className="text-red-400 font-bold flex items-center"
            >
              <LogOut className="w-3.5 h-3.5 mr-1" />
              <span>Cerrar Sesión</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Content Wrapper */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" id="primary-viewports-wrapper">
        {(() => {
          const getProvinceNameInBar = (provId: string) => {
            const pr = provinces.find(p => p.id === provId);
            return pr ? pr.nombre : provId;
          };

          const getSessionStateStatus = () => {
            switch (parliSession.estado) {
              case 'no_iniciada':
                return {
                  text: 'Sesión Planificada (Sin Iniciar)',
                  color: 'bg-slate-800 text-slate-300 border-slate-700',
                  dot: 'bg-slate-500'
                };
              case 'abierta':
                return {
                  text: '⚡ SESIÓN ACTIVA (DEBATIENTE)',
                  color: 'bg-emerald-950/40 text-emerald-400 border-emerald-500/20',
                  dot: 'bg-emerald-500 animate-pulse'
                };
              case 'cuarto_intermedio':
                return {
                  text: '⌚ CUARTO INTERMEDIO (RECESO)',
                  color: 'bg-amber-950/40 text-amber-405 text-amber-300 border-amber-500/20',
                  dot: 'bg-amber-500 animate-pulse'
                };
              case 'cerrada':
                return {
                  text: '🛑 SESIÓN FINALIZADA / CLAUSURADA',
                  color: 'bg-rose-950/40 text-rose-450 text-rose-300 border-rose-500/20',
                  dot: 'bg-rose-500'
                };
              default:
                return {
                  text: 'SESIÓN ACTIVA',
                  color: 'bg-emerald-950/40 text-emerald-400 border-emerald-500/20',
                  dot: 'bg-emerald-500 animate-pulse'
                };
            }
          };

          const statusInfo = getSessionStateStatus();
          const activeSpk = parliSession.oradorDni ? users.find(u => u.dni === parliSession.oradorDni) : null;
          const activeMtn = motions && motions.find ? motions.find(m => m.estado === 'pendiente') : null;
          const isUserInQueue = (parliSession.pedidosPalabra || []).includes(currentUser?.dni || '');

          return (
            <div className="w-full mb-6" id="congressional-active-status-bar">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                
                {/* Session Status Display */}
                <div className="flex items-center space-x-3">
                  <div className="w-9 h-9 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-sm shadow-inner">
                    🏛️
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-mono text-[9px] uppercase text-slate-500 font-bold tracking-widest">Estado de Sesión</span>
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-black border uppercase tracking-wide gap-1 ${statusInfo.color}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${statusInfo.dot}`}></span>
                        <span>{statusInfo.text}</span>
                      </span>
                    </div>
                    <h2 className="text-sm font-black text-white mt-0.5">Asamblea Virtual del Congreso Federal Estudiantil</h2>
                  </div>
                </div>

                {/* Speaker Monitor */}
                <div className="flex-1 md:max-w-md bg-slate-950/40 rounded-xl px-3 py-2 border border-slate-800/80 flex items-center justify-between gap-3 w-full">
                  <div className="flex items-center space-x-2.5 min-w-0">
                    <span className="text-xs">🎙️</span>
                    <div className="min-w-0">
                      <span className="text-[8px] font-mono uppercase text-slate-500 block font-bold tracking-wider">Hablador en Estrado</span>
                      {activeSpk ? (
                        <div className="flex items-center space-x-1.5 mt-0.5">
                          {activeSpk.avatarUrl && (
                            <img 
                              src={activeSpk.avatarUrl} 
                              alt={activeSpk.nombre} 
                              className="w-4 h-4 rounded-full object-cover shrink-0 border border-indigo-500/30" 
                              referrerPolicy="no-referrer"
                            />
                          )}
                          <span className="font-extrabold text-xs text-indigo-300 truncate">{activeSpk.nombre}</span>
                          <span className="text-[9px] font-mono text-slate-500 shrink-0">({getProvinceNameInBar(activeSpk.provinciaId)})</span>
                        </div>
                      ) : (
                        <span className="text-xs text-slate-500 font-bold block mt-0.5 italic">Micrófono o Estrado Libre</span>
                      )}
                    </div>
                  </div>

                  {/* Floor Request Toggle Button for logged-in delegates/students */}
                  {currentUser && parliSession.estado === 'abierta' && (
                    <button
                      type="button"
                      onClick={() => handlePedirPalabra(currentUser.dni)}
                      className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all shrink-0 cursor-pointer flex items-center space-x-1 border ${
                        parliSession.oradorDni === currentUser.dni
                          ? 'bg-indigo-600/20 text-indigo-305 border-indigo-505/30'
                          : isUserInQueue
                          ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 animate-pulse'
                          : 'bg-slate-800 hover:bg-slate-750 text-white border-slate-700/80'
                      }`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80" />
                      <span>{parliSession.oradorDni === currentUser.dni ? 'Hablando' : isUserInQueue ? 'Pedido Hecho' : 'Pedir Palabra'}</span>
                    </button>
                  )}
                </div>

                {/* Active Legislation Vote Monitor */}
                <div className="bg-slate-950/40 rounded-xl px-3 py-2 border border-slate-800/80 flex items-center space-x-2.5 shrink-0 w-full md:w-auto md:max-w-xs">
                  <span className="text-xs">🗳️</span>
                  <div className="min-w-0">
                    <span className="text-[8px] font-mono uppercase text-slate-500 block font-bold tracking-wider">Votación Activa</span>
                    {activeMtn ? (
                      <div className="flex items-center space-x-1.5 mt-0.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                        <span className="font-extrabold text-xs text-emerald-400 truncate max-w-[150px]" title={activeMtn.titulo}>
                          {activeMtn.titulo}
                        </span>
                      </div>
                    ) : (
                      <span className="text-xs text-slate-500 font-semibold block mt-0.5">Ningún proyecto a votación</span>
                    )}
                  </div>
                </div>

              </div>
            </div>
          );
        })()}

        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          {/* TAB 1: WELCOME & NEWS */}
          {activeTab === 'inicio' && (
            <WelcomePanel
              news={news}
              provinces={provinces}
              users={users}
              affiliations={affiliations}
              onPublishNews={handlePublishNews}
              onSelectTab={(tab) => {
                setActiveTab(tab);
                if (tab === 'sesion' && currentUser) {
                  setActiveTab('perfil');
                }
              }}
              currentUser={currentUser}
              onLikeNews={handleLikeNews}
            />
          )}

          {/* TAB 2: INTERACTIVE MAP */}
          {activeTab === 'mapa' && (
            <div className="space-y-6">
              <MapArgentina
                provinces={provinces}
                users={users}
                onSelectProvince={handleSelectProvinceOnMap}
                selectedProvinceId={activeProv?.id}
              />

              {/* Collapsible province card inspector when selected */}
              {activeProv && (
                <motion.div
                  id="map-detail-collapse-card"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-slate-900 rounded-3xl border border-slate-800 shadow-xl p-6 space-y-4 text-slate-100"
                >
                  <div className="flex justify-between items-start pb-4 border-b border-slate-800 gap-4">
                    <div>
                      <span className="text-[10px] uppercase font-black text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded border border-amber-500/25">
                        Distrito Federal N° {activeProv.numeroDistrito}
                      </span>
                      <h3 className="text-xl font-bold text-white mt-1">{activeProv.nombre} ({activeProv.codigo})</h3>
                    </div>
                    <button
                      id="close-district-inspector-btn"
                      onClick={() => setActiveProv(null)}
                      className="text-slate-400 hover:text-slate-250 font-bold"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-1.5">
                      <div className="text-xs text-slate-400 font-bold uppercase">Centros de Estudiantes Registrados</div>
                      <div className="text-2xl font-black text-white">{activeProv.centrosActivos}</div>
                      <p className="text-[11px] text-slate-500 leading-relaxed font-light">Total de escuelas y delegaciones de base federadas.</p>
                    </div>

                    <div className="space-y-1.5 border-t md:border-t-0 md:border-x border-slate-800 md:px-6">
                      <div className="text-xs text-slate-400 font-bold uppercase">Alumnos Activos</div>
                      <div className="text-2xl font-black text-indigo-400">{activeProv.estudiantesRegistrados}</div>
                      <p className="text-[11px] text-slate-500 leading-relaxed font-light">Padrón total de jóvenes representados en el distrito.</p>
                    </div>

                    <div className="space-y-1.5">
                      <div className="text-xs text-slate-400 font-bold uppercase">Contacto Regional</div>
                      <div className="font-extrabold text-sm text-slate-200">
                        {(() => {
                           const b = seats.find(s => s.provinciaId === activeProv.id && s.estado === 'ocupada');
                           return b ? `${b.ocupanteNombre} (Banca N° ${b.numeroBanca})` : 'Sin Designar (Vacante)';
                        })()}
                      </div>
                      <p className="text-[11px] text-slate-500 leading-relaxed font-light">
                        Enlace de comunicaciones legislativas directas en el distrito correspondiente.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          )}

          {/* TAB 3: MOCIONES Y PROYECTOS */}
          {activeTab === 'mociones_leyes' && (
            <LegislativePanel
              motions={motions}
              onAddMotion={handleAddMotion}
              onVoteMotion={handleVoteMotion}
              onDeleteMotion={handleDeleteMotion}
              onFinalizeMotion={handleFinalizeMotion}
              laws={laws}
              onAddLaw={handleAddLaw}
              onUpdateLawStatus={handleUpdateLawStatus}
              onDeleteLaw={handleDeleteLaw}
              currentUser={currentUser}
              parliSession={parliSession}
              onUpdateParliSession={setParliSession}
            />
          )}

          {/* TAB 4: BANCAS Y ESTATUTOS */}
          {activeTab === 'bancas_estatutos' && (
            <BancasEstatutoPanel
              seats={seats}
              onAssignSeat={handleAssignSeat}
              users={users}
              provinces={provinces}
              statutes={statutes}
              currentUser={currentUser}
            />
          )}

          {/* TAB 5: COLEGIOS AFILIADOS Y HISTORIAL POR DNI */}
          {activeTab === 'colegios_padron' && (
            <ColegiosPanel
              affiliations={affiliations}
              onAddAffiliation={handleAddAffiliation}
              onApproveAffiliation={handleApproveAffiliation}
              onRejectAffiliation={handleRejectAffiliation}
              onDisaffiliateSchool={handleDisaffiliateSchool}
              users={users}
              provinces={provinces}
              sanctions={sanctions}
              motions={motions}
              sessions={sessions}
              currentUser={currentUser}
            />
          )}

          {/* TAB 6: SANCIONES TRIBUNAL */}
          {activeTab === 'sanciones' && (
            <SancionesPanel
              sanctions={sanctions}
              onAddSanction={handleAddSanction}
              onUpdateSanctionStatus={handleUpdateSanctionStatus}
              onDeleteSanction={handleDeleteSanction}
              users={users}
              provinces={provinces}
              currentUser={currentUser}
            />
          )}

          {/* TAB 7: ATTENDANCE TRACKER */}
          {activeTab === 'asistencia' && (
            <AttendancePanel
              sessions={sessions}
              users={users}
              provinces={provinces}
              currentUser={currentUser}
              onAddSession={handleAddSession}
              onUpdateSessionRecords={handleUpdateSessionRecords}
              onToggleUserAttendance={handleToggleUserAttendance}
              onToggleSessionState={handleToggleSessionState}
            />
          )}

          {/* TAB 8: SECRETARIATS CODES */}
          {activeTab === 'secretarias' && (
            <SecretariatPanel
              secretariats={secretariats}
              users={users}
              currentUser={currentUser}
              onAddFinancialMovement={handleAddFinancialMovement}
              onToggleTaskState={handleToggleTaskState}
              onAddTask={handleAddTask}
              onAddProject={handleAddProject}
              onCreateSecretariat={handleCreateSecretariat}
            />
          )}

          {/* TAB 9: MEMBER PROFILES */}
          {activeTab === 'perfil' && (
            <ProfilePanel
              currentUser={currentUser}
              provinces={provinces}
              sessions={sessions}
              onUpdateContactInfo={handleUpdateContactInfo}
              onUpdateAvatar={handleUpdateAvatar}
            />
          )}

          {/* TAB 10: EXTRA ADMINISTRATIVE CONTROLS */}
          {activeTab === 'admin' && (
            <AdminPanel
              users={users}
              provinces={provinces}
              news={news}
              currentUser={currentUser}
              onApproveUser={handleApproveUser}
              onRejectUser={handleRejectUser}
              onPublishNews={handlePublishNews}
              onDeleteNews={handleDeleteNews}
              onUpdateProvince={handleUpdateProvince}
              onCreateUser={handleCreateUser}
              onDeleteUser={handleDeleteUser}
              onUpdateUser={handleUpdateUser}
              parliSession={parliSession}
              onDarPalabra={handleDarPalabra}
              onSacarPalabra={handleSacarPalabra}
              onPedirPalabra={handlePedirPalabra}
              onCambiarEstadoSesion={handleCambiarEstadoSesion}
            />
          )}
        </motion.div>
      </main>

      {/* Standard footer */}
      <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-10 tracking-wide" id="primary-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-center md:text-left">
          
          <div className="space-y-2">
            <div className="font-extrabold text-white text-sm">epef.arg. Estudiantes por el Futuro Argentina</div>
            <p className="max-w-md font-light text-slate-500 leading-relaxed font-sans">
              Organismo representativo y federal de articulación estudiantil secundaria, técnica y superior de la República Argentina. Creado con transparencia y soberanía.
            </p>
          </div>

          <div className="space-y-1 text-slate-500 font-mono">
            <p>Soporte de Sistemas: almadathomas10@gmail.com</p>
            <p>Coordinador Federal: Thomas Almada (DNI 49993070)</p>
            <p>© 2026 RNCE. Todos los derechos reservados de participación democrática.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
