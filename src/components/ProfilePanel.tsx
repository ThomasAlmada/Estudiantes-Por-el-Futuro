import React, { useState } from 'react';
import { User, ProvinceDistrict, AttendanceSession } from '../types';
import { UserCircle, Shield, Award, Calendar, CheckCircle2, XCircle, PhoneCall, Mail, School, MapPin, Save, Edit2, Image } from 'lucide-react';

interface ProfilePanelProps {
  currentUser: User | null;
  provinces: ProvinceDistrict[];
  sessions: AttendanceSession[];
  onUpdateContactInfo: (dni: string, email: string, telefono: string) => void;
  onUpdateAvatar: (dni: string, avatarUrl: string) => void;
}

const AVATAR_PRESETS = [
  { name: "Delegado Celeste", url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80" },
  { name: "Estudiante Técnica", url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80" },
  { name: "Militante Secundario", url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80" },
  { name: "Delegada Universitaria", url: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80" },
  { name: "Vocero Federal", url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80" },
  { name: "Asambleísta de Pie", url: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80" }
];

export const ProfilePanel: React.FC<ProfilePanelProps> = ({
  currentUser,
  provinces,
  sessions,
  onUpdateContactInfo,
  onUpdateAvatar
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editEmail, setEditEmail] = useState(currentUser?.email || '');
  const [editTel, setEditTel] = useState(currentUser?.telefono || '');
  const [editAvatar, setEditAvatar] = useState(currentUser?.avatarUrl || '');

  if (!currentUser) {
    return (
      <div className="max-w-md mx-auto text-center py-20 space-y-4" id="profile-unauthorized-view">
        <UserCircle className="w-16 h-16 text-slate-300 mx-auto" />
        <h2 className="text-xl font-bold text-slate-800">Cuentas y Credenciales</h2>
        <p className="text-slate-400 text-sm">
          Por favor, inicia sesión con tu DNI escolar en la pestaña <strong>"Sesión"</strong> para ver tu legajo, actualizar tus datos de contacto y auditar tus asistencias a asambleas nacionales.
        </p>
      </div>
    );
  }

  // Handle updates
  const handleSaveContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateContactInfo(currentUser.dni, editEmail.trim(), editTel.trim());
    setIsEditing(false);
    alert('¡Datos de contacto actualizados federalmente con éxito!');
  };

  const getProvinceName = (id: string) => {
    return provinces.find(p => p.id === id)?.nombre || id;
  };

  const getProvinceNumber = (id: string) => {
    return provinces.find(p => p.id === id)?.numeroDistrito || 0;
  };

  // Compile assemblies attended
  const attendedCount = sessions.filter(s => s.registros[currentUser.dni]?.presente).length;
  const totalConvocadas = sessions.length;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="profile-panel-container">
      {/* Left Column: Card detailing user metrics and biography info */}
      <div className="lg:col-span-5 space-y-6">
        <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm flex flex-col items-center text-center relative overflow-hidden">
          {/* Decorative colored badge */}
          <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-amber-505 to-amber-500 bg-amber-400" />
          
          {currentUser.avatarUrl ? (
            <img 
              src={currentUser.avatarUrl} 
              alt={currentUser.nombre} 
              referrerPolicy="no-referrer"
              className="w-20 h-20 rounded-2xl object-cover border-2 border-indigo-500 mt-4 mb-4 shadow-md bg-indigo-50"
            />
          ) : (
            <div className="w-20 h-20 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 font-extrabold text-2xl uppercase mt-4 mb-4">
              {currentUser.nombre.substring(0, 2)}
            </div>
          )}

          <div className="space-y-1">
            <h3 className="font-bold text-slate-800 text-lg leading-snug">{currentUser.nombre}</h3>
            <span className={`inline-flex px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
              currentUser.rol === 'admin' 
                ? 'bg-purple-100 text-purple-700' 
                : currentUser.rol === 'delegado' 
                ? 'bg-amber-100 text-amber-700' 
                : 'bg-slate-100 text-slate-600'
            }`}>
              {currentUser.rol === 'admin' ? 'Administrador General' : currentUser.rol === 'delegado' ? 'Delegado Regional' : 'Estudiante Federado'}
            </span>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 gap-2 w-full mt-6 py-3 border-y border-slate-100">
            <div>
              <div className="text-sm font-extrabold text-slate-800 font-mono">N° {getProvinceNumber(currentUser.provinciaId)}</div>
              <div className="text-[10px] text-slate-400 font-bold uppercase">Distrito Federal</div>
            </div>
            <div className="border-l border-slate-100">
              <div className="text-sm font-extrabold text-slate-800 font-mono">{attendedCount} de {totalConvocadas}</div>
              <div className="text-[10px] text-slate-400 font-bold uppercase">Asambleas Fichadas</div>
            </div>
          </div>

          {/* Contact and Bio Table */}
          <div className="w-full text-left space-y-3.5 mt-5">
            <div className="flex items-start space-x-3.5 text-xs text-slate-600">
              <MapPin className="w-4.5 h-4.5 text-slate-400 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-slate-705">Provincia del Distrito</div>
                <div className="text-slate-500 text-[11px] leading-tight mt-0.5">{getProvinceName(currentUser.provinciaId)}</div>
              </div>
            </div>

            <div className="flex items-start space-x-3.5 text-xs text-slate-600">
              <School className="w-4.5 h-4.5 text-slate-400 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-slate-705">Establecimiento Escolar</div>
                <div className="text-slate-500 text-[11px] leading-tight mt-0.5 italic">{currentUser.centroEstudiantes || 'Ninguno cargado'}</div>
              </div>
            </div>

            <div className="flex items-start space-x-3.5 text-xs text-slate-600">
              <Mail className="w-4.5 h-4.5 text-slate-400 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-slate-705">Correo Electrónico</div>
                <div className="text-slate-500 text-[11px] leading-tight mt-0.5 break-all">{currentUser.email}</div>
              </div>
            </div>

            <div className="flex items-start space-x-3.5 text-xs text-slate-600">
              <PhoneCall className="w-4.5 h-4.5 text-slate-400 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-slate-705">Teléfono / WhatsApp</div>
                <div className="text-slate-500 text-[11px] leading-tight mt-0.5">{currentUser.telefono || 'Sin registrar'}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Edit profile form */}
        <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm">
          {!isEditing ? (
            <button
              id="edit-contact-trigger"
              onClick={() => {
                setEditEmail(currentUser.email);
                setEditTel(currentUser.telefono || '');
                setEditAvatar(currentUser.avatarUrl || '');
                setIsEditing(true);
              }}
              className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs transition-colors cursor-pointer flex items-center justify-center space-x-1.5"
            >
              <Edit2 className="w-3.5 h-3.5" />
              <span>Editar Datos & Foto</span>
            </button>
          ) : (
            <form onSubmit={handleSaveContactSubmit} className="space-y-4 text-xs font-semibold">
              <div className="space-y-1">
                <label htmlFor="p-email" className="text-slate-500">Correo Electrónico *</label>
                <input
                  id="p-email"
                  type="email"
                  required
                  value={editEmail}
                  onChange={(e) => setEditEmail(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-medium focus:outline-none focus:ring-1 focus:ring-amber-500 text-slate-800"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="p-tel" className="text-slate-500">Teléfono / WhatsApp</label>
                <input
                  id="p-tel"
                  type="text"
                  value={editTel}
                  onChange={(e) => setEditTel(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-medium focus:outline-none focus:ring-1 focus:ring-amber-500 text-slate-800"
                />
              </div>

              {/* Avatar section */}
              <div className="space-y-2 border-t border-slate-100 pt-3">
                <label className="text-slate-500 flex items-center space-x-1">
                  <Image className="w-3.5 h-3.5 text-indigo-500" />
                  <span>Foto de Perfil (URL o Preset)</span>
                </label>
                
                {/* Micro preview of selected editAvatar */}
                {editAvatar && (
                  <div className="flex items-center space-x-2 p-1.5 bg-slate-50 rounded-xl border border-slate-200/50">
                    <img 
                      src={editAvatar} 
                      alt="Preview" 
                      referrerPolicy="no-referrer"
                      className="w-8 h-8 rounded-lg object-cover border border-slate-200 bg-slate-100 shrink-0" 
                    />
                    <span className="text-[10px] text-slate-400 font-mono truncate max-w-[130px]">{editAvatar}</span>
                    <button 
                      type="button" 
                      onClick={() => setEditAvatar('')}
                      className="text-slate-400 hover:text-red-500 ml-auto text-xs pr-1"
                    >
                      ✕
                    </button>
                  </div>
                )}

                <input
                  type="url"
                  placeholder="Pegar dirección de imagen (HTTP/HTTPS)..."
                  value={editAvatar}
                  onChange={(e) => setEditAvatar(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-medium focus:outline-none focus:ring-1 focus:ring-amber-500 text-slate-800"
                />

                <div className="space-y-1">
                  <span className="text-[10px] text-slate-400 font-bold block uppercase mt-1">Avatares Estudiantiles Sugeridos</span>
                  <div className="grid grid-cols-6 gap-1.5">
                    {AVATAR_PRESETS.map((p) => (
                      <button
                        key={p.name}
                        type="button"
                        onClick={() => setEditAvatar(p.url)}
                        title={p.name}
                        className={`relative rounded-lg overflow-hidden border aspect-square transition-all ${
                          editAvatar === p.url ? 'ring-2 ring-indigo-500 border-indigo-500' : 'border-slate-200 hover:border-slate-450'
                        }`}
                      >
                        <img 
                          src={p.url} 
                          alt={p.name} 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover" 
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  id="p-cancel-edit-btn"
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold rounded-xl text-[10px]"
                >
                  Cancelar
                </button>
                <button
                  id="p-save-edit-btn"
                  type="submit"
                  className="flex-1 px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl text-[10px] flex items-center justify-center space-x-1"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Guardar Datos</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Right Column: Historical Assemblies Roll Call Log */}
      <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-100 p-6 shadow-sm space-y-6">
        <div className="border-b border-slate-100 pb-3 flex justify-between items-center">
          <h3 className="font-black text-slate-800 text-sm uppercase tracking-wider flex items-center">
            <Calendar className="w-4 h-4 text-amber-500 mr-2" />
            Legajo Histórico de Fichajes y Asambleas
          </h3>
          <span className="text-xs text-slate-400 font-mono">Presentismo</span>
        </div>

        <div className="space-y-3 max-h-[480px] overflow-y-auto pr-1">
          {sessions.map((session) => {
            const hasAttended = session.registros[currentUser.dni]?.presente;
            return (
              <div key={session.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-250/20 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-mono text-[9px] text-slate-400">{session.fecha}</span>
                    <span className={`text-[9px] px-2 py-0.2 rounded font-bold uppercase ${
                      session.estado === 'abierta' ? 'bg-amber-100 text-amber-700' : 'bg-slate-200 text-slate-600'
                    }`}>
                      {session.estado}
                    </span>
                  </div>
                  <h4 className="font-bold text-slate-800 text-sm leading-tight">{session.titulo}</h4>
                  <p className="text-[11px] text-slate-500 max-w-sm line-clamp-2 leading-relaxed font-light">{session.descripcion}</p>
                </div>

                <div className="flex items-center space-x-2 self-end sm:self-auto shrink-0">
                  {hasAttended ? (
                    <span className="bg-emerald-50 text-emerald-700 font-extrabold text-[11px] px-3 py-1.5 rounded-xl border border-emerald-100 flex items-center space-x-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      <span>PRESENTENCIA ✓</span>
                    </span>
                  ) : (
                    <span className="bg-slate-100 text-slate-450 font-bold text-[11px] px-3 py-1.5 rounded-xl border border-slate-200/50 flex items-center space-x-1.5">
                      <XCircle className="w-4 h-4 text-slate-450 text-slate-400" />
                      <span className="text-slate-400 font-medium">AUSENCIA ✗</span>
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
