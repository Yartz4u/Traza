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
    
    // Valid credentials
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
    setEmail('gerencia@traza.co');
    setPassword('traza2026');
  };

  const isRecovery = viewState === 'recovery_input' || viewState === 'recovery_sent';

  return (
    <div className="min-h-screen w-full bg-n-50 text-n-950 flex flex-col justify-between transition-colors duration-200">
      
      {/* TOP BAR / THEME TOGGLE */}
      <header className="w-full px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-n-400 uppercase tracking-wider">
            Plataforma Enterprise Agrotelia
          </span>
        </div>

        {/* SELECTOR MODO CLARO / OSCURO (SOLO ÍCONOS) */}
        <div className="flex items-center bg-n-50 p-1 rounded-full border border-n-200 shadow-xs">
          <button
            onClick={() => isDark && toggleTheme()}
            className={`p-1.5 rounded-full transition-all ${
              !isDark
                ? 'bg-n-100 text-amber-500 shadow-xs'
                : 'text-n-400 hover:text-n-600'
            }`}
            title="Modo Claro"
            aria-label="Modo Claro"
          >
            <Sun className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => !isDark && toggleTheme()}
            className={`p-1.5 rounded-full transition-all ${
              isDark
                ? 'bg-n-200 text-y-600 shadow-xs'
                : 'text-n-400 hover:text-n-600'
            }`}
            title="Modo Oscuro"
            aria-label="Modo Oscuro"
          >
            <Moon className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* CUERPO PRINCIPAL DIVIDIDO EN 2 COLUMNAS */}
      <div className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-16 py-4 flex items-center justify-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          
          {/* COLUMNA IZQUIERDA: FOTOGRAFÍA REAL DE ALTA RESOLUCIÓN */}
          <div className="hidden lg:flex lg:col-span-6 justify-center items-center">
            <div className="relative w-full max-w-[580px] aspect-square rounded-[80px] xl:rounded-[96px] overflow-hidden shadow-2xl border border-n-200 bg-n-100">
              <img
                src={isRecovery ? "/Recovery.jpeg" : "/Login-hero.png"}
                alt={isRecovery ? "Recuperación de credenciales" : "Operación agrícola de precisión"}
                className="w-full h-full object-cover object-center transition-all duration-300"
              />
              {/* DEGRADADO OSCURO SUTIL ÚNICAMENTE EN LA PARTE INFERIOR PARA MÁXIMA LEGIBILIDAD */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-white/20 backdrop-blur-md uppercase tracking-wider text-white inline-block">
                  {isRecovery ? "Seguridad Corporativa" : "Trazabilidad Segura"}
                </span>
                <p className="text-sm font-semibold mt-2 drop-shadow-sm text-neutral-100 leading-relaxed">
                  {isRecovery 
                    ? "Restablece tus credenciales mediante el protocolo corporativo de seguridad de Agrotelia."
                    : "Monitoreo de cosechas, acopio y exportación con cumplimiento de normativas internacionales."}
                </p>
              </div>
            </div>
          </div>

          {/* COLUMNA DERECHA: FORMULARIO Y ACCESO */}
          <div className="lg:col-span-6 w-full max-w-[580px] mx-auto flex flex-col justify-center">
            
            {/* CABECERA CON LOGO Y TÍTULOS */}
            <div className="mb-6">
              <div className="mb-4">
                <img
                  src="/Logo/svg/Traza logo green.svg"
                  alt="TRAZA"
                  className="h-10 sm:h-12 w-auto object-contain"
                />
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-n-950 tracking-tight">
                Accede a tu panel operativo
              </h1>
              <p className="text-xs sm:text-sm text-n-500 mt-1.5 font-medium">
                Trazabilidad de cadenas productivas en un solo lugar.
              </p>
            </div>

            {/* TARJETA CONTENEDORA DE ACCESO */}
            <div className="bg-n-100 rounded-3xl border border-n-200 p-6 sm:p-8 shadow-xs">
              
              {/* CASO 2: ESTADO DE BLOQUEO TEMPORAL */}
              {isLockedOut ? (
                <div className="space-y-5 animate-fadeIn">
                  
                  {/* BANNER DE ADVERTENCIA */}
                  <div className="p-4 rounded-2xl bg-w-10 border border-w-1 text-w-1">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-w-1 shrink-0 mt-0.5" />
                      <div>
                        <h3 className="text-sm font-bold text-n-950">
                          Acceso temporalmente bloqueado
                        </h3>
                        <p className="text-xs mt-1 leading-relaxed text-n-700">
                          Has alcanzado el límite de 5 intentos fallidos consecutivos. Por seguridad corporativa, el acceso está inhabilitado.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* CONTADOR DE TIEMPO DIGITAL */}
                  <div className="bg-n-50 text-n-950 p-5 rounded-2xl border border-n-200 flex flex-col items-center justify-center text-center">
                    <p className="text-xs text-n-500 font-medium">
                      Tiempo restante para el desbloqueo automático
                    </p>
                    <p className="text-3xl sm:text-4xl font-mono font-black text-y-600 tracking-wider my-2">
                      {formatTime(lockoutSecondsLeft)}
                    </p>
                    <p className="text-[11px] text-n-500">
                      Podrás intentar iniciar sesión de nuevo a las <span className="font-bold text-n-950">{unlockTimeStr || '15 minutos'}</span>
                    </p>
                  </div>

                  {/* CAJA DE CANAL DE SOPORTE */}
                  <div className="pt-2 text-xs text-n-700 space-y-1.5 border-t border-n-200">
                    <p className="font-bold text-n-950">
                      ¿Necesitas acceso urgente?
                    </p>
                    <p className="text-n-500">
                      Contacta al administrador del sistema o al equipo de TI:
                    </p>
                    <div className="space-y-1 pt-1">
                      <div className="flex items-center gap-2 text-n-900 font-medium">
                        <Mail className="w-3.5 h-3.5 text-n-400" />
                        <span className="font-mono text-xs">soporte@traza.co</span>
                      </div>
                      <div className="flex items-center gap-2 text-n-900 font-medium">
                        <Phone className="w-3.5 h-3.5 text-n-400" />
                        <span>+58 212 555 0100 · ext. 210</span>
                      </div>
                      <p className="text-[11px] text-n-400 pt-0.5">
                        Lunes a viernes, 7:00 a. m. – 6:00 p. m.
                      </p>
                    </div>
                  </div>

                  {/* BOTÓN RESTABLECER BLOQUEO */}
                  <button
                    type="button"
                    onClick={handleResetLockout}
                    className="w-full py-3 px-4 rounded-xl border border-n-200 hover:bg-n-200/50 text-n-950 font-bold text-xs transition-colors shadow-xs"
                  >
                    Iniciar sesión con otra cuenta
                  </button>

                </div>
              ) : viewState === 'recovery_input' ? (
                
                /* VISTA 2: RECUPERAR ACCESO */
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
                    <h2 className="text-xl font-bold text-n-950">
                      Recuperar Acceso
                    </h2>
                    <p className="text-xs text-n-500 mt-1 leading-relaxed">
                      Ingresa tu correo corporativo. Te enviaremos las instrucciones para crear una nueva contraseña.
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-n-700">
                      Correo corporativo:
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-n-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="email"
                        required
                        value={recoveryEmail}
                        onChange={e => setRecoveryEmail(e.target.value)}
                        placeholder="nombre@empresa.com"
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-n-200 bg-n-50 text-xs sm:text-sm text-n-950 placeholder:text-n-400 focus:outline-none focus:ring-1 focus:ring-y-600 focus:border-y-600 font-medium"
                      />
                    </div>
                  </div>

                  <div className="pt-2 space-y-2">
                    <button
                      type="submit"
                      className="w-full py-3 px-4 rounded-xl bg-y-400 hover:bg-y-500 text-n-950 font-bold text-sm shadow-xs transition-all cursor-pointer"
                    >
                      Enviar enlace
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewState('login')}
                      className="w-full py-2.5 px-4 rounded-xl text-n-500 hover:text-n-950 text-xs font-bold transition-colors cursor-pointer"
                    >
                      Volver al inicio
                    </button>
                  </div>
                </form>

              ) : viewState === 'recovery_sent' ? (

                /* VISTA 3: INSTRUCCIONES ENVIADAS */
                <div className="space-y-4 text-left animate-fadeIn">
                  <div>
                    <h2 className="text-xl font-bold text-n-950">
                      Instrucciones enviadas
                    </h2>
                    <p className="text-xs text-n-500 mt-1">
                      Verificación segura de cuenta corporativa TRAZA
                    </p>
                  </div>

                  {/* BANNER VERDE */}
                  <div className="p-4 rounded-2xl bg-s-10 border border-s-1 text-s-1">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-s-1 shrink-0 mt-0.5" />
                      <div>
                        <h3 className="text-xs font-bold text-n-950">
                          Enlace de restablecimiento enviado
                        </h3>
                        <p className="text-xs mt-1 leading-relaxed text-n-700">
                          Si el correo ingresado coincide con una cuenta activa, recibirás un enlace válido por 30 minutos. Revisa tu bandeja de entrada o la carpeta spam.
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="text-[11px] text-n-500 leading-relaxed italic">
                    Por razones de seguridad, no revelamos la existencia o inactividad de las cuentas registradas.
                  </p>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setViewState('login')}
                      className="w-full py-3 px-4 rounded-xl bg-y-400 text-n-950 font-bold text-xs shadow-xs transition-all hover:bg-y-500 cursor-pointer"
                    >
                      Volver al inicio
                    </button>
                  </div>
                </div>

              ) : (

                /* VISTA NORMAL: FORMULARIO DE ACCESO */
                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  {/* CASO 1: BANNER DE ERROR DE AUTENTICACIÓN */}
                  {authError && (
                    <div className="p-3.5 rounded-2xl bg-e-10 border border-e-1 text-e-1 flex items-start gap-2.5 text-xs animate-fadeIn">
                      <AlertCircle className="w-4 h-4 text-e-1 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-n-950">
                          Error de autenticación
                        </p>
                        <p className="text-[11px] mt-0.5 leading-relaxed text-e-1">
                          {authError}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* CAMPO CORREO CORPORATIVO */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-n-700">
                      Correo corporativo:
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-n-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="nombre@empresa.com"
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-n-200 bg-n-50 text-xs sm:text-sm text-n-950 placeholder:text-n-400 focus:outline-none focus:ring-1 focus:ring-y-600 focus:border-y-600 font-medium"
                      />
                    </div>
                  </div>

                  {/* CAMPO CONTRASEÑA */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-n-700">
                      Contraseña
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-n-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        placeholder="••••••••••"
                        className="w-full pl-9 pr-10 py-2.5 rounded-xl border border-n-200 bg-n-50 text-xs sm:text-sm text-n-950 placeholder:text-n-400 focus:outline-none focus:ring-1 focus:ring-y-600 focus:border-y-600 font-mono"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-n-400 hover:text-n-800"
                        title={showPassword ? "Ocultar contraseña" : "Ver contraseña"}
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* BOTÓN VERDE LIMA "INICIAR SESIÓN" */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-3.5 px-4 rounded-xl bg-y-400 hover:bg-y-500 active:bg-y-600 text-n-950 font-bold text-sm shadow-xs transition-all transform active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Iniciar sesión</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* ENLACE ¿OLVIDASTE TU CONTRASEÑA? */}
                  <div className="text-center pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setRecoveryEmail(email);
                        setViewState('recovery_input');
                      }}
                      className="text-xs font-bold text-n-500 hover:text-n-950 transition-colors cursor-pointer"
                    >
                      ¿Olvidaste tu contraseña?
                    </button>
                  </div>

                </form>
              )}

              {/* BOTONES DISCRETOS DE EVALUACIÓN Y PRUEBA */}
              <div className="mt-6 pt-4 border-t border-n-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold text-n-400 uppercase tracking-wider flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-y-600" />
                    Acceso de prueba rápido:
                  </span>
                  <button
                    type="button"
                    onClick={handleSimulateLockout}
                    className="text-[10px] font-bold text-e-1 hover:underline cursor-pointer"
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
                      className="text-left p-2 rounded-xl border border-n-200 bg-n-50/70 hover:border-y-600 transition-all text-[11px] cursor-pointer"
                    >
                      <p className="font-bold text-n-900 truncate">{u.name}</p>
                      <p className="text-[10px] text-n-400 truncate">{u.email}</p>
                    </button>
                  ))}
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>

      {/* FOOTER DISCRETO */}
      <footer className="w-full py-4 text-center text-xs text-n-400">
        © 2026 TRAZA Agro Precision Tech. Todos los derechos reservados. Interfaces diseñadas bajo criterios WCAG 2.1 AA.
      </footer>

    </div>
  );
};
