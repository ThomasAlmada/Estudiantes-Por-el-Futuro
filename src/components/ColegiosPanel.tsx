import React, { useState } from 'react';
import { User, ProvinceDistrict, SchoolAffiliation, AttendanceSession, Sanction, Motion } from '../types';
import { 
  Search, 
  School, 
  UserCheck, 
  PlusCircle, 
  CheckCircle2, 
  X, 
  MapPin, 
  Phone, 
  ShieldAlert, 
  Calendar,
  AlertOctagon,
  Award,
  Vote
} from 'lucide-react';

interface ColegiosPanelProps {
  provinces: ProvinceDistrict[];
  users: User[];
  sessions: AttendanceSession[];
  sanctions: Sanction[];
  motions: Motion[];
  affiliations: SchoolAffiliation[];
  onAddAffiliation: (newAff: SchoolAffiliation) => void;
  onApproveAffiliation: (id: string) => void;
  onRejectAffiliation: (id: string) => void;
  onDisaffiliateSchool?: (id: string) => void;
  currentUser: User | null;
}

export const ColegiosPanel: React.FC<ColegiosPanelProps> = ({
  provinces,
  users,
  sessions,
  sanctions,
  motions,
  affiliations,
  onAddAffiliation,
  onApproveAffiliation,
  onRejectAffiliation,
  onDisaffiliateSchool,
  currentUser
}) => {
  const [activeTab, setActiveTab] = useState<'buscar' | 'afiliar'>('buscar');
  
  // DNI Search State
  const [dniSearch, setDniSearch] = useState('');
  const [selectedUserRecord, setSelectedUserRecord] = useState<User | null>(null);

  // New Affiliation Form State
  const [showAffModal, setShowAffModal] = useState(false);
  const [schoolName, setSchoolName] = useState('');
  const [schoolProvince, setSchoolProvince] = useState('buenos_aires');
  const [schoolLocalidad, setSchoolLocalidad] = useState('');
  const [schoolDirector, setSchoolDirector] = useState('');
  const [schoolPhone, setSchoolPhone] = useState('');
  const [schoolMatricula, setSchoolMatricula] = useState<number>(100);

  // Track lookup record
  const handleLookupUser = (dni: string) => {
    const trimmed = dni.trim();
    const matched = users.find(u => u.dni === trimmed);
    if (matched) {
      setSelectedUserRecord(matched);
    } else {
      alert('DNI no encontrado en el padrón electoral escolar de epef.arg.');
    }
  };

  // Compile history for a specific user DNI
  const getUserLogs = (dni: string) => {
    // 1. Attendancesessions where user with DNI exists
    const attendanceRecords = sessions.map(s => {
      const record = s.registros[dni];
      if (record) {
        return {
          sessionTitle: s.titulo,
          fecha: s.fecha,
          presente: record.presente
        };
      }
      return null;
    }).filter(Boolean) as Array<{ sessionTitle: string; fecha: string; presente: boolean }>;

    // 2. Sanctions
    const userSanctions = sanctions.filter(s => s.afectadoDni === dni);

    // 3. Proposed motions
    const userMotions = motions.filter(m => m.proponenteDni === dni);

    // Present rate calculation
    const totalSessions = attendanceRecords.length;
    const presents = attendanceRecords.filter(r => r.presente).length;
    const rate = totalSessions > 0 ? Math.round((presents / totalSessions) * 100) : 100;

    return {
      attendanceRecords,
      userSanctions,
      userMotions,
      rate,
      totalSessions,
      presents
    };
  };

  const handleCreateAffiliationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    if (!schoolName.trim() || !schoolLocalidad.trim() || !schoolDirector.trim() || !schoolPhone.trim()) {
      alert('Por favor complete todos lo campos.');
      return;
    }

    const newAff: SchoolAffiliation = {
      id: `aff-${Date.now()}`,
      nombre: schoolName.trim(),
      provinciaId: schoolProvince,
      localidad: schoolLocalidad.trim(),
      director: schoolDirector.trim(),
      telefono: schoolPhone.trim(),
      delegadoDni: currentUser.dni,
      delegadoNombre: currentUser.nombre,
      matriculaEstudiantes: Number(schoolMatricula),
      estado: 'pendiente',
      fechaSolicitud: new Date().toISOString().split('T')[0]
    };

    onAddAffiliation(newAff);
    
    // Reset Form
    setSchoolName('');
    setSchoolProvince('buenos_aires');
    setSchoolLocalidad('');
    setSchoolDirector('');
    setSchoolPhone('');
    setSchoolMatricula(100);
    setShowAffModal(false);

    alert(`Tu solicitud para afiliar el colegio ${newAff.nombre} ha sido enviada con éxito. Será revisada y homologada por el Coordinador General Thomas Almada.`);
  };

  const getProvinceName = (provId: string) => {
    return provinces.find(p => p.id === provId)?.nombre || provId;
  };

  return (
    <div className="space-y-6" id="colegios-panel-container">
      {/* Title block */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-900 border border-slate-800 p-6 rounded-3xl relative overflow-hidden shadow-sm">
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-400 via-white to-blue-400" />
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-indigo-400">
            <School className="w-5 h-5 text-indigo-400" />
            <span className="text-[10px] uppercase font-black tracking-widest font-mono">Padrón Federal & Colegios • epef.arg.</span>
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight">Afiliaciones e Historiales Escolares</h2>
          <p className="text-slate-400 text-xs leading-relaxed max-w-xl">
            Inspecciona expedientes individuales de asistencia y sanciones, realiza búsquedas por DNI de alumnos y afilia establecimientos locales en la red nacional.
          </p>
        </div>

        {/* Buttons to switch tabs */}
        <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 shrink-0">
          <button
            onClick={() => setActiveTab('buscar')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'buscar' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Buscar por DNI
          </button>
          <button
            onClick={() => setActiveTab('afiliar')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'afiliar' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Afiliar Colegios ({affiliations.length})
          </button>
        </div>
      </div>

      {activeTab === 'buscar' ? (
        /* ==================== SUBTAB: SEARCH BY DNI ==================== */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="dni-selector-section">
          <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-800 text-base flex items-center gap-2">
              <Search className="w-4 h-4 text-indigo-500" />
              Auditoría de Delegados y Alumnos
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Ingresa el número de DNI para obtener la ficha instantánea del afiliado. El sistema calculará el presentismo asambleario, las sanciones aplicadas y sus ponencias legislativas.
            </p>

            <div className="space-y-2">
              <label className="text-[10px] uppercase font-bold text-slate-500 tracking-wider block">Búsqueda rápida</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Ej: 49993070"
                  value={dniSearch}
                  onChange={(e) => setDniSearch(e.target.value)}
                  className="flex-1 px-3 py-2 border border-slate-200 rounded-xl text-xs font-mono focus:outline-none"
                  onKeyDown={(e) => e.key === 'Enter' && handleLookupUser(dniSearch)}
                />
                <button
                  onClick={() => handleLookupUser(dniSearch)}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl cursor-pointer"
                >
                  Buscar
                </button>
              </div>
            </div>

            {/* Quick-list of registered users for quick click */}
            <div className="space-y-1 pt-2">
              <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-2">Miembros Habilitados en Padrón:</div>
              <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                {users.map(u => (
                  <button
                    key={u.dni}
                    onClick={() => { setDniSearch(u.dni); handleLookupUser(u.dni); }}
                    className="w-full flex items-center justify-between p-2 hover:bg-slate-50 border border-slate-100 rounded-lg text-left text-xs font-medium cursor-pointer"
                  >
                    <div className="truncate pr-2">
                      <span className="text-slate-700 font-bold block">{u.nombre}</span>
                      <span className="text-slate-400 font-mono text-[10px]">DNI: {u.dni}</span>
                    </div>
                    <span className="text-[10px] bg-indigo-50 text-indigo-600 font-bold px-1.5 py-0.5 rounded uppercase font-mono shrink-0">
                      {u.rol}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7" id="user-inspect-result">
            {selectedUserRecord ? (
              (() => {
                const logs = getUserLogs(selectedUserRecord.dni);
                return (
                  <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 space-y-6">
                    <div className="flex justify-between items-start border-b border-slate-100 pb-4">
                      <div>
                        <span className="inline-flex items-center px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded text-[10px] font-bold uppercase mb-1">
                          {selectedUserRecord.rol === 'admin' ? '⚜️ Administrador Principal' : selectedUserRecord.rol === 'delegado' ? '🎗️ Delegado Distrital' : 'Student'}
                        </span>
                        <h3 className="text-lg font-black text-slate-800">{selectedUserRecord.nombre}</h3>
                        <p className="text-xs text-slate-400 font-mono">DNI {selectedUserRecord.dni} • Provincia: {getProvinceName(selectedUserRecord.provinciaId)}</p>
                      </div>
                      
                      <div className="text-right">
                        <div className="text-2xl font-black text-emerald-600 leading-none">{logs.rate}%</div>
                        <div className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Presentismo</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Contact Info */}
                      <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/50 space-y-2">
                        <h4 className="text-xs font-extrabold text-slate-700 uppercase tracking-wider">Detalles Escolares</h4>
                        <div className="text-xs space-y-1.5 text-slate-600">
                          <p>• <strong>Establecimiento:</strong> {selectedUserRecord.centroEstudiantes || 'Escuela de Base No Declarada'}</p>
                          <p>• <strong>Email:</strong> {selectedUserRecord.email}</p>
                          <p>• <strong>Teléfono:</strong> {selectedUserRecord.telefono || 'Sin registrar'}</p>
                          <p>• <strong>Alta:</strong> {new Date(selectedUserRecord.fechaRegistro).toLocaleDateString()}</p>
                        </div>
                      </div>

                      {/* General Totals */}
                      <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/50 space-y-2">
                        <h4 className="text-xs font-extrabold text-slate-700 uppercase tracking-wider">Expediente Disciplinario</h4>
                        <div className="text-xs space-y-1.5 text-slate-600">
                          <p>• <strong>Sanciones:</strong> {logs.userSanctions.length > 0 ? (
                            <span className="text-rose-500 font-extrabold">⚠️ {logs.userSanctions.length} Sanciones</span>
                          ) : (
                            <span className="text-emerald-500 font-bold">Limpio (0 sanciones)</span>
                          )}</p>
                          <p>• <strong>Mociones Propuestas:</strong> {logs.userMotions.length}</p>
                          <p>• <strong>Asambleas Asistidas:</strong> {logs.presents} de {logs.totalSessions}</p>
                        </div>
                      </div>
                    </div>

                    {/* Expandable lists */}
                    <div className="space-y-4">
                      {/* Attendance checklist history */}
                      <div className="space-y-2">
                        <h4 className="text-xs font-extrabold text-slate-500 uppercase tracking-wider flex items-center justify-between">
                          <span>Historial de Asistencias</span>
                          <span className="text-[10px] font-mono text-slate-400">{logs.presents}/{logs.totalSessions} Sesiones</span>
                        </h4>
                        <div className="max-h-28 overflow-y-auto space-y-1.5 pr-1 text-xs">
                          {logs.attendanceRecords.map((rec, i) => (
                            <div key={i} className="flex justify-between items-center p-2 bg-slate-50/50 rounded-lg border border-slate-100">
                              <span className="truncate pr-3 max-w-[280px] font-medium text-slate-700">{rec.sessionTitle}</span>
                              <div className="flex items-center space-x-2">
                                <span className="text-[10px] text-slate-400 font-mono">{rec.fecha}</span>
                                <span className={`px-2 py-0.5 text-[9px] rounded font-bold uppercase ${
                                  rec.presente ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
                                }`}>
                                  {rec.presente ? 'Presente' : 'Ausente'}
                                </span>
                              </div>
                            </div>
                          ))}
                          {logs.attendanceRecords.length === 0 && (
                            <p className="text-center italic text-slate-400 py-3">No hay registros de asistencia para este miembro.</p>
                          )}
                        </div>
                      </div>

                      {/* Sanctions List */}
                      <div className="space-y-2 pt-1">
                        <h4 className="text-xs font-extrabold text-slate-500 uppercase tracking-wider flex items-center justify-between">
                          <span>Sanciones Emitidas</span>
                          <span className="text-[10px] text-rose-500 font-bold">{logs.userSanctions.length}</span>
                        </h4>
                        <div className="max-h-28 overflow-y-auto space-y-1.5 pr-1 text-xs">
                          {logs.userSanctions.map((sanc) => (
                            <div key={sanc.id} className="p-2.5 bg-rose-50/50 rounded-xl border border-rose-100 space-y-1">
                              <div className="flex justify-between items-center text-[10px]">
                                <span className="font-extrabold text-rose-600 uppercase">Gravedad: {sanc.gravedad}</span>
                                <span className="font-mono text-slate-400">{sanc.fechaSancion}</span>
                              </div>
                              <p className="text-xs text-slate-600 leading-normal"><strong>Motivo:</strong> {sanc.motivo}</p>
                              <div className="flex justify-between items-center text-[9px] text-slate-400 pt-1 border-t border-rose-100/50">
                                <span>Aplicada por: {sanc.emisorNombre}</span>
                                <span className="font-bold text-slate-500 lowercase">[{sanc.estado}]</span>
                              </div>
                            </div>
                          ))}
                          {logs.userSanctions.length === 0 && (
                            <p className="text-center italic text-slate-400 py-2">Sin sanciones. Miembro de conducta federal impecable.</p>
                          )}
                        </div>
                      </div>

                      {/* Proposed motions */}
                      <div className="space-y-2 pt-1">
                        <h4 className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">Mociones Propuestas en la Cámara</h4>
                        <div className="max-h-24 overflow-y-auto space-y-1.5 pr-1 text-xs">
                          {logs.userMotions.map(m => (
                            <div key={m.id} className="flex justify-between items-center p-2 bg-slate-50/50 rounded-lg border border-slate-100">
                              <span className="truncate max-w-[280px] font-medium text-slate-700">{m.titulo}</span>
                              <span className={`px-1.5 py-0.5 text-[9px] rounded font-bold uppercase ${
                                m.estado === 'aprobada' ? 'bg-emerald-50 text-emerald-600' : m.estado === 'rechazada' ? 'bg-rose-50 text-rose-600' : 'bg-amber-50 text-amber-600'
                              }`}>
                                {m.estado}
                              </span>
                            </div>
                          ))}
                          {logs.userMotions.length === 0 && (
                            <p className="text-center italic text-slate-400 py-2">No ha propuesto mociones todavía.</p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()
            ) : (
              <div className="bg-white/40 border border-slate-100 rounded-3xl p-12 text-center text-slate-400 flex flex-col items-center justify-center space-y-3 min-h-[350px]">
                <Search className="w-10 h-10 text-slate-300 animate-bounce" />
                <div className="space-y-1">
                  <h4 className="font-bold text-slate-700">Ningún Afiliado Inspeccionado</h4>
                  <p className="text-xs max-w-sm">Coloca un número de DNI o haz clic en un miembro de la lista izquierda para auditar su legajo parlamentario.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* ==================== SUBTAB: AFILIAR COLEGIOS ==================== */
        <div className="space-y-5" id="affiliations-sub-tab">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white/40 p-4 rounded-2xl border border-slate-100">
            <div>
              <h3 className="font-bold text-slate-800 text-sm">Colegios Solicitantes de Afiliación</h3>
              <p className="text-xs text-slate-450 text-slate-400">Peticiones enviadas para incorporarse a las 24 bancas federales.</p>
            </div>

            <button
              onClick={() => {
                if (!currentUser) {
                  alert('Debe iniciar sesión para afiliar un colegio.');
                  return;
                }
                setShowAffModal(true);
              }}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs flex items-center space-x-1.5 shadow duration-150 transition-all cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Solicitar Afiliación de Colegio</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {affiliations.map((aff) => (
              <div 
                key={aff.id} 
                className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[11px] text-slate-400 font-mono flex items-center">
                      <MapPin className="w-3.5 h-3.5 mr-1 text-slate-400" />
                      {getProvinceName(aff.provinciaId)} • {aff.localidad}
                    </span>
                    <span className={`px-2 py-0.5 text-[10px] rounded font-bold uppercase border ${
                      aff.estado === 'pendiente' 
                        ? 'bg-amber-50 text-amber-600 border-amber-100' 
                        : aff.estado === 'aprobada' 
                        ? 'bg-emerald-50 text-emerald-600 border-emerald-100' 
                        : 'bg-red-50 text-red-600 border-red-100'
                    }`}>
                      {aff.estado}
                    </span>
                  </div>

                  <h3 className="font-bold text-slate-800 text-base flex items-center gap-1.5">
                    <School className="w-4 h-4 text-slate-400" />
                    {aff.nombre}
                  </h3>

                  <div className="text-xs text-slate-500 space-y-1 font-light">
                    <p>• <strong>Director/a:</strong> {aff.director}</p>
                    <p>• <strong>Matricula:</strong> {aff.matriculaEstudiantes} alumnos activos</p>
                    <p>• <strong>Contacto:</strong> {aff.telefono}</p>
                    <p>• <strong>Delegado Promotor:</strong> {aff.delegadoNombre} (DNI {aff.delegadoDni})</p>
                  </div>
                </div>

                {currentUser?.rol === 'admin' && aff.estado === 'pendiente' && (
                  <div className="pt-3 border-t border-slate-100 flex gap-2">
                    <button
                      onClick={() => onApproveAffiliation(aff.id)}
                      className="flex-1 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-600 font-bold rounded-lg text-[10px] transition-all cursor-pointer text-center"
                    >
                      ✓ Aprobar Afiliación
                    </button>
                    <button
                      onClick={() => onRejectAffiliation(aff.id)}
                      className="flex-1 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold rounded-lg text-[10px] transition-all cursor-pointer text-center"
                    >
                      ✕ Rechazar
                    </button>
                  </div>
                )}

                {currentUser?.rol === 'admin' && aff.estado === 'aprobada' && onDisaffiliateSchool && (
                  <div className="pt-3 border-t border-slate-100">
                    <button
                      onClick={() => {
                        if (window.confirm(`¿Seguro que desea desafiliar el colegio "${aff.nombre}"? Esta acción recalculará los centros activos y alumnos federados.`)) {
                          onDisaffiliateSchool(aff.id);
                        }
                      }}
                      className="w-full py-1.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-lg text-[10.5px] transition-all cursor-pointer text-center"
                    >
                      ⚠️ Desafiliar Colegio
                    </button>
                  </div>
                )}
              </div>
            ))}

            {affiliations.length === 0 && (
              <div className="col-span-1 md:col-span-2 bg-white/40 border border-slate-100 rounded-2xl p-12 text-center text-slate-400">
                <School className="w-10 h-10 mx-auto text-slate-350 opacity-60 mb-2" />
                <p className="text-sm">No existen solicitudes de afiliación escolar actualmente. ¡Sé el primero en solicitar!</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ======================= AFFILIATION CREATION MODAL ======================= */}
      {showAffModal && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form 
            onSubmit={handleCreateAffiliationSubmit}
            className="bg-white rounded-3xl max-w-lg w-full p-6 md:p-8 space-y-4 shadow-2xl border border-slate-100 animate-in fade-in zoom-in duration-150"
          >
            <div className="flex justify-between items-start pb-3 border-b border-slate-100">
              <h3 className="text-lg font-black text-slate-800 flex items-center gap-1.5">
                <PlusCircle className="w-5 h-5 text-indigo-500" />
                Nueva Solicitud de Afiliación
              </h3>
              <button 
                type="button"
                onClick={() => setShowAffModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold"
              >
                ✕
              </button>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase block">Nombre Oficial del Establecimiento *</label>
              <input
                type="text"
                required
                placeholder="Ej: Escuela Educación Secundaria Técnica Nº 1 'Gral. Savio'"
                value={schoolName}
                onChange={(e) => setSchoolName(e.target.value)}
                className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-xs focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase block">Provincia / Distrito *</label>
                <select
                  value={schoolProvince}
                  onChange={(e) => setSchoolProvince(e.target.value)}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-xs bg-white focus:outline-none"
                >
                  {provinces.map(p => (
                    <option key={p.id} value={p.id}>{p.nombre}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase block">Localidad *</label>
                <input
                  type="text"
                  required
                  placeholder="Ej: San Andrés de Giles"
                  value={schoolLocalidad}
                  onChange={(e) => setSchoolLocalidad(e.target.value)}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-xs focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase block">Director / Máxima Autoridad *</label>
                <input
                  type="text"
                  required
                  placeholder="Nombre y Apellido del Director"
                  value={schoolDirector}
                  onChange={(e) => setSchoolDirector(e.target.value)}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-xs focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase block">Teléfono de Secretaría *</label>
                <input
                  type="text"
                  required
                  placeholder="Ej: +54 2325 44-1234"
                  value={schoolPhone}
                  onChange={(e) => setSchoolPhone(e.target.value)}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-xs focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase block">Matrícula Escolar Estimada *</label>
                <input
                  type="number"
                  required
                  min={1}
                  value={schoolMatricula}
                  onChange={(e) => setSchoolMatricula(Number(e.target.value))}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-xs focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase block">Delegado Promotor</label>
                <div className="px-3 py-2 border border-slate-100 rounded-xl text-xs bg-slate-50 font-bold text-slate-600 truncate">
                  {currentUser?.nombre}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAffModal(false)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold rounded-xl"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow cursor-pointer"
              >
                Enviar Solicitud
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
