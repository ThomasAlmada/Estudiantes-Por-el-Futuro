import React, { useState } from 'react';
import { NationalSeat, Statute, User, ProvinceDistrict } from '../types';
import { 
  Compass, 
  Bookmark, 
  UserCheck, 
  UserMinus, 
  Award, 
  Search, 
  Briefcase, 
  ShieldCheck, 
  MapPin, 
  Layers 
} from 'lucide-react';

interface BancasEstatutoPanelProps {
  seats: NationalSeat[];
  onAssignSeat: (id: string, userDni?: string, userName?: string, block?: NationalSeat['bloque']) => void;
  users: User[];
  provinces: ProvinceDistrict[];
  statutes: Statute[];
  currentUser: User | null;
}

export const BancasEstatutoPanel: React.FC<BancasEstatutoPanelProps> = ({
  seats,
  onAssignSeat,
  users,
  provinces,
  statutes,
  currentUser
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'bancas' | 'estatutos'>('bancas');
  
  // Selection and Assignment State (Admin or self-assignment)
  const [selectedSeat, setSelectedSeat] = useState<NationalSeat | null>(null);
  const [assigneeDni, setAssigneeDni] = useState('');
  const [selectedBlock, setSelectedBlock] = useState<NationalSeat['bloque']>('EPEF');

  // Search Statues
  const [statuteSearch, setStatuteSearch] = useState('');

  const getProvinceName = (provId: string) => {
    return provinces.find(p => p.id === provId)?.nombre || provId;
  };

  const handleAdminAssignSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSeat) return;

    if (!assigneeDni) {
      // Vacate
      onAssignSeat(selectedSeat.id, undefined, undefined, 'Sin Bloque');
      alert(`La banca N° ${selectedSeat.numeroBanca} (${getProvinceName(selectedSeat.provinciaId)}) ahora se encuentra vacante.`);
    } else {
      const selectedUser = users.find(u => u.dni === assigneeDni);
      if (!selectedUser) {
        alert('Usuario no encontrado.');
        return;
      }
      onAssignSeat(selectedSeat.id, selectedUser.dni, selectedUser.nombre, selectedBlock);
      alert(`¡Éxito! Banca N° ${selectedSeat.numeroBanca} asignada al delegado ${selectedUser.nombre} del bloque '${selectedBlock}'.`);
    }

    setSelectedSeat(null);
    setAssigneeDni('');
  };

  const handleSelfAssign = (seat: NationalSeat) => {
    if (!currentUser) return;
    if (currentUser.provinciaId !== seat.provinciaId) {
      alert(`Sólo puedes ocupar la banca correspondiente a tu distrito asignado (${getProvinceName(currentUser.provinciaId)}).`);
      return;
    }
    onAssignSeat(seat.id, currentUser.dni, currentUser.nombre, 'EPEF');
    alert(`Has ocupado con éxito tu banca de distrito de ${getProvinceName(seat.provinciaId)} en el bloque mayoritario EPEF.`);
  };

  // Filter approved users who are not yet assigned to any seat to avoid double occupancy
  const availableUsersForAssign = users.filter(u => 
    u.aprobado && !seats.some(s => s.ocupanteDni === u.dni)
  );

  const filteredStatutes = statutes.filter(s => 
    s.capitulo.toLowerCase().includes(statuteSearch.toLowerCase()) ||
    s.titulo.toLowerCase().includes(statuteSearch.toLowerCase()) ||
    s.contenido.toLowerCase().includes(statuteSearch.toLowerCase()) ||
    s.articulo.toLowerCase().includes(statuteSearch.toLowerCase())
  );

  return (
    <div className="space-y-6" id="bancas-estatutos-container">
      {/* Visual Header Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-900 border border-slate-800 p-6 rounded-3xl relative overflow-hidden shadow-sm">
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-400 via-white to-blue-400" />
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-indigo-400">
            <Compass className="w-5 h-5 text-indigo-400" />
            <span className="text-[10px] uppercase font-black tracking-widest font-mono">Constitución & Recinto • epef.arg.</span>
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight">Estatuto Orgánico y Bancas Federales</h2>
          <p className="text-slate-400 text-xs leading-relaxed max-w-xl">
            Inspecciona el plano parlamentario de las 24 bancas de la República Argentina y consulta las bases estatutarias e independientes que rigen la federación.
          </p>
        </div>

        {/* Buttons to switch */}
        <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 shrink-0">
          <button
            onClick={() => setActiveSubTab('bancas')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              activeSubTab === 'bancas' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Recinto de Bancas ({seats.filter(s => s.estado === 'ocupada').length}/{seats.length})
          </button>
          <button
            onClick={() => setActiveSubTab('estatutos')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              activeSubTab === 'estatutos' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Estatuto de la Red
          </button>
        </div>
      </div>

      {activeSubTab === 'bancas' ? (
        /* ================== SUBTAB: BANCAS ================== */
        <div className="space-y-6" id="bancas-subtab-view">
          {/* Legislative stats and color blocks */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm text-center">
              <div className="text-2xl font-black text-indigo-600">{seats.filter(s => s.estado === 'ocupada').length}</div>
              <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Bancas Ocupadas</div>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm text-center">
              <div className="text-2xl font-black text-rose-500">{seats.filter(s => s.estado === 'vacia').length}</div>
              <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Bancas Vacantes</div>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm text-center">
              <div className="text-2xl font-black text-emerald-600">
                {seats.filter(s => s.bloque === 'EPEF' && s.estado === 'ocupada').length}
              </div>
              <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Bloque EPEF (Mayoría)</div>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm text-center">
              <div className="text-2xl font-black text-slate-500">
                {seats.filter(s => s.bloque !== 'EPEF' && s.bloque !== 'Sin Bloque' && s.estado === 'ocupada').length}
              </div>
              <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Bloques Aliados</div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Concentric semi-circular seats map or visual grid */}
            <div className="lg:col-span-8 bg-slate-900 rounded-3xl p-6 border border-slate-800 text-slate-100 shadow-xl space-y-6">
              <div className="text-center space-y-1">
                <span className="text-[9px] uppercase tracking-widest text-indigo-400 font-extrabold tracking-widest">ASAMBLEA NACIONAL SOBERANA</span>
                <h3 className="font-bold text-base text-white">Disposición del Hemiciclo</h3>
                <p className="text-[11px] text-slate-450 text-slate-400 leading-normal max-w-md mx-auto">
                  La cámara representa los 24 distritos federales. Haz clic en cualquiera de las bancas para ver su legajo, ocuparla (si eres delegado correspondiente) o delegar su administración.
                </p>
              </div>

              {/* Grid representativa de bancas */}
              <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-3 pt-2" id="hemiciclo-seats-layout">
                {seats.map((seat) => {
                  const isOcupada = seat.estado === 'ocupada';
                  return (
                    <button
                      key={seat.id}
                      onClick={() => setSelectedSeat(seat)}
                      className={`relative aspect-square flex flex-col justify-center items-center rounded-2xl border p-2 text-center transition-all duration-200 cursor-pointer ${
                        isOcupada
                          ? seat.bloque === 'EPEF'
                            ? 'bg-indigo-600/20 border-indigo-500/80 hover:bg-indigo-600/35 text-indigo-200'
                            : 'bg-emerald-600/20 border-emerald-500/80 hover:bg-emerald-600/35 text-emerald-200'
                          : 'bg-slate-800/40 border-slate-700/80 hover:bg-slate-800 text-slate-400 hover:border-slate-500'
                      }`}
                    >
                      <span className="text-[10px] font-mono opacity-50 block uppercase leading-none mb-1">
                        {provinces.find(p => p.id === seat.provinciaId)?.codigo || seat.provinciaId.slice(0,2).toUpperCase()}
                      </span>
                      <span className="text-base font-black leading-none">{seat.numeroBanca}</span>
                      <span className="text-[8px] font-bold block bg-slate-950/50 px-1 py-0.5 rounded mt-1 shadow-sm uppercase font-sans truncate max-w-full">
                        {isOcupada ? 'Ocupado' : 'Vacante'}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Leyenda */}
              <div className="flex flex-wrap gap-4 justify-center text-[10px] font-mono border-t border-slate-800 pt-4 text-slate-450 text-slate-400">
                <span className="flex items-center space-x-1.5"><span className="w-2.5 h-2.5 rounded bg-indigo-600/25 border border-indigo-500"></span> <span>Mayoría EPEF ({seats.filter(s => s.bloque === 'EPEF' && s.estado === 'ocupada').length})</span></span>
                <span className="flex items-center space-x-1.5"><span className="w-2.5 h-2.5 rounded bg-emerald-600/25 border border-emerald-500"></span> <span>Oposición Constructiva ({seats.filter(s => s.bloque !== 'EPEF' && s.bloque !== 'Sin Bloque' && s.estado === 'ocupada').length})</span></span>
                <span className="flex items-center space-x-1.5"><span className="w-2.5 h-2.5 rounded bg-slate-800 border border-slate-700"></span> <span>Vacantes ({seats.filter(s => s.estado === 'vacia').length})</span></span>
              </div>
            </div>

            {/* Selected Seat Inspector Sidebar */}
            <div className="lg:col-span-4" id="seat-inspector-sidebar">
              {selectedSeat ? (
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                  <div className="border-b border-slate-100 pb-3 flex justify-between items-center">
                    <div>
                      <span className="text-[9px] uppercase tracking-wider font-extrabold text-slate-400 block font-mono">INSPECCIÓN BANCARIA N° {selectedSeat.numeroBanca}</span>
                      <h4 className="font-bold text-slate-800 text-sm truncate max-w-[180px]">{getProvinceName(selectedSeat.provinciaId)}</h4>
                    </div>
                    <button
                      onClick={() => setSelectedSeat(null)}
                      className="text-slate-400 hover:text-slate-600 text-xs font-bold"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/40 space-y-3 font-medium text-xs text-slate-600">
                    <div className="flex justify-between items-center pb-2 border-b border-slate-200/50">
                      <span>Representante:</span>
                      <span className="font-extrabold text-slate-800">{selectedSeat.ocupanteNombre || 'Sin Designar (Vacante)'}</span>
                    </div>
                    <div className="flex justify-between items-center pb-2 border-b border-slate-200/50">
                      <span>Bloque Asambleario:</span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-amber-150 text-amber-800 bg-amber-50">
                        {selectedSeat.bloque}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>DNI Representante:</span>
                      <span className="font-mono">{selectedSeat.ocupanteDni || 'No Registrado'}</span>
                    </div>
                  </div>

                  {(currentUser?.rol === 'admin' || (currentUser?.rol === 'delegado' && currentUser?.provinciaId === selectedSeat.provinciaId)) ? (
                    /* Admin or Regional Delegate Allocation Form */
                    <form onSubmit={handleAdminAssignSubmit} className="space-y-3 pt-2">
                      <div className="text-[10px] uppercase font-black text-indigo-400 font-mono tracking-wider">
                        {currentUser?.rol === 'admin' ? 'ADMIN: Designar Miembro' : `DELEGACIÓN: Ocupar / Delegar Asiento`}
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-500 font-bold block">Delegado a Sentar:</label>
                        <select
                          value={assigneeDni}
                          onChange={(e) => setAssigneeDni(e.target.value)}
                          className="w-full px-2 py-2 border border-slate-200 rounded-lg text-xs bg-white focus:outline-none"
                        >
                          <option value="">-- Dejar Vacante --</option>
                          {(currentUser?.rol === 'admin'
                            ? availableUsersForAssign
                            : availableUsersForAssign.filter(u => u.provinciaId === selectedSeat.provinciaId)
                          ).map(u => (
                            <option key={u.dni} value={u.dni}>{u.nombre} (DNI: {u.dni})</option>
                          ))}
                        </select>
                      </div>

                      {assigneeDni && (
                        <div className="space-y-1">
                          <label className="text-[10px] text-slate-500 font-bold block">Bloque Político:</label>
                          <select
                            value={selectedBlock}
                            onChange={(e) => setSelectedBlock(e.target.value as any)}
                            className="w-full px-2 py-2 border border-slate-200 rounded-lg text-xs bg-white focus:outline-none"
                          >
                            <option value="EPEF">EPEF (Mayoría Estudiantil)</option>
                            <option value="Frente Independiente">Frente Independiente</option>
                            <option value="Estudiantes Autoconvocados">Estudiantes Autoconvocados</option>
                            <option value="Sin Bloque">Sin Bloque</option>
                          </select>
                        </div>
                      )}

                      <button
                        type="submit"
                        className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs shadow transition-colors cursor-pointer text-center"
                      >
                        ✓ Confirmar Designación
                      </button>
                    </form>
                  ) : (
                    /* Regular User Self Occupy if province matches */
                    selectedSeat.estado === 'vacia' && currentUser && currentUser.provinciaId === selectedSeat.provinciaId ? (
                      <div className="space-y-2 pt-2">
                        <div className="text-[10px] uppercase font-black text-slate-400">¿Eres delegado de este distrito?</div>
                        <p className="text-[11px] text-slate-500 leading-normal">
                          Tienes el derecho de representación legislativa federado en el bloque mayoritario. Puedes ocupar el asiento inmediatamente o delegarlo a otro estudiante de tu distrito.
                        </p>
                        <button
                          onClick={() => handleSelfAssign(selectedSeat)}
                          className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs shadow transition-colors cursor-pointer text-center"
                        >
                          Ocupar Esta Banca
                        </button>
                      </div>
                    ) : (
                      selectedSeat.estado === 'vacia' && (
                        <p className="text-[11px] text-slate-450 italic leading-relaxed text-slate-405 text-slate-400 p-2 text-center bg-slate-50 rounded-xl">
                          Para ocupar esta banca, debes ser el delegado del distrito '{getProvinceName(selectedSeat.provinciaId)}'. El Coordinador Thomas Almada o los delegados de zona también pueden designarla.
                        </p>
                      )
                    )
                  )}
                </div>
              ) : (
                <div className="bg-white/40 border border-slate-100 rounded-3xl p-8 text-center text-slate-400 flex flex-col items-center justify-center space-y-3 min-h-[220px]">
                  <Compass className="w-8 h-8 text-slate-350 opacity-60 animate-spin-slow" />
                  <p className="text-xs max-w-[200px] mx-auto">Selecciona una de las bancas legislativas de la izquierda para desplegar el panel de auditoría asamblearia.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* ================== SUBTAB: ESTATUTOS ================== */
        <div className="bg-white rounded-3xl border border-slate-100 p-6 space-y-6" id="estatutos-subtab-view">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-slate-150">
            <div>
              <h3 className="font-bold text-slate-800 text-base flex items-center gap-1.5">
                <Bookmark className="w-4 h-4 text-indigo-500" />
                Constitución Fundadora epef.arg.
              </h3>
              <p className="text-xs text-slate-400">La carta orgánica suprema del estudiantado unificado de la República Argentina.</p>
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                placeholder="Buscar artículo o palabra clave..."
                value={statuteSearch}
                onChange={(e) => setStatuteSearch(e.target.value)}
                className="w-full pl-8 pr-4 py-1.5 border border-slate-200 rounded-lg text-xs focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-4">
            {filteredStatutes.map((stat) => (
              <div 
                key={stat.id} 
                className="p-5 bg-gradient-to-tr from-slate-50 to-white hover:from-white hover:to-white hover:shadow-md transition-all duration-150 border border-slate-150 rounded-2xl space-y-2 relative overflow-hidden"
              >
                {/* Accent lines representing patriotic colors */}
                <div className="absolute top-0 left-0 bottom-0 w-1 bg-gradient-to-b from-blue-300 via-slate-100 to-blue-300" />
                
                <div className="flex flex-wrap justify-between items-center text-[10px] uppercase font-bold tracking-wider text-indigo-500">
                  <span>🏛️ {stat.capitulo}</span>
                  <span className="font-mono bg-indigo-50 px-2 py-0.5 rounded text-[10px] text-indigo-600">{stat.articulo}</span>
                </div>

                <h4 className="font-extrabold text-slate-800 text-sm leading-snug">{stat.titulo}</h4>
                <p className="text-xs text-slate-600 leading-relaxed font-light whitespace-pre-line">{stat.contenido}</p>
              </div>
            ))}

            {filteredStatutes.length === 0 && (
              <p className="text-center py-12 text-slate-400 italic text-sm">No se encontraron artículos que coincidan con la búsqueda.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
