import React, { useState } from 'react';
import { UserAccount, AppRole, ClubSettings, RegisteredClub } from '../types';
import { motion } from 'motion/react';
import { Shield, Mail, Lock, User, UserCheck, Eye, EyeOff, AlertCircle, ArrowRight } from 'lucide-react';

interface AuthScreenProps {
  settings: ClubSettings;
  onLoginSuccess: (user: { email: string; role: AppRole; fullName: string }) => void;
  clubs?: RegisteredClub[];
  activeClubId?: string;
  onSelectClub?: (clubId: string) => void;
}

export default function AuthScreen({ 
  settings, 
  onLoginSuccess,
  clubs = [],
  activeClubId = '',
  onSelectClub
}: AuthScreenProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState<AppRole>('fan');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Get users from localStorage or initialize defaults
  const getUsers = (): UserAccount[] => {
    const saved = localStorage.getItem('football_users');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    // Default mock users so the platform is ready to use
    const defaultUsers: UserAccount[] = [
      {
        email: 'admin@imperial.com',
        fullName: 'Admin Imperial',
        passwordHash: 'admin123',
        role: 'admin'
      },
      {
        email: 'hincha@imperial.com',
        fullName: 'Juan Otero',
        passwordHash: 'hincha123',
        role: 'fan'
      }
    ];
    localStorage.setItem('football_users', JSON.stringify(defaultUsers));
    return defaultUsers;
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!email.trim() || !password.trim()) {
      setError('Por favor, completa todos los campos obligatorios.');
      return;
    }

    const currentUsers = getUsers();

    if (isLogin) {
      // Find user
      const user = currentUsers.find(
        (u) => u.email.toLowerCase() === email.toLowerCase().trim() && u.passwordHash === password
      );

      if (user) {
        setSuccess(`¡Bienvenido de vuelta, ${user.fullName}!`);
        setTimeout(() => {
          onLoginSuccess({
            email: user.email,
            role: user.role,
            fullName: user.fullName
          });
        }, 1000);
      } else {
        setError('Credenciales inválidas. Verifica tu correo y contraseña.');
      }
    } else {
      // Register
      if (!fullName.trim()) {
        setError('El nombre completo es obligatorio.');
        return;
      }

      const emailExists = currentUsers.some(
        (u) => u.email.toLowerCase() === email.toLowerCase().trim()
      );

      if (emailExists) {
        setError('Este correo electrónico ya se encuentra registrado.');
        return;
      }

      const newUser: UserAccount = {
        email: email.toLowerCase().trim(),
        fullName: fullName.trim(),
        passwordHash: password,
        role: role
      };

      const updatedUsers = [...currentUsers, newUser];
      localStorage.setItem('football_users', JSON.stringify(updatedUsers));

      setSuccess('¡Registro completado con éxito! Iniciando sesión...');
      setTimeout(() => {
        onLoginSuccess({
          email: newUser.email,
          role: newUser.role,
          fullName: newUser.fullName
        });
      }, 1200);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0B0E] text-slate-100 flex flex-col justify-center items-center p-4 sm:p-6 lg:p-8 relative">
      {/* Background radial highlight */}
      <div 
        className="absolute w-[500px] h-[500px] rounded-full blur-3xl opacity-15 pointer-events-none animate-pulse"
        style={{ 
          backgroundColor: settings.secondaryColor || '#DC2626',
          top: '20%',
          left: '50%',
          transform: 'translateX(-50%)',
          animationDuration: '8s'
        }}
      ></div>

      <div className="w-full max-w-5xl flex flex-col lg:flex-row items-stretch justify-center gap-8 relative z-10">
        
        {/* Left Column: Login/Registration Box */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="w-full max-w-md bg-[#16191F] rounded-3xl border shadow-2xl p-6 sm:p-8 relative overflow-hidden flex flex-col justify-between"
          style={{ borderColor: `${settings.secondaryColor || '#DC2626'}20` }}
        >
          {/* Header decoration */}
          <div 
            className="absolute top-0 left-0 right-0 h-1.5"
            style={{ backgroundColor: settings.secondaryColor || '#DC2626' }}
          ></div>

          <div>
            <div className="flex flex-col items-center mb-6">
              <div className="flex items-center gap-2.5 mb-4">
                {settings.badgeUrl ? (
                  <img 
                    src={settings.badgeUrl} 
                    alt={settings.name} 
                    className="w-10 h-10 rounded-full object-cover border border-white/10"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                ) : (
                  <div className="w-10 h-10 rounded-xl bg-red-600 text-white flex items-center justify-center font-bold text-xl shadow-lg shadow-red-600/20 border border-red-500/20">
                    ⚽
                  </div>
                )}
                <span className="font-display font-black text-2xl tracking-tight text-white">
                  futbol<span style={{ color: settings.secondaryColor || '#ef4444' }}>club</span>app
                </span>
              </div>

              <h2 className="text-lg font-display font-black text-white tracking-tight text-center">
                {isLogin ? 'Ingresar al Portal Oficial' : 'Registrar Cuenta de Correo'}
              </h2>
              <p className="text-[10px] font-mono mt-1 uppercase tracking-wider" style={{ color: settings.secondaryColor || '#ef4444' }}>
                {isLogin ? `Accede a ${settings.shortName}` : 'Crea tu Cuenta con Rol Autorizado'}
              </p>
            </div>

            {/* Feedback Messages */}
            {error && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mb-5 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs flex items-start gap-2.5"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </motion.div>
            )}

            {success && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mb-5 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs flex items-start gap-2.5 animate-pulse"
              >
                <UserCheck className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{success}</span>
              </motion.div>
            )}

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              
              {!isLogin && (
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1 tracking-wider">Nombre Completo</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                      <User className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full rounded-xl border border-white/5 pl-10 pr-4 py-2.5 text-xs bg-[#1F232B] text-white focus:border-red-500 focus:ring-0 outline-none transition-all"
                      placeholder="Ej. Juan Pérez"
                      required={!isLogin}
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1 tracking-wider">Correo Electrónico</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-white/5 pl-10 pr-4 py-2.5 text-xs bg-[#1F232B] text-white focus:border-red-500 focus:ring-0 outline-none transition-all"
                    placeholder="socio@correo.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1 tracking-wider">Contraseña</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-xl border border-white/5 pl-10 pr-10 py-2.5 text-xs bg-[#1F232B] text-white focus:border-red-500 focus:ring-0 outline-none transition-all"
                    placeholder="••••••••"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-500 hover:text-slate-300 focus:outline-none cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {!isLogin && (
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-2 tracking-wider">Selecciona tu Rol</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setRole('fan')}
                      className={`py-2.5 px-4 rounded-xl border text-xs font-bold transition-all flex flex-col items-center justify-center gap-1 cursor-pointer ${
                        role === 'fan'
                          ? 'border-red-500 bg-red-500/10 text-white shadow-lg'
                          : 'border-white/5 bg-[#1F232B] text-slate-400 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <User className="w-3.5 h-3.5" />
                      <span>Hincha / Socio</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setRole('admin')}
                      className={`py-2.5 px-4 rounded-xl border text-xs font-bold transition-all flex flex-col items-center justify-center gap-1 cursor-pointer ${
                        role === 'admin'
                          ? 'border-amber-500 bg-amber-500/10 text-white shadow-lg'
                          : 'border-white/5 bg-[#1F232B] text-slate-400 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <Shield className="w-3.5 h-3.5" />
                      <span>Administrador</span>
                    </button>
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="w-full text-white font-bold text-sm py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg mt-4"
                style={{ 
                  backgroundColor: settings.secondaryColor || '#e11d48',
                  boxShadow: `0 4px 14px 0 ${settings.secondaryColor || '#e11d48'}30`
                }}
              >
                <span>{isLogin ? 'Iniciar Sesión' : 'Registrar Cuenta'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

          <div>
            <div className="mt-5 pt-4 border-t border-white/5 text-center text-xs text-slate-400">
              <span>{isLogin ? '¿No tienes una cuenta aún?' : '¿Ya tienes una cuenta registrada?'}</span>{' '}
              <button
                type="button"
                onClick={() => {
                  setIsLogin(!isLogin);
                  setError('');
                  setSuccess('');
                }}
                className="font-bold hover:underline cursor-pointer"
                style={{ color: settings.secondaryColor || '#e11d48' }}
              >
                {isLogin ? 'Registrate aquí' : 'Ingresa aquí'}
              </button>
            </div>

            {/* Quick Help / Access Info */}
            <div className="mt-4 p-3 rounded-2xl bg-white/5 border border-white/5 text-[10px] text-slate-500 text-center">
              <p className="font-bold text-slate-400 mb-1">Cuentas demo disponibles:</p>
              <div className="flex flex-col sm:flex-row sm:justify-around gap-1">
                <span>Admin: <strong className="text-slate-300">admin@imperial.com</strong> / admin123</span>
                <span>Hincha: <strong className="text-slate-300">hincha@imperial.com</strong> / hincha123</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Public Club Directory list */}
        {clubs && clubs.length > 0 && (
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
            className="w-full max-w-md bg-[#16191F]/90 border border-white/5 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden"
          >
            {/* Soft decorative background highlight based on active selection */}
            <div 
              className="absolute -right-20 -top-20 w-44 h-44 rounded-full blur-2xl opacity-10 pointer-events-none"
              style={{ backgroundColor: settings.secondaryColor }}
            ></div>

            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-[9px] font-mono font-bold uppercase tracking-widest bg-red-500/10 text-red-400 px-2.5 py-1 rounded-full border border-red-500/20">
                  🛡️ Directorio Deportivo Público
                </span>
              </div>
              <h3 className="text-xl font-display font-black text-white leading-tight">
                Clubes de Fútbol Registrados
              </h3>
              <p className="text-xs text-slate-400 mt-2 mb-5 leading-relaxed">
                Seleccioná cualquiera de las instituciones listadas a continuación para aplicar sus colores oficiales al portal antes de iniciar sesión.
              </p>

              <div className="space-y-3.5 max-h-[280px] overflow-y-auto pr-1">
                {clubs.map((c) => {
                  const isActive = c.id === activeClubId;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => onSelectClub && onSelectClub(c.id)}
                      className={`w-full p-3.5 rounded-2xl border transition-all duration-300 text-left flex items-center justify-between group cursor-pointer ${
                        isActive 
                          ? 'bg-red-950/20 border-red-600 shadow-md shadow-red-950/20' 
                          : 'bg-[#1F232B]/50 border-white/5 hover:border-red-500/30'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {c.badgeUrl ? (
                          <img 
                            src={c.badgeUrl} 
                            alt={c.name} 
                            className="w-10 h-10 rounded-full object-cover border border-white/10 group-hover:scale-105 transition-transform"
                            onError={(e) => {
                              (e.target as HTMLElement).style.display = 'none';
                            }}
                          />
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400">
                            🛡️
                          </div>
                        )}
                        <div>
                          <h4 className="font-extrabold text-sm text-white group-hover:text-red-500 transition-colors">
                            {c.name}
                          </h4>
                          <p className="text-[10px] text-slate-500 font-mono">
                            Fundado en {c.foundedYear} • {c.players?.length || 0} Jugadores
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center">
                        {isActive ? (
                          <span 
                            className="text-[9px] font-bold uppercase tracking-wider text-white px-2 py-0.5 rounded-full"
                            style={{ backgroundColor: settings.secondaryColor || '#ef4444' }}
                          >
                            Seleccionado
                          </span>
                        ) : (
                          <span className="text-[10px] text-slate-400 group-hover:text-white transition-colors font-semibold">
                            Ver Club
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-white/5 text-[10px] text-slate-500 leading-relaxed bg-white/5 p-3.5 rounded-2xl border border-white/5 relative z-10">
              ⚽ <strong>Portal Integrado:</strong> Podés registrar nuevos clubes e identidades deportivas registrando una cuenta de <strong>Administrador</strong> o ingresando como <strong>Hincha / Socio</strong> para ver el plantel, galería de fotos y notas oficiales de cada club.
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
