import React from 'react';
import { Shield, Settings, Users, Image as ImageIcon, Eye, LogOut, User as UserIcon, FileText } from 'lucide-react';
import { ClubSettings, AppRole, UserSession, RegisteredClub } from '../types';

interface ClubHeaderProps {
  settings: ClubSettings;
  role: AppRole;
  onChangeRole: (role: AppRole) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currentUser: UserSession | null;
  onLogout: () => void;
  clubs: RegisteredClub[];
  activeClubId: string;
  onSelectClub: (clubId: string) => void;
}

export default function ClubHeader({
  settings,
  role,
  onChangeRole,
  activeTab,
  setActiveTab,
  currentUser,
  onLogout,
  clubs,
  activeClubId,
  onSelectClub
}: ClubHeaderProps) {
  const tabs = [
    { id: 'roster', label: 'Plantel', icon: Users },
    { id: 'notes', label: 'Notas/Anuncios', icon: FileText },
    { id: 'gallery', label: 'Galería', icon: ImageIcon },
  ];

  return (
    <header 
      className="sticky top-0 z-40 w-full transition-all duration-300 shadow-md border-b backdrop-blur-md bg-[#0A0B0E]/95 border-red-500/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between py-4 gap-4">
          
          {/* App Branding & Registered Club Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-red-600 text-white flex items-center justify-center font-bold text-lg shadow-lg shadow-red-600/20 border border-red-500/20">
                ⚽
              </div>
              <span className="font-display font-black text-xl tracking-tight text-white">
                futbol<span className="text-red-600">club</span>app
              </span>
            </div>

            {/* Club Switcher dropdown */}
            <div className="flex items-center gap-2 bg-[#16191F] hover:bg-[#1E232B] px-3.5 py-2 rounded-xl border border-white/5 transition-all">
              <span className="text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wider">Ver Club:</span>
              <select
                value={activeClubId}
                onChange={(e) => onSelectClub(e.target.value)}
                className="bg-transparent text-xs font-black text-red-500 focus:outline-none cursor-pointer outline-none font-sans"
              >
                {clubs.map(c => (
                  <option key={c.id} value={c.id} className="bg-[#16191F] text-white">
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Mini active club badge displaying current context */}
          <div className="hidden md:flex items-center gap-3 bg-white/5 py-2 px-3.5 rounded-2xl border border-white/5">
            {settings.badgeUrl ? (
              <img 
                src={settings.badgeUrl} 
                alt={settings.name} 
                className="w-7 h-7 rounded-full object-cover border border-white/10"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
            ) : null}
            <div className="text-left">
              <span className="text-xs font-extrabold text-white block leading-tight">{settings.name}</span>
              <span className="text-[9px] text-red-500 font-mono block">Fundado en {settings.foundedYear}</span>
            </div>
          </div>

          {/* Navigation & Controls */}
          <div className="flex flex-wrap items-center gap-4 md:gap-6">
            
            {/* Tab selector for Fans/Admins */}
            {role === 'fan' && (
              <nav className="flex space-x-1 bg-black/40 p-1 rounded-xl border border-white/5">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                        isActive 
                          ? 'bg-red-600 text-white shadow-md' 
                          : 'text-gray-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {tab.label}
                    </button>
                  );
                })}
              </nav>
            )}

            {role === 'admin' && (
              <span className="text-xs font-mono font-bold bg-red-500/10 text-red-500 px-3 py-1.5 rounded-full border border-red-500/20 flex items-center gap-1.5">
                <Settings className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '6s' }} />
                PANEL DE ADMINISTRACIÓN
              </span>
            )}

            {/* Role Switcher (Admin preview mode toggle) */}
            {currentUser && currentUser.role === 'admin' && (
              <div className="flex items-center gap-2 bg-black/45 p-1 rounded-xl border border-white/5">
                <button
                  onClick={() => onChangeRole('fan')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    role === 'fan'
                      ? 'bg-red-600 text-white shadow-md border border-red-500/30'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                  title="Ver vista del Hincha"
                >
                  <Eye className="w-3.5 h-3.5" />
                  Ver Hincha
                </button>
                <button
                  onClick={() => onChangeRole('admin')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    role === 'admin'
                      ? 'bg-red-600 text-white shadow-md border border-red-500/30'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                  title="Ver vista del Administrador"
                >
                  <Settings className="w-3.5 h-3.5" />
                  Ver Admin
                </button>
              </div>
            )}

            {/* User Account Info & Logout */}
            {currentUser && (
              <div className="flex items-center gap-3 pl-3 border-l border-white/10">
                <div className="hidden sm:flex flex-col items-end text-right">
                  <span className="text-xs font-extrabold text-white flex items-center gap-1">
                    <UserIcon className="w-3 h-3 text-slate-400" />
                    {currentUser.fullName}
                  </span>
                  <span className="text-[9px] font-mono font-semibold text-slate-400">
                    {currentUser.email} • {currentUser.role === 'admin' ? 'Admi' : 'Hincha'}
                  </span>
                </div>
                <button
                  onClick={onLogout}
                  className="bg-red-600/10 hover:bg-red-600/25 text-red-500 hover:text-red-400 p-2 rounded-xl border border-red-500/15 hover:border-red-500/40 transition-all cursor-pointer flex items-center gap-1 text-xs font-bold"
                  title="Cerrar Sesión"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span className="hidden md:inline">Salir</span>
                </button>
              </div>
            )}

          </div>
        </div>
      </div>
    </header>
  );
}
