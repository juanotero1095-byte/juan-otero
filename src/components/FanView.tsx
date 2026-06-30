import React, { useState } from 'react';
import { Player, ClubSettings, ClubPhoto, RegisteredClub, ClubNote } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Camera, 
  UserRound, 
  Sparkles,
  Instagram,
  Search,
  Shield,
  Clock,
  ArrowRight,
  FileText,
  Pin
} from 'lucide-react';

interface FanViewProps {
  settings: ClubSettings;
  activeTab: string;
  players: Player[];
  photos: ClubPhoto[];
  notes?: ClubNote[];
  clubs: RegisteredClub[];
  activeClubId: string;
  onSelectClub: (clubId: string) => void;
}

// Reusable elegant vector soccer jersey
function Jersey({ primaryColor, secondaryColor, number }: { primaryColor: string; secondaryColor: string; number: number }) {
  return (
    <svg viewBox="0 0 100 100" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-xl mx-auto transition-transform duration-300 group-hover:scale-110">
      {/* Jersey Path */}
      <path 
        d="M 30,15 L 42,10 L 50,16 L 58,10 L 70,15 L 75,32 L 64,34 L 64,85 L 36,85 L 36,34 L 25,32 Z" 
        fill={primaryColor} 
        stroke={secondaryColor} 
        strokeWidth="2.5"
      />
      {/* Collar/Sleeves Accent */}
      <path d="M 42,10 L 50,16 L 58,10" fill="none" stroke={secondaryColor} strokeWidth="3" />
      <path d="M 25,32 L 30,15" fill="none" stroke={secondaryColor} strokeWidth="3" />
      <path d="M 75,32 L 70,15" fill="none" stroke={secondaryColor} strokeWidth="3" />
      {/* Sleeve cuffs */}
      <path d="M 25,32 L 36,34" fill="none" stroke={secondaryColor} strokeWidth="2" />
      <path d="M 75,32 L 64,34" fill="none" stroke={secondaryColor} strokeWidth="2" />
      
      {/* Stripes or details on body for design rhythm */}
      <line x1="45" y1="20" x2="45" y2="85" stroke={secondaryColor} strokeWidth="2" opacity="0.3" />
      <line x1="55" y1="20" x2="55" y2="85" stroke={secondaryColor} strokeWidth="2" opacity="0.3" />
      
      {/* Number on Chest */}
      <text 
        x="50" 
        y="56" 
        fill={secondaryColor} 
        fontSize="22" 
        fontWeight="900" 
        fontFamily="sans-serif" 
        textAnchor="middle"
        dominantBaseline="middle"
      >
        {number}
      </text>
    </svg>
  );
}

