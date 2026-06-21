import React, { useState } from 'react';
import { AttendanceSession, User, ProvinceDistrict } from '../types';
import { Calendar, Users, CheckSquare, Square, Shield, Lock, FileSpreadsheet, Plus, HelpCircle, UserCheck } from 'lucide-react';

interface AttendancePanelProps {
  sessions: AttendanceSession[];
  users: User[];
  provinces: ProvinceDistrict[];
  currentUser: User | null;
  onAddSession: (newSession: AttendanceSession) => void;
  onUpdateSessionRecords: (sessionId: string, records: { [dni: string]: any }) => void;
  onToggleUserAttendance: (sessionId: string, dni: string, user: User, isPresent: boolean) => void;
  onToggleSessionState: (sessionId: string) => void;
}

export const AttendancePanel: React.FC<AttendancePanelProps> = ({
  sessions,
  users,
  provinces,
  currentUser,
  onAddSession,
  onUpdateSessionRecords,
  onToggleUserAttendance,
  onToggleSessionState
}) => {
  const [selectedSessionId, setSelectedSessionId] = useState<string>(sessions[0]?.id || '');
  const [isCreating, setIsCreating] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');

  const activeSession = sessions.find(s => s.id === selectedSessionId);

  // Filter approved users to form the default attendance roll
  const approvedUsers = users.filter(u => u.aprobado);

  // Check if current user is admin
  const isAdmin = currentUser?.rol === 'admin';
  const isDelegado = currentUser?.rol === 'delegado';
  const canManage = isAdmin || isDelegado;

  // Handle Session Creation
  const handleCreateSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newSession: AttendanceSession = {
      id: `session-${Date.now()}`,
      titulo: newTitle.trim(),
      fecha: new Date().toISOString().split('T')[0],
      descripcion: newDesc.trim(),
      estado: 'abierta',
      creadorDni: currentUser?.dni || '49993070',
      registros: {}
    };

    // Prepopulate registered users as absent by default
    approvedUsers.forEach(u => {
      newSession.registros[u.dni] = {
        dni: u.dni,
        nombre: u.nombre,
        provinciaId: u.provinciaId,
        rol: u.rol,
        presente: false
      };
    });

    onAddSession(newSession);
    setSelectedSessionId(newSession.id);
    setIsCreating(false);
    setNewTitle('');
    setNewDesc('');
  };

  // Quorum Calculations
  const calculateQuorumStats = (session: AttendanceSession) => {
    const records = Object.values(session.registros);
    const presentCount = records.filter(r => r.presente).length;
    const totalRegisteredCount = approvedUsers.length;
    const studentQuorumPercent = totalRegisteredCount > 0 
      ? Math.round((presentCount / totalRegisteredCount) * 100) 
      : 0;

    // Provincial Quorum: At least one representative present from a province (distrito)
    const presentProvinces = new Set<string>();
    records.forEach(r => {
      if (r.presente) {
        presentProvinces.add(r.provinciaId);
      }
    });
    const provincesRepresented = presentProvinces.size;
    const provinceQuorumPercent = Math.round((provincesRepresented / 24) * 100);
    const hasQuorum = provincesRepresented >= 13; // 50% + 1 of 24 is 13 provinces

    return {
      presentCount,
      totalRegisteredCount,
      studentQuorumPercent,
      provincesRepresented,
      provinceQuorumPercent,
      hasQuorum
    };
  };

  const getProvinceName = (id: string) => {
    return provinces.find(p => p.id === id)?.nombre || id;
  };

  const getProvinceNumber = (id: string) => {
    return provinces.find(p => p.id === id)?.numeroDistrito || 0;
  };

  const quorum = activeSession ? calculateQuorumStats(activeSession) : null;

  return (
    <div className="space-y-6" id="attendance-panel-container">
      {/* Title & Toolbars */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4" id="attendance-header">
        <div>
          <h2 className="text-2xl font-black text-slate-800 tracking-tight flex items-center space-x-2">
            <CheckSquare className="w-6 h-6 text-amber-500 mr-2" />
            Control de Asistencia Estudiantil
          </h2>
          <p className="text-slate-400 text-xs">Padrón de asambleas, plenarios nacionales y control de quórum</p>
        </div>

        {canManage && (
          <button
            id="create-session-trigger-btn"
            onClick={() => setIsCreating(!isCreating)}
            className="px-4 py-2 bg-amber-500 hover:bg-amber-600 font-bold rounded-xl text-xs text-slate-950 flex items-center space-x-2 transition-transform active:scale-95 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Nueva Convocatoria</span>
          </button>
        )}
      </div>

      {/* Accordion / Creation Panel */}
      {isCreating && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-lg space-y-4 animate-in slide-in-from-top-4 duration-200" id="create-attendance-form">
          <h3 className="font-extrabold text-slate-800 text-sm uppercase tracking-wider">Crear Nueva Asamblea en Curso</h3>
          <form onSubmit={handleCreateSession} className="space-y-4">
            <div className="space-y-1">
              <label htmlFor="asm-titulo" className="text-xs font-bold text-slate-500">Título de la Convocatoria *</label>
              <input
                id="asm-titulo"
                type="text"
                required
                placeholder="Ej: Plenario Federal General de Centros Técnicos"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-medium focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
            </div>
            <div className="space-y-1">
              <label htmlFor="asm-desc" className="text-xs font-bold text-slate-500">Descripción / Orden del Día</label>
              <textarea
                id="asm-desc"
                rows={2}
                placeholder="Detalle de los puntos a debatir..."
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-medium focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
            </div>
            <div className="flex justify-end space-x-2 pt-2">
              <button
                id="cancel-create-asm"
                type="button"
                onClick={() => setIsCreating(false)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold rounded-xl text-xs transition-colors"
              >
                Cancelar
              </button>
              <button
                id="submit-create-asm"
                type="submit"
                className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs transition-colors"
              >
                Abrir Asamblea
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Assembly Selector and Statistics dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="attendance-dashboard">
        {/* Left column: Session list & detail overview */}
        <div className="lg:col-span-4 space-y-4" id="sessions-sidebar-column">
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-4">
            <h3 className="font-extrabold text-slate-700 text-xs uppercase tracking-wider">Histórico de Reuniones</h3>
            <div className="space-y-2 max-h-[300px] overflow-y-auto">
              {sessions.map(s => {
                const isSelected = selectedSessionId === s.id;
                const isOpen = s.estado === 'abierta';
                return (
                  <button
                    id={`select-session-btn-${s.id}`}
                    key={s.id}
                    onClick={() => setSelectedSessionId(s.id)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all ${
                      isSelected
                        ? 'bg-slate-900 border-slate-900 text-white shadow-md'
                        : 'bg-white border-slate-100 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-mono text-[10px] opacity-60 flex items-center">
                        <Calendar className="w-3 h-3 mr-1" />
                        {s.fecha}
                      </span>
                      <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold uppercase ${
                        isOpen ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-200 text-slate-650 text-slate-600'
                      }`}>
                        {s.estado}
                      </span>
                    </div>
                    <h4 className="font-bold text-sm line-clamp-1 leading-snug">{s.titulo}</h4>
                    <p className={`text-xs mt-1 line-clamp-1 ${isSelected ? 'text-slate-300' : 'text-slate-400'}`}>
                      {s.descripcion || 'Sin descripción.'}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick instructions or delegate self-check-in box */}
          {activeSession && activeSession.estado === 'abierta' && currentUser && (
            <div className="bg-amber-50/70 p-5 rounded-2xl border border-amber-100 space-y-3" id="self-checkout-container">
              <div className="flex items-center space-x-2 text-amber-800">
                <UserCheck className="w-5 h-5" />
                <h4 className="font-bold text-sm">Tu asistencia en esta asamblea</h4>
              </div>
              <p className="text-xs text-amber-700 leading-relaxed font-light">
                Puedes registrar tu presencia de forma inmediata en este plenario si ya posees tu usuario aprobado por Thomas Almada.
              </p>
              
              {activeSession.registros[currentUser.dni]?.presente ? (
                <div className="bg-emerald-100 border border-emerald-200 p-3 rounded-xl text-emerald-800 text-xs font-bold text-center">
                  ¡Registrado como PRESENTE! ✓
                </div>
              ) : (
                <button
                  id="self-checkin-btn"
                  onClick={() => onToggleUserAttendance(activeSession.id, currentUser.dni, currentUser, true)}
                  className="w-full py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl text-xs shadow transition-all duration-150 active:scale-95 cursor-pointer text-center"
                >
                  Confirmar mi presencia (Fichar)
                </button>
              )}
            </div>
          )}
        </div>

        {/* Right column: Selected Meeting Details & Roll Call */}
        <div className="lg:col-span-8" id="assemblies-matrix-view">
          {activeSession ? (
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden space-y-6 p-6">
              {/* Meeting Meta Header */}
              <div className="border-b border-slate-100 pb-5 space-y-2">
                <div className="flex flex-wrap justify-between items-start gap-2">
                  <div>
                    <span className="font-mono bg-slate-150 text-slate-600 text-[10px] px-2 py-0.5 rounded-md font-bold">
                      Asamblea Federal ID: {activeSession.id}
                    </span>
                    <h3 className="text-xl font-bold text-slate-800 mt-1">{activeSession.titulo}</h3>
                  </div>
                  {isAdmin && (
                    <button
                      id="close-open-session-btn"
                      onClick={() => onToggleSessionState(activeSession.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center space-x-1 border ${
                        activeSession.estado === 'abierta'
                          ? 'bg-rose-50 border-rose-200 text-rose-600 hover:bg-rose-100/60'
                          : 'bg-emerald-50 border-emerald-200 text-emerald-600 hover:bg-emerald-100/60'
                      }`}
                    >
                      <Lock className="w-3.5 h-3.5" />
                      <span>{activeSession.estado === 'abierta' ? 'Cerrar Registro' : 'Abrir Registro'}</span>
                    </button>
                  )}
                </div>
                <p className="text-slate-500 text-xs leading-relaxed font-light">{activeSession.descripcion}</p>
              </div>

              {/* Quorum Stats Widgets */}
              {quorum && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100" id="quorum-stat-cards">
                  <div className="space-y-1">
                    <div className="text-[10px] uppercase font-bold text-slate-400">Total Presentes</div>
                    <div className="text-xl font-extrabold text-slate-800 leading-none">
                      {quorum.presentCount} <span className="text-xs font-normal text-slate-400">/ {quorum.totalRegisteredCount}</span>
                    </div>
                    <div className="w-full bg-slate-200 h-1.5 rounded-full mt-2 overflow-hidden">
                      <div className="bg-indigo-600 h-full rounded-full" style={{ width: `${quorum.studentQuorumPercent}%` }}></div>
                    </div>
                    <div className="text-[10px] text-slate-400">{quorum.studentQuorumPercent}% asistencias</div>
                  </div>

                  <div className="space-y-1 border-y md:border-y-0 md:border-x border-slate-200 md:px-4 py-3 md:py-0">
                    <div className="text-[10px] uppercase font-bold text-slate-400">Provincias Activas</div>
                    <div className="text-xl font-extrabold text-slate-800 leading-none">
                      {quorum.provincesRepresented} <span className="text-xs font-normal text-slate-400">/ 24</span>
                    </div>
                    <div className="w-full bg-slate-200 h-1.5 rounded-full mt-2 overflow-hidden">
                      <div className="bg-amber-500 h-full rounded-full" style={{ width: `${quorum.provinceQuorumPercent}%` }}></div>
                    </div>
                    <div className="text-[10px] text-slate-400">{quorum.provinceQuorumPercent}% representadas</div>
                  </div>

                  <div className="flex flex-col justify-between">
                    <div>
                      <div className="text-[10px] uppercase font-bold text-slate-400">Quórum legal (provincial)</div>
                      <div className="mt-1 flex items-center space-x-2">
                        <span className={`w-2.5 h-2.5 rounded-full inline-block ${quorum.hasQuorum ? 'bg-emerald-500' : 'bg-red-400 font-bold'}`}></span>
                        <span className="font-extrabold text-sm text-slate-800">
                          {quorum.hasQuorum ? 'QUÓRUM ALCANZADO ✓' : 'FALTA QUÓRUM ⚠'}
                        </span>
                      </div>
                    </div>
                    <p className="text-[10px] text-slate-400 leading-relaxed font-light pt-2 border-t border-slate-100 mt-2">
                      La ley de centros federales exige presencia de un delegado de al menos 13 distritos para resoluciones válidas.
                    </p>
                  </div>
                </div>
              )}

              {/* Attendance Checklist list */}
              <div className="space-y-3" id="attendance-roll-call">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <h4 className="font-extrabold text-xs text-slate-400 uppercase tracking-wider">Lista Nominal del Padrón Federal Aprobado</h4>
                  <span className="text-[11px] text-slate-500 font-medium">Hacer click para alternar presente/ausente</span>
                </div>

                <div className="space-y-2 max-h-[350px] overflow-y-auto pr-1">
                  {approvedUsers.map((user) => {
                    // Check local record status
                    const record = activeSession.registros[user.dni];
                    const isPresent = record ? record.presente : false;
                    const sessionClosed = activeSession.estado === 'cerrada';
                    const disabledBox = sessionClosed || !canManage;

                    return (
                      <button
                        id={`user-att-row-${user.dni}`}
                        key={user.dni}
                        disabled={disabledBox}
                        onClick={() => onToggleUserAttendance(activeSession.id, user.dni, user, !isPresent)}
                        className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                          isPresent
                            ? 'bg-emerald-50/50 border-emerald-100 hover:border-emerald-250 text-slate-800'
                            : 'bg-white border-slate-100 hover:bg-slate-50 text-slate-700'
                        } ${disabledBox ? 'cursor-default' : 'cursor-pointer'}`}
                      >
                        <div className="flex items-center space-x-3">
                          <div className={`p-1.5 rounded-lg ${isPresent ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>
                            {isPresent ? <CheckSquare className="w-4 h-4" /> : <Square className="w-4 h-4" />}
                          </div>
                          <div>
                            <div className="font-semibold text-sm leading-tight">
                              {user.nombre} {user.dni === '49993070' && <span className="text-[9px] px-1 py-0.2 bg-indigo-50 text-indigo-700 rounded ml-1 tracking-wide font-extrabold font-sans">ADMIN</span>}
                            </div>
                            <div className="text-[11px] text-slate-400 mt-0.5 font-medium leading-none">
                              DNI {user.dni} • {getProvinceName(user.provinciaId)} (Distrito {getProvinceNumber(user.provinciaId)}) • <span className="italic">{user.centroEstudiantes}</span>
                            </div>
                          </div>
                        </div>

                        <div className="text-right">
                          <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${
                            user.rol === 'admin' 
                              ? 'bg-purple-100 text-purple-700' 
                              : user.rol === 'delegado' 
                              ? 'bg-amber-100 text-amber-700' 
                              : 'bg-slate-100 text-slate-600'
                          }`}>
                            {user.rol === 'admin' ? 'Nacional' : user.rol === 'delegado' ? 'Delegado' : 'Estudiante'}
                          </span>
                          <span className={`block text-xs font-extrabold mt-1 uppercase ${isPresent ? 'text-emerald-600' : 'text-rose-500 font-bold'}`}>
                            {isPresent ? 'Presente' : 'Ausente'}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                  {approvedUsers.length === 0 && (
                    <p className="text-center py-8 text-sm text-slate-400">No hay usuarios aprobados en el padrón para pasar la asistencia.</p>
                  )}
                </div>
              </div>

              {/* Printable rollup spreadsheet view or download section */}
              <div className="flex justify-between items-center bg-slate-50 p-4 rounded-xl border border-dashed border-slate-200 text-xs">
                <div className="flex items-center space-x-2 text-slate-500 font-light">
                  <FileSpreadsheet className="w-4 h-4 text-emerald-500" />
                  <span>Reporte de frentes estudiantiles para entrega en mesa de entradas</span>
                </div>
                <button
                  id="print-rollup-rpt"
                  onClick={() => {
                    const printContents = document.getElementById('attendance-dashboard')?.innerHTML;
                    if (printContents) {
                      const newWin = window.open('', '_blank');
                      if (newWin) {
                        newWin.document.write(`
                          <html>
                            <head>
                              <title>Reporte de Asistencia Federal</title>
                              <style>
                                body { font-family: sans-serif; padding: 40px; color: #333; }
                                table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                                th, td { border: 1px solid #ddd; padding: 10px; text-align: left; }
                                th { background-color: #f5f5f5; }
                              </style>
                            </head>
                            <body>
                              <h2>ACTA EXPEDIENTE DE ASISTENCIA FEDERAL</h2>
                              <h3>Red Nacional de Centros de Estudiantes</h3>
                              <p><strong>Asamblea:</strong> ${activeSession.titulo}</p>
                              <p><strong>Fecha:</strong> ${activeSession.fecha}</p>
                              <p><strong>Detalle:</strong> ${activeSession.descripcion}</p>
                              <hr />
                              <table>
                                <thead>
                                  <tr><th>Nombre del Integrante</th><th>DNI</th><th>Provincia</th><th>Estado</th></tr>
                                </thead>
                                <tbody>
                                  ${approvedUsers.map(u => `
                                    <tr>
                                      <td>${u.nombre} (${u.rol})</td>
                                      <td>${u.dni}</td>
                                      <td>${getProvinceName(u.provinciaId)}</td>
                                      <td><strong>${activeSession.registros[u.dni]?.presente ? 'PRESENTE' : 'AUSENTE'}</strong></td>
                                    </tr>
                                  `).join('')}
                                </tbody>
                              </table>
                            </body>
                          </html>
                        `);
                        newWin.document.close();
                        newWin.print();
                      } else {
                        alert('Por favor habilite las ventanas emergentes en su navegador para imprimir el reporte de asistencia.');
                      }
                    }
                  }}
                  className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs duration-150 inline-flex items-center space-x-1 cursor-pointer"
                >
                  <span>Imprimir Acta de Asamblea</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center py-20 bg-white border border-slate-150 rounded-2xl text-slate-400">
              Cree o seleccione una sesión de asistencia para comenzar.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
