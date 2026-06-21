import React, { useState } from 'react';
import { Sanction, User, ProvinceDistrict } from '../types';
import { 
  ShieldAlert, 
  Trash2, 
  PlusCircle, 
  CheckCircle2, 
  Scale, 
  FolderPlus, 
  FileText, 
  AlertTriangle, 
  Calendar,
  XCircle,
  Inbox
} from 'lucide-react';

interface SancionesPanelProps {
  sanctions: Sanction[];
  onAddSanction: (newSanction: Sanction) => void;
  onUpdateSanctionStatus: (id: string, newStatus: Sanction['estado']) => void;
  onDeleteSanction: (id: string) => void;
  users: User[];
  provinces: ProvinceDistrict[];
  currentUser: User | null;
}

export const SancionesPanel: React.FC<SancionesPanelProps> = ({
  sanctions,
  onAddSanction,
  onUpdateSanctionStatus,
  onDeleteSanction,
  users,
  provinces,
  currentUser
}) => {
  const [showModal, setShowModal] = useState(false);
  
  // Forms State
  const [targetDni, setTargetDni] = useState('');
  const [motivo, setMotivo] = useState('');
  const [gravedad, setGravedad] = useState<Sanction['gravedad']>('leve');

  // Filter
  const [statusFilter, setStatusFilter] = useState<'todos' | 'vigente' | 'bajo_apelacion' | 'levantada'>('todos');

  const getProvinceName = (provId: string) => {
    return provinces.find(p => p.id === provId)?.nombre || provId;
  };

  const handleCreateSanctionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    if (!targetDni.trim() || !motivo.trim()) {
      alert('Por favor complete todos los campos.');
      return;
    }

    const targetUser = users.find(u => u.dni === targetDni.trim());
    if (!targetUser) {
      alert('El DNI ingresado no corresponde a ningún miembro registrado en el padrón federal.');
      return;
    }

    const newSanc: Sanction = {
      id: `sanc-${Date.now()}`,
      afectadoDni: targetUser.dni,
      afectadoNombre: targetUser.nombre,
      afectadoProvinciaId: targetUser.provinciaId,
      motivo: motivo.trim(),
      gravedad,
      fechaSancion: new Date().toISOString().split('T')[0],
      emisorNombre: currentUser.nombre,
      emisorDni: currentUser.dni,
      estado: 'vigente'
    };

    onAddSanction(newSanc);

    // Reset Form
    setTargetDni('');
    setMotivo('');
    setGravedad('leve');
    setShowModal(false);

    alert(`Se ha registrado y notificado la sanción correctamente para ${targetUser.nombre}.`);
  };

  return (
    <div className="space-y-6" id="sanciones-panel-container">
      {/* Title block */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-900 border border-slate-800 p-6 rounded-3xl relative overflow-hidden shadow-sm">
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-400 via-white to-blue-400" />
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-indigo-400">
            <Scale className="w-5 h-5 text-indigo-400" />
            <span className="text-[10px] uppercase font-black tracking-widest font-mono">Tribunal De Disciplina • epef.arg.</span>
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight">Registro de Sanciones Estudiantiles</h2>
          <p className="text-slate-400 text-xs leading-relaxed max-w-xl">
            Modera el decoro interno de la red nacional mediante reprimendas tipificadas. Los afiliados tienen la facultad constitucional de apelar sanciones ante la Mesa Directiva.
          </p>
        </div>

        {/* Action controls */}
        {currentUser?.rol === 'admin' ? (
          <button
            onClick={() => setShowModal(true)}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs flex items-center space-x-1.5 shadow duration-150 transition-all cursor-pointer shrink-0"
          >
            <FolderPlus className="w-4 h-4" />
            <span>Emitir Sanción Oficial</span>
          </button>
        ) : (
          <div className="text-[11px] text-slate-400 bg-slate-950 font-mono border border-slate-800 px-3 py-1.5 rounded-xl">
            Estado de apelaciones habilitado
          </div>
        )}
      </div>

      {/* Filter and stats */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white/40 p-4 rounded-2xl border border-slate-100">
        <div className="flex items-center space-x-2">
          <span className="text-xs text-slate-400 font-bold block shrink-0">Filtrar por Estado:</span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium focus:outline-none"
          >
            <option value="todos">Todas las sanciones</option>
            <option value="vigente">Vigentes</option>
            <option value="bajo_apelacion">Bajo Apelación</option>
            <option value="levantada">Levantadas</option>
          </select>
        </div>

        <div className="text-xs font-medium text-slate-500">
          Total de expedientes cargados: <strong className="text-indigo-600">{sanctions.length}</strong>
        </div>
      </div>

      {/* Sanctions Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {sanctions
          .filter(s => statusFilter === 'todos' || s.estado === statusFilter)
          .map((sanc) => {
            const hasApelableRights = currentUser && (currentUser.dni === sanc.afectadoDni);
            return (
              <div 
                key={sanc.id} 
                className={`bg-white p-6 rounded-2xl border border-slate-105 shadow-sm space-y-4 flex flex-col justify-between relative overflow-hidden ${
                  sanc.estado === 'levantada' 
                    ? 'opacity-65' 
                    : sanc.gravedad === 'grave' 
                    ? 'border-l-4 border-l-red-500' 
                    : 'border-l-4 border-l-amber-500'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex justify-between items-start">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                      sanc.gravedad === 'grave'
                        ? 'bg-rose-50 text-rose-600 border border-rose-100'
                        : sanc.gravedad === 'moderada'
                        ? 'bg-amber-50 text-amber-600 border border-amber-100'
                        : 'bg-indigo-50 text-indigo-600 border border-indigo-100'
                    }`}>
                      Gravedad: {sanc.gravedad}
                    </span>

                    <span className="text-[10px] text-slate-400 font-mono flex items-center">
                      <Calendar className="w-3.5 h-3.5 mr-1 text-slate-450" />
                      {sanc.fechaSancion}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-800 leading-snug">
                    {sanc.afectadoNombre} <span className="font-normal font-mono text-xs text-slate-400">(DNI {sanc.afectadoDni})</span>
                  </h3>
                  
                  <div className="text-xs text-slate-500 font-mono">
                    Distrito: <span className="font-bold text-slate-600">{getProvinceName(sanc.afectadoProvinciaId)}</span>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 space-y-1">
                    <div className="text-[9px] uppercase font-bold text-slate-400 tracking-wider">Mención del Hecho / Causa:</div>
                    <p className="text-xs text-slate-600 font-light leading-relaxed whitespace-pre-wrap">{sanc.motivo}</p>
                  </div>

                  <div className="flex justify-between items-center text-[10px] text-slate-400 pt-2 border-t border-slate-100">
                    <span>Expedida por: {sanc.emisorNombre}</span>
                    <span className={`font-extrabold uppercase text-[10px] ${
                      sanc.estado === 'levantada' 
                        ? 'text-emerald-500' 
                        : sanc.estado === 'bajo_apelacion' 
                        ? 'text-amber-500 animate-pulse' 
                        : 'text-red-500'
                    }`}>
                      ● {sanc.estado === 'vigente' ? 'Vigente' : sanc.estado === 'levantada' ? 'Levantada' : 'Bajo Apelación'}
                    </span>
                  </div>
                </div>

                {/* Appellate & admin controls */}
                <div className="pt-2 border-t border-slate-100/50 flex gap-2">
                  {sanc.estado === 'vigente' && hasApelableRights && (
                    <button
                      onClick={() => {
                        onUpdateSanctionStatus(sanc.id, 'bajo_apelacion');
                        alert('Has presentado formalmente el recurso de apelación de esta sanción. Queda en estado suspendido hasta la resolución final por Thomas Almada.');
                      }}
                      className="flex-1 py-1.5 bg-amber-500 hover:bg-amber-600 duration-150 text-slate-950 text-[10px] font-extrabold rounded-lg text-center cursor-pointer"
                    >
                      ⚖️ Apelar Sanción ante la Mesa
                    </button>
                  )}

                  {currentUser?.rol === 'admin' && (
                    <>
                      {sanc.estado !== 'levantada' && (
                        <button
                          onClick={() => {
                            onUpdateSanctionStatus(sanc.id, 'levantada');
                            alert(`Se ha levantado la sanción contra ${sanc.afectadoNombre} de manera permanente.`);
                          }}
                          className="flex-1 py-1.5 bg-emerald-50 hover:bg-emerald-100 duration-150 text-emerald-600 text-[10px] font-bold rounded-lg text-center cursor-pointer"
                        >
                          ✓ Levantar / Amnistiar
                        </button>
                      )}
                      
                      <button
                        onClick={() => {
                          if (confirm('¿Está seguro de eliminar permanentemente este expediente?')) {
                            onDeleteSanction(sanc.id);
                          }
                        }}
                        className="p-1.5 px-2 bg-red-50 hover:bg-red-100 text-red-600 hover:text-red-700 font-bold rounded-lg text-[11px] transition-all cursor-pointer"
                        title="Borrar expediente"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}

        {sanctions.length === 0 && (
          <div className="col-span-1 md:col-span-2 bg-white/40 border border-slate-100 rounded-2xl p-12 text-center text-slate-400">
            <Inbox className="w-10 h-10 mx-auto text-slate-350 opacity-60 mb-2" />
            <p className="text-sm">No existen sanciones registradas en los folios de epef.arg. ¡Conducta federal intachable!</p>
          </div>
        )}
      </div>

      {/* ======================= REPRIMAND MODAL ======================= */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form 
            onSubmit={handleCreateSanctionSubmit}
            className="bg-white rounded-3xl max-w-lg w-full p-6 md:p-8 space-y-4 shadow-2xl border border-slate-100 animate-in fade-in zoom-in duration-150"
          >
            <div className="flex justify-between items-start pb-3 border-b border-slate-105">
              <h3 className="text-lg font-black text-slate-800 flex items-center gap-1.5">
                <ShieldAlert className="w-5 h-5 text-indigo-500" />
                Registrar Sanción en epef.arg.
              </h3>
              <button 
                type="button"
                onClick={() => setShowModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold"
              >
                ✕
              </button>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase block">DNI del Alumno Afectado *</label>
              <select
                required
                value={targetDni}
                onChange={(e) => setTargetDni(e.target.value)}
                className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-xs bg-white focus:outline-none"
              >
                <option value="">-- Seleccionar de Padrón --</option>
                {users.map(u => (
                  <option key={u.dni} value={u.dni}>{u.nombre} (DNI {u.dni})</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase block">Grado de Severidad *</label>
                <select
                  value={gravedad}
                  onChange={(e) => setGravedad(e.target.value as any)}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-xs bg-white focus:outline-none"
                >
                  <option value="leve">Leve (Amonestación verbal)</option>
                  <option value="moderada">Moderada (Suspensión temporal)</option>
                  <option value="grave">Grave (Pérdida de banca ordinaria)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400 block uppercase">Firma del Emisor</label>
                <div className="px-3 py-2 border border-slate-100 rounded-xl text-xs bg-slate-50 font-bold text-slate-600 truncate">
                  {currentUser?.nombre} ({currentUser?.rol})
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase block">Motivo Razonado e Inconducta Comprobada *</label>
              <textarea
                required
                rows={4}
                placeholder="Detalla con precisión el hecho cometido, las normas estatutarias violadas y los descargos o pruebas iniciales para asentar en el folio..."
                value={motivo}
                onChange={(e) => setMotivo(e.target.value)}
                className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-xs focus:outline-none"
              />
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold rounded-xl"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow cursor-pointer"
              >
                Asentar Sanción
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
