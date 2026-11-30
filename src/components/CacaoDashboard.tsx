import React, { useState } from 'react';
import { 
  TrendingUp, 
  MapPin, 
  Layers, 
  Search, 
  Building2, 
  FileSpreadsheet, 
  AlertTriangle, 
  Info, 
  ChevronDown, 
  ChevronUp, 
  ShieldAlert, 
  Calendar,
  Check,
  ArrowRight
} from 'lucide-react';
import { User, WeightUnit } from '../types';

interface CacaoDashboardProps {
  currentUser?: User;
  onNavigateToReports: (preloadParams?: { chain: string; period: string; unit: WeightUnit }) => void;
  onNavigateToAntesala: () => void;
  unit: WeightUnit;
  setUnit: (unit: WeightUnit) => void;
}

export const CacaoDashboard: React.FC<CacaoDashboardProps> = ({
  onNavigateToReports,
  onNavigateToAntesala,
  unit,
  setUnit
}) => {
  const [selectedPeriod, setSelectedPeriod] = useState('Mes');
  const [searchFilter, setSearchFilter] = useState('');
  const [activeTooltip, setActiveTooltip] = useState<number | null>(null);

  // DROPDOWN DE CADENAS (CACAO, CAFÉ, ARROZ)
  const [chainDropdownOpen, setChainDropdownOpen] = useState(false);
  const [selectedChainView, setSelectedChainView] = useState<'cacao' | 'cafe' | 'arroz'>('cacao');

  // ACCORDIONS DE ALERTAS
  const [openAccordions, setOpenAccordions] = useState<Record<string, boolean>>({
    calidad: true,
    reporte: false,
    consistencia: false,
    certificacion: false
  });

  const toggleAccordion = (key: string) => {
    setOpenAccordions(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const isQQ = unit === 'qq';

  // 10 INDICADORES EXACTOS DE FIGMA CACAO-2.1 / CACAO-2.2
  const kpiDefinitions: Record<number, string> = {
    1: 'Volumen neto de grano de cacao seco listo para almacenamiento o exportación (humedad ≤ 7,5%).',
    2: 'Masa húmeda de cacao en pulpa entregada en los centros de beneficio y cajones de fermentación.',
    3: 'Porcentaje de grano seco obtenido tras los procesos de fermentación y secado solar.',
    4: 'Porcentaje de granos con grado de fermentación óptimo verificado mediante prueba de corte física.',
    5: 'Humedad certificada en sacos para evitar moho durante transporte y exportación internacional.',
    6: 'Partidas registradas y georreferenciadas con certificación de deforestación cero EUDR.',
    7: 'Volumen despachado a puertos internacionales con certificados aduaneros.',
    8: 'Liquidación oficial cancelada al agricultor por unidad entregada en punto de acopio.',
    9: 'Productores registrados en el censo con polígono GPS que realizaron entregas este mes.',
    10: 'Asociaciones de productores con báscula electrónica calibrada conectada a TRAZA.'
  };

  // DATOS MENSUALES (ENE - SEP 2026)
  // Coordenadas calculadas en porcentaje para renderizado SVG + HTML sin deformación
  const monthlyData = isQQ
    ? [
        { month: 'Ene', label: '85.000', x: 5.5, y: 55.4 },
        { month: 'Feb', label: '78.696', x: 16.6, y: 64.8 },
        { month: 'Mar', label: '75.652', x: 27.7, y: 69.4 },
        { month: 'Abr', label: '85.870', x: 38.8, y: 54.0 },
        { month: 'May', label: '95.217', x: 50.0, y: 40.0 },
        { month: 'Jun', label: '102.174', x: 61.1, y: 29.6 },
        { month: 'Jul', label: '90.217', x: 72.2, y: 47.5 },
        { month: 'Ago', label: '98.696', x: 83.3, y: 34.8 },
        { month: 'Sep *', label: '104.783 qq', x: 94.4, y: 25.7, current: true }
      ]
    : [
        { month: 'Ene', label: '3.910', x: 5.5, y: 55.4 },
        { month: 'Feb', label: '3.620', x: 16.6, y: 64.8 },
        { month: 'Mar', label: '3.480', x: 27.7, y: 69.4 },
        { month: 'Abr', label: '3.950', x: 38.8, y: 54.0 },
        { month: 'May', label: '4.380', x: 50.0, y: 40.0 },
        { month: 'Jun', label: '4.700', x: 61.1, y: 29.6 },
        { month: 'Jul', label: '4.150', x: 72.2, y: 47.5 },
        { month: 'Ago', label: '4.540', x: 83.3, y: 34.8 },
        { month: 'Sep *', label: '4.820 t', x: 94.4, y: 25.7, current: true }
      ];

  // SVG PATH GENERADO A PARTIR DE LAS COORDENADAS
  const svgLinePath = `M ${monthlyData.map(d => `${d.x},${d.y}`).join(' L ')}`;
  const svgAreaPath = `${svgLinePath} L 94.4,90 L 5.5,90 Z`;

  // ACOPIO POR ZONA
  const totalAcopio = isQQ ? '100.217 qq' : '4.610 t';
  const zones = [
    { 
      name: 'Costa Azul', 
      val: isQQ ? '34.130 qq' : '1.570 t', 
      pct: '34,1 %', 
      widthPct: 34.1, 
      status: 'normal' 
    },
    { 
      name: 'Río Claro', 
      val: isQQ ? '25.217 qq' : '1.160 t', 
      pct: '25,2 %', 
      widthPct: 25.2, 
      status: 'normal' 
    },
    { 
      name: 'Sierra Verde', 
      val: isQQ ? '17.826 qq' : '820 t', 
      pct: '17,8 %', 
      widthPct: 17.8, 
      status: 'normal' 
    },
    { 
      name: 'Valle Dorado', 
      val: isQQ ? '13.261 qq' : '610 t', 
      pct: '13,2 %', 
      widthPct: 13.2, 
      status: 'normal' 
    },
    { 
      name: 'Montealto', 
      val: isQQ ? '9.783 qq' : '450 t', 
      pct: '9,8 %', 
      widthPct: 9.8, 
      status: 'normal' 
    },
    { 
      name: 'Península de San Elías y Archipiélago del Sur', 
      val: '', 
      pct: '', 
      desc: 'Falla de enlace satelital >48h (No indica producción cero)', 
      status: 'sin_reporte' 
    }
  ];

  // TOP 5 COOPERATIVAS
  const cooperatives = [
    { 
      rank: 1, 
      name: 'Coop. Cacao Fino del Litoral', 
      val: isQQ ? '13.478 qq' : '620 t', 
      zone: 'Costa Azul · 420 socios' 
    },
    { 
      rank: 2, 
      name: 'Asoc. de Productores de Río Claro', 
      val: isQQ ? '11.739 qq' : '540 t', 
      zone: 'Río Claro · 380 socios' 
    },
    { 
      rank: 3, 
      name: 'Coop. Sierra Verde Unida', 
      val: isQQ ? '8.913 qq' : '410 t', 
      zone: 'Sierra Verde · 290 socios' 
    },
    { 
      rank: 4, 
      name: 'Coop. Mujeres Cacaoteras Valle Dorado', 
      val: isQQ ? '8.261 qq' : '380 t', 
      zone: 'Valle Dorado · 310 socias' 
    },
    { 
      rank: 5, 
      name: 'Coop. Montealto', 
      val: isQQ ? '5.652 qq' : '260 t', 
      zone: 'Montealto · 210 socios' 
    }
  ];

  const currentChainName = selectedChainView === 'cacao' ? 'Cacao' : selectedChainView === 'cafe' ? 'Café' : 'Arroz';

  return (
    <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-12 py-6 sm:py-8 bg-n-50 text-n-950 font-sans transition-colors">
      
      {/* 1. TOOLBAR SUPERIOR: BUSCADOR + PERÍODO */}
      <div className="bg-n-100 border border-n-200 rounded-2xl p-3 sm:px-5 sm:py-3 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-3 mb-6">
        
        {/* BUSCADOR */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-n-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchFilter}
            onChange={e => setSearchFilter(e.target.value)}
            placeholder="Buscar centro de acopio..."
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-n-200 bg-n-50 text-xs sm:text-sm text-n-950 placeholder:text-n-400 focus:outline-none focus:ring-1 focus:ring-y-600 focus:border-y-600 transition-colors"
          />
        </div>

        {/* SELECTOR DE PERÍODO */}
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap justify-end">
          <span className="text-xs font-bold text-n-500 hidden sm:inline">Periodo:</span>
          
          <div className="flex items-center bg-n-50 p-1 rounded-xl border border-n-200">
            {['Día', 'Semana', 'Mes', 'Trimestre', 'Año'].map(p => (
              <button
                key={p}
                onClick={() => setSelectedPeriod(p)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  selectedPeriod === p
                    ? 'bg-n-950 text-n-50 shadow-xs'
                    : 'text-n-500 hover:text-n-900'
                }`}
              >
                {p}
              </button>
            ))}
          </div>

          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#1F2922] dark:border-n-300 bg-transparent text-n-950 text-xs font-bold transition-colors hover:bg-n-200/50 cursor-pointer">
            <Calendar className="w-3.5 h-3.5 text-n-500" />
            <span className="hidden sm:inline">Rango personalizado</span>
          </button>
        </div>

      </div>

      {/* 2. BREADCRUMB & CABECERA: DESPLEGABLE "RESUMEN DE CACAO ⌄" */}
      <div className="my-6">
        
        {/* BREADCRUMB */}
        <nav className="flex items-center gap-2 mb-3 text-xs font-semibold text-n-500">
          <button
            onClick={onNavigateToAntesala}
            className="hover:underline text-n-600 cursor-pointer"
          >
            Cadena de Productividad
          </button>
          <span>/</span>
          <span className="text-[#2E3830] dark:text-n-950 font-bold">{currentChainName}</span>
        </nav>

        {/* HEADER PRINCIPAL */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-n-200">
          
          {/* TÍTULO CON DESPLEGABLE INTERACTIVO */}
          <div className="relative">
            <button
              onClick={() => setChainDropdownOpen(!chainDropdownOpen)}
              className="group flex items-center gap-2 text-2xl sm:text-3xl font-bold text-[#2E3830] dark:text-n-950 tracking-tight hover:opacity-90 transition-opacity cursor-pointer text-left"
              title="Cambiar cadena productiva"
            >
              <span>Resumen de {currentChainName}</span>
              <ChevronDown className={`w-5 h-5 text-n-400 group-hover:text-y-600 transition-transform ${chainDropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            
            <p className="text-xs sm:text-sm text-n-500 mt-1">
              Año · ene – sep 2026 · Datos actualizados hace 2 horas · Volúmenes en {isQQ ? 'quintales (qq)' : 'toneladas (t)'}
            </p>

            {/* MENÚ DESPLEGABLE CON SOMBRA */}
            {chainDropdownOpen && (
              <div className="absolute left-0 top-full mt-2 w-64 rounded-xl bg-n-100 border border-n-200 shadow-xl z-50 py-1.5 animate-fadeIn">
                <div className="px-3.5 py-1.5 text-[11px] font-bold text-n-400 uppercase tracking-wider border-b border-n-200">
                  Cambiar cadena
                </div>

                <button
                  onClick={() => { setSelectedChainView('cacao'); setChainDropdownOpen(false); }}
                  className={`w-full px-3.5 py-2.5 text-left text-xs font-bold flex items-center justify-between transition-colors ${
                    selectedChainView === 'cacao'
                      ? 'bg-y-400/20 text-y-800 dark:text-y-400'
                      : 'text-n-800 hover:bg-n-200/50'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-s-1" />
                    <span>Cacao (Detalle completo)</span>
                  </span>
                  {selectedChainView === 'cacao' && <Check className="w-4 h-4 text-y-600" />}
                </button>

                <button
                  onClick={() => { setSelectedChainView('cafe'); setChainDropdownOpen(false); }}
                  className={`w-full px-3.5 py-2.5 text-left text-xs font-bold flex items-center justify-between transition-colors ${
                    selectedChainView === 'cafe'
                      ? 'bg-y-400/20 text-y-800 dark:text-y-400'
                      : 'text-n-800 hover:bg-n-200/50'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-w-1" />
                    <span>Café (Próximamente)</span>
                  </span>
                  {selectedChainView === 'cafe' && <Check className="w-4 h-4 text-y-600" />}
                </button>

                <button
                  onClick={() => { setSelectedChainView('arroz'); setChainDropdownOpen(false); }}
                  className={`w-full px-3.5 py-2.5 text-left text-xs font-bold flex items-center justify-between transition-colors ${
                    selectedChainView === 'arroz'
                      ? 'bg-y-400/20 text-y-800 dark:text-y-400'
                      : 'text-n-800 hover:bg-n-200/50'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-i-1" />
                    <span>Arroz (Próximamente)</span>
                  </span>
                  {selectedChainView === 'arroz' && <Check className="w-4 h-4 text-y-600" />}
                </button>
              </div>
            )}
          </div>

          {/* DERECHA: SELECTOR DE UNIDAD + BOTÓN GENERAR REPORTE */}
          <div className="flex flex-wrap items-center gap-3">
            
            {/* SELECTOR SEGMENTADO DE UNIDAD */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-n-500 hidden sm:inline">
                Unidad de Volumen: <span className="font-normal text-n-400">(1 qq = 46 kg)</span>
              </span>
              <div className="flex items-center bg-n-100 p-1 rounded-xl border border-n-200">
                <button
                  onClick={() => setUnit('t')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    unit === 't'
                      ? 'bg-n-950 text-n-50 shadow-xs'
                      : 'text-n-500 hover:text-n-900'
                  }`}
                >
                  Toneladas
                </button>
                <button
                  onClick={() => setUnit('qq')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    unit === 'qq'
                      ? 'bg-n-950 text-n-50 shadow-xs'
                      : 'text-n-500 hover:text-n-900'
                  }`}
                >
                  Quintales
                </button>
              </div>
            </div>

            {/* BOTÓN VERDE LIMA "GENERAR REPORTE" */}
            <button
              onClick={() => onNavigateToReports({ chain: 'Cacao', period: 'Septiembre 2026', unit })}
              className="px-5 py-2.5 rounded-xl bg-[#7DBF22] hover:bg-[#6FA81E] active:bg-[#609917] text-[#182B06] font-bold text-xs sm:text-sm shadow-xs transition-all flex items-center gap-2 cursor-pointer"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Generar reporte</span>
            </button>

          </div>
        </div>

      </div>

      {/* AVISO LIMPIO SI SE SELECCIONA CAFÉ O ARROZ DESDE EL DESPLEGABLE */}
      {selectedChainView !== 'cacao' && (
        <div className="mb-8 p-4 rounded-2xl bg-n-100 border border-n-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm animate-fadeIn">
          <div className="flex items-center gap-3">
            <span className={`w-3 h-3 rounded-full ${selectedChainView === 'cafe' ? 'bg-w-1' : 'bg-i-1'}`} />
            <div>
              <p className="text-xs font-bold text-[#2E3830] dark:text-n-950">
                Módulo de {currentChainName}: Fuera de alcance en este prototipo operativo.
              </p>
              <p className="text-[11px] text-n-500">
                El sistema de trazabilidad profunda con indicadores de beneficio está configurado para la cadena de Cacao.
              </p>
            </div>
          </div>

          <button
            onClick={() => setSelectedChainView('cacao')}
            className="px-3.5 py-1.5 rounded-xl bg-[#7DBF22] hover:bg-[#6FA81E] text-[#182B06] font-bold text-xs shadow-xs transition-all flex items-center gap-1.5 w-fit cursor-pointer"
          >
            <span>Volver a Cacao</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 4. LOS 10 INDICADORES DE "PRODUCCIÓN Y BENEFICIO" (IGUALES AL FIGMA) */}
      {/* ========================================================================= */}
      <div className="my-8 p-5 sm:p-6 rounded-2xl border border-n-200 bg-n-100 shadow-sm">
        
        {/* CABECERA: TÍTULO + PILL SEPTIEMBRE 2026 */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <h2 className="text-lg font-bold text-[#2E3830] dark:text-n-950">
            Producción y Beneficio
          </h2>
          <span className="w-fit px-2.5 py-0.5 rounded-full text-xs font-semibold bg-n-50 text-n-600 border border-n-200">
            Septiembre 2026
          </span>
        </div>

        {/* LÍNEA DIVISORIA */}
        <hr className="mb-4 border-n-200" />

        {/* GRILLA DE 5x2 (10 TARJETAS LIMPIAS) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          
          {/* 1. CACAO SECO PRODUCIDO */}
          <div className="p-3.5 rounded-xl border border-n-200 bg-n-50 flex flex-col justify-between shadow-xs">
            <div>
              <div className="flex items-center justify-between gap-1 mb-1">
                <span className="text-xs font-semibold text-n-600 truncate">
                  Cacao seco producido
                </span>
                
                {/* TOOLTIP */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setActiveTooltip(activeTooltip === 1 ? null : 1)}
                    onMouseEnter={() => setActiveTooltip(1)}
                    onMouseLeave={() => setActiveTooltip(null)}
                    className="p-0.5 text-n-400 hover:text-n-700 cursor-pointer"
                    aria-label="Definición"
                  >
                    <Info className="w-3.5 h-3.5" />
                  </button>
                  {activeTooltip === 1 && (
                    <div className="absolute right-0 bottom-full mb-2 w-56 p-2.5 rounded-xl bg-[#141815] text-white text-[11px] leading-relaxed shadow-xl z-50 pointer-events-none border border-[#2A312C] animate-fadeIn">
                      <p className="font-bold text-y-400 mb-0.5">Cacao seco producido</p>
                      <p className="text-neutral-200">{kpiDefinitions[1]}</p>
                      <div className="absolute right-2 top-full w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-[#141815]" />
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-baseline justify-between gap-1 mt-1">
                <p className="text-lg sm:text-xl font-bold text-[#2E3830] dark:text-n-950 tabular-nums">
                  {isQQ ? '104.783 qq' : '4.820 t'}
                </p>
                <span className="text-xs font-bold text-s-1">
                  ↗ +6,2%
                </span>
              </div>
            </div>

            <div className="mt-3 pt-2 border-t border-n-200">
              <div className="flex items-center justify-between text-[10px] text-n-500">
                <span>{isQQ ? 'Meta: 113.913 qq' : 'Meta: 5.240 t'}</span>
                <span className="text-s-1 font-bold">92.0%</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-n-200 overflow-hidden mt-1.5">
                <div className="h-full rounded-full bg-s-1 transition-all duration-500" style={{ width: '92%' }} />
              </div>
            </div>
          </div>

          {/* 2. CACAO EN BABA COSECHADO */}
          <div className="p-3.5 rounded-xl border border-n-200 bg-n-50 flex flex-col justify-between shadow-xs">
            <div>
              <div className="flex items-center justify-between gap-1 mb-1">
                <span className="text-xs font-semibold text-n-600 truncate">
                  Cacao en baba cosechado
                </span>
                
                {/* TOOLTIP */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setActiveTooltip(activeTooltip === 2 ? null : 2)}
                    onMouseEnter={() => setActiveTooltip(2)}
                    onMouseLeave={() => setActiveTooltip(null)}
                    className="p-0.5 text-n-400 hover:text-n-700 cursor-pointer"
                    aria-label="Definición"
                  >
                    <Info className="w-3.5 h-3.5" />
                  </button>
                  {activeTooltip === 2 && (
                    <div className="absolute right-0 bottom-full mb-2 w-56 p-2.5 rounded-xl bg-[#141815] text-white text-[11px] leading-relaxed shadow-xl z-50 pointer-events-none border border-[#2A312C] animate-fadeIn">
                      <p className="font-bold text-y-400 mb-0.5">Cacao en baba cosechado</p>
                      <p className="text-neutral-200">{kpiDefinitions[2]}</p>
                      <div className="absolute right-2 top-full w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-[#141815]" />
                    </div>
                  )}
                </div>
              </div>

              <p className="text-lg sm:text-xl font-bold text-[#2E3830] dark:text-n-950 mt-1 tabular-nums">
                {isQQ ? '261.739 qq' : '12.050 t'}
              </p>
            </div>

            <div className="mt-3 pt-2 border-t border-n-200 text-[11px] text-n-500">
              Ingreso fresco desde fincas
            </div>
          </div>

          {/* 3. RENDIMIENTO DE BENEFICIO */}
          <div className="p-3.5 rounded-xl border border-n-200 bg-n-50 flex flex-col justify-between shadow-xs">
            <div>
              <div className="flex items-center justify-between gap-1 mb-1">
                <span className="text-xs font-semibold text-n-600 truncate">
                  Rendimiento de beneficio
                </span>
                
                {/* TOOLTIP */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setActiveTooltip(activeTooltip === 3 ? null : 3)}
                    onMouseEnter={() => setActiveTooltip(3)}
                    onMouseLeave={() => setActiveTooltip(null)}
                    className="p-0.5 text-n-400 hover:text-n-700 cursor-pointer"
                    aria-label="Definición"
                  >
                    <Info className="w-3.5 h-3.5" />
                  </button>
                  {activeTooltip === 3 && (
                    <div className="absolute right-0 bottom-full mb-2 w-56 p-2.5 rounded-xl bg-[#141815] text-white text-[11px] leading-relaxed shadow-xl z-50 pointer-events-none border border-[#2A312C] animate-fadeIn">
                      <p className="font-bold text-y-400 mb-0.5">Rendimiento de beneficio</p>
                      <p className="text-neutral-200">{kpiDefinitions[3]}</p>
                      <div className="absolute right-2 top-full w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-[#141815]" />
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-baseline justify-between gap-1 mt-1">
                <p className="text-lg sm:text-xl font-bold text-[#2E3830] dark:text-n-950 tabular-nums">
                  40,0 %
                </p>
                <span className="text-xs font-bold text-s-1">
                  Óptimo (+0.8%)
                </span>
              </div>
            </div>

            <div className="mt-3 pt-2 border-t border-n-200 text-[11px] text-n-500">
              Ratio grano seco / baba
            </div>
          </div>

          {/* 4. FERMENTACIÓN PROMEDIO */}
          <div className="p-3.5 rounded-xl border border-n-200 bg-n-50 flex flex-col justify-between shadow-xs">
            <div>
              <div className="flex items-center justify-between gap-1 mb-1">
                <span className="text-xs font-semibold text-n-600 truncate">
                  Fermentación promedio
                </span>
                
                {/* TOOLTIP */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setActiveTooltip(activeTooltip === 4 ? null : 4)}
                    onMouseEnter={() => setActiveTooltip(4)}
                    onMouseLeave={() => setActiveTooltip(null)}
                    className="p-0.5 text-n-400 hover:text-n-700 cursor-pointer"
                    aria-label="Definición"
                  >
                    <Info className="w-3.5 h-3.5" />
                  </button>
                  {activeTooltip === 4 && (
                    <div className="absolute right-0 bottom-full mb-2 w-56 p-2.5 rounded-xl bg-[#141815] text-white text-[11px] leading-relaxed shadow-xl z-50 pointer-events-none border border-[#2A312C] animate-fadeIn">
                      <p className="font-bold text-y-400 mb-0.5">Fermentación promedio</p>
                      <p className="text-neutral-200">{kpiDefinitions[4]}</p>
                      <div className="absolute right-2 top-full w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-[#141815]" />
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-baseline justify-between gap-1 mt-1">
                <div className="flex items-baseline">
                  <p className="text-lg sm:text-xl font-bold text-[#2E3830] dark:text-n-950 tabular-nums">
                    78 %
                  </p>
                  <span className="text-xs font-semibold text-n-500 ml-1.5">Mín: 75%</span>
                </div>
                <span className="border border-s-1 text-s-1 bg-s-10/40 text-[10px] font-bold px-2 py-0.5 rounded-full">
                  Cumple
                </span>
              </div>
            </div>

            <div className="mt-3 pt-2 border-t border-n-200 text-[11px] text-n-500">
              Prueba de corte en seco
            </div>
          </div>

          {/* 5. HUMEDAD PROMEDIO */}
          <div className="p-3.5 rounded-xl border border-n-200 bg-n-50 flex flex-col justify-between shadow-xs">
            <div>
              <div className="flex items-center justify-between gap-1 mb-1">
                <span className="text-xs font-semibold text-n-600 truncate">
                  Humedad promedio
                </span>
                
                {/* TOOLTIP */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setActiveTooltip(activeTooltip === 5 ? null : 5)}
                    onMouseEnter={() => setActiveTooltip(5)}
                    onMouseLeave={() => setActiveTooltip(null)}
                    className="p-0.5 text-n-400 hover:text-n-700 cursor-pointer"
                    aria-label="Definición"
                  >
                    <Info className="w-3.5 h-3.5" />
                  </button>
                  {activeTooltip === 5 && (
                    <div className="absolute right-0 bottom-full mb-2 w-56 p-2.5 rounded-xl bg-[#141815] text-white text-[11px] leading-relaxed shadow-xl z-50 pointer-events-none border border-[#2A312C] animate-fadeIn">
                      <p className="font-bold text-y-400 mb-0.5">Humedad promedio</p>
                      <p className="text-neutral-200">{kpiDefinitions[5]}</p>
                      <div className="absolute right-2 top-full w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-[#141815]" />
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-baseline justify-between gap-1 mt-1">
                <div className="flex items-baseline">
                  <p className="text-lg sm:text-xl font-bold text-[#2E3830] dark:text-n-950 tabular-nums">
                    7,2 %
                  </p>
                  <span className="text-xs font-semibold text-n-500 ml-1.5">Máx: 7,5%</span>
                </div>
                <span className="border border-s-1 text-s-1 bg-s-10/40 text-[10px] font-bold px-2 py-0.5 rounded-full">
                  Seguro
                </span>
              </div>
            </div>

            <div className="mt-3 pt-2 border-t border-n-200 text-[11px] text-n-500">
              Parámetro para estiba/sacos
            </div>
          </div>

          {/* 6. LOTES BENEFICIADOS */}
          <div className="p-3.5 rounded-xl border border-n-200 bg-n-50 flex flex-col justify-between shadow-xs">
            <div>
              <div className="flex items-center justify-between gap-1 mb-1">
                <span className="text-xs font-semibold text-n-600 truncate">
                  Lotes beneficiados
                </span>
                
                {/* TOOLTIP */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setActiveTooltip(activeTooltip === 6 ? null : 6)}
                    onMouseEnter={() => setActiveTooltip(6)}
                    onMouseLeave={() => setActiveTooltip(null)}
                    className="p-0.5 text-n-400 hover:text-n-700 cursor-pointer"
                    aria-label="Definición"
                  >
                    <Info className="w-3.5 h-3.5" />
                  </button>
                  {activeTooltip === 6 && (
                    <div className="absolute right-0 bottom-full mb-2 w-56 p-2.5 rounded-xl bg-[#141815] text-white text-[11px] leading-relaxed shadow-xl z-50 pointer-events-none border border-[#2A312C] animate-fadeIn">
                      <p className="font-bold text-y-400 mb-0.5">Lotes beneficiados</p>
                      <p className="text-neutral-200">{kpiDefinitions[6]}</p>
                      <div className="absolute right-2 top-full w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-[#141815]" />
                    </div>
                  )}
                </div>
              </div>

              <p className="text-lg sm:text-xl font-bold text-[#2E3830] dark:text-n-950 mt-1 tabular-nums">
                1.402 Lotes
              </p>
            </div>

            <div className="mt-3 pt-2 border-t border-n-200 text-[11px] text-n-500">
              100% trazables con código QR
            </div>
          </div>

          {/* 7. EXPORTADO (EUDR READY) */}
          <div className="p-3.5 rounded-xl border border-n-200 bg-n-50 flex flex-col justify-between shadow-xs">
            <div>
              <div className="flex items-center justify-between gap-1 mb-1">
                <span className="text-xs font-semibold text-n-600 truncate">
                  Exportado (EUDR Ready)
                </span>
                
                {/* TOOLTIP */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setActiveTooltip(activeTooltip === 7 ? null : 7)}
                    onMouseEnter={() => setActiveTooltip(7)}
                    onMouseLeave={() => setActiveTooltip(null)}
                    className="p-0.5 text-n-400 hover:text-n-700 cursor-pointer"
                    aria-label="Definición"
                  >
                    <Info className="w-3.5 h-3.5" />
                  </button>
                  {activeTooltip === 7 && (
                    <div className="absolute right-0 bottom-full mb-2 w-56 p-2.5 rounded-xl bg-[#141815] text-white text-[11px] leading-relaxed shadow-xl z-50 pointer-events-none border border-[#2A312C] animate-fadeIn">
                      <p className="font-bold text-y-400 mb-0.5">Exportado (EUDR Ready)</p>
                      <p className="text-neutral-200">{kpiDefinitions[7]}</p>
                      <div className="absolute right-2 top-full w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-[#141815]" />
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-baseline justify-between gap-1 mt-1">
                <p className="text-lg sm:text-xl font-bold text-[#2E3830] dark:text-n-950 tabular-nums">
                  {isQQ ? '70.435 qq' : '3.240 t'}
                </p>
                <span className="text-xs font-medium text-n-500">
                  67,2% del seco
                </span>
              </div>
            </div>

            <div className="mt-3 pt-2 border-t border-n-200 text-[11px] text-n-500">
              Hacia Europa & Norteamérica
            </div>
          </div>

          {/* 8. PRECIO PROMEDIO AL PRODUCTOR */}
          <div className="p-3.5 rounded-xl border border-n-200 bg-n-50 flex flex-col justify-between shadow-xs">
            <div>
              <div className="flex items-center justify-between gap-1 mb-1">
                <span className="text-xs font-semibold text-n-600 truncate">
                  Precio promedio al productor
                </span>
                
                {/* TOOLTIP */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setActiveTooltip(activeTooltip === 8 ? null : 8)}
                    onMouseEnter={() => setActiveTooltip(8)}
                    onMouseLeave={() => setActiveTooltip(null)}
                    className="p-0.5 text-n-400 hover:text-n-700 cursor-pointer"
                    aria-label="Definición"
                  >
                    <Info className="w-3.5 h-3.5" />
                  </button>
                  {activeTooltip === 8 && (
                    <div className="absolute right-0 bottom-full mb-2 w-56 p-2.5 rounded-xl bg-[#141815] text-white text-[11px] leading-relaxed shadow-xl z-50 pointer-events-none border border-[#2A312C] animate-fadeIn">
                      <p className="font-bold text-y-400 mb-0.5">Precio promedio al productor</p>
                      <p className="text-neutral-200">{kpiDefinitions[8]}</p>
                      <div className="absolute right-2 top-full w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-[#141815]" />
                    </div>
                  )}
                </div>
              </div>

              <p className="text-lg sm:text-xl font-bold text-[#2E3830] dark:text-n-950 mt-1 tabular-nums">
                {isQQ ? '135,70 USD/qq' : '2.950 USD/t'}
              </p>
            </div>

            <div className="mt-3 pt-2 border-t border-n-200 text-[11px] text-n-500">
              Ingreso fresco desde fincas
            </div>
          </div>

          {/* 9. PRODUCTORES ACTIVOS */}
          <div className="p-3.5 rounded-xl border border-n-200 bg-n-50 flex flex-col justify-between shadow-xs">
            <div>
              <div className="flex items-center justify-between gap-1 mb-1">
                <span className="text-xs font-semibold text-n-600 truncate">
                  Productores activos
                </span>
                
                {/* TOOLTIP */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setActiveTooltip(activeTooltip === 9 ? null : 9)}
                    onMouseEnter={() => setActiveTooltip(9)}
                    onMouseLeave={() => setActiveTooltip(null)}
                    className="p-0.5 text-n-400 hover:text-n-700 cursor-pointer"
                    aria-label="Definición"
                  >
                    <Info className="w-3.5 h-3.5" />
                  </button>
                  {activeTooltip === 9 && (
                    <div className="absolute right-0 bottom-full mb-2 w-56 p-2.5 rounded-xl bg-[#141815] text-white text-[11px] leading-relaxed shadow-xl z-50 pointer-events-none border border-[#2A312C] animate-fadeIn">
                      <p className="font-bold text-y-400 mb-0.5">Productores activos</p>
                      <p className="text-neutral-200">{kpiDefinitions[9]}</p>
                      <div className="absolute right-2 top-full w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-[#141815]" />
                    </div>
                  )}
                </div>
              </div>

              <p className="text-lg sm:text-xl font-bold text-[#2E3830] dark:text-n-950 mt-1 tabular-nums">
                5.380 familias
              </p>
            </div>

            <div className="mt-3 pt-2 border-t border-n-200 text-[11px] text-n-500">
              Censo georreferenciado activo
            </div>
          </div>

          {/* 10. COOPERATIVAS ACTIVAS */}
          <div className="p-3.5 rounded-xl border border-n-200 bg-n-50 flex flex-col justify-between shadow-xs">
            <div>
              <div className="flex items-center justify-between gap-1 mb-1">
                <span className="text-xs font-semibold text-n-600 truncate">
                  Cooperativas activas
                </span>
                
                {/* TOOLTIP */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setActiveTooltip(activeTooltip === 10 ? null : 10)}
                    onMouseEnter={() => setActiveTooltip(10)}
                    onMouseLeave={() => setActiveTooltip(null)}
                    className="p-0.5 text-n-400 hover:text-n-700 cursor-pointer"
                    aria-label="Definición"
                  >
                    <Info className="w-3.5 h-3.5" />
                  </button>
                  {activeTooltip === 10 && (
                    <div className="absolute right-0 bottom-full mb-2 w-56 p-2.5 rounded-xl bg-[#141815] text-white text-[11px] leading-relaxed shadow-xl z-50 pointer-events-none border border-[#2A312C] animate-fadeIn">
                      <p className="font-bold text-y-400 mb-0.5">Cooperativas activas</p>
                      <p className="text-neutral-200">{kpiDefinitions[10]}</p>
                      <div className="absolute right-2 top-full w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-[#141815]" />
                    </div>
                  )}
                </div>
              </div>

              <p className="text-lg sm:text-xl font-bold text-[#2E3830] dark:text-n-950 mt-1 tabular-nums">
                96 entidades
              </p>
            </div>

            <div className="mt-3 pt-2 border-t border-n-200 text-[11px] text-n-500">
              En 6 zonas agroforestales
            </div>
          </div>

        </div>
      </div>

      {/* ========================================================================= */}
      {/* 5. EVOLUCIÓN MENSUAL (GRÁFICA SIN DEFORMACIÓN, CÍRCULOS PERFECTOS) */}
      {/* ========================================================================= */}
      <div className="my-8 p-5 sm:p-6 rounded-2xl border border-n-200 bg-n-100 shadow-sm">
        
        {/* CABECERA DE LA GRÁFICA */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <h2 className="text-lg font-bold text-[#2E3830] dark:text-n-950 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[#A46434]" />
              Evolución Mensual de Producción de Cacao Seco (2026)
            </h2>
            <p className="text-xs text-n-500 mt-0.5">
              {isQQ
                ? 'Datos consolidados de Enero a Septiembre · Acumulado anual: 796.739 qq'
                : 'Datos consolidados de Enero a Septiembre · Acumulado anual: 36.650 t'}
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs font-semibold text-n-500">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[#A46434] inline-block shadow-xs" /> Grano Seco
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-4 border-b border-dashed border-n-400 inline-block" />
              Meta ({isQQ ? '113.913 qq' : '5.240 t'})
            </span>
          </div>
        </div>

        {/* CONTENEDOR DE LA GRÁFICA RESPONSIVA (SIN ESTIRAMIENTO) */}
        <div className="relative w-full h-64 sm:h-72">
          
          {/* LÍNEAS GUÍA HORIZONTALES PUNTEADAS */}
          <div className="absolute inset-0 flex flex-col justify-between pointer-events-none pb-8">
            <div className="w-full border-b border-dashed border-n-200/90 flex justify-between text-[10px] text-n-400 font-medium">
              <span>{isQQ ? '110.000 qq' : '5.000 t'}</span>
            </div>
            <div className="w-full border-b border-dashed border-n-200/90 flex justify-between text-[10px] text-n-400 font-medium">
              <span>{isQQ ? '88.000 qq' : '4.000 t'}</span>
            </div>
            <div className="w-full border-b border-dashed border-n-200/90 flex justify-between text-[10px] text-n-400 font-medium">
              <span>{isQQ ? '66.000 qq' : '3.000 t'}</span>
            </div>
            <div className="w-full border-b border-dashed border-n-200/90 flex justify-between text-[10px] text-n-400 font-medium">
              <span>{isQQ ? '44.000 qq' : '2.000 t'}</span>
            </div>
          </div>

          {/* LÍNEA DE META MENSUAL (5.240 t) PUNTEADA */}
          <div 
            className="absolute left-0 right-0 border-b border-dashed border-[#A46434]/60 pointer-events-none z-10"
            style={{ bottom: '82%' }}
          >
            <span className="absolute right-2 -top-4 text-[10px] font-bold text-[#A46434] bg-n-100 px-1">
              Meta: {isQQ ? '113.913 qq' : '5.240 t'}
            </span>
          </div>

          {/* SVG PARA TRAZO VECTORIAL Y DEGRADADO SUAVE */}
          <svg className="w-full h-full absolute inset-0 pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <linearGradient id="cacaoGradArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#A46434" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#A46434" stopOpacity="0.0" />
              </linearGradient>
            </defs>

            {/* ÁREA BAJO LA CURVA */}
            <path
              d={svgAreaPath}
              fill="url(#cacaoGradArea)"
            />

            {/* LÍNEA MARRÓN */}
            <path
              d={svgLinePath}
              fill="none"
              stroke="#A46434"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {/* PUNTOS CIRCULARES PERFECTOS + ETIQUETAS EN INTER (RENDERIZADOS EN HTML PARA CERO DEFORMACIÓN) */}
          <div className="absolute inset-0 pointer-events-none">
            {monthlyData.map((d) => (
              <div
                key={d.month}
                className="absolute flex flex-col items-center -translate-x-1/2 pointer-events-auto"
                style={{
                  left: `${d.x}%`,
                  bottom: `${100 - d.y}%`
                }}
              >
                {/* VALOR NUMÉRICO ARRIBA EN INTER TABULAR-NUMS */}
                <span className={`text-[11px] font-semibold tracking-tight whitespace-nowrap mb-1.5 tabular-nums ${
                  d.current ? 'text-[#A46434] font-bold' : 'text-[#2E3830] dark:text-n-950'
                }`}>
                  {d.label}
                </span>

                {/* CÍRCULO PERFECTO (MARRÓN SÓLIDO CON BORDE BLANCO) */}
                <div className={`w-3 h-3 rounded-full bg-[#A46434] border-2 border-white dark:border-n-100 shadow-xs transition-transform hover:scale-125 ${
                  d.current ? 'ring-2 ring-[#A46434]/40 w-3.5 h-3.5' : ''
                }`} />

                {/* MES EN EL EJE INFERIOR */}
                <span
                  className={`absolute top-8 text-xs font-semibold whitespace-nowrap ${
                    d.current ? 'text-[#2E3830] dark:text-n-950 font-bold' : 'text-n-500'
                  }`}
                >
                  {d.month}
                </span>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* ========================================================================= */}
      {/* 6. ACOPIO POR ZONA Y TOP 5 COOPERATIVAS */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-8">
        
        {/* COLUMNA IZQUIERDA: ACOPIO POR ZONA */}
        <div className="lg:col-span-7 p-5 sm:p-6 rounded-2xl border border-n-200 bg-n-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-bold text-[#2E3830] dark:text-n-950 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-y-600" />
                Acopio por Zona <span className="text-xs font-normal text-n-500">(Total: {totalAcopio})</span>
              </h2>
              <p className="text-xs text-n-500 mt-0.5">
                Por volumen acopiado
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {zones.map((zone) => {
              const isSinReporte = zone.status === 'sin_reporte';

              return (
                <div
                  key={zone.name}
                  className={`p-3.5 rounded-xl border transition-all ${
                    isSinReporte
                      ? 'bg-w-10 border-w-1/40'
                      : 'bg-n-50 border-n-200'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <div>
                      <span className={`text-xs font-bold ${
                        isSinReporte ? 'text-[#2E3830] dark:text-n-950' : 'text-[#2E3830] dark:text-n-950'
                      }`}>
                        {zone.name}
                      </span>
                      {isSinReporte && (
                        <p className="text-[11px] text-w-1 mt-0.5 font-medium">
                          {zone.desc}
                        </p>
                      )}
                    </div>

                    <div className="text-right">
                      {isSinReporte ? (
                        <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-w-10 text-w-1 border border-w-1">
                          Sin reporte
                        </span>
                      ) : (
                        <div>
                          <span className="text-xs font-bold text-[#2E3830] dark:text-n-950 tabular-nums">
                            {zone.val}
                          </span>
                          <span className="text-[11px] text-n-500 ml-1.5 font-medium">
                            {zone.pct}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {!isSinReporte && (
                    <div className="w-full h-2 rounded-full bg-n-200 overflow-hidden mt-2">
                      <div
                        className="h-full rounded-full bg-[#A46434] transition-all duration-500"
                        style={{ width: `${zone.widthPct}%` }}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* COLUMNA DERECHA: TOP 5 COOPERATIVAS */}
        <div className="lg:col-span-5 p-5 sm:p-6 rounded-2xl border border-n-200 bg-n-100 shadow-sm">
          <div className="mb-4">
            <h2 className="text-lg font-bold text-[#2E3830] dark:text-n-950 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-y-600" />
              Top 5 Cooperativas
            </h2>
            <p className="text-xs text-n-500 mt-0.5">
              Por volumen acopiado
            </p>
          </div>

          <div className="space-y-3">
            {cooperatives.map((coop) => (
              <div
                key={coop.name}
                className="p-3 rounded-xl border border-n-200 bg-n-50 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-6 h-6 rounded-full font-bold text-xs flex items-center justify-center shrink-0 ${
                    coop.rank === 1
                      ? 'bg-[#1F2922] text-white shadow-xs'
                      : 'bg-n-200 text-n-700'
                  }`}>
                    {coop.rank}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#2E3830] dark:text-n-950">
                      {coop.name}
                    </p>
                    <p className="text-[11px] text-n-500">
                      {coop.zone}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-xs font-bold text-[#2E3830] dark:text-n-950 tabular-nums">
                    {coop.val}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* ========================================================================= */}
      {/* 6. RECORRIDO DEL PRODUCTO (6 PASOS HORIZONTALES) */}
      {/* ========================================================================= */}
      <div className="my-8 p-5 sm:p-6 rounded-2xl border border-n-200 bg-n-100 shadow-sm">
        <div className="mb-4">
          <h2 className="text-lg font-bold text-[#2E3830] dark:text-n-950 flex items-center gap-2">
            <Layers className="w-5 h-5 text-y-600" />
            Recorrido del producto
          </h2>
          <p className="text-xs text-n-500 mt-0.5">
            De la finca a la venta, en el periodo seleccionado
          </p>
        </div>

        {/* 6 PASOS HORIZONTALES */}
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
          
          {/* PASO 1 · COSECHA */}
          <div className="p-4 rounded-xl border border-n-200 bg-n-50 flex flex-col justify-between shadow-xs">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-n-400">
                Paso 1 · Finca
              </span>
              <h3 className="text-sm font-bold text-[#2E3830] dark:text-n-950 mt-1">
                Cosecha
              </h3>
              <p className="text-base sm:text-lg font-bold text-[#2E3830] dark:text-n-950 mt-1.5 tabular-nums">
                {isQQ ? '261.957 qq' : '12.050 t'}
              </p>
            </div>

            <div className="mt-3 pt-2 border-t border-n-200 text-[10px] space-y-0.5">
              <p className="text-n-500">En baba (pulpa fresca)</p>
              <p className="font-bold text-s-1">5.380 parcelas activas</p>
            </div>
          </div>

          {/* PASO 2 · FERMENTACIÓN */}
          <div className="p-4 rounded-xl border border-n-200 bg-n-50 flex flex-col justify-between shadow-xs">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-n-400">
                Paso 2 · Cajones
              </span>
              <h3 className="text-sm font-bold text-[#2E3830] dark:text-n-950 mt-1">
                Fermentación
              </h3>
              <p className="text-base sm:text-lg font-bold text-[#2E3830] dark:text-n-950 mt-1.5 tabular-nums">
                {isQQ ? '258.261 qq' : '11.880 t'}
              </p>
            </div>

            <div className="mt-3 pt-2 border-t border-n-200 text-[10px] space-y-0.5">
              <p className="text-n-500">En proceso anaeróbico</p>
              <p className="font-bold text-w-1">
                {isQQ ? '3.696 qq descartadas (1,4%)' : '170 t descartadas (1,4%)'}
              </p>
            </div>
          </div>

          {/* PASO 3 · SECADO */}
          <div className="p-4 rounded-xl border border-n-200 bg-n-50 flex flex-col justify-between shadow-xs">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-n-400">
                Paso 3 · Patios
              </span>
              <h3 className="text-sm font-bold text-[#2E3830] dark:text-n-950 mt-1">
                Secado
              </h3>
              <p className="text-base sm:text-lg font-bold text-[#2E3830] dark:text-n-950 mt-1.5 tabular-nums">
                {isQQ ? '104.783 qq' : '4.820 t'}
              </p>
            </div>

            <div className="mt-3 pt-2 border-t border-n-200 text-[10px] space-y-0.5">
              <p className="text-n-500">Grano seco obtenido</p>
              <p className="font-bold text-s-1">Humedad promedio: 7,2%</p>
            </div>
          </div>

          {/* PASO 4 · ACOPIO CENTRAL */}
          <div className="p-4 rounded-xl border border-n-200 bg-n-50 flex flex-col justify-between shadow-xs">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-n-400">
                Paso 4 · Centros
              </span>
              <h3 className="text-sm font-bold text-[#2E3830] dark:text-n-950 mt-1">
                Acopio Central
              </h3>
              <p className="text-base sm:text-lg font-bold text-[#2E3830] dark:text-n-950 mt-1.5 tabular-nums">
                {isQQ ? '100.217 qq' : '4.610 t'}
              </p>
            </div>

            <div className="mt-3 pt-2 border-t border-n-200 text-[10px] space-y-0.5">
              <p className="text-n-500">Recibidas y pesadas</p>
              <p className="font-medium text-n-400">
                {isQQ ? '4.565 qq aún en fincas' : '210 t aún en fincas'}
              </p>
            </div>
          </div>

          {/* PASO 5 · VENTA (BARRA DIVIDIDA VERDE/NARANJA) */}
          <div className="p-4 rounded-xl border border-n-200 bg-n-50 flex flex-col justify-between shadow-xs">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-n-400">
                Paso 5 · Comercial
              </span>
              <h3 className="text-sm font-bold text-[#2E3830] dark:text-n-950 mt-1">
                Venta
              </h3>
              <p className="text-base sm:text-lg font-bold text-[#2E3830] dark:text-n-950 mt-1.5 tabular-nums">
                {isQQ ? '94.783 qq' : '4.360 t'}
              </p>
            </div>

            <div className="mt-3 pt-2 border-t border-n-200 text-[10px]">
              <p className="text-n-500 mb-1">Total comerciado</p>
              
              {/* BARRA DIVIDIDA VERDE / NARANJA */}
              <div className="w-full h-1.5 rounded-full overflow-hidden flex bg-n-200">
                <div className="bg-s-1 h-full" style={{ width: '74.3%' }} title="Export" />
                <div className="bg-w-1 h-full" style={{ width: '25.7%' }} title="Local" />
              </div>

              <div className="flex justify-between items-center text-[9px] font-semibold mt-1">
                <span className="text-s-1">{isQQ ? 'Exp: 70.4k' : 'Export: 3.240 t'}</span>
                <span className="text-w-1">{isQQ ? 'Loc: 24.3k' : 'Local: 1.120 t'}</span>
              </div>
            </div>
          </div>

          {/* PASO 6 · INVENTARIO */}
          <div className="p-4 rounded-xl border border-n-200 bg-n-50 flex flex-col justify-between shadow-xs">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-n-400">
                Paso 6 · Silos
              </span>
              <h3 className="text-sm font-bold text-[#2E3830] dark:text-n-950 mt-1">
                Inventario
              </h3>
              <p className="text-base sm:text-lg font-bold text-[#2E3830] dark:text-n-950 mt-1.5 tabular-nums">
                {isQQ ? '5.435 qq' : '250 t'}
              </p>
            </div>

            <div className="mt-3 pt-2 border-t border-n-200 text-[10px] space-y-0.5">
              <p className="text-n-500">En bodegas de centro</p>
              <p className="font-medium text-n-400">Pendiente de Venta</p>
            </div>
          </div>

        </div>
      </div>

      {/* ========================================================================= */}
      {/* 7. ALERTAS Y CONTROL DE DATOS (4 ACORDEONES) */}
      {/* ========================================================================= */}
      <div className="my-8 p-5 sm:p-6 rounded-2xl border border-n-200 bg-n-100 shadow-sm">
        <div className="mb-4">
          <h2 className="text-lg font-bold text-[#2E3830] dark:text-n-950 flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-w-1" />
            Alertas y control de datos
          </h2>
          <p className="text-xs text-n-500 mt-0.5">
            Monitoreo en tiempo real de anomalías operativas y calidad fitosanitaria.
          </p>
        </div>

        <div className="space-y-3">
          
          {/* ACORDEÓN 1: CALIDAD · 3 ALERTAS */}
          <div className="rounded-xl border border-n-200 overflow-hidden">
            <button
              onClick={() => toggleAccordion('calidad')}
              className="w-full p-4 bg-n-50 flex items-center justify-between text-left hover:bg-n-200/40 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-4 h-4 text-w-1 shrink-0" />
                <span className="font-bold text-xs sm:text-sm text-w-1">
                  Calidad
                </span>
                <span className="text-xs text-n-700">
                  Lotes con humedad superior al 8 % en Sierra Verde
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-w-10 text-w-1 border border-w-1/40 flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3 text-w-1" />
                  <span>3 Alertas</span>
                </span>
                {openAccordions.calidad ? <ChevronUp className="w-4 h-4 text-n-400" /> : <ChevronDown className="w-4 h-4 text-n-400" />}
              </div>
            </button>
            {openAccordions.calidad && (
              <div className="p-4 bg-n-100 text-xs text-n-700 border-t border-n-200 space-y-2">
                <p>• <strong>Lote #402:</strong> 8,2% humedad en centro de beneficio Sierra Verde. Acción: resecado solar de 16h.</p>
                <p>• <strong>Lote #409:</strong> 8,1% humedad reportada en tolva comunitaria #3.</p>
                <p>• <strong>Lote #415:</strong> Presencia de grano mohoso (1,2%) en muestra testigo.</p>
              </div>
            )}
          </div>

          {/* ACORDEÓN 2: REPORTE · 2 ALERTAS */}
          <div className="rounded-xl border border-n-200 overflow-hidden">
            <button
              onClick={() => toggleAccordion('reporte')}
              className="w-full p-4 bg-n-50 flex items-center justify-between text-left hover:bg-n-200/40 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-4 h-4 text-w-1 shrink-0" />
                <span className="font-bold text-xs sm:text-sm text-w-1">
                  Reporte
                </span>
                <span className="text-xs text-n-700 truncate max-w-xl">
                  Centros de acopio sin reportar desde hace más de 48 horas en Península de San Elías y Archipiélago del Sur
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-w-10 text-w-1 border border-w-1/40 flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3 text-w-1" />
                  <span>2 Alertas</span>
                </span>
                {openAccordions.reporte ? <ChevronUp className="w-4 h-4 text-n-400" /> : <ChevronDown className="w-4 h-4 text-n-400" />}
              </div>
            </button>
            {openAccordions.reporte && (
              <div className="p-4 bg-n-100 text-xs text-n-700 border-t border-n-200 space-y-2">
                <p>• <strong>Punto San Elías Norte:</strong> Sin enlace telemétrico desde hace 52 horas por tormenta costera.</p>
                <p>• <strong>Isla Grande Sur:</strong> Pesajes offline pendientes de subir a la nube central.</p>
              </div>
            )}
          </div>

          {/* ACORDEÓN 3: CONSISTENCIA · 1 ALERTA */}
          <div className="rounded-xl border border-n-200 overflow-hidden">
            <button
              onClick={() => toggleAccordion('consistencia')}
              className="w-full p-4 bg-n-50 flex items-center justify-between text-left hover:bg-n-200/40 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <Info className="w-4 h-4 text-i-1 shrink-0" />
                <span className="font-bold text-xs sm:text-sm text-i-1">
                  Consistencia
                </span>
                <span className="text-xs text-n-700">
                  Lote con 4,1 % de diferencia de peso entre la finca y el centro de acopio
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-i-10 text-i-1 border border-i-1/40 flex items-center gap-1">
                  <Info className="w-3 h-3 text-i-1" />
                  <span>1 Alerta</span>
                </span>
                {openAccordions.consistencia ? <ChevronUp className="w-4 h-4 text-n-400" /> : <ChevronDown className="w-4 h-4 text-n-400" />}
              </div>
            </button>
            {openAccordions.consistencia && (
              <div className="p-4 bg-n-100 text-xs text-n-700 border-t border-n-200 space-y-2">
                <p>• <strong>Lote #312 Valle Dorado:</strong> Descuadre de 4,1% (420 kg) entre boleta de salida y recepción en tolva.</p>
              </div>
            )}
          </div>

          {/* ACORDEÓN 4: CERTIFICACIÓN · 1 ALERTA */}
          <div className="rounded-xl border border-n-200 overflow-hidden">
            <button
              onClick={() => toggleAccordion('certificacion')}
              className="w-full p-4 bg-n-50 flex items-center justify-between text-left hover:bg-n-200/40 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <Info className="w-4 h-4 text-i-1 shrink-0" />
                <span className="font-bold text-xs sm:text-sm text-i-1">
                  Certificacion
                </span>
                <span className="text-xs text-n-700">
                  Cooperativa Montealto con certificado vencido
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-i-10 text-i-1 border border-i-1/40 flex items-center gap-1">
                  <Info className="w-3 h-3 text-i-1" />
                  <span>1 Alerta</span>
                </span>
                {openAccordions.certificacion ? <ChevronUp className="w-4 h-4 text-n-400" /> : <ChevronDown className="w-4 h-4 text-n-400" />}
              </div>
            </button>
            {openAccordions.certificacion && (
              <div className="p-4 bg-n-100 text-xs text-n-700 border-t border-n-200 space-y-2">
                <p>• <strong>Coop. Montealto:</strong> Certificado de buenas prácticas agrícolas caducado el 15/09/2026. Auditoría de renovación programada.</p>
              </div>
            )}
          </div>

        </div>
      </div>

    </div>
  );
};
