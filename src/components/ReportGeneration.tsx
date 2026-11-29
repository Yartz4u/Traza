import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Download, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  Info, 
  ChevronDown,
  RotateCcw,
  XCircle,
  Sparkles
} from 'lucide-react';
import { BackgroundReport, ReportPreloadParams } from '../types';

interface ReportGenerationProps {
  preloadParams?: ReportPreloadParams | null;
  clearPreloadParams?: () => void;
  reports: BackgroundReport[];
  setReports: React.Dispatch<React.SetStateAction<BackgroundReport[]>>;
  onNavigateToCadenas: () => void;
}

export const ReportGeneration: React.FC<ReportGenerationProps> = ({
  preloadParams,
  clearPreloadParams,
  reports,
  setReports,
  onNavigateToCadenas
}) => {
  // FORM STATES
  const [reportType, setReportType] = useState('Resumen mensual de cadena');
  const [selectedChains, setSelectedChains] = useState<string[]>(['Cacao']);
  const [period, setPeriod] = useState('Septiembre 2026 (Cierre mensual)');
  const [zone, setZone] = useState('Todas las macro-zonas (5)');
  const [unit, setUnit] = useState<'t' | 'qq'>('t');
  const [format, setFormat] = useState<'XLS' | 'PDF'>('XLS');

  // TOAST FEEDBACK
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'error' } | null>(null);

  // PRELOAD FROM PANTALLA 3
  useEffect(() => {
    if (preloadParams) {
      if (preloadParams.chain) {
        setSelectedChains([preloadParams.chain]);
      }
      if (preloadParams.period) {
        setPeriod(`${preloadParams.period} (Cierre mensual)`);
      }
      if (preloadParams.unit) {
        setUnit(preloadParams.unit);
      }
      setToast({
        message: `Parámetros pre-cargados desde Cacao: ${preloadParams.chain} • ${preloadParams.period}`,
        type: 'info'
      });
      if (clearPreloadParams) {
        clearPreloadParams();
      }
    }
  }, [preloadParams, clearPreloadParams]);

  // TOAST AUTO-DISMISS
  useEffect(() => {
    if (toast) {
      const t = setTimeout(() => setToast(null), 4000);
      return () => clearTimeout(t);
    }
  }, [toast]);

  // CHAIN TOGGLE
  const toggleChain = (chain: string) => {
    if (['Maíz', 'Caña de Azúcar', 'Palmera Aceitera'].includes(chain)) return;
    setSelectedChains(prev => 
      prev.includes(chain) 
        ? prev.filter(c => c !== chain) 
        : [...prev, chain]
    );
  };

  // SUBMIT GENERAR REPORTE
  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedChains.length === 0) {
      setToast({ message: 'Seleccione al menos una cadena productiva activa.', type: 'error' });
      return;
    }

    const ext = format === 'PDF' ? 'pdf' : 'xlsx';
    const chainName = selectedChains.join('_');
    const newFilename = `${reportType.replace(/\s+/g, '_')}_${chainName}_${period.split(' ')[0]}.${ext}`;

    const newReport: BackgroundReport = {
      id: `rep-${Date.now()}`,
      filename: newFilename,
      format: format,
      size: 'Calculando...',
      date: 'Iniciado justo ahora',
      chains: [selectedChains.join(' + ')],
      period: period.split(' ')[0] + ' 2026',
      unit: unit,
      zones: zone === 'Todas las macro-zonas (5)' ? 'Todas las zonas' : zone,
      status: 'generating',
      progress: 15,
      progressStep: 'Consultando Data Lake y réplica de pesajes...',
      eta: '~2 min'
    };

    setReports(prev => [newReport, ...prev]);
    setToast({ 
      message: `Generación en segundo plano iniciada: ${newFilename}. Puede navegar libremente mientras termina.`, 
      type: 'info' 
    });
  };

  // RETRY ACTION
  const handleRetry = (id: string) => {
    setReports(prev => prev.map(item => {
      if (item.id === id) {
        return {
          ...item,
          status: 'generating',
          progress: 20,
          progressStep: 'Reconectando con nodo réplica...',
          eta: '~1 min',
          errorMessage: undefined
        };
      }
      return item;
    }));
    setToast({ message: 'Reintento de reporte encolado con éxito.', type: 'info' });
  };

  // CANCEL ACTION
  const handleCancel = (id: string) => {
    setReports(prev => prev.filter(item => item.id !== id));
    setToast({ message: 'Reporte cancelado del procesamiento.', type: 'info' });
  };

  const handleDownload = (filename: string) => {
    setToast({ message: `Descargando archivo: ${filename}`, type: 'success' });
  };

  return (
    <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-12 py-6">
      
      {/* TOAST NOTIFICATION POPUP LOCAL */}
      {toast && (
        <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-xl shadow-xl border text-xs font-semibold animate-fadeIn ${
          toast.type === 'error'
            ? 'bg-rose-50 dark:bg-rose-950/90 text-rose-800 dark:text-rose-200 border-rose-300 dark:border-rose-800'
            : toast.type === 'success'
            ? 'bg-emerald-50 dark:bg-emerald-950/90 text-emerald-800 dark:text-emerald-200 border-emerald-300 dark:border-emerald-800'
            : 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 border-neutral-700'
        }`}>
          {toast.type === 'error' ? <AlertTriangle className="w-4 h-4 text-rose-500" /> : <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
          <span>{toast.message}</span>
        </div>
      )}

      {/* BREADCRUMB */}
      <nav className="flex items-center gap-2 mb-6 text-xs text-neutral-500 dark:text-neutral-400 font-medium">
        <button 
          onClick={onNavigateToCadenas}
          className="hover:text-neutral-800 dark:hover:text-neutral-200 cursor-pointer font-semibold"
        >
          Cadenas productivas
        </button>
        <span>/</span>
        <span className="text-neutral-900 dark:text-white font-bold">Reportes</span>
      </nav>

      {/* HEADER DE LA SECCIÓN REPORTES */}
      <div className="mb-8 pb-5 border-b border-neutral-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 dark:text-white tracking-tight">
            Generación y Exportación de Reportes
          </h1>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-rangitoto-50 dark:bg-rangitoto-950 text-rangitoto-800 dark:text-rangitoto-300 border border-rangitoto-200 dark:border-rangitoto-800 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-y-green-500" />
            Motor asíncrono en segundo plano
          </span>
        </div>
        <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1 max-w-4xl leading-relaxed">
          Configure los parámetros para exportar datos consolidados para el Directorio o analítica en bruto. Los reportes pesados (&gt;6 meses o multicadena) se procesan en segundo plano permitiéndole seguir navegando en el sistema.
        </p>
      </div>

      {/* LAYOUT PRINCIPAL: 2 BLOQUES (IZQUIERDO = CONFIGURACIÓN, DERECHO = HISTORIAL) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* ========================================================================= */}
        {/* BLOQUE IZQUIERDO: FORMULARIO DE GENERACIÓN */}
        {/* ========================================================================= */}
        <section className="lg:col-span-5 bg-white dark:bg-[#181b19] border border-neutral-200 dark:border-neutral-800 rounded-2xl p-5 sm:p-6 shadow-xs">
          
          <div className="pb-4 border-b border-neutral-200 dark:border-neutral-800">
            <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white tracking-tight flex items-center gap-2">
              <FileText className="w-5 h-5 text-y-green-500" />
              Parámetros de Exportación
            </h2>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
              Seleccione los filtros para armar el conjunto de datos de auditoría.
            </p>
          </div>

          <form onSubmit={handleGenerate} className="mt-5 space-y-5">
            
            {/* 1. TIPO DE REPORTE */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-neutral-800 dark:text-neutral-200 uppercase tracking-wider">
                Tipo de Reporte <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <select
                  value={reportType}
                  onChange={(e) => setReportType(e.target.value)}
                  className="w-full appearance-none bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-300 dark:border-neutral-700 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-medium text-neutral-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-y-green-500 focus:border-y-green-500 cursor-pointer pr-10"
                >
                  <option value="Resumen mensual de cadena">Resumen mensual de cadena</option>
                  <option value="Acopio por zona y cooperativa">Acopio por zona y cooperativa</option>
                  <option value="Trazabilidad de lotes">Trazabilidad de lotes</option>
                  <option value="Alertas y control de datos">Alertas y control de datos</option>
                </select>
                <ChevronDown className="w-4 h-4 text-neutral-400 absolute right-3 top-3 pointer-events-none" />
              </div>
              <p className="text-[11px] text-neutral-500 dark:text-neutral-400">
                Estructura parametrizada según modelo normativo de Agrotelia.
              </p>
            </div>

            {/* 2. CADENAS PRODUCTIVAS (CHECKBOXES CON REGLAS DE NEGOCIO FIGMA) */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-bold text-neutral-800 dark:text-neutral-200 uppercase tracking-wider">
                  Cadenas productivas <span className="text-rose-500">*</span>
                </label>
                <span className="text-[11px] text-neutral-400">Seleccione al menos una</span>
              </div>

              {/* GRILLA DE 6 CADENAS */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                
                {/* CACAO (ACTIVA CON CHECK VERDE) */}
                <div
                  onClick={() => toggleChain('Cacao')}
                  className={`flex items-center justify-between p-2.5 rounded-xl border cursor-pointer select-none transition-all ${
                    selectedChains.includes('Cacao')
                      ? 'border-rangitoto-500 bg-rangitoto-50/70 dark:bg-rangitoto-950/40 text-rangitoto-900 dark:text-rangitoto-200'
                      : 'border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-800/40 text-neutral-700 dark:text-neutral-300'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={selectedChains.includes('Cacao')}
                      onChange={() => {}}
                      className="accent-y-green-600 rounded"
                    />
                    <span className="text-xs font-bold">Cacao</span>
                  </div>
                  <span className="text-[10px] text-emerald-700 dark:text-emerald-400 font-bold bg-emerald-100 dark:bg-emerald-950 px-1.5 py-0.2 rounded">
                    Activa
                  </span>
                </div>

                {/* CAFÉ (ACTIVA CON AVISO SUTIL DE DESACTUALIZACIÓN) */}
                <div
                  onClick={() => toggleChain('Café')}
                  className={`flex items-center justify-between p-2.5 rounded-xl border cursor-pointer select-none transition-all ${
                    selectedChains.includes('Café')
                      ? 'border-amber-400 bg-amber-50/70 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200'
                      : 'border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-800/40 text-neutral-700 dark:text-neutral-300'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={selectedChains.includes('Café')}
                      onChange={() => {}}
                      className="accent-amber-500 rounded"
                    />
                    <span className="text-xs font-bold">Café</span>
                  </div>
                  <span className="text-[10px] text-amber-700 dark:text-amber-400 font-bold bg-amber-100 dark:bg-amber-950 px-1.5 py-0.2 rounded">
                    Desactualizado
                  </span>
                </div>

                {/* ARROZ (ACTIVA CON AVISO SUTIL DE DATOS PARCIALES) */}
                <div
                  onClick={() => toggleChain('Arroz')}
                  className={`flex items-center justify-between p-2.5 rounded-xl border cursor-pointer select-none transition-all ${
                    selectedChains.includes('Arroz')
                      ? 'border-blue-400 bg-blue-50/70 dark:bg-blue-950/40 text-blue-900 dark:text-blue-200'
                      : 'border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-800/40 text-neutral-700 dark:text-neutral-300'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={selectedChains.includes('Arroz')}
                      onChange={() => {}}
                      className="accent-blue-500 rounded"
                    />
                    <span className="text-xs font-bold">Arroz</span>
                  </div>
                  <span className="text-[10px] text-blue-700 dark:text-blue-400 font-bold bg-blue-100 dark:bg-blue-950 px-1.5 py-0.2 rounded">
                    5/8 zonas
                  </span>
                </div>

                {/* MAÍZ (PRÓXIMAMENTE - DESHABILITADA) */}
                <div className="flex items-center justify-between p-2.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-100/50 dark:bg-neutral-900/40 text-neutral-400 cursor-not-allowed opacity-60">
                  <div className="flex items-center gap-2">
                    <input type="checkbox" disabled className="cursor-not-allowed" />
                    <span className="text-xs font-medium">Maíz</span>
                  </div>
                  <span className="text-[9px] uppercase tracking-wider font-bold bg-neutral-200 dark:bg-neutral-800 text-neutral-500 px-1.5 py-0.2 rounded">
                    Pronto
                  </span>
                </div>

                {/* CAÑA DE AZÚCAR (PRÓXIMAMENTE - DESHABILITADA) */}
                <div className="flex items-center justify-between p-2.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-100/50 dark:bg-neutral-900/40 text-neutral-400 cursor-not-allowed opacity-60">
                  <div className="flex items-center gap-2">
                    <input type="checkbox" disabled className="cursor-not-allowed" />
                    <span className="text-xs font-medium truncate">Caña azúcar</span>
                  </div>
                  <span className="text-[9px] uppercase tracking-wider font-bold bg-neutral-200 dark:bg-neutral-800 text-neutral-500 px-1.5 py-0.2 rounded">
                    Pronto
                  </span>
                </div>

                {/* PALMA ACEITERA (PRÓXIMAMENTE - DESHABILITADA) */}
                <div className="flex items-center justify-between p-2.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-100/50 dark:bg-neutral-900/40 text-neutral-400 cursor-not-allowed opacity-60">
                  <div className="flex items-center gap-2">
                    <input type="checkbox" disabled className="cursor-not-allowed" />
                    <span className="text-xs font-medium truncate">Palma</span>
                  </div>
                  <span className="text-[9px] uppercase tracking-wider font-bold bg-neutral-200 dark:bg-neutral-800 text-neutral-500 px-1.5 py-0.2 rounded">
                    Pronto
                  </span>
                </div>

              </div>

              {/* REGLA DE NEGOCIO: AVISOS CONDICIONALES PARA CAFÉ Y ARROZ */}
              {selectedChains.includes('Café') && (
                <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/80 text-[11px] text-amber-800 dark:text-amber-300 flex items-start gap-2">
                  <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>Atención con Café:</strong> Los datos operativos tienen un rezago de 3 días por conectividad intermitente en cooperativas de altura.
                  </span>
                </div>
              )}

              {selectedChains.includes('Arroz') && (
                <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800/80 text-[11px] text-blue-800 dark:text-blue-300 flex items-start gap-2">
                  <Info className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>Atención con Arroz:</strong> Cadena en fase piloto. Cobertura parcial en 5 de las 8 macro-zonas arroceras.
                  </span>
                </div>
              )}
            </div>

            {/* 3. PERÍODO */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-neutral-800 dark:text-neutral-200 uppercase tracking-wider">
                Período de Análisis <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <select
                  value={period}
                  onChange={(e) => setPeriod(e.target.value)}
                  className="w-full appearance-none bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-300 dark:border-neutral-700 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-medium text-neutral-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-y-green-500 focus:border-y-green-500 cursor-pointer pr-10"
                >
                  <option value="Septiembre 2026 (Cierre mensual)">Septiembre 2026 (Cierre mensual más reciente)</option>
                  <option value="Agosto 2026">Agosto 2026</option>
                  <option value="Julio 2026">Julio 2026</option>
                  <option value="Tercer Trimestre 2026 (Q3)">Tercer Trimestre 2026 (Q3)</option>
                  <option value="Año en curso 2026 (&gt;6 meses)">Año en curso 2026 (&gt;6 meses • Procesamiento en 2do plano)</option>
                </select>
                <ChevronDown className="w-4 h-4 text-neutral-400 absolute right-3 top-3 pointer-events-none" />
              </div>
            </div>

            {/* 4. MACRO-ZONAS DE OPERACIÓN */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-neutral-800 dark:text-neutral-200 uppercase tracking-wider">
                Zonas de Operación
              </label>
              <div className="relative">
                <select
                  value={zone}
                  onChange={(e) => setZone(e.target.value)}
                  className="w-full appearance-none bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-300 dark:border-neutral-700 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-medium text-neutral-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-y-green-500 focus:border-y-green-500 cursor-pointer pr-10"
                >
                  <option value="Todas las macro-zonas (5)">Todas las macro-zonas (5 activas)</option>
                  <option value="Costa Azul">Costa Azul (26% de participación)</option>
                  <option value="Río Claro">Río Claro (23% de participación)</option>
                  <option value="Sierra Verde">Sierra Verde (20% de participación)</option>
                  <option value="Valle Dorado">Valle Dorado (18% de participación)</option>
                  <option value="Montealto">Montealto (12% de participación)</option>
                </select>
                <ChevronDown className="w-4 h-4 text-neutral-400 absolute right-3 top-3 pointer-events-none" />
              </div>
            </div>

            {/* 5. UNIDAD DE MEDIDA (SELECTOR SEGMENTADO FIGMA) */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-neutral-800 dark:text-neutral-200 uppercase tracking-wider">
                Unidad de Medida
              </label>
              <div className="grid grid-cols-2 gap-2 bg-neutral-100 dark:bg-neutral-800/60 p-1 rounded-xl border border-neutral-300 dark:border-neutral-700">
                <button
                  type="button"
                  onClick={() => setUnit('t')}
                  className={`py-2 text-xs font-bold rounded-lg transition-all ${
                    unit === 't'
                      ? 'bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white shadow-xs'
                      : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900'
                  }`}
                >
                  Toneladas (t)
                </button>
                <button
                  type="button"
                  onClick={() => setUnit('qq')}
                  className={`py-2 text-xs font-bold rounded-lg transition-all ${
                    unit === 'qq'
                      ? 'bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white shadow-xs'
                      : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900'
                  }`}
                >
                  Quintales (qq) [1 qq = 46 kg]
                </button>
              </div>
            </div>

            {/* 6. FORMATO DE SALIDA (TARJETAS VISUALES SELECCIONABLES FIGMA) */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-neutral-800 dark:text-neutral-200 uppercase tracking-wider">
                Formato de Salida
              </label>
              
              <div className="grid grid-cols-2 gap-3">
                {/* OPCIÓN PDF */}
                <div
                  onClick={() => setFormat('PDF')}
                  className={`p-3.5 rounded-xl border-2 cursor-pointer transition-all ${
                    format === 'PDF'
                      ? 'border-y-green-600 bg-y-green-50/50 dark:bg-y-green-950/30'
                      : 'border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700 bg-neutral-50/50 dark:bg-neutral-900/30'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-extrabold text-xs text-neutral-900 dark:text-white">
                      Documento PDF
                    </span>
                    <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300">
                      .pdf
                    </span>
                  </div>
                  <p className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-tight">
                    Diseñado para presentación oficial a Directorio y gerencia. Gráficos incluidos.
                  </p>
                </div>

                {/* OPCIÓN EXCEL / CSV */}
                <div
                  onClick={() => setFormat('XLS')}
                  className={`p-3.5 rounded-xl border-2 cursor-pointer transition-all ${
                    format === 'XLS'
                      ? 'border-y-green-600 bg-y-green-50/50 dark:bg-y-green-950/30'
                      : 'border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700 bg-neutral-50/50 dark:bg-neutral-900/30'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-extrabold text-xs text-neutral-900 dark:text-white">
                      Excel / CSV
                    </span>
                    <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400">
                      .xlsx
                    </span>
                  </div>
                  <p className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-tight">
                    Datos crudos, tablas dinámicas y conciliación para analistas de Agrotelia.
                  </p>
                </div>
              </div>
            </div>

            {/* BOTÓN DE ACCIÓN PRINCIPAL */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3.5 px-4 rounded-xl bg-y-green-500 hover:bg-y-green-600 active:bg-y-green-700 text-white font-bold text-sm shadow-md shadow-y-green-500/20 transition-all flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Generar Reporte</span>
              </button>
            </div>

          </form>

        </section>

        {/* ========================================================================= */}
        {/* BLOQUE DERECHO: HISTORIAL Y ESTADO */}
        {/* ========================================================================= */}
        <section className="lg:col-span-7 bg-white dark:bg-[#181b19] border border-neutral-200 dark:border-neutral-800 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col justify-between">
          
          <div>
            {/* HEADER DEL HISTORIAL */}
            <div className="pb-4 border-b border-neutral-200 dark:border-neutral-800">
              <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white tracking-tight">
                Historial de Reportes Recientes
              </h2>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                Monitoree reportes completados, descargas activas y procesos en segundo plano.
              </p>
            </div>

            {/* TABLA CON LOS 3 ESTADOS OPERATIVOS */}
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-neutral-200 dark:border-neutral-800 text-[11px] font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    <th className="py-2.5 px-3">Archivo & Formato</th>
                    <th className="py-2.5 px-3">Parámetros</th>
                    <th className="py-2.5 px-3">Estado Operativo</th>
                    <th className="py-2.5 px-3 text-right">Acción</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800 text-xs">
                  {reports.map((item) => (
                    <tr key={item.id} className="hover:bg-neutral-50 dark:hover:bg-neutral-800/40 transition-colors">
                      
                      {/* 1. ARCHIVO & FORMATO */}
                      <td className="py-4 px-3 align-top min-w-[220px]">
                        <div className="flex items-start gap-2.5">
                          <div className={`w-8 h-8 rounded-lg font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 ${
                            item.format === 'PDF'
                              ? 'bg-rose-100 dark:bg-rose-950/80 text-rose-700 dark:text-rose-400'
                              : 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-400'
                          }`}>
                            {item.format}
                          </div>
                          <div>
                            <span 
                              onClick={() => item.status === 'completed' && handleDownload(item.filename)}
                              className={`font-mono font-semibold block leading-tight ${
                                item.status === 'completed' 
                                  ? 'text-neutral-900 dark:text-white hover:text-y-green-600 dark:hover:text-y-green-400 cursor-pointer' 
                                  : 'text-neutral-500'
                              }`}
                            >
                              {item.filename}
                            </span>
                            <span className="text-[10px] text-neutral-400 block mt-1">
                              {item.size} • {item.date}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* 2. PARÁMETROS */}
                      <td className="py-4 px-3 align-top min-w-[150px]">
                        <p className="font-semibold text-neutral-800 dark:text-neutral-200">
                          {item.chains.join(', ')}
                        </p>
                        <p className="text-[11px] text-neutral-400 mt-0.5">
                          {item.period} • {item.unit}
                        </p>
                        <p className="text-[10px] text-neutral-400">
                          {item.zones}
                        </p>
                      </td>

                      {/* 3. ESTADO OPERATIVO (MUESTRA DE LOS 3 ESTADOS OBLIGATORIOS) */}
                      <td className="py-4 px-3 align-top min-w-[200px]">
                        
                        {/* ESTADO 1: COMPLETADO */}
                        {item.status === 'completed' && (
                          <div>
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                              Completado
                            </span>
                            <p className="text-[10px] text-neutral-400 mt-1 flex items-center gap-1">
                              Firma digital SHA-256 válida
                            </p>
                          </div>
                        )}

                        {/* ESTADO 2: GENERANDO EN SEGUNDO PLANO */}
                        {item.status === 'generating' && (
                          <div className="space-y-1.5 max-w-[210px]">
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="font-bold text-amber-700 dark:text-amber-400 flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5 animate-spin" />
                                En segundo plano ({item.progress || 0}%)
                              </span>
                              <span className="text-[10px] text-neutral-400 font-mono">
                                ETA {item.eta || '1m'}
                              </span>
                            </div>

                            {/* PROGRESS BAR */}
                            <div className="w-full h-1.5 rounded-full bg-neutral-200 dark:bg-neutral-800 overflow-hidden">
                              <div
                                className="h-full rounded-full bg-amber-500 transition-all duration-300"
                                style={{ width: `${item.progress || 10}%` }}
                              />
                            </div>

                            <p className="text-[10px] text-neutral-400 truncate">
                              {item.progressStep || 'Procesando registros...'}
                            </p>
                          </div>
                        )}

                        {/* ESTADO 3: ERROR DE GENERACIÓN */}
                        {item.status === 'error' && (
                          <div className="space-y-1">
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-100 dark:bg-rose-950/80 text-rose-800 dark:text-rose-300 border border-rose-300 dark:border-rose-800">
                              <AlertTriangle className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
                              Error de generación
                            </span>
                            <p className="text-[10px] text-rose-600 dark:text-rose-400 leading-tight mt-1 max-w-[210px]">
                              {item.errorMessage || 'Error en servidor de exportación.'}
                            </p>
                          </div>
                        )}

                      </td>

                      {/* 4. ACCIÓN DIRECTA */}
                      <td className="py-4 px-3 align-top text-right">
                        
                        {item.status === 'completed' && (
                          <button
                            onClick={() => handleDownload(item.filename)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-neutral-300 dark:border-neutral-700 hover:border-y-green-500 hover:bg-y-green-50 dark:hover:bg-y-green-950/30 text-xs font-bold text-neutral-700 dark:text-neutral-200 hover:text-y-green-700 dark:hover:text-y-green-400 transition-colors shadow-xs"
                            title="Descargar archivo a su equipo"
                          >
                            <Download className="w-3.5 h-3.5 text-y-green-600" />
                            <span>Descargar</span>
                          </button>
                        )}

                        {item.status === 'generating' && (
                          <button
                            onClick={() => handleCancel(item.id)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-neutral-300 dark:border-neutral-700 hover:bg-rose-50 dark:hover:bg-rose-950 text-[11px] font-semibold text-neutral-500 hover:text-rose-600 transition-colors"
                            title="Cancelar tarea en segundo plano"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                            <span>Cancelar</span>
                          </button>
                        )}

                        {item.status === 'error' && (
                          <button
                            onClick={() => handleRetry(item.id)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-all shadow-xs"
                            title="Reintentar generación del reporte fallido"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>Reintentar</span>
                          </button>
                        )}

                      </td>

                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* FOOTER DEL HISTORIAL */}
          <div className="pt-4 mt-4 border-t border-neutral-200 dark:border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500 dark:text-neutral-400">
            <div className="flex items-center gap-2">
              <Info className="w-4 h-4 text-neutral-400 shrink-0" />
              <p className="text-[11px]">
                Los enlaces de descarga expiran automáticamente a los 14 días conforme al protocolo de custodia de datos.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <span className="text-[11px] font-mono">Mostrando {reports.length} reportes</span>
              <button 
                onClick={() => setToast({ message: 'Todos los reportes están sincronizados con la nube de Agrotelia.', type: 'info' })}
                className="px-2.5 py-1 rounded-lg border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-[11px] font-semibold text-neutral-700 dark:text-neutral-300"
              >
                Actualizar lista
              </button>
            </div>
          </div>

        </section>

      </div>

    </div>
  );
};
