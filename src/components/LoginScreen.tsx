import React, { useState, useEffect } from 'react';
import { 
  Eye, 
  EyeOff, 
  AlertCircle, 
  Sun, 
  Moon,
  Mail,
  Lock,
  Phone,
  CheckCircle2,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { User } from '../types';

interface LoginScreenProps {
  onLoginSuccess: (user: User) => void;
  isDark: boolean;
  toggleTheme: () => void;
}

export const PRESET_USERS: User[] = [
  {
    id: 'usr-laura',
    name: 'Laura Méndez',
    email: 'laura.mendez@agrotelia.com',
    role: 'Gerencia General',
    avatar: 'LM',
    scope: 'all',
    description: 'Acceso total · Supervisión de todas las cadenas (Navega a Antesala)'
  },
  {
    id: 'usr-gerencia',
    name: 'Gerencia General',
    email: 'gerencia@traza.co',
    role: 'Gerencia General',
    avatar: 'GG',
    scope: 'all',
    description: 'Credencial corporativa oficial TRAZA'
  },
  {
    id: 'usr-maria',
    name: 'María Rojas',
    email: 'maria.rojas@agrotelia.com',
    role: 'Gerencia de Cadena Cacao',
    avatar: 'MR',
    scope: 'cacao',
    description: 'Especialista de cadena · Acceso directo a Cacao'
  },
  {
    id: 'usr-andres',
    name: 'Andrés Pineda',
    email: 'andres.pineda@agrotelia.com',
    role: 'Analista de Datos',
    avatar: 'AP',
    scope: 'all',
    description: 'Analítica de datos y reportes'
  }
];

export const LoginScreen: React.FC<LoginScreenProps> = ({
  onLoginSuccess,
  isDark,
  toggleTheme
}) => {
  // Form fields
  const [email, setEmail] = useState('gerencia@traza.co');
  const [password, setPassword] = useState('traza2026');
  const [showPassword, setShowPassword] = useState(false);

  // Error and lockout states
  const [authError, setAuthError] = useState<string | null>(null);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [isLockedOut, setIsLockedOut] = useState(false);
  const [lockoutSecondsLeft, setLockoutSecondsLeft] = useState(15 * 60);
  const [unlockTimeStr, setUnlockTimeStr] = useState('');

  // Recovery views: 'login' | 'recovery_input' | 'recovery_sent'
  const [viewState, setViewState] = useState<'login' | 'recovery_input' | 'recovery_sent'>('login');
  const [recoveryEmail, setRecoveryEmail] = useState('');

  // Live timer for 15-minute lockout
  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    if (isLockedOut && lockoutSecondsLeft > 0) {
      timer = setInterval(() => {
        setLockoutSecondsLeft(prev => {
          if (prev <= 1) {
            setIsLockedOut(false);
            setFailedAttempts(0);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isLockedOut, lockoutSecondsLeft]);

  // Format seconds to MM:SS
  const formatTime = (secs: number) => {
    const minutes = Math.floor(secs / 60);
    const seconds = secs % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  // Calculate unlock time string
  const calculateUnlockTime = () => {
    const now = new Date();
    now.setMinutes(now.getMinutes() + 15);
    let hours = now.getHours();
    const ampm = hours >= 12 ? 'p. m.' : 'a. m.';
    hours = hours % 12 || 12;
    const minutes = now.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes} ${ampm}`;
  };

  // Submit Login
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLockedOut) return;

    const normalizedEmail = email.trim().toLowerCase();
    
    // Valid credentials: gerencia@traza.co (traza2026), laura.mendez@agrotelia.com, etc.
    const matchedUser = PRESET_USERS.find(u => u.email.toLowerCase() === normalizedEmail);
    const isValidPassword = password === 'traza2026' || password === 'agrotelia2026' || (matchedUser && password.length >= 4);

    if (matchedUser && isValidPassword) {
      setAuthError(null);
      setFailedAttempts(0);
      onLoginSuccess(matchedUser);
    } else {
      const newAttempts = failedAttempts + 1;
      setFailedAttempts(newAttempts);

      if (newAttempts >= 5) {
        setIsLockedOut(true);
        setLockoutSecondsLeft(15 * 60);
        setUnlockTimeStr(calculateUnlockTime());
        setAuthError(null);
      } else {
        const remaining = 5 - newAttempts;
        // Exact message from Figma Error-2.1
        setAuthError(`Te quedan ${remaining} intento${remaining === 1 ? '' : 's'} antes de que la cuenta se bloquee por 15 minutos.`);
      }
    }
  };

  // Quick preset selection
  const handleQuickSelect = (user: User) => {
    setEmail(user.email);
    setPassword(user.email.includes('traza.co') ? 'traza2026' : 'agrotelia2026');
    setAuthError(null);
  };

  // Simulate 5 failures
  const handleSimulateLockout = () => {
    setFailedAttempts(5);
    setIsLockedOut(true);
    setLockoutSecondsLeft(15 * 60);
    setUnlockTimeStr(calculateUnlockTime());
    setAuthError(null);
  };

  // Reset lockout
  const handleResetLockout = () => {
    setIsLockedOut(false);
    setFailedAttempts(0);
    setLockoutSecondsLeft(15 * 60);
    setAuthError(null);
  };

  return (
    <div className="min-h-screen w-full bg-[#FAF9F5] dark:bg-[#121413] text-neutral-900 dark:text-neutral-100 flex flex-col justify-between transition-colors duration-200">
      
      {/* TOP HEADER: MODO CLARO / OSCURO */}
      <header className="w-full px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider">
            Plataforma Enterprise Agrotelia
          </span>
        </div>

        {/* SELECTOR MODO CLARO / OSCURO (FIGMA: Mode 4127:4207) */}
        <div className="flex items-center bg-[#EDEBE4] dark:bg-[#202422] p-1 rounded-full border border-neutral-200 dark:border-neutral-700">
          <button
            onClick={() => isDark && toggleTheme()}
            className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all ${
              !isDark
                ? 'bg-white text-neutral-900 shadow-sm'
                : 'text-neutral-500 hover:text-neutral-300'
            }`}
            title="Modo Claro"
          >
            <Sun className="w-3.5 h-3.5 text-amber-500" />
            <span className="hidden sm:inline">Claro</span>
          </button>

          <button
            onClick={() => !isDark && toggleTheme()}
            className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all ${
              isDark
                ? 'bg-[#181b19] text-white shadow-sm'
                : 'text-neutral-500 hover:text-neutral-700'
            }`}
            title="Modo Oscuro"
          >
            <Moon className="w-3.5 h-3.5 text-sky-400" />
            <span className="hidden sm:inline">Oscuro</span>
          </button>
        </div>
      </header>

      {/* MAIN CONTAINER: 2 COLUMNAS (FIGMA: Login-1.0) */}
      <div className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-16 py-4 flex items-center justify-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          
          {/* ========================================================================= */}
          {/* COLUMNA IZQUIERDA: FOTO DEL TRACTOR AL ATARDECER (FIGMA: Rectangle 69) */}
          {/* ========================================================================= */}
          <div className="hidden lg:flex lg:col-span-6 justify-center items-center">
            <div className="relative w-full max-w-[580px] aspect-square rounded-[80px] xl:rounded-[96px] overflow-hidden shadow-2xl border border-neutral-200/60 dark:border-neutral-800 bg-[#E8E6DD] dark:bg-neutral-800">
              <img
                src="/login-tractor.png"
                alt="TRAZA Maquinaria Agrícola en el Campo"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-white/20 backdrop-blur-md uppercase tracking-wider">
                  Agro Precision Tech
                </span>
                <p className="text-sm font-semibold mt-2 drop-shadow-sm text-neutral-100">
                  Monitoreo de cosechas, centros de beneficio y trazabilidad EUDR 2026.
                </p>
              </div>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* COLUMNA DERECHA: LOGO, TÍTULO Y TARJETA DE ACCESO (FIGMA: Frame 11) */}
          {/* ========================================================================= */}
          <div className="lg:col-span-6 w-full max-w-[580px] mx-auto flex flex-col justify-center">
            
            {/* CABECERA CON LOGO TRAZA */}
            <div className="mb-6">
              <div className="mb-4">
                <img
                  src={isDark ? "/Logo/svg/Traza logo white.svg" : "/Logo/svg/Traza logo green.svg"}
                  alt="TRAZA"
                  className="h-10 sm:h-12 w-auto object-contain"
                />
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 dark:text-white tracking-tight">
                Accede a tu panel operativo
              </h1>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 mt-1.5 font-medium">
                Trazabilidad de cadenas productivas en un solo lugar.
              </p>
            </div>

            {/* TARJETA GRIS CLARO PRINCIPAL (FIGMA: Container 4091:2268) */}
            <div className="bg-[#F4F3ED] dark:bg-[#1A1E1C] rounded-2xl sm:rounded-3xl border border-[#E4E2D8] dark:border-neutral-800 p-6 sm:p-8 shadow-sm">
              
              {/* VISTA 1: BLOQUEO POR 5 INTENTOS FALLIDOS (FIGMA: Bloqueo-3.3) */}
              {isLockedOut ? (
                <div className="space-y-5 animate-fadeIn">
                  
                  {/* ALERTA ÁMBAR FIGMA (4172:4819) */}
                  <div className="p-4 rounded-2xl bg-[#FFF6E5] dark:bg-[#2C210E] border border-[#F5C26B] dark:border-[#8E641B] text-[#7A4B00] dark:text-[#FFD382]">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-[#E68A00] dark:text-[#FFA928] shrink-0 mt-0.5" />
                      <div>
                        <h3 className="text-sm font-bold text-[#663C00] dark:text-[#FFE3A8]">
                          Acceso bloqueado
                        </h3>
                        <p className="text-xs mt-1 leading-relaxed">
                          Registramos 5 intentos fallidos seguidos. Por seguridad, el acceso está bloqueado durante 15 minutos.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* RECUADRO OSCURO CON TEMPORIZADOR EN VIVO (FIGMA 4172:4822) */}
                  <div className="bg-[#2B302C] text-white p-5 rounded-2xl flex flex-col items-center justify-center text-center shadow-inner">
                    <p className="text-xs text-neutral-300 font-medium">
                      Podrás intentar de nuevo en
                    </p>
                    <p className="text-3xl sm:text-4xl font-mono font-black text-[#B0E54D] tracking-wider my-2">
                      {formatTime(lockoutSecondsLeft)}
                    </p>
                    <p className="text-[11px] text-neutral-400">
                      Desbloqueo automático: {unlockTimeStr || 'en 15 minutos'}
                    </p>
                  </div>

                  {/* MESA DE AYUDA TI (FIGMA 4172:4828) */}
                  <div className="pt-2 text-xs text-neutral-700 dark:text-neutral-300 space-y-1.5 border-t border-neutral-200 dark:border-neutral-800">
                    <p className="font-bold text-neutral-900 dark:text-white">
                      ¿Necesitas acceso urgente?
                    </p>
                    <p className="text-neutral-500 dark:text-neutral-400">
                      Contacta a Mesa de Ayuda TI:
                    </p>
                    <div className="mt-2 space-y-1 font-medium">
                      <div className="flex items-center gap-2 text-neutral-800 dark:text-neutral-200">
                        <Mail className="w-3.5 h-3.5 text-neutral-400" />
                        <span className="font-mono text-xs">soporte@traza.co</span>
                      </div>
                      <div className="flex items-center gap-2 text-neutral-800 dark:text-neutral-200">
                        <Phone className="w-3.5 h-3.5 text-neutral-400" />
                        <span>+58 212 555 0100 · ext. 210</span>
                      </div>
                      <p className="text-[11px] text-neutral-400 pt-0.5">
                        Lunes a viernes, 7:00 a. m. – 6:00 p. m.
                      </p>
                    </div>
                  </div>

                  {/* BOTÓN INFERIOR FIGMA (4172:4840) */}
                  <button
                    type="button"
                    onClick={handleResetLockout}
                    className="w-full py-3 px-4 rounded-xl border border-neutral-300 dark:border-neutral-700 hover:bg-white dark:hover:bg-neutral-800 text-neutral-800 dark:text-neutral-200 font-bold text-xs transition-colors shadow-xs"
                  >
                    Iniciar sesión con otra cuenta
                  </button>

                </div>
              ) : viewState === 'recovery_input' ? (
                
                /* VISTA 2: RECUPERAR ACCESO (FIGMA: Recovery-4.1) */
                <form
                  onSubmit={e => {
                    e.preventDefault();
                    if (recoveryEmail.trim()) {
                      setViewState('recovery_sent');
                    }
                  }}
                  className="space-y-4 animate-fadeIn"
                >
                  <div>
                    <h2 className="text-xl font-bold text-neutral-900 dark:text-white">
                      Recuperar Acceso
                    </h2>
                    <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1 leading-relaxed">
                      Ingresa tu correo corporativo. Te enviaremos las instrucciones para crear una nueva contraseña.
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-neutral-700 dark:text-neutral-300">
                      Correo corporativo:
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="email"
                        required
                        value={recoveryEmail}
                        onChange={e => setRecoveryEmail(e.target.value)}
                        placeholder="nombre@empresa.com"
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-xs sm:text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#7BAE28]"
                      />
                    </div>
                  </div>

                  <div className="pt-2 space-y-2">
                    <button
                      type="submit"
                      className="w-full py-3 px-4 rounded-xl bg-[#8BC34A] hover:bg-[#7CB342] text-neutral-950 font-extrabold text-sm shadow-md transition-all"
                    >
                      Enviar enlace
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewState('login')}
                      className="w-full py-2.5 px-4 rounded-xl text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white text-xs font-bold transition-colors"
                    >
                      Volver al inicio
                    </button>
                  </div>
                </form>

              ) : viewState === 'recovery_sent' ? (

                /* VISTA 3: INSTRUCCIONES ENVIADAS (FIGMA: Recovery-4.3) */
                <div className="space-y-4 text-left animate-fadeIn">
                  <div>
                    <h2 className="text-xl font-bold text-neutral-900 dark:text-white">
                      Instrucciones enviadas
                    </h2>
                    <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
                      Verificación segura de cuenta corporativa TRAZA
                    </p>
                  </div>

                  {/* BANNER FIGMA (I4195:7237) */}
                  <div className="p-4 rounded-2xl bg-[#E8F5E9] dark:bg-[#122A16] border border-[#A5D6A7] dark:border-[#2E7D32] text-[#1B5E20] dark:text-[#A5D6A7]">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#2E7D32] dark:text-[#66BB6A] shrink-0 mt-0.5" />
                      <div>
                        <h3 className="text-xs font-bold text-[#1B5E20] dark:text-[#C8E6C9]">
                          Enlace de restablecimiento enviado
                        </h3>
                        <p className="text-xs mt-1 leading-relaxed">
                          Si el correo ingresado coincide con una cuenta activa, recibirás un enlace válido por 30 minutos. Revisa tu bandeja de entrada o la carpeta spam.
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-relaxed italic">
                    Por razones de seguridad, no revelamos la existencia o inactividad de las cuentas registradas.
                  </p>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setViewState('login')}
                      className="w-full py-3 px-4 rounded-xl bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 font-bold text-xs shadow-md transition-all"
                    >
                      Volver al inicio
                    </button>
                  </div>
                </div>

              ) : (

                /* VISTA NORMAL: FORMULARIO DE ACCESO (FIGMA: Login-1.0 / Error-2.1) */
                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  {/* CASO 1: BANNER ROJO DE ERROR DE AUTENTICACIÓN (FIGMA: Error-2.1) */}
                  {authError && (
                    <div className="p-3.5 rounded-2xl bg-[#FDE8E8] dark:bg-[#341818] border border-[#F8B4B4] dark:border-[#8E2020] text-[#9B1C1C] dark:text-[#F8B4B4] flex items-start gap-2.5 text-xs animate-fadeIn">
                      <AlertCircle className="w-4 h-4 text-[#E02424] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-[#9B1C1C] dark:text-[#FCA5A5]">
                          Error de autenticación
                        </p>
                        <p className="text-[11px] mt-0.5 leading-relaxed">
                          {authError}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* CAMPO CORREO CORPORATIVO: */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-neutral-700 dark:text-neutral-300">
                      Correo corporativo:
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="gerencia@traza.co"
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-xs sm:text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#8BC34A]"
                      />
                    </div>
                  </div>

                  {/* CAMPO CONTRASEÑA */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-neutral-700 dark:text-neutral-300">
                      Contraseña
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        placeholder="••••••••••"
                        className="w-full pl-9 pr-10 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-xs sm:text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#8BC34A] font-mono"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200"
                        title={showPassword ? "Ocultar contraseña" : "Ver contraseña"}
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* BOTÓN VERDE LIMA "INICIAR SESIÓN" (FIGMA Button/Primary/xl) */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-3.5 px-4 rounded-xl bg-[#8BC34A] hover:bg-[#7CB342] active:bg-[#689F38] text-neutral-950 font-black text-sm shadow-md transition-all transform active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Iniciar sesión</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* ENLACE ¿OLVIDASTE TU CONTRASEÑA? (FIGMA Button/Ghost/md) */}
                  <div className="text-center pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setRecoveryEmail(email);
                        setViewState('recovery_input');
                      }}
                      className="text-xs font-bold text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
                    >
                      ¿Olvidaste tu contraseña?
                    </button>
                  </div>

                </form>
              )}

              {/* BOTONES DISCRETOS DE EVALUACIÓN Y PRUEBA */}
              <div className="mt-6 pt-4 border-t border-neutral-200/80 dark:border-neutral-800/80">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-[#7BAE28]" />
                    Acceso de prueba rápido:
                  </span>
                  <button
                    type="button"
                    onClick={handleSimulateLockout}
                    className="text-[10px] font-bold text-rose-600 dark:text-rose-400 hover:underline"
                    title="Simula 5 intentos fallidos consecutivos para ver el bloqueo"
                  >
                    Simular 5 fallos
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {PRESET_USERS.slice(0, 2).map(u => (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => handleQuickSelect(u)}
                      className="text-left p-2 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white/70 dark:bg-neutral-900/60 hover:border-[#7BAE28] transition-all text-[11px]"
                    >
                      <p className="font-bold text-neutral-800 dark:text-neutral-200 truncate">{u.name}</p>
                      <p className="text-[10px] text-neutral-400 truncate">{u.email}</p>
                    </button>
                  ))}
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>

      {/* FOOTER DISCRETO */}
      <footer className="w-full py-4 text-center text-xs text-neutral-400 dark:text-neutral-500">
        © 2026 TRAZA Agro Precision Tech. Todos los derechos reservados. Interfaces diseñadas bajo criterios WCAG 2.1 AA.
      </footer>

    </div>
  );
};
