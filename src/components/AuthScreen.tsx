import React, { useState } from 'react';
import { UserAccount, AppRole, ClubSettings } from '../types';
import { motion } from 'motion/react';
import { Shield, Mail, Lock, User, UserCheck, Eye, EyeOff, AlertCircle, ArrowRight } from 'lucide-react';

interface AuthScreenProps {
  settings: ClubSettings;
  onLoginSuccess: (user: { email: string; role: AppRole; fullName: string }) => void;
}

export default function AuthScreen({ settings, onLoginSuccess }: AuthScreenProps) {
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
    <div className="min-h-screen bg-[#0A0B0E] text-slate-100 flex flex-col justify-center items-center p-4 sm:p-6 lg:p-8">
      {/* Background radial highlight */}
      <div 
        className="absolute w-[500px] h-[500px] rounded-full blur-3xl opacity-15 pointer-events-none"
        style={{ 
          backgroundColor: '#DC2626',
          top: '20%',
          left: '50%',
          transform: 'translateX(-50%)'
        }}
      ></div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="w-full max-w-md bg-[#16191F] rounded-3xl border border-red-500/10 shadow-2xl p-6 sm:p-8 relative z-10 overflow-hidden"
      >
        {/* Header decoration */}
        <div 
          className="absolute top-0 left-0 right-0 h-1.5 bg-red-600"
        ></div>

        <div className="flex flex-col items-center mb-8">
          <div className="flex items-center gap-2.5 mb-5">
            <div className="w-10 h-10 rounded-xl bg-red-600 text-white flex items-center justify-center font-bold text-xl shadow-lg shadow-red-600/20 border border-red-500/20">
              ⚽
            </div>
            <span className="font-display font-black text-2xl tracking-tight text-white">
              futbol<span className="text-red-600">club</span>app
            </span>
          </div>

          <h2 className="text-lg font-display font-black text-white tracking-tight text-center">
            {isLogin ? 'Ingresar al Portal Oficial' : 'Registrar Cuenta de Correo'}
          </h2>
          <p className="text-[10px] text-red-500 font-mono mt-1 uppercase tracking-wider">
            {isLogin ? 'Accede como Administrador o Hincha' : 'Crea tu Cuenta con Rol Autorizado'}
          </p>
        </div>

        {/* Feedback Messages */}
        {error && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs flex items-start gap-2.5"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </motion.div>
        )}

        {success && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs flex items-start gap-2.5 animate-pulse"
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
                  className="w-full rounded-xl border border-white/5 pl-10 pr-4 py-2.5 text-sm bg-[#1F232B] text-white focus:border-red-500 focus:ring-0 outline-none transition-all"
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
                className="w-full rounded-xl border border-white/5 pl-10 pr-4 py-2.5 text-sm bg-[#1F232B] text-white focus:border-red-500 focus:ring-0 outline-none transition-all"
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
                className="w-full rounded-xl border border-white/5 pl-10 pr-10 py-2.5 text-sm bg-[#1F232B] text-white focus:border-red-500 focus:ring-0 outline-none transition-all"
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
                  className={`py-3 px-4 rounded-xl border text-xs font-bold transition-all flex flex-col items-center justify-center gap-1 cursor-pointer ${
                    role === 'fan'
                      ? 'border-red-500 bg-red-500/10 text-white shadow-lg'
                      : 'border-white/5 bg-[#1F232B] text-slate-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <User className="w-4 h-4" />
                  <span>Hincha / Socio</span>
                </button>
                <button
                  type="button"
                  onClick={() => setRole('admin')}
                  className={`py-3 px-4 rounded-xl border text-xs font-bold transition-all flex flex-col items-center justify-center gap-1 cursor-pointer ${
                    role === 'admin'
                      ? 'border-amber-500 bg-amber-500/10 text-white shadow-lg'
                      : 'border-white/5 bg-[#1F232B] text-slate-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Shield className="w-4 h-4" />
                  <span>Administrador</span>
                </button>
              </div>
              <p className="text-[10px] text-slate-500 mt-2 text-center">
                {role === 'admin' 
                  ? 'Como Administrador podrás configurar el club, plantel, fotos y gestionar usuarios.' 
                  : 'Como Hincha tendrás acceso a la galería, listado del plantel y estadísticas.'}
              </p>
            </div>
          )}

          <button
            type="submit"
            className="w-full text-white font-bold text-sm py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg mt-6"
            style={{ 
              backgroundColor: settings.secondaryColor || '#e11d48',
              boxShadow: `0 4px 14px 0 ${settings.secondaryColor || '#e11d48'}30`
            }}
          >
            <span>{isLogin ? 'Iniciar Sesión' : 'Registrar Cuenta'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-white/5 text-center text-xs text-slate-400">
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
        <div className="mt-5 p-3 rounded-xl bg-white/5 border border-white/5 text-[10px] text-slate-500 text-center">
          <p className="font-bold text-slate-400 mb-1">Cuentas demo disponibles:</p>
          <div className="flex justify-around">
            <span>Admin: <strong className="text-slate-300">admin@imperial.com</strong> / admin123</span>
            <span>Hincha: <strong className="text-slate-300">hincha@imperial.com</strong> / hincha123</span>
          </div>
        </div>

      </motion.div>
    </div>
  );
}
