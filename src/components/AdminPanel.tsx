import React, { useState } from 'react';
import { Player, ClubSettings, ClubPhoto, AppRole, UserAccount, RegisteredClub, ClubNote } from '../types';
import { 
  Shield, 
  Users, 
  Image as ImageIcon, 
  Plus, 
  Trash2, 
  Edit, 
  Save, 
  X, 
  Check, 
  Palette,
  Eye,
  Calendar,
  AlertTriangle,
  User,
  UserCheck,
  ShieldCheck,
  Lock,
  Mail,
  FileText,
  Pin
} from 'lucide-react';

interface AdminPanelProps {
  settings: ClubSettings;
  setSettings: (settings: ClubSettings) => void;
  players: Player[];
  setPlayers: (players: Player[]) => void;
  photos: ClubPhoto[];
  setPhotos: (photos: ClubPhoto[]) => void;
  notes: ClubNote[];
  setNotes: (notes: ClubNote[]) => void;
  currentUser: { email: string; fullName: string; role: AppRole };
  onUpdateCurrentUser: (user: { email: string; fullName: string; role: AppRole }) => void;
  clubs: RegisteredClub[];
  setClubs: React.Dispatch<React.SetStateAction<RegisteredClub[]>>;
  activeClubId: string;
  setActiveClubId: (id: string) => void;
}