export default function FanView({
  settings,
  activeTab,
  players,
  photos,
  notes = [],
  clubs = [],
  activeClubId,
  onSelectClub
}: FanViewProps) {
  // Photo Modal state
  const [selectedPhoto, setSelectedPhoto] = useState<ClubPhoto | null>(null);
  
  // Search query for clubs
  const [searchQuery, setSearchQuery] = useState('');

  // Filter clubs based on search input
  const filteredClubs = clubs.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    c.shortName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.foundedYear.includes(searchQuery)
  );

  // We want to construct exactly 12 roster slots.
  // We take the players currently in the active club (up to 12)
  // and fill the rest of the 12 positions with empty "vacante" slots.
  const totalSlots = 12;
  const displaySlots = Array.from({ length: totalSlots }).map((_, index) => {
    const player = players[index];
    if (player) {
      return {
        id: player.id,
        isFilled: true,
        name: player.name,
        number: player.number,
      };
    } else {
      return {
        id: `empty-${index}`,
        isFilled: false,
        name: 'Disponible',
        number: index + 1, // Suggesting a number
      };
    }
  });

  return (
    <div className="py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-[calc(100vh-140px)] space-y-8">
      
      {/* --- CLUB SEARCH ENGINE BAR --- */}
      <div className="bg-[#12141C] border border-red-500/15 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-red-600/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 max-w-2xl">
          <span className="text-[10px] font-mono font-bold text-red-500 uppercase tracking-widest bg-red-500/10 px-2.5 py-1 rounded-full border border-red-500/20">
            🔍 Buscador de Clubes Oficiales
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-black text-white mt-3 leading-tight">
            Explora y Busca los Equipos Registrados
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Ingresa el nombre o iniciales de tu equipo favorito para consultar su plantel, dorsales e Instagram oficial.
          </p>

          <div className="mt-5 relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Search className="w-4 h-4 text-red-500" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-2xl border border-white/5 pl-11 pr-4 py-3 text-sm bg-[#1A1D25] text-white focus:border-red-600 focus:ring-0 outline-none transition-all placeholder:text-slate-500 font-medium"
              placeholder="Escribe el nombre de un club (Ej: Imperial, Fénix, etc.)"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Display filtered results inline as a quick horizontal selection or grid */}
        <div className="mt-6 pt-5 border-t border-white/5">
          <p className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider mb-3">
            Resultados ({filteredClubs.length})
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {filteredClubs.map((club) => {
              const isActive = club.id === activeClubId;
              return (
                <div 
                  key={club.id}
                  onClick={() => onSelectClub(club.id)}
                  className={`p-4 rounded-2xl border transition-all duration-300 cursor-pointer relative flex items-center justify-between group ${
                    isActive 
                      ? 'bg-red-950/20 border-red-600 shadow-lg shadow-red-950/40' 
                      : 'bg-[#1A1D25] border-white/5 hover:border-red-500/30'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {club.badgeUrl ? (
                      <img 
                        src={club.badgeUrl} 
                        alt={club.name} 
                        className="w-10 h-10 rounded-full object-cover border border-white/10"
                        onError={(e) => {
                          (e.target as HTMLElement).style.display = 'none';
                        }}
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400">
                        <Shield className="w-5 h-5" />
                      </div>
                    )}
                    <div className="text-left">
                      <h4 className="font-extrabold text-sm text-white group-hover:text-red-500 transition-colors">
                        {club.name}
                      </h4>
                      <p className="text-[10px] text-slate-500 font-mono">
                        Fundado en {club.foundedYear}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {isActive ? (
                      <span className="text-[9px] font-bold uppercase tracking-wider bg-red-600 text-white px-2 py-0.5 rounded-full shadow-inner animate-pulse">
                        Activo
                      </span>
                    ) : (
                      <span className="w-6 h-6 rounded-lg bg-white/5 group-hover:bg-red-600 text-slate-400 group-hover:text-white flex items-center justify-center transition-all">
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </div>
                </div>
              );
            })}

            {filteredClubs.length === 0 && (
              <div className="col-span-full py-4 text-center text-slate-500 text-xs italic">
                Ningún club registrado coincide con "{searchQuery}". Podés registrarlo desde el Panel de Administración.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* --- CLUB BANNER & INSTAGRAM DIRECT LINK --- */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#16191F] border border-white/5 shadow-xl flex flex-col md:flex-row justify-between items-center gap-6 relative overflow-hidden">
        <div 
          className="absolute -right-10 -bottom-10 w-64 h-64 rounded-full blur-3xl opacity-10 pointer-events-none"
          style={{ backgroundColor: '#EF4444' }}
        ></div>
        
        <div className="flex items-center gap-4 relative z-10">
          {settings.badgeUrl && (
            <img 
              src={settings.badgeUrl} 
              alt={settings.name} 
              className="w-16 h-16 rounded-full object-cover border-2 shadow-lg"
              style={{ borderColor: '#EF4444' }}
            />
          )}
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-display font-black text-white">{settings.name}</h2>
              <span className="bg-red-500/10 text-red-500 border border-red-500/20 text-[9px] uppercase font-mono font-bold px-2 py-0.5 rounded-md">
                Club Activo
              </span>
            </div>
            <p className="text-xs text-slate-400 font-mono mt-0.5">Estadio Oficial • Roster de 12 Camisetas</p>
          </div>
        </div>

        {/* Instagram Link Section */}
        {settings.instagramUrl ? (
          <a
            href={settings.instagramUrl.startsWith('http') ? settings.instagramUrl : `https://instagram.com/${settings.instagramUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-xs text-white transition-all hover:scale-105 active:scale-95 shadow-lg bg-gradient-to-r from-red-600 to-black hover:brightness-110 cursor-pointer border border-red-500/20"
          >
            <Instagram className="w-4 h-4 text-white" />
            <span>Sigue a {settings.shortName} en Instagram</span>
          </a>
        ) : (
          <div className="text-xs text-slate-500 italic bg-white/5 px-4 py-2.5 rounded-xl border border-white/5">
            Instagram no configurado por el Administrador
          </div>
        )}
      </div>

      {/* --- Tab Content: PLANTEL (ROSTER) TAB --- */}
      {activeTab === 'roster' && (
        <div id="roster-tab-container" className="space-y-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-display font-black text-white tracking-tight flex items-center justify-center gap-2">
              <UserRound className="w-7 h-7 text-red-600" />
              Plantel de las 12 Camisetas
            </h2>
            <p className="text-sm text-slate-400 mt-2">
              Locker room del equipo. Aquí se lucen los 12 dorsales oficiales registrados en nuestro club.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {displaySlots.map((slot, index) => (
              <motion.div
                key={slot.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
                className={`rounded-3xl border p-5 flex flex-col justify-between items-center transition-all duration-300 group shadow-md ${
                  slot.isFilled 
                    ? 'bg-[#16191F] border-white/5 hover:border-red-500/20 hover:shadow-xl' 
                    : 'bg-[#121419] border-dashed border-white/5 opacity-50'
                }`}
              >
                {/* Visual Jersey container */}
                <div className="py-4 relative w-full flex justify-center">
                  {slot.isFilled ? (
                    <Jersey 
                      primaryColor={settings.primaryColor || '#0A0A0A'} 
                      secondaryColor={settings.secondaryColor || '#DC2626'} 
                      number={slot.number} 
                    />
                  ) : (
                    <div className="w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center border-2 border-dashed border-white/10 rounded-full text-slate-600 font-mono text-xs">
                      #{slot.number} Vacante
                    </div>
                  )}
                </div>

                {/* Player details */}
                <div className="text-center mt-3 w-full">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 mb-0.5">
                    DORSAL #{slot.number}
                  </div>
                  <h3 className={`font-display font-black text-sm truncate px-1 ${
                    slot.isFilled ? 'text-white' : 'text-slate-600 italic'
                  }`}>
                    {slot.name}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* --- Tab Content: NOTAS (NOTES) TAB --- */}
      {activeTab === 'notes' && (
        <div id="notes-tab-container" className="space-y-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-display font-black text-white tracking-tight flex items-center justify-center gap-2">
              <FileText className="w-7 h-7 text-red-600" />
              Cartelera de Notas y Comunicados
            </h2>
            <p className="text-sm text-slate-400 mt-2">
              Comunicados oficiales, noticias y notas del club publicadas por los administradores de {settings.name}.
            </p>
          </div>

          {notes.length === 0 ? (
            <div className="bg-[#16191F] border-2 border-dashed border-white/5 rounded-3xl p-12 text-center max-w-lg mx-auto my-12">
              <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-slate-500 mx-auto mb-3">
                <FileText className="w-6 h-6" />
              </div>
              <p className="text-slate-400 text-lg font-medium">No hay notas publicadas en este momento.</p>
              <p className="text-slate-500 text-sm mt-1">El administrador de {settings.shortName} puede crear comunicados, avisos e información general del club desde el Panel de Administración.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {notes.map((note, index) => (
                <motion.div
                  key={note.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="bg-[#16191F] border border-white/5 rounded-3xl p-6 shadow-md relative overflow-hidden group hover:border-red-500/20 transition-all duration-300"
                >
                  <div className="absolute top-4 right-4 text-slate-500 group-hover:text-red-500 transition-colors">
                    <Pin className="w-4 h-4 transform rotate-45" />
                  </div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-[10px] font-mono font-bold text-red-500 uppercase tracking-widest bg-red-500/10 px-2.5 py-1 rounded-full border border-red-500/20">
                      {note.date ? new Date(note.date).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }) : 'Fecha general'}
                    </span>
                  </div>
                  <h3 className="text-lg font-display font-black text-white group-hover:text-red-500 transition-colors">
                    {note.title}
                  </h3>
                  <p className="text-xs text-slate-300 mt-2 whitespace-pre-wrap leading-relaxed font-sans">
                    {note.content}
                  </p>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* --- Tab Content: GALERIA (PHOTOS) TAB --- */}
      {activeTab === 'gallery' && (
        <div id="gallery-tab-container" className="space-y-6">
          <div>
            <h2 className="text-3xl font-display font-black text-white tracking-tight flex items-center gap-2">
              <Camera className="w-7 h-7 text-red-600" />
              Archivo de Fotos e Hinchas
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Imágenes de nuestros encuentros, hinchadas y recuerdos gloriosos del club.
            </p>
          </div>

          {photos.length === 0 ? (
            <div className="bg-[#16191F] border-2 border-dashed border-white/5 rounded-3xl p-12 text-center max-w-lg mx-auto my-12">
              <p className="text-slate-400 text-lg font-medium">No hay fotos en la galería de este club.</p>
              <p className="text-slate-500 text-sm mt-1">El administrador de {settings.shortName} puede añadir fotos con pie de imagen desde el Panel de Administración.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {photos.map((photo, index) => (
                <motion.div
                  key={photo.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  onClick={() => setSelectedPhoto(photo)}
                  className="group cursor-pointer overflow-hidden rounded-3xl border border-white/5 bg-[#16191F] shadow-md transition-all hover:shadow-2xl hover:border-red-500/20"
                >
                  <div className="relative h-64 overflow-hidden bg-[#1a1d24]">
                    <img
                      src={photo.url}
                      alt={photo.description || "Foto del club"}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800&auto=format&fit=crop&q=80';
                      }}
                    />
                    
                    {/* Hover Overlay with Description */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-white">
                      <p className="text-xs text-red-500 font-semibold mb-1">
                        {photo.date ? new Date(photo.date).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }) : ''}
                      </p>
                      <p className="text-sm font-bold line-clamp-3">
                        {photo.description}
                      </p>
                    </div>

                    {/* Standard Card Footer for Mobile/Non-hover states */}
                    <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 group-hover:opacity-0 transition-opacity">
                      <p className="text-[11px] font-bold text-white line-clamp-1">
                        {photo.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* --- PHOTO MODAL LIGHTBOX --- */}
      <AnimatePresence>
        {selectedPhoto && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPhoto(null)}
              className="absolute inset-0 bg-slate-950/95 backdrop-blur-xl"
            ></motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative max-w-4xl max-h-[85vh] z-10 flex flex-col items-center"
            >
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute -top-12 right-0 bg-white/10 hover:bg-white/20 border border-white/20 text-white p-2.5 rounded-full transition-all focus:outline-none"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="overflow-hidden rounded-2xl shadow-2xl border border-white/10 bg-slate-900">
                <img
                  src={selectedPhoto.url}
                  alt={selectedPhoto.description}
                  className="max-h-[70vh] w-auto max-w-full object-contain"
                />
              </div>

              <div className="mt-4 text-center text-white max-w-xl px-4">
                <p className="text-xs text-red-500 font-semibold mb-1">
                  {selectedPhoto.date ? new Date(selectedPhoto.date).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }) : ''}
                </p>
                <p className="text-sm font-bold sm:text-base">
                  {selectedPhoto.description}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
