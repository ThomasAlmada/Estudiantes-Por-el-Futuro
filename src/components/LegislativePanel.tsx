import React, { useState } from 'react';
import { Motion, ProjectLaw, User } from '../types';
import { 
  Vote, 
  FileText, 
  PlusCircle, 
  ThumbsUp, 
  ThumbsDown, 
  Check, 
  AlertCircle, 
  Trash2, 
  Award, 
  Calendar, 
  Layers,
  Inbox,
  UserCheck
} from 'lucide-react';

interface LegislativePanelProps {
  motions: Motion[];
  onAddMotion: (newMotion: Motion) => void;
  onVoteMotion: (id: string, voteType: 'favor' | 'contra' | 'abstencion') => void;
  onDeleteMotion: (id: string) => void;
  onFinalizeMotion?: (id: string, estado: 'aprobada' | 'rechazada') => void;
  laws: ProjectLaw[];
  onAddLaw: (newLaw: ProjectLaw) => void;
  onUpdateLawStatus: (id: string, newStatus: ProjectLaw['estado']) => void;
  onDeleteLaw: (id: string) => void;
  currentUser: User | null;
  parliSession?: any;
  onUpdateParliSession?: (session: any) => void;
}

export const LegislativePanel: React.FC<LegislativePanelProps> = ({
  motions,
  onAddMotion,
  onVoteMotion,
  onDeleteMotion,
  onFinalizeMotion,
  laws,
  onAddLaw,
  onUpdateLawStatus,
  onDeleteLaw,
  currentUser,
  parliSession,
  onUpdateParliSession
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'mociones' | 'proyectos' | 'archivos'>('mociones');
  
  // Timer and Recess state
  const [secondsRemaining, setSecondsRemaining] = useState<number>(0);
  const [newSessionTitle, setNewSessionTitle] = useState('');
  const [showNewSessionForm, setShowNewSessionForm] = useState(false);

  React.useEffect(() => {
    if (!parliSession || parliSession.estado !== 'cuarto_intermedio' || !parliSession.cuartoIntermedioFin) {
      setSecondsRemaining(0);
      return;
    }

    const interval = setInterval(() => {
      const diff = parliSession.cuartoIntermedioFin - Date.now();
      if (diff <= 0) {
        clearInterval(interval);
        setSecondsRemaining(0);
        onUpdateParliSession?.({
          ...parliSession,
          estado: 'abierta',
          cuartoIntermedioFin: undefined
        });
      } else {
        setSecondsRemaining(Math.ceil(diff / 1000));
      }
    }, 1000);

    const initialDiff = parliSession.cuartoIntermedioFin - Date.now();
    setSecondsRemaining(Math.max(0, Math.ceil(initialDiff / 1000)));

    return () => clearInterval(interval);
  }, [parliSession, parliSession?.estado, parliSession?.cuartoIntermedioFin, onUpdateParliSession]);
  
  // Create Motion form state
  const [showMotionModal, setShowMotionModal] = useState(false);
  const [motionTitle, setMotionTitle] = useState('');
  const [motionDesc, setMotionDesc] = useState('');
  const [motionType, setMotionType] = useState<Motion['tipo']>('politica');

  // Create Draft Law form state
  const [showLawModal, setShowLawModal] = useState(false);
  const [lawTitle, setLawTitle] = useState('');
  const [lawCopete, setLawCopete] = useState('');
  const [lawArticulado, setLawArticulado] = useState('');
  const [lawCategory, setLawCategory] = useState<ProjectLaw['categoria']>('Educación');

  // Search/Filters
  const [motionFilter, setMotionFilter] = useState<Motion['tipo'] | 'todas'>('todas');
  const [lawFilter, setLawFilter] = useState<ProjectLaw['categoria'] | 'todas'>('todas');

  const handleCreateMotion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;
    
    if (!motionTitle.trim() || !motionDesc.trim()) {
      alert('Por favor, complete todos los campos.');
      return;
    }

    const newMotion: Motion = {
      id: `motion-${Date.now()}`,
      titulo: motionTitle.trim(),
      descripcion: motionDesc.trim(),
      tipo: motionType,
      proponenteDni: currentUser.dni,
      proponenteNombre: currentUser.nombre,
      votosFavor: 1, // Self initial upvote
      votosEnContra: 0,
      votosAbstencion: 0,
      fecha: new Date().toISOString().split('T')[0],
      estado: 'pendiente'
    };

    onAddMotion(newMotion);
    
    // Reset Form
    setMotionTitle('');
    setMotionDesc('');
    setMotionType('politica');
    setShowMotionModal(false);
  };

  const handleCreateLaw = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    if (!lawTitle.trim() || !lawCopete.trim() || !lawArticulado.trim()) {
      alert('Por favor, complete todos los campos.');
      return;
    }

    const newLaw: ProjectLaw = {
      id: `law-${Date.now()}`,
      titulo: lawTitle.trim(),
      copete: lawCopete.trim(),
      articulado: lawArticulado.trim(),
      creadorDni: currentUser.dni,
      creadorNombre: currentUser.nombre,
      categoria: lawCategory,
      fecha: new Date().toISOString().split('T')[0],
      estado: 'en_debate'
    };

    onAddLaw(newLaw);

    // Reset Form
    setLawTitle('');
    setLawCopete('');
    setLawArticulado('');
    setLawCategory('Educación');
    setShowLawModal(false);
  };

  return (
    <div className="space-y-6" id="legislative-panel-container">
      {/* Title with Patriotic Decoration */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-900 border border-slate-800 p-6 rounded-3xl relative overflow-hidden shadow-sm">
        {/* Sky Blue top decorative border */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-400 via-white to-blue-400" />
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-indigo-400">
            <Vote className="w-5 h-5 text-indigo-400" />
            <span className="text-[10px] uppercase font-black tracking-widest font-mono">Poder Legislativo • epef.arg.</span>
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight">Cámara de Decisiones Demócratas</h2>
          <p className="text-slate-400 text-xs leading-relaxed max-w-xl">
            Formula mociones ordinarias o de urgencia y redacta pliegos de proyectos de ley escolares para transformar las condiciones educativas de la Argentina.
          </p>
        </div>

        {/* Buttons to switch */}
        <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 shrink-0 flex-wrap gap-1 md:gap-0">
          <button
            onClick={() => setActiveSubTab('mociones')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              activeSubTab === 'mociones' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Mociones Activas ({motions.filter(m => m.estado === 'pendiente').length})
          </button>
          <button
            onClick={() => setActiveSubTab('proyectos')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              activeSubTab === 'proyectos' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Proyectos de Ley ({laws.length})
          </button>
          <button
            onClick={() => setActiveSubTab('archivos')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              activeSubTab === 'archivos' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Archivos Históricos ({motions.filter(m => m.estado !== 'pendiente').length})
          </button>
        </div>
      </div>

      {/* MONITOREO DE LA SESIÓN PARLAMENTARIA FEDERAL */}
      {parliSession && (
        <div id="parli-session-status-widget" className="bg-slate-900 border border-slate-800 rounded-3xl p-6 relative overflow-hidden space-y-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400">Estado de la Sesión de Legisladores y Delegados</span>
              <div className="flex items-center space-x-2">
                {parliSession.estado === 'abierta' && (
                  <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-emerald-500/10">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  </span>
                )}
                {parliSession.estado === 'cuarto_intermedio' && (
                  <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-amber-500/10">
                    <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
                  </span>
                )}
                {parliSession.estado === 'cerrada' && (
                  <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-red-500/10">
                    <span className="h-2 w-2 rounded-full bg-red-400" />
                  </span>
                )}
                <h3 className="font-extrabold text-sm text-slate-100 uppercase tracking-wide">
                  {parliSession.estado === 'abierta' && '🟢 SESIÓN LEGISLATIVA: REUNIÓN EN PLENARIA ACTIVA'}
                  {parliSession.estado === 'cuarto_intermedio' && '🟡 CUARTO INTERMEDIO (RECESO CONFIGURADO)'}
                  {parliSession.estado === 'cerrada' && '🔴 REUNIÓN PARLAMENTARIA CONCLUIDA'}
                </h3>
              </div>
              <h4 className="text-lg font-black text-white">{parliSession.titulo}</h4>
              <p className="text-xs text-slate-400 font-sans">
                {parliSession.estado === 'abierta' && 'Los votos se computan automáticamente sobre mociones federales y resoluciones directas.'}
                {parliSession.estado === 'cuarto_intermedio' && 'La sesión de la Cámara está pausada temporalmente por receso de refresco escolar.'}
                {parliSession.estado === 'cerrada' && 'La asamblea ha cerrado sus puertas. Para debatir y proponer, se requiere iniciar una nueva fecha de quórum.'}
              </p>
            </div>

            {/* Recess Timer display, shown only when in quarto intermedio */}
            {parliSession.estado === 'cuarto_intermedio' && (
              <div className="bg-amber-500/10 border border-amber-500/25 rounded-2xl p-4 flex flex-col items-center justify-center text-center max-w-xs w-full">
                <div className="font-mono text-3xl font-black text-amber-400">
                  {String(Math.floor(secondsRemaining / 60)).padStart(2, '0')}:
                  {String(secondsRemaining % 60).padStart(2, '0')}
                </div>
                <div className="text-[10px] text-amber-500 font-bold uppercase tracking-widest mt-1">Receso de 15m</div>
              </div>
            )}
          </div>

          {/* ADMIN CONTROLS FOR SESSION STATE */}
          {currentUser?.rol === 'admin' && (
            <div className="pt-3 border-t border-slate-800 flex flex-wrap gap-2.5">
              {parliSession.estado === 'abierta' && (
                <>
                  <button
                    onClick={() => {
                      if (onUpdateParliSession) {
                        onUpdateParliSession({
                          ...parliSession,
                          estado: 'cuarto_intermedio',
                          cuartoIntermedioFin: Date.now() + 15 * 60 * 1000 // 15 minutes recess
                        });
                        alert('Se ha decretado un cuarto intermedio de 15 minutos en el Congreso.');
                      }
                    }}
                    className="px-3 py-1.5 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-400 rounded-xl text-xs font-bold transition-all cursor-pointer"
                  >
                    Decretar Cuarto Intermedio (15m)
                  </button>
                  <button
                    onClick={() => {
                      if (onUpdateParliSession) {
                        onUpdateParliSession({
                          ...parliSession,
                          estado: 'cerrada'
                        });
                        alert('Asamblea ordinaria cerrada. El debate queda concluido.');
                      }
                    }}
                    className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
                  >
                    Clausurar Sesión Legislativa
                  </button>
                </>
              )}

              {parliSession.estado === 'cuarto_intermedio' && (
                <button
                  onClick={() => {
                    if (onUpdateParliSession) {
                      onUpdateParliSession({
                        ...parliSession,
                        estado: 'abierta',
                        cuartoIntermedioFin: undefined
                      });
                      alert('El cuarto intermedio ha concluido. Se reanuda la asamblea plenaria estudiantil.');
                    }
                  }}
                  className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
                >
                  Confirmar Quórum y Reanudar Debate
                </button>
              )}

              {parliSession.estado === 'cerrada' && (
                <div className="w-full space-y-3">
                  <div className="flex gap-2 max-w-md">
                    <input
                      type="text"
                      placeholder="Nombre de la nueva sesión parlamentaria..."
                      value={newSessionTitle}
                      onChange={(e) => setNewSessionTitle(e.target.value)}
                      className="px-3.5 py-2 w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:outline-none rounded-xl text-xs text-slate-200"
                    />
                    <button
                      onClick={() => {
                        if (!newSessionTitle.trim()) {
                          alert('Por favor especifique un título para la sesión.');
                          return;
                        }
                        if (onUpdateParliSession) {
                          onUpdateParliSession({
                            titulo: newSessionTitle.trim(),
                            estado: 'abierta',
                            inicio: new Date().toISOString()
                          });
                          setNewSessionTitle('');
                          alert('¡Sesión legislativa iniciada con quórum!');
                        }
                      }}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shrink-0 cursor-pointer"
                    >
                      Abrir Sesión
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {activeSubTab === 'mociones' && (
        /* ================== TAB: MOCIONES ================== */
        <div className="space-y-5" id="motions-sub-tab">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white/40 p-4 rounded-2xl border border-slate-100">
            {/* Filters */}
            <div className="flex items-center space-x-2">
              <span className="text-xs text-slate-400 font-bold block shrink-0">Filtrar por:</span>
              <select
                value={motionFilter}
                onChange={(e) => setMotionFilter(e.target.value as any)}
                className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium focus:outline-none"
              >
                <option value="todas">Todas las mociones</option>
                <option value="politica">Moción Política</option>
                <option value="procedimiento">Moción Procedimental</option>
                <option value="urgencia">Urgencia Parlamentaria</option>
                <option value="presupuesto">Moción Presupuestaria</option>
              </select>
            </div>

            {/* Create button */}
            <button
              onClick={() => {
                if (!currentUser) {
                  alert('Debe iniciar sesión para proponer una moción.');
                  return;
                }
                setShowMotionModal(true);
              }}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs flex items-center space-x-1.5 shadow duration-150 transition-all cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Proponer Nueva Moción</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {motions
              .filter(m => m.estado === 'pendiente' && (motionFilter === 'todas' || m.tipo === motionFilter))
              .map((motion) => (
                <div 
                  key={motion.id} 
                  className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        motion.tipo === 'urgencia' 
                          ? 'bg-red-50 text-red-600 border border-red-100' 
                          : motion.tipo === 'presupuesto'
                          ? 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                          : motion.tipo === 'politica'
                          ? 'bg-blue-50 text-blue-600 border border-blue-100'
                          : 'bg-purple-50 text-purple-650 border border-purple-100'
                      }`}>
                        {motion.tipo === 'urgencia' ? '⚠️ Urgencia' : motion.tipo === 'presupuesto' ? '💵 Presupuestaria' : motion.tipo === 'politica' ? '⚖️ Política' : '⚙️ Procedimiento'}
                      </span>
                      <span className="text-[11px] text-slate-400 font-mono flex items-center">
                        <Calendar className="w-3 h-3 mr-1" />
                        {motion.fecha}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-slate-800 leading-snug">{motion.titulo}</h3>
                    <p className="text-xs text-slate-500 leading-relaxed font-light whitespace-pre-wrap">{motion.descripcion}</p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 space-y-3">
                    <div className="flex justify-between items-center text-[11px] text-slate-400">
                      <span>Propuesta por: <strong className="text-slate-600">{motion.proponenteNombre}</strong> (DNI: {motion.proponenteDni})</span>
                      <span className="font-bold uppercase text-[10px] text-amber-500">
                        ● Pendiente Debate
                      </span>
                    </div>

                    {/* Vote Tracker */}
                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 grid grid-cols-3 gap-2 text-center text-xs font-mono">
                      <div>
                        <div className="font-extrabold text-emerald-600 text-sm">{motion.votosFavor}</div>
                        <div className="text-[9px] text-slate-400 font-sans uppercase">A Favor</div>
                      </div>
                      <div className="border-x border-slate-200">
                        <div className="font-extrabold text-red-500 text-sm">{motion.votosEnContra}</div>
                        <div className="text-[9px] text-slate-400 font-sans uppercase">En Contra</div>
                      </div>
                      <div>
                        <div className="font-extrabold text-slate-500 text-sm">{motion.votosAbstencion || 0}</div>
                        <div className="text-[9px] text-slate-400 font-sans uppercase">Abstenerse</div>
                      </div>
                    </div>

                    {/* Proportional visual results */}
                    {(() => {
                      const totalVotes = motion.votosFavor + motion.votosEnContra + (motion.votosAbstencion || 0);
                      const favorPercent = totalVotes > 0 ? Math.round((motion.votosFavor / totalVotes) * 100) : 0;
                      const contraPercent = totalVotes > 0 ? Math.round((motion.votosEnContra / totalVotes) * 100) : 0;
                      const abstencionPercent = totalVotes > 0 ? Math.round(((motion.votosAbstencion || 0) / totalVotes) * 100) : 0;
                      return (
                        <div className="space-y-1.5">
                          {totalVotes > 0 && (
                            <div className="h-2 w-full rounded-full bg-slate-100 flex overflow-hidden">
                              <div className="bg-emerald-500 h-full transition-all duration-300" style={{ width: `${favorPercent}%` }} title={`A favor: ${favorPercent}%`} />
                              <div className="bg-red-500 h-full transition-all duration-300" style={{ width: `${contraPercent}%` }} title={`Contra: ${contraPercent}%`} />
                              <div className="bg-slate-400 h-full transition-all duration-300" style={{ width: `${abstencionPercent}%` }} title={`Abstenciones: ${abstencionPercent}%`} />
                            </div>
                          )}
                          <div className="flex justify-between text-[10px] text-slate-400 px-0.5 font-medium">
                            <span>Favor: {favorPercent}%</span>
                            <span>Contra: {contraPercent}%</span>
                            <span>Abstenciones: {abstencionPercent}%</span>
                          </div>
                        </div>
                      );
                    })()}

                    {/* Voting Actions */}
                    <div className="flex items-center justify-between gap-2 pt-1 font-sans">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <button
                          onClick={() => onVoteMotion(motion.id, 'favor')}
                          className="px-2 py-1 hover:bg-emerald-50 text-emerald-600 border border-slate-200 rounded-lg text-[9.5px] font-bold flex items-center space-x-1 cursor-pointer transition-colors"
                          title="Votar A Favor"
                        >
                          <ThumbsUp className="w-3 h-3" />
                          <span>Favor</span>
                        </button>
                        <button
                          onClick={() => onVoteMotion(motion.id, 'contra')}
                          className="px-2 py-1 hover:bg-rose-50 text-rose-500 border border-slate-200 rounded-lg text-[9.5px] font-bold flex items-center space-x-1 cursor-pointer transition-colors"
                          title="Votar En Contra"
                        >
                          <ThumbsDown className="w-3 h-3" />
                          <span>Contra</span>
                        </button>
                        <button
                          onClick={() => onVoteMotion(motion.id, 'abstencion')}
                          className="px-2 py-1 hover:bg-slate-100 text-slate-500 border border-slate-200 rounded-lg text-[9.5px] font-bold flex items-center space-x-1 cursor-pointer transition-colors"
                          title="Votar Abstencion"
                        >
                          <Check className="w-3 h-3" />
                          <span>Abstenerse</span>
                        </button>
                      </div>

                      {/* Admin controls */}
                      <div className="flex items-center space-x-1.5 shrink-0">
                        {currentUser?.rol === 'admin' && onFinalizeMotion && (
                          <button
                            type="button"
                            onClick={() => {
                              const confirmText = `¿Finalizar esta votación?\n\nResultados Finales:\n- A Favor: ${motion.votosFavor}\n- En Contra: ${motion.votosEnContra}\n- Abstenciones: ${motion.votosAbstencion || 0}\n\nLa moción se cerrará, firmará con los dnis de delegados y se archivará.`;
                              if (window.confirm(confirmText)) {
                                const outcome = motion.votosFavor >= motion.votosEnContra ? 'aprobada' : 'rechazada';
                                onFinalizeMotion(motion.id, outcome);
                              }
                            }}
                            className="px-2 py-1 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold uppercase rounded-lg text-[9.5px] flex items-center select-none cursor-pointer duration-150 transition-all shadow"
                            title="Decretar fin de moción y archivar"
                          >
                            <span>🔒 Finalizar</span>
                          </button>
                        )}
                        {currentUser?.rol === 'admin' && (
                          <button
                            onClick={() => onDeleteMotion(motion.id)}
                            className="p-1 px-1.5 text-red-500 hover:bg-red-50 hover:text-red-700 rounded-lg text-[11px]  transition-colors cursor-pointer"
                            title="Eliminar moción"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}

            {motions.filter(m => m.estado === 'pendiente' && (motionFilter === 'todas' || m.tipo === motionFilter)).length === 0 && (
              <div className="col-span-1 md:col-span-2 bg-white/40 border border-slate-100 rounded-2xl p-12 text-center text-slate-400 w-full">
                <Inbox className="w-10 h-10 mx-auto text-slate-350 opacity-60 mb-2" />
                <p className="text-sm">No existen mociones activas bajo este filtro. ¡Propón la primera!</p>
              </div>
            )}
          </div>
        </div>
      )}

      {activeSubTab === 'proyectos' && (
        /* ================== TAB: PROYECTOS DE LEY ================== */
        <div className="space-y-5" id="laws-sub-tab">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white/40 p-4 rounded-2xl border border-slate-100">
            {/* Filters */}
            <div className="flex items-center space-x-2">
              <span className="text-xs text-slate-400 font-bold block shrink-0">Categoría:</span>
              <select
                value={lawFilter}
                onChange={(e) => setLawFilter(e.target.value as any)}
                className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium focus:outline-none"
              >
                <option value="todas">Todas las categorías</option>
                <option value="Educación">Educación</option>
                <option value="Salud">Salud</option>
                <option value="Derechas">Derechas</option>
                <option value="Medioambiente">Medioambiente</option>
                <option value="Presupuesto">Presupuesto</option>
                <option value="Institucional">Institucional</option>
              </select>
            </div>

            {/* Create button */}
            <button
              onClick={() => {
                if (!currentUser) {
                  alert('Debe registrarse o iniciar sesión para redactar un proyecto.');
                  return;
                }
                setShowLawModal(true);
              }}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs flex items-center space-x-1.5 shadow duration-150 transition-all cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>Redactar Proyecto de Ley</span>
            </button>
          </div>

          <div className="space-y-4">
            {laws
              .filter(l => lawFilter === 'todas' || l.categoria === lawFilter)
              .map((law) => (
                <div 
                  key={law.id} 
                  className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4 flex flex-col md:flex-row justify-between items-start gap-6"
                >
                  <div className="space-y-3 flex-1">
                    <div className="flex flex-wrap gap-2 items-center">
                      <span className="px-2.5 py-0.5 bg-indigo-50 text-indigo-600 rounded text-[10px] font-bold uppercase tracking-wider">
                        📁 {law.categoria}
                      </span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        law.estado === 'aprobado' 
                          ? 'bg-emerald-50 text-emerald-600' 
                          : law.estado === 'rechazado' 
                          ? 'bg-red-50 text-red-600' 
                          : law.estado === 'archivado' 
                          ? 'bg-slate-100 text-slate-500' 
                          : 'bg-amber-50 text-amber-600 animate-pulse'
                      }`}>
                        ⚖️ {law.estado === 'en_debate' ? 'En Debate' : law.estado === 'aprobado' ? 'Sancionado' : law.estado === 'rechazado' ? 'Rechazado' : 'Archivado'}
                      </span>
                      <span className="text-[11px] text-slate-400 font-mono inline-flex items-center">
                        <Calendar className="w-3.5 h-3.5 mr-1" />
                        {law.fecha}
                      </span>
                    </div>

                    <h3 className="text-lg font-black text-slate-800 leading-snug">{law.titulo}</h3>
                    <p className="text-xs text-slate-600 font-semibold italic bg-slate-50 p-3 rounded-xl border-l-4 border-indigo-500/80 leading-relaxed">
                      {law.copete}
                    </p>

                    <div className="bg-slate-50/50 rounded-2xl p-4 border border-slate-100">
                      <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-2">Articulado del Pliego Original:</div>
                      <div className="text-xs text-slate-500 font-mono leading-relaxed whitespace-pre-wrap max-h-40 overflow-y-auto">
                        {law.articulado}
                      </div>
                    </div>

                    <div className="text-xs text-slate-400">
                      Redactado por DNI {law.creadorDni}: <strong className="text-slate-600">{law.creadorNombre}</strong> 
                    </div>
                  </div>

                  {/* Actions column on right */}
                  <div className="flex md:flex-col items-stretch justify-end gap-2 w-full md:w-44 border-t md:border-t-0 md:border-l border-slate-100 pt-4 md:pt-0 md:pl-6 shrink-0 space-y-1.5">
                    {currentUser?.rol === 'admin' ? (
                      <>
                        <div className="text-[10px] uppercase font-black text-indigo-400 font-mono tracking-wider mb-1">Cambiar Estado (Admin)</div>
                        <button
                          onClick={() => onUpdateLawStatus(law.id, 'aprobado')}
                          className="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-600 text-xs font-bold rounded-xl transition-all flex items-center space-x-1 justify-center cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Aprobado / Sancionado</span>
                        </button>
                        <button
                          onClick={() => onUpdateLawStatus(law.id, 'en_debate')}
                          className="px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-600 text-xs font-bold rounded-xl transition-all flex items-center space-x-1 justify-center cursor-pointer animate-pulse"
                        >
                          <span>Volver a Debate</span>
                        </button>
                        <button
                          onClick={() => onUpdateLawStatus(law.id, 'archivado')}
                          className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold rounded-xl transition-all flex items-center space-x-1 justify-center cursor-pointer"
                        >
                          <span>Archivar pliego</span>
                        </button>
                        <button
                          onClick={() => onDeleteLaw(law.id)}
                          className="px-3 py-1.5 border border-red-200 hover:bg-red-50 text-red-500 text-xs font-bold rounded-xl transition-all flex items-center space-x-1 justify-center cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Borrar pliego</span>
                        </button>
                      </>
                    ) : (
                      <div className="text-center md:text-right text-xs text-slate-400 p-2 italic leading-relaxed">
                        Sometido a consideración colegiada de la Mesa General epef.arg.
                      </div>
                    )}
                  </div>
                </div>
              ))}

            {laws.length === 0 && (
              <div className="bg-white/40 border border-slate-100 rounded-2xl p-12 text-center text-slate-400">
                <FileText className="w-10 h-10 mx-auto text-slate-350 opacity-60 mb-2" />
                <p className="text-sm">No existen proyectos de ley redactados aún. Registra tus artículos para debate federal.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {activeSubTab === 'archivos' && (
        <div className="space-y-5 animate-in fade-in duration-150" id="historical-archives-sub-tab">
          <div className="bg-slate-900 text-white p-6 rounded-3xl border border-slate-800 space-y-2 relative overflow-hidden shadow">
            <span className="text-[9px] uppercase font-mono tracking-widest text-indigo-400 font-extrabold">MEMORIA LEGISLATIVA OFICIAL</span>
            <h3 className="font-bold text-lg">Archivos Históricos de Mociones Cerradas</h3>
            <p className="text-xs text-slate-400 max-w-xl">
              Registro histórico general que detalla el acta de votación, firmas representativas de jóvenes legisladores por distrito, y los pliegos de resoluciones de la República Argentina.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {motions.filter(m => m.estado !== 'pendiente').map(motion => (
              <div 
                key={motion.id} 
                className="bg-white p-6 rounded-2xl border border-slate-150 shadow-sm space-y-4"
              >
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 pb-3 border-b border-slate-100">
                  <div>
                    <span className="px-2 py-0.5 rounded text-[9px] font-mono bg-slate-100 text-slate-650 uppercase font-black tracking-wider">
                      Moción {motion.tipo === 'urgencia' ? 'Urgencia' : motion.tipo === 'presupuesto' ? 'Presupuesto' : motion.tipo === 'politica' ? 'Político' : 'Procedimiento'}
                    </span>
                    <h4 className="font-extrabold text-sm text-slate-800 mt-1 leading-tight">{motion.titulo}</h4>
                  </div>
                  <div className="flex items-center space-x-2 shrink-0">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase text-center border ${
                      motion.estado === 'aprobada'
                        ? 'bg-emerald-50 text-emerald-600 border-emerald-200'
                        : 'bg-rose-50 text-rose-600 border-rose-200'
                    }`}>
                      {motion.estado === 'aprobada' ? '✨ HOMOLOGADA / APROBADA' : '❌ RECHAZADA'}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">{motion.fecha}</span>
                  </div>
                </div>

                <div className="text-xs text-slate-650 leading-relaxed font-light font-sans bg-slate-50/50 p-3 rounded-xl border border-slate-100/50">
                  {motion.descripcion}
                </div>

                {/* Score Summary */}
                <div className="grid grid-cols-3 gap-2 py-2.5 bg-slate-50 rounded-xl px-4 text-center border border-slate-200/40 text-xs font-mono max-w-md">
                  <div>
                    <div className="font-extrabold text-emerald-600">{motion.votosFavor}</div>
                    <div className="text-[9px] text-slate-400 font-sans uppercase">A Favor</div>
                  </div>
                  <div className="border-x border-slate-200">
                    <div className="font-extrabold text-rose-500">{motion.votosEnContra}</div>
                    <div className="text-[9px] text-slate-400 font-sans uppercase">En Contra</div>
                  </div>
                  <div>
                    <div className="font-extrabold text-slate-550">{motion.votosAbstencion || 0}</div>
                    <div className="text-[9px] text-slate-400 font-sans uppercase">Abstenciones</div>
                  </div>
                </div>

                {/* Voter Record (Acta de Votantes) */}
                <div className="border-t border-slate-100 pt-3 space-y-2">
                  <details className="group">
                    <summary className="text-xs font-semibold text-slate-550 hover:text-slate-850 cursor-pointer list-none flex items-center space-x-1.5 focus:outline-none">
                      <span className="transition-transform duration-200 group-open:rotate-90 text-[10px]">▶</span>
                      <span className="font-mono text-[10px] uppercase tracking-wider font-extrabold text-indigo-600 select-none">Ver Acta Oficial de Votantes DNI ({motion.votosDetallados?.length || 0})</span>
                    </summary>
                    <div className="mt-3 pl-4 space-y-2 border-l-2 border-indigo-50/80 animate-in slide-in-from-top-1 duration-150">
                      {motion.votosDetallados && motion.votosDetallados.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                          {motion.votosDetallados.map((vote, vIdx) => (
                            <div key={vIdx} className="p-2 bg-slate-50 text-[11px] rounded-lg border border-slate-150 flex items-center justify-between gap-1.5">
                              <div>
                                <span className="font-bold text-slate-800 block truncate max-w-[120px]">{vote.nombre}</span>
                                <span className="text-[9px] font-mono text-slate-400 block">DNI {vote.dni}</span>
                              </div>
                              <span className={`px-1.5 py-0.5 rounded text-[8px] font-extrabold uppercase font-mono ${
                                vote.tipoVoto === 'favor'
                                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                                  : vote.tipoVoto === 'contra'
                                  ? 'bg-rose-100 text-rose-800 border border-rose-200'
                                  : 'bg-slate-200 text-slate-750'
                              }`}>
                                {vote.tipoVoto === 'favor' ? 'Favor' : vote.tipoVoto === 'contra' ? 'Contra' : 'Abst.'}
                              </span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <span className="text-xs text-slate-400 italic block">No se registraron firmas individuales en esta votación virtual. Se computó por quórum a mano alzada.</span>
                      )}
                    </div>
                  </details>
                </div>

              </div>
            ))}

            {motions.filter(m => m.estado !== 'pendiente').length === 0 && (
              <div className="bg-white/40 border border-slate-100 rounded-2xl p-12 text-center text-slate-400">
                <Vote className="w-10 h-10 mx-auto text-slate-350 opacity-60 mb-2" />
                <p className="text-sm">No existen registros históricos de votaciones finalizadas todavía.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ======================= MOTION CREATION MODAL ======================= */}
      {showMotionModal && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form 
            onSubmit={handleCreateMotion}
            className="bg-white rounded-3xl max-w-lg w-full p-6 md:p-8 space-y-4 shadow-2xl border border-slate-100 animate-in fade-in zoom-in duration-150"
          >
            <div className="flex justify-between items-start pb-3 border-b border-secondary/50">
              <h3 className="text-lg font-black text-slate-800 flex items-center gap-1.5">
                <PlusCircle className="w-5 h-5 text-indigo-500" />
                Redacción de Moción
              </h3>
              <button 
                type="button"
                onClick={() => setShowMotionModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold"
              >
                ✕
              </button>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase block">Título Corto e Incisivo *</label>
              <input
                type="text"
                required
                placeholder="Ej: Ampliar boleto gratis a fines de semana por estudio"
                value={motionTitle}
                onChange={(e) => setMotionTitle(e.target.value)}
                className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase block">Clave de Clasificación *</label>
                <select
                  value={motionType}
                  onChange={(e) => setMotionType(e.target.value as any)}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-xs bg-white focus:outline-none focus:border-indigo-500"
                >
                  <option value="politica">Moción de Posicionamiento Político</option>
                  <option value="procedimiento">Moción de Procedimiento de Mesa</option>
                  <option value="urgencia">Urgencia Parlamentaria Inmediata</option>
                  <option value="presupuesto">Moción Presupuestaria Especial</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase block">Autor Presentante</label>
                <div className="px-3 py-2 border border-slate-100 rounded-xl text-xs bg-slate-50 font-bold text-slate-600 truncate">
                  {currentUser?.nombre} (Tú)
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase block">Justificación y Fundamentos *</label>
              <textarea
                required
                rows={4}
                placeholder="Explica qué se propone solucionar, por qué es urgente tratar la moción y cuál es el llamado a la acción..."
                value={motionDesc}
                onChange={(e) => setMotionDesc(e.target.value)}
                className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-indigo-500 font-sans"
              />
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowMotionModal(false)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold rounded-xl"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow cursor-pointer"
              >
                Presentar en el Recinto
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ======================= LAW CREATION MODAL ======================= */}
      {showLawModal && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form 
            onSubmit={handleCreateLaw}
            className="bg-white rounded-3xl max-w-xl w-full p-6 md:p-8 space-y-4 shadow-2xl border border-slate-100 animate-in fade-in zoom-in duration-150 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex justify-between items-start pb-3 border-b border-slate-100">
              <h3 className="text-lg font-black text-slate-800 flex items-center gap-1.5">
                <FileText className="w-5 h-5 text-indigo-500" />
                Redacción de Proyecto de Pliego
              </h3>
              <button 
                type="button"
                onClick={() => setShowLawModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold"
              >
                ✕
              </button>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase block">Título del Proyecto *</label>
              <input
                type="text"
                required
                placeholder="Ej: Ley Federal de Presupuesto para Cooperadoras de Colegios Técnicos"
                value={lawTitle}
                onChange={(e) => setLawTitle(e.target.value)}
                className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase block">Categoría de Tratamiento *</label>
                <select
                  value={lawCategory}
                  onChange={(e) => setLawCategory(e.target.value as any)}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-xs bg-white focus:outline-none focus:border-indigo-500"
                >
                  <option value="Educación">Educación</option>
                  <option value="Salud">Salud</option>
                  <option value="Derechas">Derechas</option>
                  <option value="Medioambiente">Medioambiente</option>
                  <option value="Presupuesto">Presupuesto</option>
                  <option value="Institucional">Institucional</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400 block uppercase">Pirma de Redactor Principal</label>
                <div className="px-3 py-2 border border-slate-100 rounded-xl text-xs bg-slate-50 font-bold text-slate-600">
                  {currentUser?.nombre}
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase block">Copete o Sumario General *</label>
              <input
                type="text"
                required
                placeholder="Un resumen ejecutivo de una sola línea..."
                value={lawCopete}
                onChange={(e) => setLawCopete(e.target.value)}
                className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-xs focus:outline-none"
              />
            </div>

            <div className="space-y-1.5 col-span-1">
              <label className="text-xs font-bold text-slate-500 uppercase block">Texto Articulado Completo (Art. 1, Art. 2...) *</label>
              <textarea
                required
                rows={6}
                placeholder={`Artículo 1°: De los recursos financieros solidarios...\nArtículo 2°: Todo colegio secundario público recibirá de forma equitativa...\nArtículo 3°: Comuníquese, publíquese y archívese.`}
                value={lawArticulado}
                onChange={(e) => setLawArticulado(e.target.value)}
                className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-indigo-500 font-mono"
              />
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowLawModal(false)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold rounded-xl"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow cursor-pointer"
              >
                Redactar y Publicar
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