export default function AdminPanel({
  settings,
  setSettings,
  players,
  setPlayers,
  photos,
  setPhotos,
  notes = [],
  setNotes,
  currentUser,
  onUpdateCurrentUser,
  clubs = [],
  setClubs,
  activeClubId,
  setActiveClubId
}: AdminPanelProps) {
  // Navigation for Admin Panel Tabs
  const [adminTab, setAdminTab] = useState<'club' | 'roster' | 'photos' | 'users' | 'notes'>('club');

  // Form states - CLUB
  const [clubName, setClubName] = useState(settings.name);
  const [clubShortName, setClubShortName] = useState(settings.shortName);
  const [foundedYear, setFoundedYear] = useState(settings.foundedYear);
  const [badgeUrl, setBadgeUrl] = useState(settings.badgeUrl);
  const [primaryColor, setPrimaryColor] = useState(settings.primaryColor);
  const [secondaryColor, setSecondaryColor] = useState(settings.secondaryColor);
  const [clubInstagramUrl, setClubInstagramUrl] = useState(settings.instagramUrl || '');

  // Form states - NEW CLUB REGISTER
  const [showNewClubForm, setShowNewClubForm] = useState(false);
  const [newClubName, setNewClubName] = useState('');
  const [newClubShortName, setNewClubShortName] = useState('');
  const [newFoundedYear, setNewFoundedYear] = useState('2026');
  const [newBadgeUrl, setNewBadgeUrl] = useState('');
  const [newPrimaryColor, setNewPrimaryColor] = useState('#0f172a');
  const [newSecondaryColor, setNewSecondaryColor] = useState('#eab308');
  const [newInstagramUrl, setNewInstagramUrl] = useState('');

  // Sync form inputs when active club switches
  React.useEffect(() => {
    setClubName(settings.name);
    setClubShortName(settings.shortName);
    setFoundedYear(settings.foundedYear);
    setBadgeUrl(settings.badgeUrl);
    setPrimaryColor(settings.primaryColor);
    setSecondaryColor(settings.secondaryColor);
    setClubInstagramUrl(settings.instagramUrl || '');
  }, [settings]);

  // Form states - ROSTER (add/edit)
  const [editingPlayerId, setEditingPlayerId] = useState<string | null>(null);
  const [playerName, setPlayerName] = useState('');
  const [playerPosition, setPlayerPosition] = useState<Player['position']>('Mediocampista');
  const [playerNumber, setPlayerNumber] = useState<number>(10);
  const [playerPhotoUrl, setPlayerPhotoUrl] = useState('');
  const [playerNationality, setPlayerNationality] = useState('');
  const [playerBirthDate, setPlayerBirthDate] = useState('');
  const [playerGoals, setPlayerGoals] = useState<number>(0);
  const [playerMatches, setPlayerMatches] = useState<number>(0);
  const [showPlayerForm, setShowPlayerForm] = useState(false);

  // Form states - USERS / ACCOUNTS
  const [userList, setUserList] = useState<UserAccount[]>(() => {
    const saved = localStorage.getItem('football_users');
    return saved ? JSON.parse(saved) : [];
  });
  const [editingUserEmail, setEditingUserEmail] = useState<string | null>(null);
  const [userFullName, setUserFullName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userPassword, setUserPassword] = useState('');
  const [userRole, setUserRole] = useState<AppRole>('fan');
  const [showUserForm, setShowUserForm] = useState(false);
  const [userFormError, setUserFormError] = useState('');

  // Form states - PHOTOS
  const [photoUrl, setPhotoUrl] = useState('');
  const [photoDescription, setPhotoDescription] = useState('');
  const [photoDate, setPhotoDate] = useState(new Date().toISOString().split('T')[0]);
  const [showPhotoForm, setShowPhotoForm] = useState(false);

  // Form states - NOTES
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [noteDate, setNoteDate] = useState(new Date().toISOString().split('T')[0]);
  const [showNoteForm, setShowNoteForm] = useState(false);

  // Helper file reader for importing images locally
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, setter: (url: string) => void) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setter(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // --- ACTIONS: NOTES ---
  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteTitle.trim() || !noteContent.trim()) return;

    if (editingNoteId) {
      // Edit note
      setNotes(notes.map(n => n.id === editingNoteId ? {
        ...n,
        title: noteTitle.trim(),
        content: noteContent.trim(),
        date: noteDate
      } : n));
      setEditingNoteId(null);
    } else {
      // Add new note
      const newNote: ClubNote = {
        id: 'note_' + Date.now(),
        title: noteTitle.trim(),
        content: noteContent.trim(),
        date: noteDate
      };
      setNotes([newNote, ...notes]);
    }

    // Reset Form
    setNoteTitle('');
    setNoteContent('');
    setNoteDate(new Date().toISOString().split('T')[0]);
    setShowNoteForm(false);
  };

  const handleEditNote = (note: ClubNote) => {
    setEditingNoteId(note.id);
    setNoteTitle(note.title);
    setNoteContent(note.content);
    setNoteDate(note.date);
    setShowNoteForm(true);
  };

  const handleDeleteNote = (id: string) => {
    setNotes(notes.filter(n => n.id !== id));
  };

  // --- ACTIONS: NEW CLUB REGISTRATION ---
  const handleRegisterNewClub = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClubName.trim()) return;

    const newId = 'club_' + Date.now();
    const newClub: RegisteredClub = {
      id: newId,
      name: newClubName.trim(),
      shortName: newClubShortName.trim() || newClubName.trim().slice(0, 10),
      foundedYear: newFoundedYear.trim(),
      primaryColor: newPrimaryColor,
      secondaryColor: newSecondaryColor,
      badgeUrl: newBadgeUrl.trim() || 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=150&auto=format&fit=crop&q=80',
      instagramUrl: newInstagramUrl.trim(),
      players: [],
      photos: []
    };

    setClubs(prev => [...prev, newClub]);
    setActiveClubId(newId);

    // Reset Form
    setNewClubName('');
    setNewClubShortName('');
    setNewFoundedYear('2026');
    setNewBadgeUrl('');
    setNewPrimaryColor('#0A0A0A');
    setNewSecondaryColor('#DC2626');
    setNewInstagramUrl('');
    setShowNewClubForm(false);

    alert(`¡Club "${newClub.name}" registrado con éxito! Ahora estás editando su configuración.`);
  };

  // --- ACTIONS: CLUB SETTINGS ---
  const handleSaveClubSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setSettings({
      name: clubName,
      shortName: clubShortName,
      foundedYear: foundedYear,
      badgeUrl: badgeUrl,
      primaryColor: primaryColor,
      secondaryColor: secondaryColor,
      instagramUrl: clubInstagramUrl,
    });
    alert('¡Configuración del club guardada con éxito!');
  };

  const handleResetColors = () => {
    setPrimaryColor('#0f172a');
    setSecondaryColor('#eab308');
  };

  // --- ACTIONS: ROSTER ---
  const handleSavePlayer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!playerName.trim()) return;

    if (!editingPlayerId && players.length >= 12) {
      alert("⚠️ No se pueden registrar más de 12 jugadores en el plantel.");
      return;
    }

    const newPlayer: Player = {
      id: editingPlayerId || 'p_' + Date.now(),
      name: playerName.trim(),
      position: 'Mediocampista',
      number: playerNumber,
      photoUrl: '',
      nationality: '',
      birthDate: '',
      goals: 0,
      matches: 0
    };

    if (editingPlayerId) {
      setPlayers(players.map(p => p.id === editingPlayerId ? newPlayer : p));
      setEditingPlayerId(null);
    } else {
      setPlayers([...players, newPlayer]);
    }

    // Reset Player Form
    setPlayerName('');
    setPlayerNumber(10);
    setShowPlayerForm(false);
  };

  const handleEditPlayer = (player: Player) => {
    setEditingPlayerId(player.id);
    setPlayerName(player.name);
    setPlayerPosition(player.position);
    setPlayerNumber(player.number);
    setPlayerPhotoUrl(player.photoUrl);
    setPlayerNationality(player.nationality || '');
    setPlayerBirthDate(player.birthDate || '');
    setPlayerGoals(player.goals || 0);
    setPlayerMatches(player.matches || 0);
    setShowPlayerForm(true);
    // Scroll form into view
    document.getElementById('player-form-top')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDeletePlayer = (id: string) => {
    if (confirm('¿Seguro que deseas eliminar este jugador de la plantilla?')) {
      setPlayers(players.filter(p => p.id !== id));
    }
  };

  // --- ACTIONS: USERS / ACCOUNTS ---
  const handleSaveUser = (e: React.FormEvent) => {
    e.preventDefault();
    setUserFormError('');

    if (!userEmail.trim() || !userFullName.trim()) {
      setUserFormError('Todos los campos son obligatorios.');
      return;
    }

    const emailKey = userEmail.toLowerCase().trim();

    // If editing existing user
    if (editingUserEmail) {
      const updatedList = userList.map(u => {
        if (u.email.toLowerCase() === editingUserEmail.toLowerCase()) {
          return {
            ...u,
            fullName: userFullName.trim(),
            role: userRole,
            // Only update password if a new one is provided
            passwordHash: userPassword ? userPassword : u.passwordHash
          };
        }
        return u;
      });

      localStorage.setItem('football_users', JSON.stringify(updatedList));
      setUserList(updatedList);

      // If we are editing ourselves, let's update current user session!
      if (editingUserEmail.toLowerCase() === currentUser.email.toLowerCase()) {
        onUpdateCurrentUser({
          email: editingUserEmail.toLowerCase(),
          fullName: userFullName.trim(),
          role: userRole
        });
      }

      setEditingUserEmail(null);
    } else {
      // Adding a new user
      const exists = userList.some(u => u.email.toLowerCase() === emailKey);
      if (exists) {
        setUserFormError('Ya existe una cuenta con este correo.');
        return;
      }

      if (!userPassword) {
        setUserFormError('La contraseña es obligatoria para nuevos usuarios.');
        return;
      }

      const newUser: UserAccount = {
        email: emailKey,
        fullName: userFullName.trim(),
        passwordHash: userPassword,
        role: userRole
      };

      const updatedList = [...userList, newUser];
      localStorage.setItem('football_users', JSON.stringify(updatedList));
      setUserList(updatedList);
    }

    // Reset User form
    setUserEmail('');
    setUserFullName('');
    setUserPassword('');
    setUserRole('fan');
    setShowUserForm(false);
  };

  const handleEditUser = (user: UserAccount) => {
    setEditingUserEmail(user.email);
    setUserEmail(user.email);
    setUserFullName(user.fullName);
    setUserPassword(''); // Keep blank so we don't leak, only overwrite if changed
    setUserRole(user.role);
    setShowUserForm(true);
    document.getElementById('user-form-top')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDeleteUser = (emailToDelete: string) => {
    if (emailToDelete.toLowerCase() === currentUser.email.toLowerCase()) {
      alert('No puedes eliminar tu propia cuenta en uso.');
      return;
    }

    if (confirm(`¿Seguro que deseas eliminar permanentemente al usuario ${emailToDelete}?`)) {
      const updatedList = userList.filter(u => u.email.toLowerCase() !== emailToDelete.toLowerCase());
      localStorage.setItem('football_users', JSON.stringify(updatedList));
      setUserList(updatedList);
    }
  };




  // --- ACTIONS: PHOTOS ---
  const handleAddPhoto = (e: React.FormEvent) => {
    e.preventDefault();
    if (!photoUrl.trim()) return;

    const newPhoto: ClubPhoto = {
      id: 'ph_' + Date.now(),
      url: photoUrl.trim(),
      description: photoDescription.trim() || 'Postal del Club Atlético',
      date: photoDate
    };

    setPhotos([newPhoto, ...photos]);
    setPhotoUrl('');
    setPhotoDescription('');
    setPhotoDate(new Date().toISOString().split('T')[0]);
    setShowPhotoForm(false);
  };

  const handleDeletePhoto = (id: string) => {
    if (confirm('¿Seguro que deseas remover esta foto de la galería?')) {
      setPhotos(photos.filter(p => p.id !== id));
    }
  };

  return (
    <div className="py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-[calc(100vh-140px)]">
      
      {/* Title & Stats Overview */}
      <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-white/5 pb-5">
        <div>
          <h2 className="text-3xl font-display font-black text-white tracking-tight flex items-center gap-2">
            Panel de Control del Administrador
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Gestioná la identidad institucional, actualizá el plantel de jugadores, subí fotos de los partidos y administrá las cuentas del portal.
          </p>
        </div>
        
        {/* Quick summary pill metrics */}
        <div className="flex flex-wrap gap-2 text-xs font-semibold">
          <span className="bg-[#16191F] text-slate-300 px-3 py-1.5 rounded-xl border border-white/5">
            {players.length} Jugadores
          </span>
          <span className="bg-[#16191F] text-slate-300 px-3 py-1.5 rounded-xl border border-white/5">
            {photos.length} Fotos
          </span>
          <span className="bg-[#16191F] text-slate-300 px-3 py-1.5 rounded-xl border border-white/5">
            {userList.length} Cuentas
          </span>
        </div>
      </div>

      {/* Admin Tab Navigation Grid */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-2 mb-8 bg-[#16191F] p-1.5 rounded-2xl border border-white/5">
        <button
          onClick={() => setAdminTab('club')}
          className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold transition-all cursor-pointer ${
            adminTab === 'club' 
              ? 'bg-[#1F232B] text-white shadow-md border border-white/10' 
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Shield className="w-4 h-4 text-emerald-500" />
          Escudo y Club
        </button>
        <button
          onClick={() => setAdminTab('roster')}
          className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold transition-all cursor-pointer ${
            adminTab === 'roster' 
              ? 'bg-[#1F232B] text-white shadow-md border border-white/10' 
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Users className="w-4 h-4 text-indigo-500" />
          Plantel
        </button>
        <button
          onClick={() => setAdminTab('notes')}
          className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold transition-all cursor-pointer ${
            adminTab === 'notes' 
              ? 'bg-[#1F232B] text-white shadow-md border border-white/10' 
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <FileText className="w-4 h-4 text-amber-500" />
          Notas / Comunicados
        </button>
        <button
          onClick={() => setAdminTab('photos')}
          className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold transition-all cursor-pointer ${
            adminTab === 'photos' 
              ? 'bg-[#1F232B] text-white shadow-md border border-white/10' 
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <ImageIcon className="w-4 h-4 text-sky-500" />
          Fotos / Galería
        </button>
        <button
          onClick={() => setAdminTab('users')}
          className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold transition-all cursor-pointer ${
            adminTab === 'users' 
              ? 'bg-[#1F232B] text-white shadow-md border border-white/10' 
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <User className="w-4 h-4 text-pink-500" />
          Cuentas y Perfil
        </button>
      </div>

      {/* --- SUB-VIEW 1: CLUB SETTINGS & THEME --- */}
      {adminTab === 'club' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 space-y-8">
            
            {/* 🏢 Directorio y Selección de Club Activo */}
            <div className="bg-[#16191F] border border-red-500/10 rounded-3xl p-6 shadow-md">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4 pb-4 border-b border-white/5">
                <div>
                  <h3 className="text-lg font-display font-black text-white flex items-center gap-2">
                    <Shield className="w-5 h-5 text-red-500" />
                    Directorio de Clubes Registrados
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Cambia el club que estás administrando actualmente o registra una nueva institución en la app.
                  </p>
                </div>
                {!showNewClubForm && (
                  <button
                    type="button"
                    onClick={() => setShowNewClubForm(true)}
                    className="bg-red-600 hover:bg-red-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer shadow-md"
                  >
                    <Plus className="w-4 h-4" />
                    Registrar Nuevo Club
                  </button>
                )}
              </div>

              {showNewClubForm ? (
                <form onSubmit={handleRegisterNewClub} className="space-y-4 bg-black/30 p-5 rounded-2xl border border-white/5">
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-red-500">Registrar un Nuevo Club</h4>
                    <button 
                      type="button" 
                      onClick={() => setShowNewClubForm(false)}
                      className="text-slate-400 hover:text-white text-xs font-bold"
                    >
                      Cancelar
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Nombre Completo</label>
                      <input
                        type="text"
                        required
                        value={newClubName}
                        onChange={(e) => setNewClubName(e.target.value)}
                        placeholder="Club Atlético Imperial"
                        className="w-full rounded-xl border border-white/5 bg-[#1F232B] px-3.5 py-2 text-xs text-white focus:border-red-500 outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Siglas / Nombre Corto</label>
                      <input
                        type="text"
                        required
                        value={newClubShortName}
                        onChange={(e) => setNewClubShortName(e.target.value)}
                        placeholder="Imperial"
                        className="w-full rounded-xl border border-white/5 bg-[#1F232B] px-3.5 py-2 text-xs text-white focus:border-red-500 outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Año de Fundación</label>
                      <input
                        type="text"
                        required
                        value={newFoundedYear}
                        onChange={(e) => setNewFoundedYear(e.target.value)}
                        placeholder="1924"
                        className="w-full rounded-xl border border-white/5 bg-[#1F232B] px-3.5 py-2 text-xs text-white focus:border-red-500 outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Escudo del Club (Subir o URL)</label>
                      <div className="space-y-1.5">
                        <input
                          type="text"
                          value={newBadgeUrl}
                          onChange={(e) => setNewBadgeUrl(e.target.value)}
                          placeholder="Pega URL o sube una foto 👇"
                          className="w-full rounded-xl border border-white/5 bg-[#1F232B] px-3.5 py-2 text-xs text-white focus:border-red-500 outline-none transition-all"
                        />
                        <div className="relative">
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleFileChange(e, setNewBadgeUrl)}
                            className="hidden"
                            id="new-club-badge-file"
                          />
                          <label
                            htmlFor="new-club-badge-file"
                            className="flex items-center justify-center gap-1.5 bg-[#1F232B]/60 hover:bg-white/5 border border-white/5 text-slate-300 font-bold text-[10px] py-1.5 px-3 rounded-xl cursor-pointer transition-all hover:border-red-500/30"
                          >
                            ⚽ Seleccionar del Teléfono
                          </label>
                        </div>
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Color Principal</label>
                      <div className="flex gap-2">
                        <input
                          type="color"
                          value={newPrimaryColor}
                          onChange={(e) => setNewPrimaryColor(e.target.value)}
                          className="w-8 h-8 rounded border-0 cursor-pointer"
                        />
                        <input
                          type="text"
                          value={newPrimaryColor}
                          onChange={(e) => setNewPrimaryColor(e.target.value)}
                          className="w-full rounded-xl border border-white/5 bg-[#1F232B] px-3 py-1.5 text-xs text-white focus:border-red-500 outline-none transition-all"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Color Secundario</label>
                      <div className="flex gap-2">
                        <input
                          type="color"
                          value={newSecondaryColor}
                          onChange={(e) => setNewSecondaryColor(e.target.value)}
                          className="w-8 h-8 rounded border-0 cursor-pointer"
                        />
                        <input
                          type="text"
                          value={newSecondaryColor}
                          onChange={(e) => setNewSecondaryColor(e.target.value)}
                          className="w-full rounded-xl border border-white/5 bg-[#1F232B] px-3 py-1.5 text-xs text-white focus:border-red-500 outline-none transition-all"
                        />
                      </div>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Instagram Oficial (Enlace o Usuario)</label>
                      <input
                        type="text"
                        value={newInstagramUrl}
                        onChange={(e) => setNewInstagramUrl(e.target.value)}
                        placeholder="https://instagram.com/mi_club"
                        className="w-full rounded-xl border border-white/5 bg-[#1F232B] px-3.5 py-2 text-xs text-white focus:border-red-500 outline-none transition-all"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-red-600 hover:bg-red-700 text-white font-bold text-xs py-3 rounded-xl transition-all cursor-pointer shadow-lg mt-2"
                  >
                    Finalizar y Registrar Club
                  </button>
                </form>
              ) : (
                <div className="flex items-center gap-3 bg-black/20 p-4 rounded-2xl border border-white/5">
                  <span className="text-xs text-slate-400 font-medium">Club seleccionado para editar:</span>
                  <select
                    value={activeClubId}
                    onChange={(e) => setActiveClubId(e.target.value)}
                    className="bg-[#1F232B] text-xs font-black text-red-500 border border-white/10 rounded-xl px-3 py-2 cursor-pointer outline-none focus:border-red-500"
                  >
                    {clubs.map(c => (
                      <option key={c.id} value={c.id} className="bg-[#16191F] text-white">
                        {c.name} ({c.shortName})
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {/* Edit settings Form */}
            <div className="bg-[#16191F] border border-white/5 rounded-3xl p-6 shadow-md">
              <h3 className="text-xl font-display font-bold text-white mb-6 flex items-center gap-2">
                <Palette className="w-5 h-5 text-red-500" />
                Editar Identidad y Colores del Club
              </h3>

            <form onSubmit={handleSaveClubSettings} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Nombre Completo del Club
                  </label>
                  <input
                    type="text"
                    value={clubName}
                    onChange={(e) => setClubName(e.target.value)}
                    required
                    className="w-full rounded-xl border border-white/5 bg-[#1F232B] px-4 py-2.5 text-sm text-white focus:border-red-500 outline-none transition-all"
                    placeholder="Ej. Club Atlético Imperial"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Nombre Corto / Siglas
                  </label>
                  <input
                    type="text"
                    value={clubShortName}
                    onChange={(e) => setClubShortName(e.target.value)}
                    required
                    className="w-full rounded-xl border border-white/5 bg-[#1F232B] px-4 py-2.5 text-sm text-white focus:border-red-500 outline-none transition-all"
                    placeholder="Ej. C.A. Imperial"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Año de Fundación
                  </label>
                  <input
                    type="number"
                    value={foundedYear}
                    onChange={(e) => setFoundedYear(e.target.value)}
                    required
                    className="w-full rounded-xl border border-white/5 bg-[#1F232B] px-4 py-2.5 text-sm text-white focus:border-red-500 outline-none transition-all"
                    placeholder="Ej. 1924"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Escudo del Club (Subir o URL)
                  </label>
                  <div className="space-y-2">
                    <input
                      type="text"
                      value={badgeUrl}
                      onChange={(e) => setBadgeUrl(e.target.value)}
                      className="w-full rounded-xl border border-white/5 bg-[#1F232B] px-4 py-2.5 text-sm text-white focus:border-red-500 outline-none transition-all"
                      placeholder="Pega la URL del escudo o subí uno 👇"
                    />
                    <div className="relative">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileChange(e, setBadgeUrl)}
                        className="hidden"
                        id="edit-club-badge-file"
                      />
                      <label
                        htmlFor="edit-club-badge-file"
                        className="flex items-center justify-center gap-1.5 bg-[#1F232B]/65 hover:bg-white/5 border border-white/10 text-slate-200 font-bold text-xs py-2 px-4 rounded-xl cursor-pointer transition-all hover:border-red-500/30 text-center"
                      >
                        ⚽ Subir Escudo desde el Teléfono
                      </label>
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Instagram del Club (Enlace o @)
                  </label>
                  <input
                    type="text"
                    value={clubInstagramUrl}
                    onChange={(e) => setClubInstagramUrl(e.target.value)}
                    className="w-full rounded-xl border border-white/5 bg-[#1F232B] px-4 py-2.5 text-sm text-white focus:border-red-500 outline-none transition-all"
                    placeholder="Ej. https://instagram.com/nombre"
                  />
                </div>
              </div>

              {/* Color Customizers */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 border-t border-white/5">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center justify-between">
                    Color Principal
                    <span className="font-mono text-slate-400">{primaryColor}</span>
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={primaryColor}
                      onChange={(e) => setPrimaryColor(e.target.value)}
                      className="w-12 h-10 rounded-xl border border-white/5 cursor-pointer overflow-hidden p-0 shrink-0"
                    />
                    <input
                      type="text"
                      value={primaryColor}
                      onChange={(e) => setPrimaryColor(e.target.value)}
                      className="w-full rounded-xl border border-white/5 bg-[#1F232B] px-4 py-2 text-xs font-mono text-white"
                    />
                  </div>
                  <p className="text-[10px] text-slate-500 mt-1">Usado para el fondo principal del encabezado.</p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center justify-between">
                    Color de Contraste (Secundario)
                    <span className="font-mono text-slate-400">{secondaryColor}</span>
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={secondaryColor}
                      onChange={(e) => setSecondaryColor(e.target.value)}
                      className="w-12 h-10 rounded-xl border border-white/5 cursor-pointer overflow-hidden p-0 shrink-0"
                    />
                    <input
                      type="text"
                      value={secondaryColor}
                      onChange={(e) => setSecondaryColor(e.target.value)}
                      className="w-full rounded-xl border border-white/5 bg-[#1F232B] px-4 py-2 text-xs font-mono text-white"
                    />
                  </div>
                  <p className="text-[10px] text-slate-500 mt-1">Usado para bordes destacados, números de camiseta y títulos.</p>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="bg-red-600 hover:bg-red-700 text-white font-bold text-sm px-6 py-2.5 rounded-xl flex items-center gap-2 transition-all cursor-pointer shadow-md"
                >
                  <Save className="w-4 h-4" />
                  Guardar Cambios Institucionales
                </button>
                <button
                  type="button"
                  onClick={handleResetColors}
                  className="bg-white/5 hover:bg-white/10 text-slate-300 font-bold text-sm px-4 py-2.5 rounded-xl transition-all cursor-pointer"
                >
                  Reiniciar Colores
                </button>
              </div>
            </form>
          </div>
        </div>

          {/* Visual Live Preview of Club Header Widget */}
          <div className="space-y-6">
            <div className="bg-[#16191F] rounded-3xl p-6 text-white shadow-xl relative overflow-hidden border border-white/5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-1.5 font-mono">
                <Eye className="w-3.5 h-3.5" />
                Vista previa del Escudo e Identidad
              </h4>
              
              <div className="flex items-center gap-4 py-4 bg-slate-950/40 p-4 rounded-2xl border border-white/5">
                {badgeUrl ? (
                  <img 
                    src={badgeUrl} 
                    alt={clubName} 
                    className="w-16 h-16 rounded-full object-cover border-2 shadow-lg"
                    style={{ borderColor: secondaryColor }}
                  />
                ) : (
                  <div className="w-16 h-16 rounded-full bg-slate-800 border-2 flex items-center justify-center text-slate-400" style={{ borderColor: secondaryColor }}>
                    <Shield className="w-8 h-8" />
                  </div>
                )}
                <div>
                  <h5 className="font-display font-black text-xl leading-tight text-white">{clubName || "Nombre del Club"}</h5>
                  <p className="text-[11px] font-bold uppercase tracking-widest mt-0.5" style={{ color: secondaryColor }}>
                    Fundado en {foundedYear || "1924"}
                  </p>
                </div>
              </div>

              <div className="mt-4 p-4 rounded-2xl bg-white/5 border border-white/10 text-xs text-slate-300">
                <p className="font-bold mb-1">Paleta de colores activa:</p>
                <div className="flex gap-4 mt-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-4 h-4 rounded-full border border-white/20 inline-block" style={{ backgroundColor: primaryColor }}></span>
                    <span>Principal ({primaryColor})</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-4 h-4 rounded-full border border-white/20 inline-block" style={{ backgroundColor: secondaryColor }}></span>
                    <span>Destacado ({secondaryColor})</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#241d13] border border-amber-500/15 rounded-3xl p-5 text-amber-200 text-xs space-y-2.5">
              <p className="font-bold flex items-center gap-1.5 text-amber-400">
                <AlertTriangle className="w-4 h-4 shrink-0 text-amber-500" />
                Sugerencia de Imágenes
              </p>
              <p className="leading-relaxed text-amber-300/80">
                Podes buscar el escudo o fotos de tu equipo en Google y copiar la dirección de la imagen. Por ejemplo, imágenes libres de Unsplash o cualquier hosting de imágenes (Imgur, etc).
              </p>
            </div>
          </div>

        </div>
      )}

      {/* --- SUB-VIEW 2: ROSTER MANAGEMENT (PLANTEL) --- */}
      {adminTab === 'roster' && (
        <div id="admin-roster-section" className="space-y-6">
          
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-display font-bold text-white">
              Plantilla de Futbolistas
            </h3>
            {!showPlayerForm && (
              <button
                onClick={() => {
                  setEditingPlayerId(null);
                  setPlayerName('');
                  setPlayerPhotoUrl('');
                  setPlayerNationality('');
                  setPlayerBirthDate('');
                  setPlayerGoals(0);
                  setPlayerMatches(0);
                  setShowPlayerForm(true);
                }}
                className="bg-red-600 hover:bg-red-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer shadow-md"
              >
                <Plus className="w-4 h-4" />
                Añadir Jugador
              </button>
            )}
          </div>

          {/* Form container - toggled */}
          {showPlayerForm && (
            <div id="player-form-top" className="bg-[#16191F] border border-white/5 rounded-3xl p-6 shadow-inner">
              <div className="flex justify-between items-center mb-6">
                <h4 className="text-lg font-display font-bold text-white">
                  {editingPlayerId ? '✏️ Editar Datos de Jugador' : '➕ Registrar Nuevo Jugador'}
                </h4>
                <button
                  onClick={() => setShowPlayerForm(false)}
                  className="bg-white/5 hover:bg-white/10 text-slate-300 p-1.5 rounded-full transition-all focus:outline-none cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSavePlayer} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Nombre Completo</label>
                    <input
                      type="text"
                      value={playerName}
                      onChange={(e) => setPlayerName(e.target.value)}
                      required
                      className="w-full rounded-xl border border-white/5 px-3.5 py-2 text-sm bg-[#1F232B] text-white focus:border-red-500 outline-none transition-all"
                      placeholder="Ej. Juan Román Riquelme"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Número de Camiseta (Dorsal)</label>
                    <input
                      type="number"
                      value={playerNumber}
                      onChange={(e) => setPlayerNumber(Number(e.target.value))}
                      required
                      min={1}
                      max={99}
                      className="w-full rounded-xl border border-white/5 px-3.5 py-2 text-sm bg-[#1F232B] text-white focus:border-red-500 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="flex gap-3 pt-3">
                  <button
                    type="submit"
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl flex items-center gap-1.5 cursor-pointer shadow-md"
                  >
                    <Check className="w-4 h-4" />
                    {editingPlayerId ? 'Actualizar Ficha' : 'Guardar Jugador'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowPlayerForm(false);
                      setEditingPlayerId(null);
                      setPlayerName('');
                      setPlayerNumber(10);
                    }}
                    className="bg-white/5 hover:bg-white/10 text-slate-300 font-bold text-xs px-4 py-2.5 rounded-xl transition-all cursor-pointer"
                  >
                    Cancelar
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Table list of players */}
          <div className="bg-[#16191F] border border-white/5 rounded-3xl overflow-hidden shadow-lg">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-950/40 border-b border-white/5 text-slate-400 font-extrabold text-xs uppercase tracking-wider">
                    <th className="py-4 px-6">Jugador</th>
                    <th className="py-4 px-6 text-center">Número de Camiseta (Dorsal)</th>
                    <th className="py-4 px-6 text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {players.map((player) => (
                    <tr key={player.id} className="hover:bg-[#1f232b]/50 transition-colors">
                      <td className="py-4 px-6 flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-red-500/10 text-red-500 flex items-center justify-center font-bold font-mono border border-red-500/20">
                          👕
                        </div>
                        <div>
                          <p className="font-extrabold text-white">{player.name}</p>
                          <p className="text-[10px] text-slate-500 uppercase tracking-widest font-mono">Dorsal #{player.number}</p>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-center font-black text-red-500 text-base">
                        #{player.number}
                      </td>
                      <td className="py-4 px-6 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleEditPlayer(player)}
                            className="bg-[#1F232B] hover:bg-blue-900/40 border border-blue-500/30 text-blue-400 p-2 rounded-xl transition-all cursor-pointer"
                            title="Editar"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeletePlayer(player.id)}
                            className="bg-[#1F232B] hover:bg-red-900/40 border border-red-500/30 text-red-400 p-2 rounded-xl transition-all cursor-pointer"
                            title="Eliminar"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {players.length === 0 && (
                    <tr>
                      <td colSpan={3} className="py-8 text-center text-slate-500">
                        No hay jugadores registrados en el plantel. ¡Añadí el primero!
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}



      {/* --- SUB-VIEW 4: GALLERY MANAGEMENT --- */}
      {adminTab === 'photos' && (
        <div id="admin-gallery-section" className="space-y-6">
          
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-display font-bold text-white">
              Galería de Fotos Institucionales
            </h3>
            {!showPhotoForm && (
              <button
                onClick={() => setShowPhotoForm(true)}
                className="bg-red-600 hover:bg-red-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer shadow-md"
              >
                <Plus className="w-4 h-4" />
                Subir Nueva Foto
              </button>
            )}
          </div>

          {/* New Photo form container - toggled */}
          {showPhotoForm && (
            <div className="bg-[#16191F] border border-white/5 rounded-3xl p-6 shadow-inner max-w-2xl">
              <div className="flex justify-between items-center mb-5">
                <h4 className="text-base font-display font-bold text-white">
                  📷 Añadir Foto a la Galería
                </h4>
                <button
                  onClick={() => setShowPhotoForm(false)}
                  className="bg-white/5 hover:bg-white/10 text-slate-300 p-1.5 rounded-full transition-all focus:outline-none cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

               <form onSubmit={handleAddPhoto} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Imagen de la Galería (Subir o URL)</label>
                  <div className="space-y-2">
                    <input
                      type="text"
                      value={photoUrl}
                      onChange={(e) => setPhotoUrl(e.target.value)}
                      required
                      className="w-full rounded-xl border border-white/5 px-3.5 py-2 text-sm bg-[#1F232B] text-white focus:border-red-500 outline-none transition-all"
                      placeholder="Pega la URL de la imagen o selecciona un archivo 👇"
                    />
                    <div className="relative">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileChange(e, setPhotoUrl)}
                        className="hidden"
                        id="new-gallery-photo-file"
                      />
                      <label
                        htmlFor="new-gallery-photo-file"
                        className="flex items-center justify-center gap-1.5 bg-[#1F232B]/60 hover:bg-white/5 border border-white/10 text-slate-200 font-bold text-xs py-2 px-4 rounded-xl cursor-pointer transition-all hover:border-red-500/30 text-center"
                      >
                        📷 Elegir Foto desde el Teléfono
                      </label>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Descripción / Pie de Foto</label>
                  <input
                    type="text"
                    value={photoDescription}
                    onChange={(e) => setPhotoDescription(e.target.value)}
                    required
                    className="w-full rounded-xl border border-white/5 px-3.5 py-2 text-sm bg-[#1F232B] text-white focus:border-red-500 outline-none transition-all"
                    placeholder="Ej. El festejo de la hinchada copando las tribunas en la final de vuelta."
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Fecha de Captura</label>
                  <input
                    type="date"
                    value={photoDate}
                    onChange={(e) => setPhotoDate(e.target.value)}
                    required
                    className="w-full rounded-xl border border-white/5 px-3.5 py-2 text-sm bg-[#1F232B] text-white focus:border-red-500 outline-none transition-all"
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="submit"
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl flex items-center gap-1.5 cursor-pointer shadow-md"
                  >
                    <Plus className="w-4 h-4" />
                    Insertar en Galería
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowPhotoForm(false)}
                    className="bg-white/5 hover:bg-white/10 text-slate-300 font-bold text-xs px-4 py-2.5 rounded-xl transition-all cursor-pointer"
                  >
                    Cancelar
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Photo gallery preview list */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {photos.map((photo) => (
              <div key={photo.id} className="bg-[#16191F] border border-white/5 rounded-3xl overflow-hidden shadow-sm hover:shadow-md flex flex-col justify-between">
                <div className="relative h-48 overflow-hidden bg-slate-950/20">
                  <img
                    src={photo.url}
                    alt={photo.description}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=400&auto=format&fit=crop&q=80';
                    }}
                  />
                  <button
                    onClick={() => handleDeletePhoto(photo.id)}
                    className="absolute top-3 right-3 bg-red-600 hover:bg-red-700 text-white p-2 rounded-full border border-red-500 shadow-md focus:outline-none transition-all cursor-pointer"
                    title="Eliminar Foto"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <p className="text-xs text-slate-300 font-medium italic line-clamp-3">
                    "{photo.description}"
                  </p>
                  <div className="mt-3 pt-2 border-t border-white/5 text-[10px] font-mono text-slate-500 flex justify-between">
                    <span>ID: {photo.id.slice(0, 8)}</span>
                    <span>{photo.date || 'Sin fecha'}</span>
                  </div>
                </div>
              </div>
            ))}
            {photos.length === 0 && (
              <div className="col-span-full py-12 text-center text-slate-500">
                No hay fotos cargadas en la galería institucional.
              </div>
            )}
          </div>

        </div>
      )}

      {/* --- SUB-VIEW 4: USER ACCOUNTS & PROFILES --- */}
      {adminTab === 'users' && (
        <div className="space-y-6">
          
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-display font-bold text-white flex items-center gap-2">
                <Users className="w-5 h-5 text-pink-500" />
                Gestión de Cuentas y Roles
              </h3>
              <p className="text-sm text-slate-400 mt-1">
                Registra nuevos usuarios, edita perfiles existentes o administra los roles del sistema (Admi/Hincha).
              </p>
            </div>
            {!showUserForm && (
              <button
                onClick={() => {
                  setEditingUserEmail(null);
                  setUserEmail('');
                  setUserFullName('');
                  setUserPassword('');
                  setUserRole('fan');
                  setUserFormError('');
                  setShowUserForm(true);
                }}
                className="bg-red-600 hover:bg-red-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer shadow-md"
              >
                <Plus className="w-4 h-4" />
                Registrar Usuario
              </button>
            )}
          </div>

          {/* User Form Container */}
          {showUserForm && (
            <div id="user-form-top" className="bg-[#16191F] border border-white/5 rounded-3xl p-6 shadow-inner">
              <div className="flex justify-between items-center mb-6">
                <h4 className="text-lg font-display font-bold text-white">
                  {editingUserEmail ? '✏️ Editar Cuenta de Usuario' : '👥 Registrar Nueva Cuenta'}
                </h4>
                <button
                  onClick={() => setShowUserForm(false)}
                  className="bg-white/5 hover:bg-white/10 text-slate-300 p-1.5 rounded-full transition-all focus:outline-none cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {userFormError && (
                <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-xl flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  <span>{userFormError}</span>
                </div>
              )}

              <form onSubmit={handleSaveUser} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Nombre Completo</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                        <User className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        value={userFullName}
                        onChange={(e) => setUserFullName(e.target.value)}
                        required
                        className="w-full rounded-xl border border-white/5 pl-10 pr-4 py-2.5 text-sm bg-[#1F232B] text-white focus:border-red-500 outline-none transition-all"
                        placeholder="Ej. Carlos Tevez"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Correo Electrónico</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                        <Mail className="w-4 h-4" />
                      </div>
                      <input
                        type="email"
                        value={userEmail}
                        onChange={(e) => setUserEmail(e.target.value)}
                        required
                        disabled={!!editingUserEmail}
                        className={`w-full rounded-xl border border-white/5 pl-10 pr-4 py-2.5 text-sm bg-[#1F232B] text-white focus:border-red-500 outline-none transition-all ${
                          editingUserEmail ? 'opacity-50 cursor-not-allowed' : ''
                        }`}
                        placeholder="ejemplo@imperial.com"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase mb-2">
                      {editingUserEmail ? 'Contraseña (Dejar en blanco para no cambiar)' : 'Contraseña'}
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                        <Lock className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        value={userPassword}
                        onChange={(e) => setUserPassword(e.target.value)}
                        required={!editingUserEmail}
                        className="w-full rounded-xl border border-white/5 pl-10 pr-4 py-2.5 text-sm bg-[#1F232B] text-white focus:border-red-500 outline-none transition-all"
                        placeholder={editingUserEmail ? 'Nueva contraseña opcional' : 'Ingresa contraseña'}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Rol Asignado</label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setUserRole('fan')}
                        className={`py-2.5 px-4 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                          userRole === 'fan'
                            ? 'border-red-500 bg-red-500/10 text-white'
                            : 'border-white/5 bg-[#1F232B] text-slate-400 hover:text-white'
                        }`}
                      >
                        <User className="w-4 h-4" />
                        Hincha
                      </button>
                      <button
                        type="button"
                        onClick={() => setUserRole('admin')}
                        className={`py-2.5 px-4 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                          userRole === 'admin'
                            ? 'border-amber-500 bg-amber-500/10 text-white'
                            : 'border-white/5 bg-[#1F232B] text-slate-400 hover:text-white'
                        }`}
                      >
                        <Shield className="w-4 h-4" />
                        Administrador
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 pt-3">
                  <button
                    type="submit"
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl flex items-center gap-1.5 cursor-pointer shadow-md"
                  >
                    <Check className="w-4 h-4" />
                    {editingUserEmail ? 'Guardar Cambios' : 'Registrar Cuenta'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowUserForm(false);
                      setEditingUserEmail(null);
                      setUserEmail('');
                      setUserFullName('');
                      setUserPassword('');
                    }}
                    className="bg-white/5 hover:bg-white/10 text-slate-300 font-bold text-xs px-4 py-2.5 rounded-xl transition-all cursor-pointer"
                  >
                    Cancelar
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* User List Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {userList.map((user) => {
              const isSelf = user.email.toLowerCase() === currentUser.email.toLowerCase();
              return (
                <div 
                  key={user.email} 
                  className={`bg-[#16191F] border rounded-3xl p-5 flex gap-4 shadow-sm items-center justify-between ${
                    isSelf ? 'border-amber-500/30 bg-amber-500/[0.02]' : 'border-white/5'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-2xl ${
                      user.role === 'admin' ? 'bg-amber-500/10 text-amber-400' : 'bg-red-500/10 text-red-400'
                    }`}>
                      {user.role === 'admin' ? <ShieldCheck className="w-6 h-6" /> : <User className="w-6 h-6" />}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="font-display font-extrabold text-white text-base">
                          {user.fullName}
                        </h4>
                        {isSelf && (
                          <span className="bg-amber-500/20 text-amber-400 text-[9px] font-bold px-2 py-0.5 rounded-full border border-amber-500/30">
                            Tú
                          </span>
                        )}
                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${
                          user.role === 'admin' 
                            ? 'bg-amber-500/5 text-amber-500 border-amber-500/10' 
                            : 'bg-red-500/5 text-red-500 border-red-500/10'
                        }`}>
                          {user.role === 'admin' ? 'Admi' : 'Hincha'}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1">{user.email}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleEditUser(user)}
                      className="text-blue-400 hover:text-blue-300 font-bold text-xs p-2 rounded-xl bg-[#1F232B] hover:bg-blue-900/20 border border-blue-500/20 transition-all cursor-pointer"
                      title="Editar Cuenta"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    {!isSelf && (
                      <button
                        onClick={() => handleDeleteUser(user.email)}
                        className="text-red-400 hover:text-red-300 font-bold text-xs p-2 rounded-xl bg-[#1F232B] hover:bg-red-900/20 border border-red-500/20 transition-all cursor-pointer"
                        title="Eliminar Cuenta"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      )}

      {/* --- SUB-VIEW 5: NOTES MANAGEMENT (NOTAS) --- */}
      {adminTab === 'notes' && (
        <div id="admin-notes-section" className="space-y-6">
          
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-display font-bold text-white">
              Cartelera de Notas y Comunicados del Club
            </h3>
            {!showNoteForm && (
              <button
                type="button"
                onClick={() => {
                  setEditingNoteId(null);
                  setNoteTitle('');
                  setNoteContent('');
                  setNoteDate(new Date().toISOString().split('T')[0]);
                  setShowNoteForm(true);
                }}
                className="bg-red-600 hover:bg-red-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer shadow-md"
              >
                <Plus className="w-4 h-4" />
                Nueva Nota / Anuncio
              </button>
            )}
          </div>

          {/* Form container - toggled */}
          {showNoteForm && (
            <div id="note-form-top" className="bg-[#16191F] border border-white/5 rounded-3xl p-6 shadow-inner max-w-2xl">
              <div className="flex justify-between items-center mb-6">
                <h4 className="text-lg font-display font-bold text-white">
                  {editingNoteId ? '✏️ Editar Nota / Comunicado' : '➕ Publicar Nueva Nota / Comunicado'}
                </h4>
                <button
                  type="button"
                  onClick={() => setShowNoteForm(false)}
                  className="bg-white/5 hover:bg-white/10 text-slate-300 p-1.5 rounded-full transition-all focus:outline-none cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSaveNote} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Título de la Nota</label>
                    <input
                      type="text"
                      required
                      value={noteTitle}
                      onChange={(e) => setNoteTitle(e.target.value)}
                      className="w-full rounded-xl border border-white/5 px-3.5 py-2 text-sm bg-[#1F232B] text-white focus:border-red-500 outline-none transition-all"
                      placeholder="Ej. Se reanudan los entrenamientos nocturnos"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Fecha</label>
                    <input
                      type="date"
                      required
                      value={noteDate}
                      onChange={(e) => setNoteDate(e.target.value)}
                      className="w-full rounded-xl border border-white/5 px-3.5 py-2 text-sm bg-[#1F232B] text-white focus:border-red-500 outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Contenido de la Nota</label>
                  <textarea
                    required
                    rows={5}
                    value={noteContent}
                    onChange={(e) => setNoteContent(e.target.value)}
                    className="w-full rounded-xl border border-white/5 px-3.5 py-2 text-sm bg-[#1F232B] text-white focus:border-red-500 outline-none transition-all resize-none"
                    placeholder="Escribí los detalles, comunicados oficiales, horarios de partidos o novedades para que los hinchas puedan verlo..."
                  ></textarea>
                </div>

                <div className="flex gap-3 pt-3">
                  <button
                    type="submit"
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl flex items-center gap-1.5 cursor-pointer shadow-md"
                  >
                    <Check className="w-4 h-4" />
                    {editingNoteId ? 'Actualizar Nota' : 'Publicar Nota'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowNoteForm(false);
                      setEditingNoteId(null);
                      setNoteTitle('');
                      setNoteContent('');
                    }}
                    className="bg-white/5 hover:bg-white/10 text-slate-300 font-bold text-xs px-4 py-2.5 rounded-xl transition-all cursor-pointer"
                  >
                    Cancelar
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* List of notes */}
          <div className="bg-[#16191F] border border-white/5 rounded-3xl overflow-hidden shadow-lg">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-950/40 border-b border-white/5 text-slate-400 font-extrabold text-xs uppercase tracking-wider">
                    <th className="py-4 px-6">Título y Detalles</th>
                    <th className="py-4 px-6">Fecha</th>
                    <th className="py-4 px-6 text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {notes.map((note) => (
                    <tr key={note.id} className="hover:bg-[#1f232b]/50 transition-colors">
                      <td className="py-4 px-6 max-w-md">
                        <div className="flex items-start gap-2.5">
                          <Pin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                          <div>
                            <p className="font-extrabold text-white text-base">{note.title}</p>
                            <p className="text-xs text-slate-300 mt-1 line-clamp-2 leading-relaxed">{note.content}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-xs text-slate-400 font-mono">
                        {note.date ? new Date(note.date).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }) : '-'}
                      </td>
                      <td className="py-4 px-6 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => handleEditNote(note)}
                            className="bg-[#1F232B] hover:bg-blue-900/40 border border-blue-500/30 text-blue-400 p-2 rounded-xl transition-all cursor-pointer"
                            title="Editar Nota"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteNote(note.id)}
                            className="bg-[#1F232B] hover:bg-red-900/40 border border-red-500/30 text-red-400 p-2 rounded-xl transition-all cursor-pointer"
                            title="Eliminar Nota"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {notes.length === 0 && (
                    <tr>
                      <td colSpan={3} className="py-8 text-center text-slate-500">
                        No hay comunicados ni notas publicadas. ¡Publicá el primero!
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
