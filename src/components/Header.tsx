import React, { useState } from 'react';
import { Sun, Moon, LogOut, Menu as MenuIcon, X, Shield, LayoutGrid, FileText } from 'lucide-react';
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
      {/* HEADER CONTAINER */}
      <header className="sticky top-0 z-40 w-full border-b border-n-200 bg-n-100/95 backdrop-blur-md px-4 sm:px-6 lg:px-12 py-3 transition-colors duration-200">
        <div className="max-w-[1920px] mx-auto flex items-center justify-between gap-4">
          
          {/* LOGO TRAZA (EXCLUSIVO DE public/Logo/) */}
          <div className="flex items-center gap-6">
            <button 
              onClick={() => onNavigate(currentUser.scope === 'cacao' ? 'cacao' : 'antesala')}
              className="flex items-center focus:outline-none focus:ring-2 focus:ring-y-500 rounded-lg p-1"
              title="TRAZA • Inicio"
            >
              <img
                src="/Logo/svg/Traza logo green.svg"
                alt="TRAZA"
                className="h-8 sm:h-9 w-auto object-contain"
                style={{ maxHeight: '36px' }}
              />
            </button>

            {/* DIVISOR DESKTOP */}
            <div className="h-7 w-px bg-n-200 hidden md:block" />

            {/* NAVEGACIÓN PRINCIPAL DESKTOP */}
            <nav className="hidden md:flex items-center gap-2">
              <button
                onClick={handleCadenasClick}
                className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all duration-150 border ${
                  isCadenasActive
                    ? 'border-y-600 text-n-950 bg-n-50/50 shadow-xs'
                    : 'border-transparent text-n-500 hover:text-n-900 hover:bg-n-200/40'
                }`}
              >
                <LayoutGrid className={`w-4 h-4 ${isCadenasActive ? 'text-y-600' : 'text-n-400'}`} />
                <span>{currentUser.scope === 'cacao' ? 'Cadena Cacao' : 'Cadenas productivas'}</span>
              </button>

              <button
                onClick={() => onNavigate('reportes')}
                className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all duration-150 border ${
                  isReportesActive
                    ? 'border-y-600 text-n-950 bg-n-50/50 shadow-xs'
                    : 'border-transparent text-n-500 hover:text-n-900 hover:bg-n-200/40'
                }`}
              >
                <FileText className={`w-4 h-4 ${isReportesActive ? 'text-y-600' : 'text-n-400'}`} />
                <span>Reportes</span>
              </button>
            </nav>
          </div>

          {/* DERECHA: THEME TOGGLE, USER PERFIL Y LOGOUT */}
          <div className="flex items-center gap-3 sm:gap-4">
            
            {/* SELECTOR MODO CLARO / OSCURO */}
            <div className="flex items-center bg-n-50 p-1 rounded-xl border border-n-200">
              <button
                onClick={() => isDark && toggleTheme()}
                className={`px-2 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                  !isDark
                    ? 'bg-n-100 text-n-950 shadow-xs'
                    : 'text-n-500 hover:text-n-700'
                }`}
                title="Modo Claro"
              >
                <Sun className="w-3.5 h-3.5 text-amber-500" />
                <span className="hidden sm:inline">Claro</span>
              </button>

              <button
                onClick={() => !isDark && toggleTheme()}
                className={`px-2 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                  isDark
                    ? 'bg-n-200 text-n-950 shadow-xs'
                    : 'text-n-500 hover:text-n-700'
                }`}
                title="Modo Oscuro"
              >
                <Moon className="w-3.5 h-3.5 text-y-600" />
                <span className="hidden sm:inline">Oscuro</span>
              </button>
            </div>

            {/* PERFIL DE USUARIO */}
            <div className="hidden sm:flex items-center gap-2.5 pl-2 border-l border-n-200">
              <div 
                className="w-9 h-9 rounded-full bg-y-400 text-n-950 flex items-center justify-center font-black text-xs ring-2 ring-y-600/30 shrink-0 shadow-xs"
                title={`${currentUser.name} (${currentUser.role})`}
              >
                {currentUser.avatar}
              </div>
              
              <div className="text-left text-xs leading-tight">
                <p className="font-bold text-n-950 flex items-center gap-1">
                  <span>{currentUser.name}</span>
                  {currentUser.role.includes('Gerencia') && (
                    <Shield className="w-3 h-3 text-y-600 inline" />
                  )}
                </p>
                <p className="text-[11px] text-n-500 font-medium">{currentUser.role}</p>
              </div>
            </div>

            {/* BOTÓN CERRAR SESIÓN */}
            <button
              onClick={onLogout}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-n-200 hover:bg-n-200/50 text-n-900 transition-colors text-xs font-bold"
              title="Cerrar sesión actual"
            >
              <LogOut className="w-3.5 h-3.5 text-n-600" />
              <span className="hidden lg:inline">Cerrar sesión</span>
            </button>

            {/* HAMBURGUESA MOBILE */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden p-2 rounded-xl text-n-600 hover:bg-n-200 border border-n-200"
              aria-label="Abrir menú"
            >
              <MenuIcon className="w-5 h-5" />
            </button>

          </div>

        </div>
      </header>

      {/* MOBILE DRAWER */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex justify-end bg-n-950/70 backdrop-blur-xs transition-opacity animate-fadeIn">
          <div className="w-[320px] max-w-[85vw] h-full bg-n-100 border-l border-n-200 p-5 flex flex-col justify-between shadow-2xl">
            
            {/* TOP BAR DRAWER */}
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-n-200">
                <img
                  src="/Logo/svg/Traza logo green.svg"
                  alt="TRAZA"
                  className="h-7 w-auto object-contain"
                />
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-n-200 text-n-500"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* USER PROFILE INFO MOBILE */}
              <div className="flex items-center gap-3 my-5 p-3 rounded-xl bg-n-50 border border-n-200">
                <div className="w-10 h-10 rounded-full bg-y-400 text-n-950 flex items-center justify-center font-black text-sm ring-2 ring-y-600/40 shrink-0">
                  {currentUser.avatar}
                </div>
                <div>
                  <p className="text-xs font-bold text-n-950">{currentUser.name}</p>
                  <p className="text-[11px] text-n-500">{currentUser.role}</p>
                  <span className="inline-block mt-0.5 text-[10px] text-y-600 font-bold bg-y-100/50 px-2 py-0.5 rounded">
                    Agrotelia Enterprise
                  </span>
                </div>
              </div>

              {/* NAVIGATION LINKS */}
              <div className="space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-n-400 px-1">Navegación</p>
                <button
                  onClick={() => { handleCadenasClick(); setMobileMenuOpen(false); }}
                  className={`w-full text-left px-3.5 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all border ${
                    isCadenasActive
                      ? 'border-y-600 text-n-950 bg-n-50'
                      : 'border-transparent text-n-600 hover:bg-n-200'
                  }`}
                >
                  {currentUser.scope === 'cacao' ? 'Cadena Cacao (Monitoreo)' : 'Cadenas productivas (Antesala)'}
                </button>

                <button
                  onClick={() => { onNavigate('reportes'); setMobileMenuOpen(false); }}
                  className={`w-full text-left px-3.5 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all border ${
                    isReportesActive
                      ? 'border-y-600 text-n-950 bg-n-50'
                      : 'border-transparent text-n-600 hover:bg-n-200'
                  }`}
                >
                  Generación de Reportes
                </button>
              </div>
            </div>

            {/* BOTTOM LOGOUT */}
            <div className="pt-4 border-t border-n-200">
              <button
                onClick={() => { onLogout(); setMobileMenuOpen(false); }}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-e-1 bg-e-10 text-e-1 font-bold text-xs hover:bg-e-10/80 transition-colors"
              >
                <LogOut className="w-4 h-4 text-e-1" />
                <span>Cerrar sesión segura</span>
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
};
