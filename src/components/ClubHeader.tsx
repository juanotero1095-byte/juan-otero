import React, { useState, useRef, useEffect } from 'react';
import { Shield, Settings, Users, Image as ImageIcon, Eye, LogOut, User as UserIcon, FileText, ChevronDown } from 'lucide-react';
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

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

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

            {/* Club Switcher custom dropdown */}
            <div className="relative z-50" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2 bg-[#16191F] hover:bg-[#1E232B] px-3.5 py-2 rounded-xl border border-white/5 hover:border-red-500/25 transition-all text-left cursor-pointer outline-none"
              >
                <span className="text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wider select-none">Ver Club:</span>
                <span className="text-xs font-black text-red-500 flex items-center gap-1 select-none">
                  {settings.shortName}
                  <ChevronDown className={`w-3 h-3 text-slate-400 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
                </span>
              </button>

              {dropdownOpen && (
                <div className="absolute left-0 mt-2 w-64 bg-[#16191F] border border-white/10 rounded-2xl shadow-2xl p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <p className="text-[9px] font-mono font-bold text-slate-500 px-3 py-1.5 uppercase tracking-wider border-b border-white/5 mb-1.5 select-none">
                    Seleccionar Club Activo
                  </p>
                  <div className="space-y-1 max-h-[250px] overflow-y-auto">
                    {clubs.map((c) => {
                      const isActive = c.id === activeClubId;
                      return (
                        <button
                          key={c.id}
                          onClick={() => {
                            onSelectClub(c.id);
                            setDropdownOpen(false);
                          }}
                          className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-left transition-all cursor-pointer group ${
                            isActive 
                              ? 'bg-red-950/20 text-white font-bold' 
                              : 'text-slate-300 hover:bg-white/5 hover:text-white'
                          }`}
                        >
                          {c.badgeUrl ? (
                            <img 
                              src={c.badgeUrl} 
                              alt={c.name} 
                              className="w-6 h-6 rounded-full object-cover border border-white/10"
                              onError={(e) => {
                                (e.target as HTMLElement).style.display = 'none';
                              }}
                            />
                          ) : (
                            <div className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center text-xs">
                              🛡️
                            </div>
                          )}
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-bold truncate group-hover:text-red-500 transition-colors">
                              {c.name}
                            </p>
                            <p className="text-[9px] text-slate-500">Fundado en {c.foundedYear}</p>
                          </div>
                          {isActive && (
                            <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0"></span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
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
