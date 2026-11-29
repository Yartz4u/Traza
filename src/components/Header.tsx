import React, { useState } from 'react';
import { Sun, Moon, LogOut, Menu as MenuIcon, X, Shield } from 'lucide-react';
import { User, Screen } from '../types';

interface HeaderProps {
  currentUser: User;
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
  onLogout: () => void;
  isDark: boolean;
  toggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentUser,
  currentScreen,
  onNavigate,
  onLogout,
  isDark,
  toggleTheme,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleCadenasClick = () => {
    // If Maria Rojas (scope cacao), keep in cacao
    if (currentUser.scope === 'cacao') {
      onNavigate('cacao');
    } else {
      onNavigate('antesala');
    }
  };

  const isCadenasActive = currentScreen === 'antesala' || currentScreen === 'cacao';
  const isReportesActive = currentScreen === 'reportes';

  return (
    <>
      {/* HEADER DESKTOP / TABLET / MOBILE CONTAINER */}
      <header className="sticky top-0 z-40 w-full border-b border-neutral-200 dark:border-neutral-800 bg-white/95 dark:bg-[#181b19]/95 backdrop-blur-md px-4 sm:px-6 lg:px-12 py-3 transition-colors duration-200">
        <div className="max-w-[1920px] mx-auto flex items-center justify-between gap-4">
          
          {/* LOGO ORIGINAL DE TRAZA (EXCLUSIVO DE public/Logo/) */}
          <div className="flex items-center gap-6">
            <button 
              onClick={() => onNavigate(currentUser.scope === 'cacao' ? 'cacao' : 'antesala')}
              className="flex items-center focus:outline-none focus:ring-2 focus:ring-y-green-500 rounded-lg p-1"
              title="TRAZA • Inicio"
            >
              {isDark ? (
                <img
                  src="/Logo/svg/Traza logo white.svg"
                  alt="TRAZA"
                  className="h-9 w-auto object-contain"
                  style={{ maxHeight: '36px' }}
                />
              ) : (
                <img
                  src="/Logo/svg/Traza logo green.svg"
                  alt="TRAZA"
                  className="h-9 w-auto object-contain"
                  style={{ maxHeight: '36px' }}
                />
              )}
            </button>

            {/* DIVISOR DESKTOP */}
            <div className="h-7 w-px bg-neutral-200 dark:border-neutral-800 hidden md:block" />

            {/* NAVEGACIÓN PRINCIPAL DESKTOP (Menu-Desktop) */}
            <nav className="hidden md:flex items-center gap-2">
              <button
                onClick={handleCadenasClick}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-150 ${
                  isCadenasActive
                    ? 'bg-rangitoto-50 dark:bg-rangitoto-900/50 text-rangitoto-800 dark:text-rangitoto-300 border border-rangitoto-200 dark:border-rangitoto-700 shadow-xs'
                    : 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                }`}
              >
                {currentUser.scope === 'cacao' ? 'Cadena Cacao' : 'Cadenas productivas'}
              </button>

              <button
                onClick={() => onNavigate('reportes')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-150 ${
                  isReportesActive
                    ? 'bg-rangitoto-50 dark:bg-rangitoto-900/50 text-rangitoto-800 dark:text-rangitoto-300 border border-rangitoto-200 dark:border-rangitoto-700 shadow-xs'
                    : 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                }`}
              >
                Reportes
              </button>
            </nav>
          </div>

          {/* DERECHA: THEME TOGGLE, USER PERFIL Y LOGOUT */}
          <div className="flex items-center gap-3 sm:gap-4">
            
