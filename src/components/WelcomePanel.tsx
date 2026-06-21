import React, { useState } from 'react';
import { NewsArticle, ProvinceDistrict, User } from '../types';
import { Megaphone, MessageSquare, ThumbsUp, Calendar, Heart, ShieldAlert, Award, ArrowRight, UserPlus, FileText, CheckCircle2 } from 'lucide-react';

interface WelcomePanelProps {
  news: NewsArticle[];
  provinces: ProvinceDistrict[];
  users: User[];
  onSelectTab: (tab: string) => void;
  currentUser: User | null;
  onLikeNews: (id: string) => void;
  affiliations?: any[];
  onPublishNews?: (article: NewsArticle) => void;
}

export const WelcomePanel: React.FC<WelcomePanelProps> = ({
  news,
  provinces,
  users,
  onSelectTab,
  currentUser,
  onLikeNews,
  affiliations = [],
  onPublishNews
}) => {
  const [selectedNews, setSelectedNews] = useState<NewsArticle | null>(null);

  // Quick News state
  const [showQuickNewsModal, setShowQuickNewsModal] = useState(false);
  const [quickTitle, setQuickTitle] = useState('');
  const [quickCopete, setQuickCopete] = useState('');
  const [quickContenido, setQuickContenido] = useState('');
  const [quickCategoria, setQuickCategoria] = useState<'Nacional' | 'Provincial' | 'Becas' | 'Cultura' | 'Institucional'>('Nacional');
  const [quickImagen, setQuickImagen] = useState('');

  // Dynamic stats calculation (always 100% genuine based on verified database status)
  const approvedAffs = affiliations.filter(a => a.estado === 'aprobada');
  const totalCenters = approvedAffs.length;
  const approvedStudentsCount = approvedAffs.reduce((sum, a) => sum + a.matriculaEstudiantes, 0);
  const totalStudents = approvedStudentsCount + users.filter(u => u.aprobado).length;
  const activeDelegates = users.filter(u => u.rol === 'delegado' && u.aprobado).length;

  const handleQuickNewsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickTitle.trim() || !quickCopete.trim() || !quickContenido.trim()) {
      alert('Por favor complete todos los campos requeridos (*).');
      return;
    }
    const newArticle: NewsArticle = {
      id: `news-${Date.now()}`,
      titulo: quickTitle.trim(),
      copete: quickCopete.trim(),
      contenido: quickContenido.trim(),
      categoria: quickCategoria,
      fecha: new Date().toISOString().split('T')[0],
      autor: currentUser?.nombre || 'Administrador',
      imagenUrl: quickImagen.trim().startsWith('http') ? quickImagen.trim() : 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&auto=format&fit=crop&q=60',
      visitas: 1,
      likes: 0,
      destacada: false
    };
    if (onPublishNews) {
      onPublishNews(newArticle);
    }
    setQuickTitle('');
    setQuickCopete('');
    setQuickContenido('');
    setQuickImagen('');
    setShowQuickNewsModal(false);
    alert('¡Noticia publicada con éxito! Ya se visualiza en el listado inferior.');
  };

  return (
    <div className="space-y-8" id="welcome-panel-container">
      {/* Banner de Bienvenida Principal */}
      <div 
        id="welcome-hero-banner"
        className="relative overflow-hidden rounded-3xl bg-slate-900 px-6 py-12 md:p-14 text-white border border-slate-800 shadow-xl"
      >
        {/* Background Decorative Circles */}
        <div className="absolute -right-10 -top-10 w-44 h-44 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -left-20 -bottom-10 w-60 h-60 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-2xl space-y-4">
          <span className="inline-flex items-center space-x-1 px-3 py-1 bg-amber-500/15 border border-amber-500/30 text-amber-400 rounded-full text-xs font-semibold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5 mr-1" />
            Red Federal de Estudiantes Organizados
          </span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">
            Red Nacional de <span className="text-amber-400">Centros de Estudiantes</span>
          </h1>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            Bienvenido/a a la plataforma oficial de coordinación y empoderamiento estudiantil de la Argentina. Construimos una organización transparente, unida y verdaderamente federal por y para los estudiantes de cada rincón del país.
          </p>

          <div className="pt-2 flex flex-wrap gap-2.5" id="welcome-quick-actions">
            {currentUser && (
              <>
                <button
                  id="welcome-action-mocion"
                  onClick={() => onSelectTab('mociones_leyes')}
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-600 active:scale-95 text-slate-950 font-bold rounded-xl text-xs transition-all shadow-md flex items-center space-x-1.5 cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>Proponer Moción o Ley</span>
                </button>
                <button
                  id="welcome-action-colegio"
                  onClick={() => onSelectTab('colegios_padron')}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white font-bold rounded-xl text-xs transition-all shadow-md flex items-center space-x-1.5 cursor-pointer"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Afiliar mi Escuela</span>
                </button>
                <button
                  id="welcome-action-perfil"
                  onClick={() => onSelectTab('perfil')}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-100 font-semibold rounded-xl text-xs border border-slate-700 transition-all flex items-center space-x-1.5 cursor-pointer"
                >
                  <Award className="w-4 h-4" />
                  <span>Mi Credencial</span>
                </button>

                {(currentUser.rol === 'admin' || currentUser.rol === 'delegado') && (
                  <button
                    id="welcome-action-quick-news"
                    onClick={() => setShowQuickNewsModal(true)}
                    className="px-4 py-2 bg-rose-600 hover:bg-rose-700 active:scale-95 text-white font-extrabold rounded-xl text-xs transition-all shadow-md flex items-center space-x-1.5 cursor-pointer"
                  >
                    <Megaphone className="w-4 h-4" />
                    <span>Publicar Noticia</span>
                  </button>
                )}

                {currentUser.rol === 'admin' && (
                  <button
                    id="welcome-action-ir-admin"
                    onClick={() => onSelectTab('admin')}
                    className="px-4 py-2 bg-teal-600 hover:bg-teal-700 active:scale-95 text-white font-bold rounded-xl text-xs transition-all shadow-md flex items-center space-x-1.5 cursor-pointer"
                  >
                    <span>Configuración (Admin)</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}

                {currentUser.rol === 'delegado' && (
                  <button
                    id="welcome-action-asistencia"
                    onClick={() => onSelectTab('asistencia')}
                    className="px-4 py-2 bg-teal-600 hover:bg-teal-700 active:scale-95 text-white font-bold rounded-xl text-xs transition-all shadow-md flex items-center space-x-1.5 cursor-pointer"
                  >
                    <span>Tomar Presentismo</span>
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Tarjetas de Estadísticas Principales */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" id="welcome-stats-grid">
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-amber-50 rounded-xl text-amber-500">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-slate-800">24</div>
            <div className="text-xs text-slate-400 uppercase font-bold tracking-wider">Provincias Unidas</div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-indigo-50 rounded-xl text-indigo-500">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-slate-800">{totalCenters}</div>
            <div className="text-xs text-slate-400 uppercase font-bold tracking-wider">Centros de Estudiantes</div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-emerald-50 rounded-xl text-emerald-500">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-slate-800">{totalStudents}</div>
            <div className="text-xs text-slate-400 uppercase font-bold tracking-wider">Alumnos Federados</div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-rose-50 rounded-xl text-rose-500">
            <ThumbsUp className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-slate-800">{activeDelegates}</div>
            <div className="text-xs text-slate-400 uppercase font-bold tracking-wider">Delegados Regionales</div>
          </div>
        </div>
      </div>

      {/* Sección Informativa y Noticias destacadas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="welcome-info-section">
        {/* Columna Izquierda: Noticias y Boletines */}
        <div className="lg:col-span-8 space-y-6" id="welcome-news-column">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black text-slate-800 tracking-tight flex items-center space-x-2">
              <Megaphone className="w-5 h-5 text-amber-500 mr-1" />
              Noticias & Boletines Oficiales
            </h2>
            <span className="text-xs text-amber-600 font-bold bg-amber-50 px-2.5 py-1 rounded-full">
              Últimas Novedades
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {news.map((item) => (
              <div 
                id={`news-card-${item.id}`}
                key={item.id} 
                className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-200"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
                  {/* Foto de la noticia */}
                  <div className="md:col-span-4 h-48 md:h-full relative bg-slate-150">
                    <img 
                      src={item.imagenUrl} 
                      alt={item.titulo} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute top-3 left-3 bg-slate-900/90 backdrop-blur-md text-white text-[11px] font-bold px-2 py-0.5 rounded-md">
                      {item.categoria}
                    </span>
                  </div>

                  {/* Cuerpo de la noticia */}
                  <div className="md:col-span-8 p-6 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2 text-[11px] text-slate-400 font-medium">
                        <span className="font-semibold text-slate-600">{item.autor}</span>
                        <span>•</span>
                        <span>{item.fecha}</span>
                      </div>
                      <h3 className="font-bold text-slate-800 text-lg leading-snug hover:text-amber-500 transition-colors">
                        {item.titulo}
                      </h3>
                      <p className="text-slate-500 text-sm line-clamp-2 leading-relaxed">
                        {item.copete}
                      </p>
                    </div>

                    <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                      <div className="flex items-center space-x-4">
                        <button 
                          id={`news-like-btn-${item.id}`}
                          onClick={() => onLikeNews(item.id)}
                          className="flex items-center space-x-1.5 text-slate-400 hover:text-rose-500 transition-colors font-medium cursor-pointer"
                        >
                          <Heart className="w-4 h-4" />
                          <span>{item.likes}</span>
                        </button>
                        <span className="text-slate-400">
                          {item.visitas} visitas
                        </span>
                      </div>

                      <button
                        id={`news-read-more-btn-${item.id}`}
                        onClick={() => setSelectedNews(item)}
                        className="text-amber-600 hover:text-amber-700 font-bold inline-flex items-center space-x-1 cursor-pointer"
                      >
                        <span>Leer artículo completo</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Columna Derecha: El rol de un Centro de Estudiantes */}
        <div className="lg:col-span-4 space-y-6" id="welcome-structure-column">
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 space-y-4">
            <h3 className="font-black text-slate-800 text-lg leading-snug">
              ¿Por qué organizarse en un Centro de Estudiantes?
            </h3>
            <p className="text-slate-500 text-xs leading-relaxed">
              El centro de estudiantes es la herramienta gremial básica y autónoma de los alumnos en su colegio o instituto superior. Tiene las siguientes atribuciones:
            </p>

            <ul className="space-y-3 pt-1">
              <li className="flex items-start space-x-2.5">
                <span className="flex-shrink-0 w-4 h-4 rounded bg-amber-100 text-amber-600 flex items-center justify-center text-[10px] font-bold mt-0.5">✓</span>
                <span className="text-xs text-slate-600 leading-relaxed">
                  <strong>Defender</strong> los derechos educativos frente a injusticias directivas o administrativas.
                </span>
              </li>
              <li className="flex items-start space-x-2.5">
                <span className="flex-shrink-0 w-4 h-4 rounded bg-amber-100 text-amber-600 flex items-center justify-center text-[10px] font-bold mt-0.5">✓</span>
                <span className="text-xs text-slate-600 leading-relaxed">
                  <strong>Garantizar</strong> representatividad real mediante votación abierta, asambleas y debates.
                </span>
              </li>
              <li className="flex items-start space-x-2.5">
                <span className="flex-shrink-0 w-4 h-4 rounded bg-amber-100 text-amber-600 flex items-center justify-center text-[10px] font-bold mt-0.5">✓</span>
                <span className="text-xs text-slate-600 leading-relaxed">
                  <strong>Gestionar</strong> recursos propios, materiales de pancartas y ayuda comunitaria para alumnos sin recursos.
                </span>
              </li>
              <li className="flex items-start space-x-2.5">
                <span className="flex-shrink-0 w-4 h-4 rounded bg-amber-100 text-amber-600 flex items-center justify-center text-[10px] font-bold mt-0.5">✓</span>
                <span className="text-xs text-slate-600 leading-relaxed">
                  <strong>Promover</strong> actividades culturales, recreativas, y educación ambiental soberana.
                </span>
              </li>
            </ul>

            <div className="pt-2">
              <button
                id="structure-btn"
                onClick={() => onSelectTab('secretarias')}
                className="w-full py-2.5 bg-white text-slate-700 hover:bg-slate-100 border border-slate-200 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-2"
              >
                <span>Explorar Secretarías Nacionales</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="bg-gradient-to-tr from-amber-500 to-amber-600 p-6 rounded-2xl text-slate-950 shadow-sm space-y-3">
            <h4 className="font-extrabold text-sm uppercase tracking-wider text-amber-950">Contacto Federal</h4>
            <h3 className="font-black text-lg">¿Tienes dudas de cómo federar tu colegio?</h3>
            <p className="text-xs text-amber-950 leading-relaxed font-medium">
              Escríbele directamente a nuestro equipo directivo o al Coordinador Nacional **Thomas Almada** para coordinar una charla de asesoramiento presencial u online. ¡La unión hace la fuerza!
            </p>
            <div className="pt-2">
              <a 
                href="mailto:almadathomas10@gmail.com"
                className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-slate-950 text-white rounded-lg text-xs font-bold hover:bg-slate-900 transition-colors"
              >
                <span>Enviar Email</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Modal para Artículo Informativo Completo */}
      {selectedNews && (
        <div id="news-modal" className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-slate-100 animate-in fade-in duration-200">
            {/* Cabecera del visualizer de noticias */}
            <div className="relative h-60 w-full">
              <img 
                src={selectedNews.imagenUrl} 
                alt={selectedNews.titulo} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
              <button
                id="close-news-modal-btn"
                onClick={() => setSelectedNews(null)}
                className="absolute top-4 right-4 bg-slate-950/50 hover:bg-slate-950 duration-150 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm"
              >
                ✕
              </button>
              <div className="absolute bottom-4 left-6 right-6">
                <span className="bg-amber-500 text-slate-950 text-[10px] uppercase font-black px-2 py-0.5 rounded-md">
                  {selectedNews.categoria}
                </span>
                <h3 className="font-bold text-xl md:text-2xl text-white mt-1 leading-snug">
                  {selectedNews.titulo}
                </h3>
              </div>
            </div>

            {/* Contenido */}
            <div className="p-6 md:p-8 space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-100 pb-3">
                <div className="flex items-center space-x-2">
                  <span className="font-semibold text-slate-700">{selectedNews.autor}</span>
                  <span>•</span>
                  <span>{selectedNews.fecha}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span>{selectedNews.visitas} visitas</span>
                  <span>{selectedNews.likes} likes</span>
                </div>
              </div>

              <p className="text-slate-700 font-semibold text-sm leading-relaxed border-l-4 border-amber-500 pl-3 italic bg-amber-500/5 py-1">
                {selectedNews.copete}
              </p>

              <div className="text-slate-600 text-sm leading-relaxed whitespace-pre-wrap space-y-2 font-light">
                {selectedNews.contenido}
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end">
                <button
                  id="close-news-modal-bottom-btn"
                  onClick={() => setSelectedNews(null)}
                  className="px-5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs duration-150 cursor-pointer"
                >
                  Cerrar Artículo
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. QUICK NEWS WRITER MODAL */}
      {showQuickNewsModal && (
        <div id="quick-news-modal-overlay" className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div id="quick-news-modal" className="bg-white rounded-3xl max-w-2xl w-full border border-slate-100 shadow-2xl relative overflow-hidden">
            {/* Header flag motif */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-500 via-sky-400 to-amber-500" />
            
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="font-black text-xl text-slate-800">Publicar Comunicado Federal de Urgencia</h3>
                <p className="text-xs text-slate-400">Publicación instantánea en el boletín central para toda la República</p>
              </div>
              <button
                id="close-quick-news-modal"
                onClick={() => setShowQuickNewsModal(false)}
                className="text-slate-400 hover:text-slate-605 font-bold p-1 rounded-full hover:bg-slate-50 transition-colors"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleQuickNewsSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label htmlFor="quickTitle" className="text-xs font-bold text-slate-500 block">Título del Comunicado *</label>
                  <input
                    id="quickTitle"
                    type="text"
                    required
                    placeholder="Ej: Convocatoria a Plenario de la Red Nacional"
                    value={quickTitle}
                    onChange={(e) => setQuickTitle(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs text-slate-705 font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 bg-slate-50"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="quickCategoria" className="text-xs font-bold text-slate-500 block">Categoría de Prensa *</label>
                  <select
                    id="quickCategoria"
                    value={quickCategoria}
                    onChange={(e) => setQuickCategoria(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 font-medium"
                  >
                    <option value="Nacional">🚨 Interés Nacional</option>
                    <option value="Provincial">📍 Regional / Distrital</option>
                    <option value="Becas">🎓 Becas y Beneficios</option>
                    <option value="Cultura">🎭 Cultura y Deportes</option>
                    <option value="Institucional">🏛️ Comunicado Oficial</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="quickImagen" className="text-xs font-bold text-slate-500 block">Imagen URL (Opcional)</label>
                <input
                  id="quickImagen"
                  type="text"
                  placeholder="Pegue enlace de imagen o deje vacío para usar default patrio"
                  value={quickImagen}
                  onChange={(e) => setQuickImagen(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs text-slate-600 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="quickCopete" className="text-xs font-bold text-slate-500 block">Copete o Breve Resumen *</label>
                <textarea
                  id="quickCopete"
                  required
                  rows={2}
                  maxLength={250}
                  placeholder="Resumen corto de dos líneas destacado para la grilla de inicio..."
                  value={quickCopete}
                  onChange={(e) => setQuickCopete(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 leading-relaxed"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="quickContenido" className="text-xs font-bold text-slate-500 block">Cuerpo del Comunicado (Contenido) *</label>
                <textarea
                  id="quickContenido"
                  required
                  rows={4}
                  placeholder="Describa de manera profesional y detallada la noticia oficial de epef.arg..."
                  value={quickContenido}
                  onChange={(e) => setQuickContenido(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 leading-relaxed font-light"
                />
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end space-x-2">
                <button
                  id="cancel-quick-news-btn"
                  type="button"
                  onClick={() => setShowQuickNewsModal(false)}
                  className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition duration-150 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  id="submit-quick-news-btn"
                  type="submit"
                  className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 font-extrabold rounded-xl text-xs transition text-slate-950 duration-150 shadow-md cursor-pointer"
                >
                  Publicar Comunicado
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
