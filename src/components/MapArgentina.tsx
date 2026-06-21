import React, { useState } from 'react';
import { ProvinceDistrict, User } from '../types';
import { MapPin, Users, School, Star, Award, Search, Info } from 'lucide-react';

interface MapArgentinaProps {
  provinces: ProvinceDistrict[];
  users: User[];
  onSelectProvince: (province: ProvinceDistrict) => void;
  selectedProvinceId?: string;
}

// Stylized coordinate vertices to draw a responsive geometric schematic map of Argentina
// It matches the geographic elongation (North to South) and approximate relative positioning of each province
const SCHEMATIC_PROVINCES = [
  { id: 'jujuy', path: 'M 115,40 L 140,30 L 145,55 L 125,70 Z', textX: 130, textY: 50 },
  { id: 'salta', path: 'M 140,30 L 165,22 L 175,50 L 155,75 L 145,55 L 140,30 Z M 100,50 L 125,70 L 115,85 L 95,75 Z', textX: 155, textY: 42 },
  { id: 'formosa', path: 'M 175,50 L 225,55 L 215,80 L 175,70 Z', textX: 198, textY: 65 },
  { id: 'tucuman', path: 'M 125,85 L 145,80 L 148,100 L 128,105 Z', textX: 136, textY: 96 },
  { id: 'catamarca', path: 'M 95,75 L 125,85 L 128,105 L 110,135 L 85,115 Z', textX: 105, textY: 105 },
  { id: 'chaco', path: 'M 175,70 L 215,80 L 205,110 L 165,100 Z', textX: 188, textY: 92 },
  { id: 'santiago_del_estero', path: 'M 145,80 L 165,100 L 180,140 L 138,135 Z', textX: 158, textY: 115 },
  { id: 'misiones', path: 'M 245,75 L 265,65 L 275,85 L 255,95 Z', textX: 258, textY: 82 },
  { id: 'corrientes', path: 'M 205,110 L 245,115 L 235,145 L 195,135 Z', textX: 218, textY: 125 },
  { id: 'la_rioja', path: 'M 85,115 L 110,135 L 115,165 L 80,160 Z', textX: 96, textY: 145 },
  { id: 'san_juan', path: 'M 75,160 L 105,165 L 100,205 L 68,200 Z', textX: 86, textY: 185 },
  { id: 'cordoba', path: 'M 115,165 L 148,160 L 155,215 L 118,225 Z', textX: 133, textY: 195 },
  { id: 'santa_fe', path: 'M 165,100 L 195,135 L 185,215 L 155,215 Z', textX: 175, textY: 165 },
  { id: 'entre_rios', path: 'M 195,135 L 225,140 L 215,185 L 185,180 Z', textX: 205, textY: 162 },
  { id: 'san_luis', path: 'M 100,205 L 118,225 L 112,265 L 94,255 Z', textX: 106, textY: 238 },
  { id: 'mendoza', path: 'M 68,200 L 100,205 L 94,255 L 60,250 Z', textX: 80, textY: 230 },
  { id: 'la_pampa', path: 'M 94,255 L 142,265 L 132,320 L 84,310 Z', textX: 112, textY: 288 },
  { id: 'buenos_aires', path: 'M 142,265 L 190,265 L 210,305 L 175,355 L 132,320 Z', textX: 165, textY: 305 },
  { id: 'caba', path: 'M 188,255 A 8,8 0 1,1 188,271 A 8,8 0 1,1 188,255 Z', textX: 205, textY: 250 }, // Rendered as circle bubble
  { id: 'neuquen', path: 'M 60,250 L 84,310 L 74,365 L 45,340 Z', textX: 65, textY: 310 },
  { id: 'rio_negro', path: 'M 84,310 L 132,320 L 122,390 L 74,365 Z', textX: 102, textY: 350 },
  { id: 'chubut', path: 'M 68,365 L 122,390 L 110,480 L 51,455 Z', textX: 88, textY: 425 },
  { id: 'santa_ruz', path: 'M 51,455 L 110,480 L 95,570 L 35,540 Z', textX: 72, textY: 512 },
  { id: 'tierra_del_fuego', path: 'M 85,585 L 118,590 L 102,625 L 75,615 Z', textX: 98, textY: 606 }
];