            {/* SELECTOR MODO CLARO / OSCURO (Figma: Mode Light / Dark) */}
            <div className="flex items-center bg-neutral-100 dark:bg-neutral-800/80 p-1 rounded-xl border border-neutral-200 dark:border-neutral-700">
              <button
                onClick={() => isDark && toggleTheme()}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                  !isDark
                    ? 'bg-white text-neutral-900 shadow-xs'
                    : 'text-neutral-500 hover:text-neutral-300'
                }`}
                title="Modo Claro (Campo / Luz solar)"
              >
                <Sun className="w-3.5 h-3.5 text-amber-500" />
                <span className="hidden sm:inline">Claro</span>
              </button>

              <button
                onClick={() => !isDark && toggleTheme()}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                  isDark
                    ? 'bg-[#181b19] text-white shadow-xs'
                    : 'text-neutral-500 hover:text-neutral-700'
                }`}
                title="Modo Oscuro (Centro de monitoreo)"
              >
                <Moon className="w-3.5 h-3.5 text-sky-400" />
                <span className="hidden sm:inline">Oscuro</span>
              </button>
            </div>

            {/* PERFIL DE USUARIO ACTIVO (DESKTOP) */}
            <div className="hidden sm:flex items-center gap-3 pl-3 border-l border-neutral-200 dark:border-neutral-800">
              <div className="w-9 h-9 rounded-full bg-neutral-800 dark:bg-neutral-700 text-white flex items-center justify-center font-bold text-xs ring-2 ring-y-green-500/50">
                {currentUser.avatar}
              </div>
              <div className="text-left">
                <div className="flex items-center gap-1.5">
                  <p className="text-xs font-bold text-neutral-900 dark:text-neutral-100">
                    {currentUser.name}
                  </p>
                  <Shield className="w-3 h-3 text-y-green-600 dark:text-y-green-400" />
                </div>
                <p className="text-[11px] text-neutral-500 dark:text-neutral-400 truncate max-w-[170px]">
                  {currentUser.role}
                </p>
              </div>
            </div>

            {/* BOTÓN CERRAR SESIÓN */}
            <button
              onClick={onLogout}
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl border border-neutral-200 dark:border-neutral-700 hover:bg-rose-50 dark:hover:bg-rose-950/40 hover:border-rose-300 dark:hover:border-rose-800 text-neutral-600 dark:text-neutral-300 hover:text-rose-600 dark:hover:text-rose-400 transition-colors text-xs font-bold"
              title="Cerrar sesión segura de Agrotelia"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Cerrar sesión</span>
            </button>

            {/* BOTÓN HAMBURGUESA MOBILE */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden p-2 rounded-xl text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 border border-neutral-200 dark:border-neutral-800"
              aria-label="Abrir menú"
            >
              <MenuIcon className="w-5 h-5" />
            </button>

          </div>

        </div>
      </header>

      {/* MOBILE DRAWER MODAL */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex justify-end bg-black/60 backdrop-blur-xs transition-opacity animate-fadeIn">
          <div className="w-[320px] max-w-[85vw] h-full bg-white dark:bg-[#181b19] border-l border-neutral-200 dark:border-neutral-800 p-5 flex flex-col justify-between shadow-2xl">
            
            {/* TOP BAR DRAWER */}
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-neutral-200 dark:border-neutral-800">
                <img
                  src={isDark ? "/Logo/svg/Traza logo white.svg" : "/Logo/svg/Traza logo green.svg"}
                  alt="TRAZA"
                  className="h-7 w-auto object-contain"
                />
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-500"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* USER PROFILE INFO MOBILE */}
              <div className="flex items-center gap-3 my-5 p-3 rounded-xl bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-200 dark:border-neutral-700">
                <div className="w-10 h-10 rounded-full bg-neutral-800 dark:bg-neutral-700 text-white flex items-center justify-center font-bold text-sm ring-2 ring-y-green-500/40 shrink-0">
                  {currentUser.avatar}
                </div>
                <div>
                  <p className="text-xs font-bold text-neutral-900 dark:text-neutral-100">{currentUser.name}</p>
                  <p className="text-[11px] text-neutral-500 dark:text-neutral-400">{currentUser.role}</p>
                  <span className="inline-block mt-0.5 text-[10px] text-y-green-700 dark:text-y-green-400 font-bold bg-y-green-100 dark:bg-y-green-950/80 px-2 py-0.5 rounded">
                    Agrotelia Enterprise
                  </span>
                </div>
              </div>

              {/* NAVIGATION LINKS */}
              <div className="space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 px-1">Navegación</p>
                <button
                  onClick={() => { handleCadenasClick(); setMobileMenuOpen(false); }}
                  className={`w-full text-left px-3.5 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                    isCadenasActive
                      ? 'bg-rangitoto-50 dark:bg-rangitoto-900/50 text-rangitoto-800 dark:text-rangitoto-300 border border-rangitoto-200 dark:border-rangitoto-700'
                      : 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                  }`}
                >
                  {currentUser.scope === 'cacao' ? 'Cadena Cacao (Monitoreo)' : 'Cadenas productivas (Antesala)'}
                </button>

                <button
                  onClick={() => { onNavigate('reportes'); setMobileMenuOpen(false); }}
                  className={`w-full text-left px-3.5 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                    isReportesActive
                      ? 'bg-rangitoto-50 dark:bg-rangitoto-900/50 text-rangitoto-800 dark:text-rangitoto-300 border border-rangitoto-200 dark:border-rangitoto-700'
                      : 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                  }`}
                >
                  Generación de Reportes
                </button>
              </div>
            </div>

            {/* BOTTOM LOGOUT */}
            <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800">
              <button
                onClick={() => { onLogout(); setMobileMenuOpen(false); }}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-rose-300 dark:border-rose-800 bg-rose-50/50 dark:bg-rose-950/20 text-rose-700 dark:text-rose-300 font-bold text-xs hover:bg-rose-100 dark:hover:bg-rose-950 transition-colors"
              >
                <LogOut className="w-4 h-4 text-rose-600" />
                <span>Cerrar sesión segura</span>
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
};
