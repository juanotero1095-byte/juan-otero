import React, { useState, useEffect } from 'react';
import { Player, ClubSettings, ClubPhoto, AppRole, UserSession, RegisteredClub, ClubNote } from './types';
import { 
  INITIAL_CLUB_SETTINGS, 
  INITIAL_PLAYERS, 
  INITIAL_PHOTOS,
  INITIAL_REGISTERED_CLUBS
} from './mockData';
import ClubHeader from './components/ClubHeader';
import FanView from './components/FanView';
import AdminPanel from './components/AdminPanel';
import AuthScreen from './components/AuthScreen';
import { ShieldAlert, Info, Sparkles, Heart } from 'lucide-react';

export default function App() {
  // --- STATE LOADERS (LOCAL STORAGE PERSISTENCE) ---
  const [currentUser, setCurrentUser] = useState<UserSession | null>(() => {
    const saved = localStorage.getItem('football_current_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return null;
  });

  const [role, setRole] = useState<AppRole>(() => {
    const savedUser = localStorage.getItem('football_current_user');
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        return parsed.role;
      } catch (e) {
        console.error(e);
      }
    }
    return 'fan';
  });

  const [activeTab, setActiveTab] = useState<string>(() => {
    const saved = localStorage.getItem('football_active_tab');
    return saved === 'news' ? 'roster' : (saved || 'roster');
  });

  // --- MULTI-CLUB REGISTERED STATE ---
  const [clubs, setClubs] = useState<RegisteredClub[]>(() => {
    const saved = localStorage.getItem('football_registered_clubs');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return INITIAL_REGISTERED_CLUBS;
  });

  const [activeClubId, setActiveClubId] = useState<string>(() => {
    const saved = localStorage.getItem('football_active_club_id');
    if (saved) return saved;
    return INITIAL_REGISTERED_CLUBS[0]?.id || '';
  });

  // Derived properties for current active club
  const activeClub = clubs.find(c => c.id === activeClubId) || clubs[0] || INITIAL_REGISTERED_CLUBS[0];

  const settings: ClubSettings = {
    name: activeClub.name,
    shortName: activeClub.shortName,
    foundedYear: activeClub.foundedYear,
    primaryColor: activeClub.primaryColor,
    secondaryColor: activeClub.secondaryColor,
    badgeUrl: activeClub.badgeUrl,
    instagramUrl: activeClub.instagramUrl
  };

  const players = activeClub.players || [];
  const photos = activeClub.photos || [];
  const notes = activeClub.notes || [];

  // --- SYNCHRONIZED STATE SETTERS ---
  const setSettings = (newSettings: ClubSettings | ((prev: ClubSettings) => ClubSettings)) => {
    setClubs(prevClubs => {
      return prevClubs.map(c => {
        if (c.id === activeClubId) {
          const prevSettings: ClubSettings = {
            name: c.name,
            shortName: c.shortName,
            foundedYear: c.foundedYear,
            primaryColor: c.primaryColor,
            secondaryColor: c.secondaryColor,
            badgeUrl: c.badgeUrl,
            instagramUrl: c.instagramUrl
          };
          const resolved = typeof newSettings === 'function' ? newSettings(prevSettings) : newSettings;
          return {
            ...c,
            name: resolved.name,
            shortName: resolved.shortName,
            foundedYear: resolved.foundedYear,
            primaryColor: resolved.primaryColor,
            secondaryColor: resolved.secondaryColor,
            badgeUrl: resolved.badgeUrl,
            instagramUrl: resolved.instagramUrl
          };
        }
        return c;
      });
    });
  };

  const setPlayers = (newPlayers: Player[] | ((prev: Player[]) => Player[])) => {
    setClubs(prevClubs => {
      return prevClubs.map(c => {
        if (c.id === activeClubId) {
          const resolved = typeof newPlayers === 'function' ? newPlayers(c.players || []) : newPlayers;
          return {
            ...c,
            players: resolved
          };
        }
        return c;
      });
    });
  };

  const setPhotos = (newPhotos: ClubPhoto[] | ((prev: ClubPhoto[]) => ClubPhoto[])) => {
    setClubs(prevClubs => {
      return prevClubs.map(c => {
        if (c.id === activeClubId) {
          const resolved = typeof newPhotos === 'function' ? newPhotos(c.photos || []) : newPhotos;
          return {
            ...c,
            photos: resolved
          };
        }
        return c;
      });
    });
  };

  const setNotes = (newNotes: ClubNote[] | ((prev: ClubNote[]) => ClubNote[])) => {
    setClubs(prevClubs => {
      return prevClubs.map(c => {
        if (c.id === activeClubId) {
          const resolved = typeof newNotes === 'function' ? newNotes(c.notes || []) : newNotes;
          return {
            ...c,
            notes: resolved
          };
        }
        return c;
      });
    });
  };

  // --- PERSISTENCE SYNCHRONIZERS ---
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('football_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('football_current_user');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('football_role', role);
  }, [role]);

  useEffect(() => {
    localStorage.setItem('football_active_tab', activeTab);
  }, [activeTab]);

  useEffect(() => {
    localStorage.setItem('football_registered_clubs', JSON.stringify(clubs));
  }, [clubs]);

  useEffect(() => {
    localStorage.setItem('football_active_club_id', activeClubId);
  }, [activeClubId]);

  // Keep legacy keys updated in case other views or files read them directly
  useEffect(() => {
    localStorage.setItem('football_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('football_players', JSON.stringify(players));
  }, [players]);

  useEffect(() => {
    localStorage.setItem('football_photos', JSON.stringify(photos));
  }, [photos]);

  // Handle successful login or registration
  const handleLoginSuccess = (user: UserSession) => {
    setCurrentUser(user);
    setRole(user.role);
    if (user.role === 'admin') {
      setActiveTab('roster'); // Default tab
    }
  };

  // Handle switching role (preview mode for admins)
  const handleRoleChange = (newRole: AppRole) => {
    if (currentUser && currentUser.role === 'admin') {
      setRole(newRole);
    }
  };

  // Handle logout
  const handleLogout = () => {
    setCurrentUser(null);
    setRole('fan');
    localStorage.removeItem('football_current_user');
  };

  // Handle profile update from Admin Panel
  const handleUpdateCurrentUser = (updatedUser: UserSession) => {
    setCurrentUser(updatedUser);
    setRole(updatedUser.role);
  };

  // Guard for no logged-in session
  if (!currentUser) {
    return (
      <AuthScreen 
        settings={settings} 
        onLoginSuccess={handleLoginSuccess} 
        clubs={clubs}
        activeClubId={activeClubId}
        onSelectClub={setActiveClubId}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#0F1115] text-slate-100 flex flex-col font-sans selection:bg-red-500/30 selection:text-white">
      
      {/* Dynamic Header */}
      <ClubHeader 
        settings={settings}
        role={role}
        onChangeRole={handleRoleChange}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currentUser={currentUser}
        onLogout={handleLogout}
        clubs={clubs}
        activeClubId={activeClubId}
        onSelectClub={setActiveClubId}
      />

      {/* Role Tip Banner */}
      <div className="bg-[#16191F]/80 backdrop-blur-md text-white text-xs py-2.5 px-4 shadow-inner border-b border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="flex items-center gap-1.5 font-medium">
            <Sparkles className="w-3.5 h-3.5 text-red-500 animate-pulse" />
            <span>
              Bienvenido, <strong className="text-white">{currentUser.fullName}</strong>. Estás navegando como <strong className="capitalize">{currentUser.role === 'admin' ? 'Administrador' : 'Socio / Hincha'}</strong>.
            </span>
          </p>
          <div className="flex items-center gap-4 text-[10px] text-slate-400">
            {currentUser.role === 'admin' && (
              <span>🔴 Vista de Previsualización: <strong className="uppercase text-red-500">{role === 'admin' ? 'Admin Panel' : 'Hincha'}</strong></span>
            )}
            {currentUser.role !== 'admin' && (
              <span>⚽ Portal Deportivo Oficial</span>
            )}
          </div>
        </div>
      </div>

      {/* Main Content Body */}
      <main className="flex-1">
        {role === 'fan' ? (
          <FanView 
            settings={settings}
            activeTab={activeTab}
            players={players}
            photos={photos}
            notes={notes}
            clubs={clubs}
            activeClubId={activeClubId}
            onSelectClub={setActiveClubId}
          />
        ) : (
          <AdminPanel 
            settings={settings}
            setSettings={setSettings}
            players={players}
            setPlayers={setPlayers}
            photos={photos}
            setPhotos={setPhotos}
            notes={notes}
            setNotes={setNotes}
            currentUser={currentUser}
            onUpdateCurrentUser={handleUpdateCurrentUser}
            clubs={clubs}
            setClubs={setClubs}
            activeClubId={activeClubId}
            setActiveClubId={setActiveClubId}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-[#0b0c0f] text-slate-400 py-10 border-t border-white/5 text-xs text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <div className="flex items-center justify-center gap-2 text-white font-bold text-sm">
            {settings.badgeUrl ? (
              <img 
                src={settings.badgeUrl} 
                alt={settings.name} 
                className="w-5 h-5 rounded-full object-cover border border-white/10"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
            ) : null}
            <span className="font-display font-bold tracking-tight">{settings.name}</span>
          </div>
          <p>
            Plataforma oficial de difusión deportiva para socios y simpatizantes. Todos los derechos reservados © {new Date().getFullYear()}.
          </p>
          <div className="flex justify-center items-center gap-1.5 text-[10px] text-slate-500 pt-3 border-t border-white/5 max-w-xs mx-auto">
            <span>Creado con</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
            <span>para el apasionado del fútbol</span>
          </div>
        </div>
      </footer>

    </div>
  );
}

