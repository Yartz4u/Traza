import React, { useState, useEffect } from 'react';
import { 
  Download, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  Info, 
  ChevronDown,
  RotateCcw,
  XCircle,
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
  const [zone, setZone] = useState('Costa Azul');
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
    <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-12 py-6 sm:py-8 bg-n-50 text-n-950 transition-colors">
      
      {/* TOAST NOTIFICATION LOCAL */}
      {toast && (
        <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-xl shadow-xl border text-xs font-semibold animate-fadeIn ${
          toast.type === 'error'
            ? 'bg-e-10 text-e-1 border-e-1'
            : toast.type === 'success'
            ? 'bg-s-10 text-s-1 border-s-1'
            : 'bg-n-100 text-n-950 border-n-200'
        }`}>
          {toast.type === 'error' ? <AlertTriangle className="w-4 h-4 text-e-1" /> : <CheckCircle2 className="w-4 h-4 text-s-1" />}
          <span>{toast.message}</span>
        </div>
      )}

      {/* BREADCRUMB */}
      <nav className="flex items-center gap-2 mb-6 text-xs text-n-500 font-bold">
        <button 
          onClick={onNavigateToCadenas}
          className="hover:underline text-n-600"
        >
          Cadena de Productividad
        </button>
        <span>/</span>
        <span className="text-n-950">Reportes</span>
      </nav>

      {/* LAYOUT PRINCIPAL: 2 BLOQUES (IZQUIERDO = CONFIGURACIÓN, DERECHO = HISTORIAL) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* BLOQUE IZQUIERDO: GENERACIÓN DE REPORTES */}
        <section className="lg:col-span-5 bg-n-100 border border-n-200 rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-xs">
          
          <div className="pb-4 border-b border-n-200">
            <h1 className="text-xl sm:text-2xl font-extrabold text-n-950 tracking-tight">
              Generación de Reportes
            </h1>
            <p className="text-xs text-n-500 mt-1">
              Configure los parámetros para exportar datos del directorio o análisis externo.
            </p>
          </div>

          <form onSubmit={handleGenerate} className="mt-5 space-y-5">
            
            {/* 1. TIPO DE REPORTE */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-n-700">
                Tipo de Reporte
              </label>
              <div className="relative">
                <select
                  value={reportType}
                  onChange={(e) => setReportType(e.target.value)}
                  className="w-full appearance-none bg-n-50 border border-n-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-medium text-n-950 focus:outline-none focus:ring-1 focus:ring-y-600 focus:border-y-600 cursor-pointer pr-10"
                >
                  <option value="Resumen mensual de cadena">Resumen mensual de cadena</option>
                  <option value="Acopio por zona y cooperativa">Acopio por zona y cooperativa</option>
                  <option value="Trazabilidad de lotes">Trazabilidad de lotes</option>
                  <option value="Alertas y control de datos">Alertas y control de datos</option>
                </select>
                <ChevronDown className="w-4 h-4 text-n-400 absolute right-3 top-3 pointer-events-none" />
              </div>
              <p className="text-[11px] text-n-500">
                Estructura parametrizada según modelo normativo de Agrotelia.
              </p>
            </div>

            {/* 2. CADENAS PRODUCTIVAS */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-n-700">
                Cadenas productivas
              </label>

              {/* GRILLA DE 6 CADENAS EN 2 COLUMNAS */}
              <div className="grid grid-cols-2 gap-2.5">
                
                {/* CACAO */}
                <div
                  onClick={() => toggleChain('Cacao')}
                  className={`flex items-center justify-between p-2.5 rounded-xl border cursor-pointer select-none transition-all ${
                    selectedChains.includes('Cacao')
                      ? 'border-y-600 bg-n-50 text-n-950 shadow-xs'
                      : 'border-n-200 bg-n-50 text-n-700'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={selectedChains.includes('Cacao')}
                      onChange={() => {}}
                      className="accent-y-600 rounded"
                    />
                    <span className="text-xs font-bold">Cacao</span>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-s-1" />
                </div>

                {/* CAFÉ */}
                <div
                  onClick={() => toggleChain('Café')}
                  className={`flex items-center justify-between p-2.5 rounded-xl border cursor-pointer select-none transition-all ${
                    selectedChains.includes('Café')
                      ? 'border-w-1 bg-n-50 text-n-950 shadow-xs'
                      : 'border-n-200 bg-n-50 text-n-700'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={selectedChains.includes('Café')}
                      onChange={() => {}}
                      className="accent-w-1 rounded"
                    />
                    <span className="text-xs font-bold">Café</span>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-w-1" />
                </div>

                {/* ARROZ */}
                <div
                  onClick={() => toggleChain('Arroz')}
                  className={`flex items-center justify-between p-2.5 rounded-xl border cursor-pointer select-none transition-all ${
                    selectedChains.includes('Arroz')
                      ? 'border-i-1 bg-n-50 text-n-950 shadow-xs'
                      : 'border-n-200 bg-n-50 text-n-700'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={selectedChains.includes('Arroz')}
                      onChange={() => {}}
                      className="accent-i-1 rounded"
                    />
                    <span className="text-xs font-bold">Arroz</span>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-i-1" />
                </div>

                {/* MAÍZ */}
                <div className="flex items-center justify-between p-2.5 rounded-xl border border-n-200 bg-n-50/50 text-n-400 cursor-not-allowed">
                  <div className="flex items-center gap-2">
                    <input type="checkbox" disabled className="cursor-not-allowed" />
                    <span className="text-xs font-medium">Maíz</span>
                  </div>
                  <span className="text-[10px] text-n-400">Pronto</span>
                </div>

                {/* CAÑA DE AZÚCAR */}
                <div className="flex items-center justify-between p-2.5 rounded-xl border border-n-200 bg-n-50/50 text-n-400 cursor-not-allowed">
                  <div className="flex items-center gap-2">
                    <input type="checkbox" disabled className="cursor-not-allowed" />
                    <span className="text-xs font-medium truncate">Caña de Azúcar</span>
                  </div>
                  <span className="text-[10px] text-n-400">Pronto</span>
                </div>

                {/* PALMA ACEITERA */}
                <div className="flex items-center justify-between p-2.5 rounded-xl border border-n-200 bg-n-50/50 text-n-400 cursor-not-allowed">
                  <div className="flex items-center gap-2">
                    <input type="checkbox" disabled className="cursor-not-allowed" />
                    <span className="text-xs font-medium truncate">Palmera Aceitera</span>
                  </div>
                  <span className="text-[10px] text-n-400">Pronto</span>
                </div>

              </div>

              {/* AVISOS CONDICIONALES PARA CAFÉ Y ARROZ */}
              {selectedChains.includes('Café') && (
                <div className="p-2.5 rounded-xl bg-w-10 border border-w-1/30 text-[11px] text-w-1 flex items-start gap-2">
                  <Clock className="w-3.5 h-3.5 text-w-1 shrink-0 mt-0.5" />
                  <span>
                    <strong>Atención con Café:</strong> Datos operativos con rezago de 3 días por conectividad offline.
                  </span>
                </div>
              )}

              {selectedChains.includes('Arroz') && (
                <div className="p-2.5 rounded-xl bg-i-10 border border-i-1/30 text-[11px] text-i-1 flex items-start gap-2">
                  <Info className="w-3.5 h-3.5 text-i-1 shrink-0 mt-0.5" />
                  <span>
                    <strong>Atención con Arroz:</strong> Cadena en fase piloto. Cobertura en 5 de las 8 zonas.
                  </span>
                </div>
              )}
            </div>

            {/* 3. PERÍODO */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-n-700">
                Periodo de Análisis
              </label>
              <div className="relative">
                <select
                  value={period}
                  onChange={(e) => setPeriod(e.target.value)}
                  className="w-full appearance-none bg-n-50 border border-n-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-medium text-n-950 focus:outline-none focus:ring-1 focus:ring-y-600 focus:border-y-600 cursor-pointer pr-10"
                >
                  <option value="Septiembre 2026 (Cierre mensual)">Septiembre 2026 (Cierre mensual)</option>
                  <option value="Agosto 2026">Agosto 2026</option>
                  <option value="Julio 2026">Julio 2026</option>
                  <option value="Tercer Trimestre 2026 (Q3)">Tercer Trimestre 2026 (Q3)</option>
                  <option value="Año en curso 2026 (&gt;6 meses)">Año en curso 2026 (&gt;6 meses)</option>
                </select>
                <ChevronDown className="w-4 h-4 text-n-400 absolute right-3 top-3 pointer-events-none" />
              </div>
              <p className="text-[11px] text-n-500">
                Rango estándar predeterminado: Septiembre 2026.
              </p>
            </div>

            {/* 4. ZONA DE OPERACIÓN */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-n-700">
                Zona de Operación
              </label>
              <div className="relative">
                <select
                  value={zone}
                  onChange={(e) => setZone(e.target.value)}
                  className="w-full appearance-none bg-n-50 border border-n-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-medium text-n-950 focus:outline-none focus:ring-1 focus:ring-y-600 focus:border-y-600 cursor-pointer pr-10"
                >
                  <option value="Costa Azul">Costa Azul</option>
                  <option value="Río Claro">Río Claro</option>
                  <option value="Sierra Verde">Sierra Verde</option>
                  <option value="Valle Dorado">Valle Dorado</option>
                  <option value="Montealto">Montealto</option>
                  <option value="Todas las macro-zonas (5)">Todas las macro-zonas (5)</option>
                </select>
                <ChevronDown className="w-4 h-4 text-n-400 absolute right-3 top-3 pointer-events-none" />
              </div>
              <p className="text-[11px] text-n-500">
                Filtrado geográfico sobre centros de acopio.
              </p>
            </div>

            {/* 5. UNIDAD DE MEDIDA */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-n-700">
                Unidad de medida
              </label>
              <div className="grid grid-cols-2 gap-2 bg-n-50 p-1 rounded-xl border border-n-200">
                <button
                  type="button"
                  onClick={() => setUnit('t')}
                  className={`py-2 text-xs font-bold rounded-lg transition-all ${
                    unit === 't'
                      ? 'bg-n-950 text-n-50 shadow-xs'
                      : 'text-n-500 hover:text-n-900'
                  }`}
                >
                  Toneladas (t)
                </button>
                <button
                  type="button"
                  onClick={() => setUnit('qq')}
                  className={`py-2 text-xs font-bold rounded-lg transition-all ${
                    unit === 'qq'
                      ? 'bg-n-950 text-n-50 shadow-xs'
                      : 'text-n-500 hover:text-n-900'
                  }`}
                >
                  Quintales (qq)
                </button>
              </div>
            </div>

            {/* 6. FORMATO DE SALIDA */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-n-700">
                Formato de salida
              </label>
              
              <div className="grid grid-cols-2 gap-3">
                {/* OPCIÓN EXCEL / CSV */}
                <div
                  onClick={() => setFormat('XLS')}
                  className={`p-3.5 rounded-xl border-2 cursor-pointer transition-all ${
                    format === 'XLS'
                      ? 'border-y-600 bg-n-50'
                      : 'border-n-200 hover:border-n-300 bg-n-50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-s-10 text-s-1 border border-s-1/30">
                        XLS
                      </span>
                      <span className="font-bold text-xs text-n-950">
                        Excel / CSV
                      </span>
                    </div>
                    <span className={`w-3 h-3 rounded-full border-2 ${
                      format === 'XLS' ? 'border-y-600 bg-y-600' : 'border-n-400'
                    }`} />
                  </div>
                  <p className="text-[10px] text-n-500 leading-tight">
                    Matrices tabulares sin agregación previa para cruce en PowerBI, Python o modelado.
                  </p>
                </div>

                {/* OPCIÓN PDF */}
                <div
                  onClick={() => setFormat('PDF')}
                  className={`p-3.5 rounded-xl border-2 cursor-pointer transition-all ${
                    format === 'PDF'
                      ? 'border-y-600 bg-n-50'
                      : 'border-n-200 hover:border-n-300 bg-n-50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-e-10 text-e-1 border border-e-1/30">
                        PDF
                      </span>
                      <span className="font-bold text-xs text-n-950">
                        Documento PDF
                      </span>
                    </div>
                    <span className={`w-3 h-3 rounded-full border-2 ${
                      format === 'PDF' ? 'border-y-600 bg-y-600' : 'border-n-400'
                    }`} />
                  </div>
                  <p className="text-[10px] text-n-500 leading-tight">
                    Maquetado ejecutivo con gráficos vectoriales, resumen de KPI y formato.
                  </p>
                </div>
              </div>
            </div>

            {/* BOTÓN DE ACCIÓN PRINCIPAL */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3.5 px-4 rounded-xl bg-[#7DBF22] hover:bg-[#6FA81E] active:bg-[#609917] text-[#182B06] font-bold text-sm shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Generar reporte</span>
              </button>
            </div>

          </form>

        </section>

        {/* BLOQUE DERECHO: HISTORIAL DE REPORTES RECIENTES */}
        <section className="lg:col-span-7 bg-n-100 border border-n-200 rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-xs flex flex-col justify-between">
          
          <div>
            {/* HEADER DEL HISTORIAL */}
            <div className="pb-4 border-b border-n-200">
              <h2 className="text-xl sm:text-2xl font-extrabold text-n-950 tracking-tight">
                Historial de Reportes Recientes
              </h2>
              <p className="text-xs text-n-500 mt-1">
                Los reportes pesados se generan en segundo plano; puede seguir trabajando y descargarlos aquí al terminar.
              </p>
            </div>

            {/* TABLA CON LOS REPORTES */}
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-n-200 text-[11px] font-bold uppercase tracking-wider text-n-400">
                    <th className="py-2.5 px-3">Archivo & Formato</th>
                    <th className="py-2.5 px-3">Parámetros</th>
                    <th className="py-2.5 px-3">Estado Operativo</th>
                    <th className="py-2.5 px-3 text-right">Acción</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-n-200 text-xs">
                  {reports.map((item) => {
                    const isError = item.status === 'error';
                    return (
                      <tr 
                        key={item.id} 
                        className={`transition-colors ${
                          isError 
                            ? 'bg-e-10/40 border border-e-1' 
                            : 'hover:bg-n-50/50'
                        }`}
                      >
                        
                        {/* 1. ARCHIVO & FORMATO */}
                        <td className="py-4 px-3 align-top min-w-[220px]">
                          <div className="flex items-start gap-2.5">
                            <span className={`px-2 py-1 rounded-md font-bold text-xs shrink-0 mt-0.5 border ${
                              item.format === 'PDF'
                                ? 'bg-e-10 text-e-1 border-e-1/30'
                                : 'bg-s-10 text-s-1 border-s-1/30'
                            }`}>
                              {item.format}
                            </span>
                            <div>
                              <span 
                                onClick={() => item.status === 'completed' && handleDownload(item.filename)}
                                className={`font-sans font-semibold block leading-tight text-xs ${
                                  item.status === 'completed' 
                                    ? 'text-n-950 hover:underline cursor-pointer' 
                                    : isError
                                    ? 'text-e-1'
                                    : 'text-n-700'
                                }`}
                              >
                                {item.filename}
                              </span>
                              <span className="text-[10px] text-n-400 block mt-1">
                                {item.size} • {item.date}
                              </span>
                            </div>
                          </div>
                        </td>

                        {/* 2. PARÁMETROS */}
                        <td className="py-4 px-3 align-top min-w-[150px]">
                          <div className="flex flex-wrap gap-1">
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-n-50 border border-n-200 text-n-700">
                              {item.chains.join(' + ')}
                            </span>
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-n-50 border border-n-200 text-n-700">
                              {item.period}
                            </span>
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-n-50 border border-n-200 text-n-700">
                              Unidad: ({item.unit})
                            </span>
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-n-50 border border-n-200 text-n-700">
                              {item.zones}
                            </span>
                          </div>
                        </td>

                        {/* 3. ESTADO OPERATIVO */}
                        <td className="py-4 px-3 align-top min-w-[200px]">
                          
                          {/* COMPLETADO */}
                          {item.status === 'completed' && (
                            <div>
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-s-10 text-s-1 border border-s-1/30">
                                <CheckCircle2 className="w-3.5 h-3.5 text-s-1" />
                                Completado
                              </span>
                              <p className="text-[10px] text-n-400 mt-1">
                                Verificado MD5
                              </p>
                            </div>
                          )}

                          {/* GENERANDO */}
                          {item.status === 'generating' && (
                            <div className="space-y-1.5 max-w-[210px]">
                              <div className="flex items-center justify-between text-[11px]">
                                <span className="font-bold text-w-1 flex items-center gap-1">
                                  <Clock className="w-3.5 h-3.5 animate-spin" />
                                  Generando... ({item.progress || 0}%)
                                </span>
                              </div>

                              {/* BARRA DE PROGRESO EN VERDE LIMA */}
                              <div className="w-full h-1.5 rounded-full bg-n-200 overflow-hidden">
                                <div
                                  className="h-full rounded-full bg-y-400 transition-all duration-300"
                                  style={{ width: `${item.progress || 10}%` }}
                                />
                              </div>

                              <p className="text-[10px] text-n-500 truncate">
                                {item.progressStep || 'Extrayendo lotes...'}
                              </p>
                            </div>
                          )}

                          {/* ERROR */}
                          {item.status === 'error' && (
                            <div className="space-y-1">
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-e-10 text-e-1 border border-e-1/40">
                                <AlertTriangle className="w-3.5 h-3.5 text-e-1" />
                                Error de red
                              </span>
                              <p className="text-[10px] text-e-1 leading-tight mt-1 max-w-[210px]">
                                {item.errorMessage || 'Timeout de conexión con nodo remoto.'}
                              </p>
                            </div>
                          )}

                        </td>

                        {/* 4. ACCIÓN */}
                        <td className="py-4 px-3 align-top text-right">
                          
                          {item.status === 'completed' && (
                            <button
                              onClick={() => handleDownload(item.filename)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-n-200 hover:bg-n-200/50 text-xs font-bold text-n-950 transition-colors shadow-xs"
                              title="Descargar archivo"
                            >
                              <Download className="w-3.5 h-3.5 text-n-600" />
                              <span>Descargar</span>
                            </button>
                          )}

                          {item.status === 'generating' && (
                            <button
                              onClick={() => handleCancel(item.id)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-n-200 hover:bg-e-10 text-[11px] font-bold text-n-500 hover:text-e-1 transition-colors"
                              title="Cancelar proceso"
                            >
                              <XCircle className="w-3.5 h-3.5" />
                              <span>Cancelar</span>
                            </button>
                          )}

                          {item.status === 'error' && (
                            <button
                              onClick={() => handleRetry(item.id)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-e-1 text-white text-xs font-bold hover:opacity-90 transition-all shadow-xs"
                              title="Reintentar reporte"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                              <span>Reintentar</span>
                            </button>
                          )}

                        </td>

                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* FOOTER DEL HISTORIAL */}
          <div className="pt-4 mt-4 border-t border-n-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-n-500">
            <div className="flex items-center gap-2">
              <Info className="w-4 h-4 text-n-400 shrink-0" />
              <p className="text-[11px]">
                Los enlaces de descarga expiran automáticamente a los 14 días conforme al protocolo de custodia de datos.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <span className="text-[11px] tabular-nums text-n-400">Mostrando {reports.length} de 28 reportes</span>
              <button 
                onClick={() => setToast({ message: 'Historial completo sincronizado.', type: 'info' })}
                className="text-[11px] font-bold text-n-950 hover:underline"
              >
                Ver historial completo
              </button>
            </div>
          </div>

        </section>

      </div>

    </div>
  );
};