// Fallback matching for Santa Cruz (which had id 'santa_ruz' in vector map for exact path match)
const getPathForId = (id: string) => {
  if (id === 'santa_cruz') return SCHEMATIC_PROVINCES.find(p => p.id === 'santa_ruz');
  return SCHEMATIC_PROVINCES.find(p => p.id === id);
};

export const MapArgentina: React.FC<MapArgentinaProps> = ({
  provinces,
  users,
  onSelectProvince,
  selectedProvinceId
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [hoveredProv, setHoveredProv] = useState<ProvinceDistrict | null>(null);

  const filteredProvinces = provinces.filter(p =>
    p.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.codigo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleProvinceClick = (p: ProvinceDistrict) => {
    onSelectProvince(p);
  };

  // Get delegate name for a province
  const getDelegateName = (dni?: string) => {
    if (!dni) return 'Sin asignar';
    const usr = users.find(u => u.dni === dni);
    return usr ? usr.nombre : 'No encontrado';
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="map-argentina-container">
      {/* Search and List Column (Lefthand Side) */}
      <div className="lg:col-span-5 flex flex-col space-y-4" id="map-controls-panel">
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2.5 bg-amber-50 rounded-xl text-amber-600">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-lg">Distritos Federales</h3>
              <p className="text-slate-500 text-xs">Selecciona una provincia para ver y gestionar su centro</p>
            </div>
          </div>

          <div className="relative mb-4">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              id="search-province-input"
              type="text"
              placeholder="Buscar provincia por nombre o código..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-colors"
            />
          </div>

          {/* District Quick Statistics */}
          <div className="grid grid-cols-3 gap-2 py-3 bg-slate-50 rounded-xl px-4 text-center mb-4 border border-slate-100">
            <div>
              <div className="text-lg font-extrabold text-slate-800">24</div>
              <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Distritos</div>
            </div>
            <div className="border-x border-slate-200">
              <div className="text-lg font-extrabold text-amber-600">
                {provinces.reduce((sum, p) => sum + p.centrosActivos, 0)}
              </div>
              <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Centros Reg.</div>
            </div>
            <div>
              <div className="text-lg font-extrabold text-emerald-600">
                {provinces.reduce((sum, p) => sum + p.estudiantesRegistrados, 0)}
              </div>
              <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Estudiantes</div>
            </div>
          </div>

          {/* Quick Info Alerts */}
          <div className="p-3 bg-blue-50/60 rounded-xl border border-blue-100 flex items-start space-x-2 text-xs text-blue-700 leading-relaxed mb-4">
            <Info className="w-4 h-4 shrink-0 text-blue-500 mt-0.5" />
            <p>
              Usa el mapa interactivo de la derecha para navegar geográficamente o selecciona un distrito en el panel inferior. Cada provincia tiene su numeración oficial de la Red Nacional.
            </p>
          </div>

          {/* Slim List of Provinces */}
          <div className="max-h-[320px] overflow-y-auto space-y-2 pr-1 custom-scrollbar">
            {filteredProvinces.map((prov) => {
              const worksAsSelected = selectedProvinceId === prov.id;
              return (
                <button
                  id={`list-province-btn-${prov.id}`}
                  key={prov.id}
                  onClick={() => handleProvinceClick(prov)}
                  className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-all duration-200 ${
                    worksAsSelected
                      ? 'bg-amber-500 text-white border-amber-500 shadow-md shadow-amber-500/15 font-medium'
                      : 'bg-white border-slate-100 hover:border-slate-200 hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <span className={`w-6 h-6 flex items-center justify-center text-xs font-bold rounded-lg ${
                      worksAsSelected ? 'bg-amber-600 text-white' : 'bg-slate-100 text-slate-500'
                    }`}>
                      {prov.numeroDistrito}
                    </span>
                    <div>
                      <div className="font-semibold text-sm leading-snug">{prov.nombre}</div>
                      <div className={`text-[11px] ${worksAsSelected ? 'text-amber-100' : 'text-slate-400'}`}>
                        Delegado: {getDelegateName(prov.delegadoPrincipal)}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-extrabold flex items-center justify-end space-x-1">
                      <School className="w-3.5 h-3.5" />
                      <span>{prov.centrosActivos}</span>
                    </div>
                    <div className={`text-[10px] ${worksAsSelected ? 'text-amber-200' : 'text-slate-400'}`}>
                      {prov.estudiantesRegistrados} est.
                    </div>
                  </div>
                </button>
              );
            })}
            {filteredProvinces.length === 0 && (
              <p className="text-center py-8 text-sm text-slate-400">No se encontraron provincias</p>
            )}
          </div>
        </div>
      </div>

      {/* Interactive Map Column (Righthand Side) */}
      <div className="lg:col-span-7 flex flex-col" id="map-graphic-panel">
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl text-slate-100 flex flex-col items-center relative min-h-[500px]">
          {/* Header info */}
          <div className="w-full flex justify-between items-center mb-6 border-b border-slate-800 pb-4">
            <div>
              <span className="text-[10px] uppercase tracking-widest text-amber-500 font-extrabold">Cartografía Federal</span>
              <h4 className="font-bold text-lg text-white">Mapa Interactivo de Argentina</h4>
            </div>
            <div className="flex items-center space-x-4 text-xs font-mono">
              <span className="flex items-center space-x-1.5"><span className="w-2.5 h-2.5 rounded-full bg-slate-700"></span> <span>Inactivo</span></span>
              <span className="flex items-center space-x-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse"></span> <span>Activo ({provinces.filter(p => p.centrosActivos > 0).length})</span></span>
            </div>
          </div>

          <div className="relative w-full flex justify-center py-2" style={{ maxWidth: '380px' }}>
            {/* SVG Visual map of Argentina */}
            <svg
              viewBox="20 0 320 640"
              className="w-full h-auto drop-shadow-[0_10px_20px_rgba(0,0,0,0.4)]"
              style={{ maxHeight: '540px' }}
              id="argentina-svg-map"
            >
              <g id="svg-provinces-group">
                {provinces.map((prov) => {
                  const sLayout = getPathForId(prov.id);
                  if (!sLayout) return null;

                  const isSelected = selectedProvinceId === prov.id;
                  const isHovered = hoveredProv?.id === prov.id;
                  const hasCenters = prov.centrosActivos > 0;

                  // Render paths
                  if (prov.id === 'caba') {
                    // special visual representation of CABA bubble
                    return (
                      <g
                        key={prov.id}
                        id={`svg-province-${prov.id}`}
                        onClick={() => handleProvinceClick(prov)}
                        onMouseEnter={() => setHoveredProv(prov)}
                        onMouseLeave={() => setHoveredProv(null)}
                        className="cursor-pointer group"
                      >
                        <circle
                          cx={sLayout.textX - 20}
                          cy={sLayout.textY + 15}
                          r={isSelected ? 10 : 7}
                          className={`transition-all duration-300 ${
                            isSelected
                              ? 'fill-amber-400 stroke-white stroke-2 shadow-lg shadow-amber-500/20'
                              : isHovered
                              ? 'fill-amber-300 stroke-amber-200 stroke'
                              : 'fill-emerald-500 stroke-slate-900 stroke'
                          }`}
                        />
                        <text
                          x={sLayout.textX}
                          y={sLayout.textY + 18}
                          fontSize="9"
                          fontWeight={isSelected ? 'bold' : 'normal'}
                          className={`transition-colors pointer-events-none fill-slate-300 group-hover:fill-white font-sans`}
                        >
                          CABA ({prov.numeroDistrito})
                        </text>
                      </g>
                    );
                  }

                  return (
                    <g
                      key={prov.id}
                      id={`svg-province-${prov.id}`}
                      onClick={() => handleProvinceClick(prov)}
                      onMouseEnter={() => setHoveredProv(prov)}
                      onMouseLeave={() => setHoveredProv(null)}
                      className="cursor-pointer group"
                    >
                      {/* Argentine Province Path */}
                      <path
                        d={sLayout.path}
                        className={`transition-all duration-300 ease-out fill-slate-800 stroke-slate-950 stroke-2 hover:stroke-amber-300 ${
                          isSelected
                            ? 'fill-amber-500/90 stroke-amber-300 stroke-2 drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]'
                            : isHovered
                            ? 'fill-slate-700 stroke-amber-200/50'
                            : hasCenters
                            ? 'fill-slate-800'
                            : 'fill-slate-850/40 opacity-70'
                        }`}
                      />
                      
                      {/* Central District Number Tag */}
                      <rect
                        x={sLayout.textX - 8}
                        y={sLayout.textY - 6}
                        width="16"
                        height="12"
                        rx="3"
                        className={`transition-all duration-300 pointer-events-none ${
                          isSelected
                            ? 'fill-white/20'
                            : isHovered
                            ? 'fill-amber-500/10'
                            : 'fill-slate-950/40'
                        }`}
                      />
                      <text
                        x={sLayout.textX}
                        y={sLayout.textY + 3}
                        fontSize="9"
                        textAnchor="middle"
                        fontWeight="bold"
                        className={`pointer-events-none transition-all duration-300 font-mono ${
                          isSelected
                            ? 'fill-white font-extraboldScale'
                            : isHovered
                            ? 'fill-amber-400'
                            : hasCenters
                            ? 'fill-amber-500/90'
                            : 'fill-slate-500'
                        }`}
                      >
                        {prov.numeroDistrito}
                      </text>
                    </g>
                  );
                })}
              </g>
            </svg>

            {/* Hover Tooltip Overlay inside SVG Card */}
            {hoveredProv && (
              <div
                id="svg-map-tooltip"
                className="absolute bg-slate-950 border border-slate-800 text-white rounded-xl p-3 shadow-xl pointer-events-none flex flex-col space-y-1 z-10 w-44"
                style={{
                  top: '15px',
                  right: '15px'
                }}
              >
                <div className="flex items-center justify-between border-b border-slate-800 pb-1">
                  <span className="font-bold text-xs text-white truncate max-w-[120px]">{hoveredProv.nombre}</span>
                  <span className="bg-amber-500/20 text-amber-400 font-mono text-[9px] px-1.5 py-0.5 rounded-md font-bold">
                    N° {hoveredProv.numeroDistrito}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span className="flex items-center space-x-1">
                    <School className="w-3 h-3 text-slate-500" />
                    <span>Centros:</span>
                  </span>
                  <span className="font-bold text-slate-200">{hoveredProv.centrosActivos}</span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span className="flex items-center space-x-1">
                    <Users className="w-3 h-3 text-slate-500" />
                    <span>Estudiantes:</span>
                  </span>
                  <span className="font-bold text-slate-200">{hoveredProv.estudiantesRegistrados}</span>
                </div>
                <div className="text-[10px] text-amber-500/90 italic pt-1 truncate">
                  D: {getDelegateName(hoveredProv.delegadoPrincipal)}
                </div>
              </div>
            )}
          </div>

          {/* Quick Stats Banner under physical Map */}
          <div className="w-full mt-auto bg-slate-950/60 p-4 rounded-2xl border border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <p>Datos sincronizados de la base estudiantil federal</p>
            </div>
            <p>Distritos habilitados: 24/24</p>
          </div>
        </div>
      </div>
    </div>
  );
};
