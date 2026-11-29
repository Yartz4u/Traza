import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { LoginScreen, PRESET_USERS } from './components/LoginScreen';
import { AntesalaCadenas } from './components/AntesalaCadenas';
import { CacaoDashboard } from './components/CacaoDashboard';
import { ReportGeneration } from './components/ReportGeneration';
import { Footer } from './components/Footer';
import { User, Screen, WeightUnit, BackgroundReport, ReportPreloadParams } from './types';
import { CheckCircle2, Download, ExternalLink, X, Compass } from 'lucide-react';

export function App() {
  // THEME STATE WITH PERSISTENCE
  const [isDark, setIsDark] = useState<boolean>(() => {
    const saved = localStorage.getItem('traza-theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // SCREEN STATE: MUST START ON LOGIN MANDATORILY
  const [currentScreen, setCurrentScreen] = useState<Screen>('login');

  // ACTIVE USER AUTHENTICATION STATE
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem('traza-user');
    if (savedUser) {
      try {
        return JSON.parse(savedUser);
      } catch {
        return PRESET_USERS[0];
      }
    }
    return PRESET_USERS[0]; // Laura Méndez by default when entering session
  });

  // GLOBAL MEASUREMENT UNIT ('t' vs 'qq')
  const [unit, setUnit] = useState<WeightUnit>('t');

  // REPORT PRELOAD PARAMS (passed from CacaoDashboard to ReportGeneration)
  const [preloadReportParams, setPreloadReportParams] = useState<ReportPreloadParams | null>(null);

  // GLOBAL TOAST NOTIFICATION FOR ASYNC REPORT COMPLETION
  const [globalToast, setGlobalToast] = useState<{
    id: string;
    filename: string;
    message: string;
  } | null>(null);

  // SHARED REPORTS LIST FOR BACKGROUND ASYNC PROCESSING
  const [reports, setReports] = useState<BackgroundReport[]>([
    {
      id: 'rep-01',
      filename: 'Resumen_Cacao_Septiembre_2026.pdf',
      format: 'PDF',
      size: '4.8 MB',
      date: '08 Nov 2026, 17:42',
      chains: ['Cacao'],
      period: 'Septiembre 2026',
      unit: 't',
      zones: '5 Macro-zonas',
      status: 'completed',
      verified: true
    },
    {
      id: 'rep-02',
      filename: 'Acopio_Multicadena_Q1-Q3_2026.xlsx',
      format: 'XLS',
      size: '~18.5 MB est.',
      date: 'Iniciado hace 4 min',
      chains: ['Cacao + Café + Arroz'],
      period: 'Anual (>6m)',
      unit: 'qq',
      zones: 'Todas las zonas',
      status: 'generating',
      progress: 48,
      progressStep: 'Extrayendo lotes y balances...',
      eta: '~3 min'
    },
    {
      id: 'rep-03',
      filename: 'Trazabilidad_Lotes_SanElias_2026.xlsx',
      format: 'XLS',
      size: '0 KB (Incompleto)',
      date: 'Hoy, 15:20',
      chains: ['Cacao'],
      period: 'Trimestre 2026',
      unit: 't',
      zones: 'Zona: Sierra Verde',
      status: 'error',
      errorMessage: 'Timeout de conexión con nodo remoto de Sierra Verde (504 Gateway Timeout).'
    },
    {
      id: 'rep-04',
      filename: 'Resumen_Multicadena_Ago_2026.pdf',
      format: 'PDF',
      size: '3.9 MB',
      date: 'Ayer, 16:56',
      chains: ['Cacao + Café'],
      period: 'Agosto 2026',
      unit: 't',
      zones: 'Todas las zonas',
      status: 'completed',
      verified: true
    }
  ]);

  // SYNC THEME WITH DOCUMENT CLASS
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      root.classList.remove('light');
      localStorage.setItem('traza-theme', 'dark');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
      localStorage.setItem('traza-theme', 'light');
    }
  }, [isDark]);

  // BACKGROUND GENERATION ENGINE IN ROOT
  useEffect(() => {
    const timer = setInterval(() => {
      setReports(prevReports => {
        let completedItem: BackgroundReport | null = null;

        const updated = prevReports.map(item => {
          if (item.status === 'generating' && item.progress !== undefined) {
            const nextProgress = item.progress + 6;
            if (nextProgress >= 100) {
              const finished: BackgroundReport = {
                ...item,
                status: 'completed',
                size: item.format === 'PDF' ? '5.4 MB' : '16.2 MB',
                date: 'Recién completado',
                verified: true,
                progress: 100,
                progressStep: 'Completado con éxito'
              };
              completedItem = finished;
              return finished;
            } else {
              return {
                ...item,
                progress: nextProgress,
                progressStep: nextProgress > 60 ? 'Compilando tablas y gráficos...' : 'Extrayendo lotes del Data Lake...'
              };
            }
          }
          return item;
        });

        if (completedItem) {
          setGlobalToast({
            id: (completedItem as BackgroundReport).id,
            filename: (completedItem as BackgroundReport).filename,
            message: `¡Reporte completado en segundo plano! ${(completedItem as BackgroundReport).filename}`
          });
        }

        return updated;
      });
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  // LOGIN SUCCESS HANDLER
  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    if (user.scope === 'cacao') {
      setCurrentScreen('cacao');
    } else {
      setCurrentScreen('antesala');
    }
  };

  // LOGOUT HANDLER
  const handleLogout = () => {
    setCurrentScreen('login');
  };

  // NAVIGATION TO REPORTS WITH PRELOAD
  const handleNavigateToReports = (params?: { chain: string; period: string; unit: WeightUnit }) => {
    if (params) {
      setPreloadReportParams(params);
      setUnit(params.unit);
    }
    setCurrentScreen('reportes');
  };

  // NAVIGATION TO CADENAS (ANTESALA OR CACAO)
  const handleNavigateToCadenas = () => {
    if (currentUser?.scope === 'cacao') {
      setCurrentScreen('cacao');
    } else {
      setCurrentScreen('antesala');
    }
  };

  const toggleTheme = () => setIsDark(prev => !prev);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F5] dark:bg-[#0c0e0d] text-neutral-900 dark:text-neutral-100 transition-colors duration-200">
      
      {/* GLOBAL ENTERPRISE TOP NAVIGATION (WHEN NOT ON LOGIN) */}
      {currentScreen !== 'login' && (
        <Header
          currentUser={currentUser || PRESET_USERS[0]}
          currentScreen={currentScreen}
          onNavigate={setCurrentScreen}
          onLogout={handleLogout}
          isDark={isDark}
          toggleTheme={toggleTheme}
        />
      )}

      {/* GLOBAL TOAST NOTIFICATION FOR ASYNC COMPLETIONS */}
      {globalToast && (
        <div className="fixed top-20 right-6 z-50 max-w-md w-full bg-white dark:bg-[#181b19] border-2 border-[#8BC34A] rounded-2xl shadow-2xl p-4 animate-fadeIn">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#E8F5E9] dark:bg-[#122A16] text-[#2E7D32] dark:text-[#A5D6A7] flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-black text-neutral-900 dark:text-white">
                  Reporte en segundo plano listo
                </h4>
                <p className="text-xs font-mono text-[#5C3A21] dark:text-[#A5D6A7] mt-0.5 truncate max-w-[240px]">
                  {globalToast.filename}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <button
                    onClick={() => {
                      alert(`Descargando ${globalToast.filename}`);
                      setGlobalToast(null);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-[#8BC34A] hover:bg-[#7CB342] text-neutral-950 font-bold text-[11px] flex items-center gap-1 shadow-xs"
                  >
                    <Download className="w-3 h-3" /> Descargar
                  </button>
                  <button
                    onClick={() => {
                      setCurrentScreen('reportes');
                      setGlobalToast(null);
                    }}
                    className="px-2.5 py-1 rounded-lg border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-200 text-[11px] font-semibold hover:bg-neutral-100 dark:hover:bg-neutral-800 flex items-center gap-1"
                  >
                    Ver historial <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>

            <button
              onClick={() => setGlobalToast(null)}
              className="text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* MAIN VIEW CONTENT */}
      <main className="flex-1">
        
        {/* PANTALLA 1: INICIO DE SESIÓN */}
        {currentScreen === 'login' && (
          <LoginScreen
            onLoginSuccess={handleLoginSuccess}
            isDark={isDark}
            toggleTheme={toggleTheme}
          />
        )}

        {/* PANTALLA 2: ANTESALA DE CADENAS PRODUCTIVAS */}
        {currentScreen === 'antesala' && (
          <AntesalaCadenas
            currentUser={currentUser || PRESET_USERS[0]}
            onSelectChain={(chainKey) => {
              if (chainKey === 'cacao') {
                setCurrentScreen('cacao');
              } else if (chainKey === 'cafe') {
                alert("Módulo de Café Especial: En operación con datos de hace 3 días.");
              } else if (chainKey === 'arroz') {
                alert("Módulo de Arroz: En fase de implementación (5 de 8 zonas).");
              }
            }}
            onNavigateToReports={() => setCurrentScreen('reportes')}
          />
        )}

        {/* PANTALLA 3: RESUMEN DE LA CADENA CACAO */}
        {currentScreen === 'cacao' && (
          <CacaoDashboard
            currentUser={currentUser || PRESET_USERS[0]}
            onNavigateToReports={handleNavigateToReports}
            onNavigateToAntesala={handleNavigateToCadenas}
            unit={unit}
            setUnit={setUnit}
          />
        )}

        {/* PANTALLA 4: GENERACIÓN DE REPORTES */}
        {currentScreen === 'reportes' && (
          <ReportGeneration
            preloadParams={preloadReportParams}
            clearPreloadParams={() => setPreloadReportParams(null)}
            reports={reports}
            setReports={setReports}
            onNavigateToCadenas={handleNavigateToCadenas}
          />
        )}

      </main>

      {/* FOOTER (ONLY WHEN NOT ON LOGIN SCREEN TO AVOID DUPLICATION) */}
      {currentScreen !== 'login' && <Footer />}

      {/* ========================================================================= */}
      {/* BARRA FLOTANTE DISCRETA EN LA ESQUINA INFERIOR DERECHA (CHECKLIST 1) */}
      {/* ========================================================================= */}
      <aside aria-label="Navegación Rápida Demo" className="fixed bottom-4 right-4 z-50 bg-[#1A1E1C]/90 dark:bg-black/80 backdrop-blur-md text-white p-1.5 rounded-2xl shadow-2xl border border-neutral-700 flex items-center gap-1 text-[11px] font-bold">
        <div className="px-2 py-1 text-neutral-400 flex items-center gap-1 border-r border-neutral-700/80 mr-0.5">
          <Compass className="w-3.5 h-3.5 text-[#8BC34A]" />
          <span className="hidden sm:inline">Demo:</span>
        </div>

        <button
          onClick={() => setCurrentScreen('login')}
          className={`px-2.5 py-1.5 rounded-xl transition-all ${
            currentScreen === 'login'
              ? 'bg-[#8BC34A] text-neutral-950 font-black shadow-xs'
              : 'hover:bg-white/10 text-neutral-300'
          }`}
          title="Ver Pantalla 1 · Inicio de sesión"
        >
          1 · Login
        </button>

        <button
          onClick={() => setCurrentScreen('antesala')}
          className={`px-2.5 py-1.5 rounded-xl transition-all ${
            currentScreen === 'antesala'
              ? 'bg-[#8BC34A] text-neutral-950 font-black shadow-xs'
              : 'hover:bg-white/10 text-neutral-300'
          }`}
          title="Ver Pantalla 2 · Antesala Cadenas"
        >
          2 · Antesala
        </button>

        <button
          onClick={() => setCurrentScreen('cacao')}
          className={`px-2.5 py-1.5 rounded-xl transition-all ${
            currentScreen === 'cacao'
              ? 'bg-[#8BC34A] text-neutral-950 font-black shadow-xs'
              : 'hover:bg-white/10 text-neutral-300'
          }`}
          title="Ver Pantalla 3 · Resumen Cacao"
        >
          3 · Cacao
        </button>

        <button
          onClick={() => setCurrentScreen('reportes')}
          className={`px-2.5 py-1.5 rounded-xl transition-all ${
            currentScreen === 'reportes'
              ? 'bg-[#8BC34A] text-neutral-950 font-black shadow-xs'
              : 'hover:bg-white/10 text-neutral-300'
          }`}
          title="Ver Pantalla 4 · Generación de Reportes"
        >
          4 · Reportes
        </button>
      </aside>

    </div>
  );
}

export default App;
