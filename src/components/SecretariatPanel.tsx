import React, { useState } from 'react';
import { Secretariat, User, FinancialMovement, SecretariatTask } from '../types';
import * as LucideIcons from 'lucide-react';

interface SecretariatPanelProps {
  secretariats: Secretariat[];
  users: User[];
  currentUser: User | null;
  onAddFinancialMovement: (secretariatId: string, movement: FinancialMovement) => void;
  onToggleTaskState: (secretariatId: string, taskId: string) => void;
  onAddTask: (secretariatId: string, task: SecretariatTask) => void;
  onAddProject: (secretariatId: string, projectName: string) => void;
  onCreateSecretariat?: (newSec: Secretariat) => void;
}

export const SecretariatPanel: React.FC<SecretariatPanelProps> = ({
  secretariats,
  users,
  currentUser,
  onAddFinancialMovement,
  onToggleTaskState,
  onAddTask,
  onAddProject,
  onCreateSecretariat
}) => {
  const [activeSecId, setActiveSecId] = useState<string>('general');
  
  // Finance Form State
  const [finDesc, setFinDesc] = useState('');
  const [finMonto, setFinMonto] = useState('');
  const [finTipo, setFinTipo] = useState<'ingreso' | 'egreso'>('egreso');

  // New Task State
  const [taskTitle, setTaskTitle] = useState('');

  // New Project State
  const [projectName, setProjectName] = useState('');

  // Secretariat Form State
  const [showNewSecModal, setShowNewSecModal] = useState(false);
  const [newSecName, setNewSecName] = useState('');
  const [newSecDesc, setNewSecDesc] = useState('');
  const [newSecPropuesta, setNewSecPropuesta] = useState('');
  const [newSecIcon, setNewSecIcon] = useState('BookOpen');
  const [newSecLeaderDni, setNewSecLeaderDni] = useState('');
  const [newSecBudget, setNewSecBudget] = useState('0');

  const handleCreateNewSecSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSecName.trim() || !newSecDesc.trim() || !newSecLeaderDni.trim()) {
      alert('Por favor complete los campos obligatorios (*).');
      return;
    }

    const budgetVal = parseFloat(newSecBudget) || 0;
    const newSec: Secretariat = {
      id: `sec-${newSecName.toLowerCase().replace(/[^a-z0-9]/g, '_')}-${Date.now()}`,
      nombre: newSecName.trim(),
      descripcion: newSecDesc.trim(),
      propuesta: newSecPropuesta.trim() || 'Establecer plan normativo general.',
      icono: newSecIcon,
      responsableDni: newSecLeaderDni.trim(),
      proyectosActivos: [],
      tareas: [],
      presupuesto: budgetVal > 0 ? {
        total: budgetVal,
        gastado: 0,
        movimientos: []
      } : undefined
    };

    if (onCreateSecretariat) {
      onCreateSecretariat(newSec);
    }

    setNewSecName('');
    setNewSecDesc('');
    setNewSecPropuesta('');
    setNewSecIcon('BookOpen');
    setNewSecLeaderDni('');
    setNewSecBudget('0');
    setShowNewSecModal(false);
    
    setActiveSecId(newSec.id);
    alert(`¡Nueva Secretaría de "${newSec.nombre}" formalizada!`);
  };

  const activeSec = secretariats.find(s => s.id === activeSecId) || secretariats[0];

  const getLeaderName = (dni: string) => {
    const usr = users.find(u => u.dni === dni);
    return usr ? usr.nombre : 'Por asignar';
  };

  const getLeaderProv = (dni: string) => {
    const usr = users.find(u => u.dni === dni);
    if (!usr) return '';
    return usr.provinciaId;
  };

  // Safe icon lookup helper
  const renderIcon = (iconName: string) => {
    const IconComponent = (LucideIcons as any)[iconName];
    if (IconComponent) {
      return <IconComponent className="w-5 h-5 mr-1" />;
    }
    return <LucideIcons.HelpCircle className="w-5 h-5 mr-1" />;
  };

  // Submit new finance movement
  const handleAddMovementSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!finDesc.trim() || !finMonto) return;

    const montoVal = Number(finMonto);
    if (isNaN(montoVal) || montoVal <= 0) return;

    const newMov: FinancialMovement = {
      id: `mov-${Date.now()}`,
      descripcion: finDesc.trim(),
      monto: montoVal,
      tipo: finTipo,
      fecha: new Date().toISOString().split('T')[0]
    };

    onAddFinancialMovement(activeSec.id, newMov);

    // Reset Form
    setFinDesc('');
    setFinMonto('');
  };

  // Submit new task
  const handleAddTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;

    const newTask: SecretariatTask = {
      id: `task-${Date.now()}`,
      titulo: taskTitle.trim(),
      completada: false,
      responsable: currentUser ? currentUser.nombre : 'Colaborador General'
    };

    onAddTask(activeSec.id, newTask);
    setTaskTitle('');
  };

  // Submit new project
  const handleAddProjectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectName.trim()) return;

    onAddProject(activeSec.id, projectName.trim());
    setProjectName('');
  };

  const canManageSec = currentUser?.rol === 'admin' || currentUser?.dni === activeSec.responsableDni;

  return (
    <div className="space-y-6" id="secretariat-panel-container">
      {/* Header */}
      <div id="secretariats-header" className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-2xl font-black text-slate-800 tracking-tight flex items-center space-x-2">
            <LucideIcons.ShieldAlert className="w-6 h-6 text-amber-500 mr-2" />
            Secretarías de Gestión Nacional
          </h2>
          <p className="text-slate-500 text-xs mt-0.5">Conoce los ejes programáticos, organigramas federales y presupuestos solidarios de la Red</p>
        </div>

        {currentUser?.rol === 'admin' && (
          <button
            id="btn-create-secretariat-trigger"
            onClick={() => setShowNewSecModal(true)}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs flex items-center space-x-1.5 shadow duration-150 transition-all cursor-pointer"
          >
            <LucideIcons.PlusCircle className="w-4 h-4" />
            <span>Crear Nueva Secretaría</span>
          </button>
        )}
      </div>

      {/* Grid selector of Secretariats */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3" id="secretariat-selector-grid">
        {secretariats.map(sec => {
          const isActive = sec.id === activeSecId;
          return (
            <button
              id={`sec-tab-${sec.id}`}
              key={sec.id}
              onClick={() => setActiveSecId(sec.id)}
              className={`p-4 rounded-2xl border text-center transition-all duration-200 flex flex-col items-center justify-between space-y-2 cursor-pointer ${
                isActive
                  ? 'bg-amber-500 border-amber-500 text-slate-950 font-bold shadow-lg shadow-amber-500/15'
                  : 'bg-white border-slate-100 hover:border-slate-200 hover:bg-slate-50 text-slate-700'
              }`}
            >
              <div className={`p-2.5 rounded-xl ${isActive ? 'bg-amber-600 text-white' : 'bg-amber-50 text-amber-600'}`}>
                {(() => {
                  const Icon = (LucideIcons as any)[sec.icono] || LucideIcons.Layers;
                  return <Icon className="w-5 h-5" />;
                })()}
              </div>
              <span className="text-xs font-bold leading-tight break-words max-w-[120px]">{sec.nombre}</span>
            </button>
          );
        })}
      </div>

      {/* Main Panel Content: Selected Secretariat Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="secretariat-editorial-workspace">
        {/* Left block: Description, Proposals, Projects */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-5">
            {/* Meta Title */}
            <div className="flex justify-between items-start pb-4 border-b border-slate-100 gap-4">
              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-widest text-amber-600 font-extrabold flex items-center">
                  {renderIcon(activeSec.icono)}
                  Secretaría Activa Nivel Nacional
                </span>
                <h3 className="text-xl font-bold text-slate-800">{activeSec.nombre}</h3>
              </div>
              <div className="text-right">
                <div className="text-[10px] text-slate-400 font-bold uppercase">Responsable</div>
                <div className="font-extrabold text-xs text-slate-800">{getLeaderName(activeSec.responsableDni)}</div>
                <div className="text-[10px] text-amber-600 font-mono italic font-bold">
                  Distrito: {getLeaderProv(activeSec.responsableDni).toUpperCase().replace('_', ' ')}
                </div>
              </div>
            </div>

            {/* Description & Proposal */}
            <div className="space-y-3">
              <p className="text-slate-600 text-xs leading-relaxed font-light">{activeSec.descripcion}</p>
              <div className="p-4 bg-amber-50/50 rounded-2xl border border-amber-100 space-y-1.5">
                <h4 className="text-xs font-black text-amber-800 uppercase tracking-wide">Nuestra Propuesta de Base:</h4>
                <p className="text-xs text-amber-700 leading-relaxed font-medium italic">
                  "{activeSec.propuesta}"
                </p>
              </div>
            </div>

            {/* Active Projects List */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <h4 className="font-extrabold text-xs text-slate-400 uppercase tracking-wider">Cartera de Proyectos Habilitados</h4>
                <span className="text-[11px] text-indigo-600 font-bold bg-indigo-50 px-2 py-0.5 rounded-md">
                  Vigentes
                </span>
              </div>

              <div className="space-y-2">
                {activeSec.proyectosActivos.map((proj, idx) => (
                  <div key={idx} className="flex items-center space-x-3 p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs">
                    <span className="w-5 h-5 flex items-center justify-center bg-slate-200 text-slate-500 font-bold rounded-lg font-mono">
                      {idx + 1}
                    </span>
                    <span className="text-slate-700 font-medium">{proj}</span>
                  </div>
                ))}
                {activeSec.proyectosActivos.length === 0 && (
                  <p className="text-xs text-slate-400 italic">No hay proyectos ingresados aún por el encargado de la Secretaría.</p>
                )}
              </div>

              {/* Add Project Form (Only authorized) */}
              {canManageSec && (
                <form onSubmit={handleAddProjectSubmit} className="flex gap-2 pt-2">
                  <input
                    id="new-project-input"
                    type="text"
                    placeholder="Agregar nuevo proyecto de gestión..."
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                    className="flex-1 px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                  <button
                    id="add-project-btn"
                    type="submit"
                    className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-lg text-xs transition-transform active:scale-95"
                  >
                    Agregar
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Right block: Budget Tracker (FOR FINANZAS) or Task Board (for others/all) */}
        <div className="lg:col-span-5 space-y-6">
          {/* SPECIAL LEDGER FOR FINANZAS (HACIENDA) */}
          {activeSec.id === 'finanzas' && activeSec.presupuesto && (
            <div className="bg-slate-900 text-white rounded-3xl p-6 border border-slate-800 shadow-xl space-y-5" id="finance-ledger-tracker">
              <div className="flex justify-between items-center pb-3 border-b border-slate-800">
                <h3 className="font-extrabold text-sm uppercase tracking-wider text-amber-500 flex items-center">
                  <LucideIcons.BadgeDollarSign className="w-4 h-4 mr-1.5" />
                  Presupuesto Solidario Federal
                </h3>
                <span className="text-[10px] font-mono text-emerald-400 font-bold bg-emerald-500/15 px-2 py-0.5 rounded-full">
                  Fideicomiso Auditado
                </span>
              </div>

              {/* Scorecard values */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
                  <div className="text-[10px] text-slate-400 font-bold uppercase mb-1">Monto de Caja</div>
                  <div className="text-xl font-black text-emerald-400">
                    ${(activeSec.presupuesto.total - activeSec.presupuesto.gastado).toLocaleString('es-AR')}
                  </div>
                </div>
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
                  <div className="text-[10px] text-slate-400 font-bold uppercase mb-1">Gastos Ejecutados</div>
                  <div className="text-xl font-black text-rose-400">
                    ${activeSec.presupuesto.gastado.toLocaleString('es-AR')}
                  </div>
                </div>
              </div>

              {/* Budget Progress Meter */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] text-slate-400">
                  <span>Porcentaje ejecutado de fondos:</span>
                  <span className="font-bold text-slate-200">
                    {Math.round((activeSec.presupuesto.gastado / activeSec.presupuesto.total) * 100)}%
                  </span>
                </div>
                <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
                  <div 
                    className="bg-amber-500 h-full rounded-full transition-all duration-300"
                    style={{ width: `${Math.round((activeSec.presupuesto.gastado / activeSec.presupuesto.total) * 100)}%` }}
                  />
                </div>
                <div className="text-[9px] text-slate-500 text-right">Fondo total asignado: ${activeSec.presupuesto.total.toLocaleString()}</div>
              </div>

              {/* Ledgers list */}
              <div className="space-y-2">
                <div className="text-[10px] uppercase font-mono text-slate-400">Libro Diario de Entradas / Salidas</div>
                <div className="space-y-1.5 max-h-[160px] overflow-y-auto pr-1">
                  {activeSec.presupuesto.movimientos.map((mov) => (
                    <div key={mov.id} className="flex justify-between items-center p-2.5 bg-slate-950 rounded-xl border border-slate-800 text-xs">
                      <div>
                        <div className="font-semibold text-slate-200">{mov.descripcion}</div>
                        <div className="text-[10px] text-slate-500">{mov.fecha}</div>
                      </div>
                      <span className={`font-mono font-bold ${
                        mov.tipo === 'ingreso' ? 'text-emerald-400' : 'text-rose-400'
                      }`}>
                        {mov.tipo === 'ingreso' ? '+' : '-'}${mov.monto.toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Add financial entry form */}
              {canManageSec && (
                <div className="pt-4 border-t border-slate-800">
                  <span className="text-[10px] font-bold text-amber-500 uppercase tracking-wider block mb-2">Ingresar Nuevo Movimiento Contable</span>
                  <form onSubmit={handleAddMovementSubmit} className="space-y-2 text-xs">
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        id="fin-desc"
                        type="text"
                        required
                        placeholder="Descripción del gasto/pago..."
                        value={finDesc}
                        onChange={(e) => setFinDesc(e.target.value)}
                        className="w-full px-2.5 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white text-xs focus:outline-none focus:border-amber-500"
                      />
                      <input
                        id="fin-monto"
                        type="number"
                        required
                        min="1"
                        placeholder="Monto en $"
                        value={finMonto}
                        onChange={(e) => setFinMonto(e.target.value)}
                        className="w-full px-2.5 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white text-xs focus:outline-none focus:border-amber-500 font-mono"
                      />
                    </div>
                    <div className="flex gap-2">
                      <select
                        id="fin-tipo"
                        value={finTipo}
                        onChange={(e) => setFinTipo(e.target.value as 'ingreso' | 'egreso')}
                        className="px-2.5 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white text-xs focus:outline-none focus:border-amber-500 appearance-none flex-1"
                      >
                        <option value="egreso">Egreso de Fondos</option>
                        <option value="ingreso">Ingreso de Fondos</option>
                      </select>
                      <button
                        id="add-movement-submit"
                        type="submit"
                        className="px-3.5 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-lg text-xs transition-colors cursor-pointer"
                      >
                        Registrar Movimiento
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          )}

          {/* Core task checklist (All Secretariats) */}
          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-4" id="task-board-panel">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100">
              <h3 className="font-extrabold text-xs text-slate-400 uppercase tracking-wider flex items-center">
                <LucideIcons.CheckSquare className="w-4 h-4 mr-1.5" />
                Planificador de Tareas Internas
              </h3>
              <span className="text-[10px] text-slate-550 font-bold bg-slate-100 px-2 py-0.5 rounded-full">
                Pendientes ({activeSec.tareas.filter(t => !t.completada).length})
              </span>
            </div>

            <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
              {activeSec.tareas.map((task) => (
                <button
                  id={`btn-tgl-task-${task.id}`}
                  disabled={!canManageSec}
                  onClick={() => onToggleTaskState(activeSec.id, task.id)}
                  key={task.id}
                  className={`w-full flex items-center justify-between p-2.5 rounded-xl border text-left text-xs transition-all ${
                    task.completada
                      ? 'bg-slate-50 border-slate-100 text-slate-400 strike line-through'
                      : 'bg-white border-slate-150 text-slate-700 hover:bg-slate-50'
                  } ${canManageSec ? 'cursor-pointer' : 'cursor-default'}`}
                >
                  <div className="flex items-center space-x-2">
                    {task.completada ? (
                      <LucideIcons.CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    ) : (
                      <LucideIcons.Square className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                    <span className="font-medium">{task.titulo}</span>
                  </div>
                  <span className="text-[9px] text-slate-400 px-1.5 py-0.5 bg-slate-100 rounded">
                    {task.responsable}
                  </span>
                </button>
              ))}
              {activeSec.tareas.length === 0 && (
                <p className="text-xs text-slate-400 italic text-center py-6">No hay de tareas planificadas aún.</p>
              )}
            </div>

            {/* Add Task Input Form */}
            {canManageSec && (
              <form onSubmit={handleAddTaskSubmit} className="flex gap-2 pt-2">
                <input
                  id="new-task-input"
                  type="text"
                  required
                  placeholder="Planificar nueva tarea para la Secretaría..."
                  value={taskTitle}
                  onChange={(e) => setTaskTitle(e.target.value)}
                  className="flex-1 px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
                <button
                  id="add-task-btn"
                  type="submit"
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-lg text-xs transition-transform active:scale-95"
                >
                  Agregar
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* MODAL DE CREACIÓN DE NUEVA SECRETARÍA FEDERAL */}
      {showNewSecModal && (
        <div id="new-sec-modal-overlay" className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div id="new-sec-modal" className="bg-white rounded-3xl max-w-lg w-full border border-slate-100 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-indigo-600" />
            
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="font-extrabold text-lg text-slate-800">Formalizar Nueva Secretaría Nacional</h3>
                <p className="text-xs text-slate-400">Incorpora un nuevo eje administrativo ministerial a la Red</p>
              </div>
              <button
                onClick={() => setShowNewSecModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold p-1 rounded-full hover:bg-slate-50 transition-colors"
                id="btn-close-new-sec-modal"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateNewSecSubmit} className="p-6 space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 block">Nombre de la Secretaría *</label>
                <input
                  type="text"
                  required
                  placeholder="Ej: Secretaría de Asuntos Técnicos"
                  value={newSecName}
                  onChange={(e) => setNewSecName(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 bg-slate-50 text-slate-750 font-semibold"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 block">Icono Representativo</label>
                  <select
                    value={newSecIcon}
                    onChange={(e) => setNewSecIcon(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs bg-white focus:outline-none text-slate-700 font-medium"
                  >
                    <option value="BookOpen">📖 Educación</option>
                    <option value="Globe">🌐 Internacional</option>
                    <option value="Scale">⚖️ Justicia/Normas</option>
                    <option value="Coins">💰 Finanzas</option>
                    <option value="Flame">🔥 Activismo</option>
                    <option value="Users">👥 Derechos</option>
                    <option value="Activity">🏥 Salud y Deporte</option>
                    <option value="Briefcase">💼 Trabajo Técnico</option>
                    <option value="MessageCircle">💬 Prensa</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 block">Presupuesto ($ ARS)</label>
                  <input
                    type="number"
                    min="0"
                    placeholder="Ej: 50000"
                    value={newSecBudget}
                    onChange={(e) => setNewSecBudget(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 bg-slate-50"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 block">DNI del Responsable *</label>
                <select
                  required
                  value={newSecLeaderDni}
                  onChange={(e) => setNewSecLeaderDni(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs bg-white focus:outline-none text-slate-700 font-medium"
                >
                  <option value="">-- Seleccione un Miembro --</option>
                  {users.map(u => (
                    <option key={u.dni} value={u.dni}>
                      {u.nombre} (DNI {u.dni} - {u.provinciaId.toUpperCase()})
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 block">Descripción Directiva *</label>
                <textarea
                  required
                  rows={2}
                  placeholder="Resuma la misión principal de esta Secretaría..."
                  value={newSecDesc}
                  onChange={(e) => setNewSecDesc(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 bg-slate-50"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 block">Propuesta Base</label>
                <textarea
                  rows={2}
                  placeholder="Describa el primer plan para asambleas escolares..."
                  value={newSecPropuesta}
                  onChange={(e) => setNewSecPropuesta(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs focus:outline-none bg-slate-50"
                />
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowNewSecModal(false)}
                  className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-xs transition duration-150 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold rounded-xl text-xs transition duration-150 shadow-md cursor-pointer"
                >
                  Instaurar Secretaría
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
