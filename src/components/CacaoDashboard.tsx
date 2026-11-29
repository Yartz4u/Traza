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
  ChevronUp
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

  // Accordion state for 4 Alertas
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

  // EXACT FIGURES FROM FIGMA CACAO-2.1 (TONELADAS) AND CACAO-2.2 (QUINTALES)
  const kpis = [
    {
      id: 1,
      title: 'Cacao seco producido',
      val: isQQ ? '104.783 qq' : '4.820 t',
      badge: '+6,2%',
      badgeType: 'positive',
      subtext: isQQ ? 'Meta: 113.913 qq (92.0%)' : 'Meta: 5.240 t (92.0%)',
      definition: 'Volumen neto de grano de cacao seco listo para almacenamiento o exportación (humedad ≤ 7,5%).'
    },
    {
      id: 2,
      title: 'Cacao en baba cosechado',
      val: isQQ ? '261.739 qq' : '12.050 t',
      badge: 'Acopio inicial',
      badgeType: 'neutral',
      subtext: 'Ingreso fresco desde fincas',
      definition: 'Masa húmeda de cacao en pulpa entregada en los centros de beneficio y cajones de fermentación.'
    },
    {
      id: 3,
      title: 'Rendimiento de beneficio',
      val: '40,0 %',
      badge: 'Óptimo (+0.8%)',
      badgeType: 'positive',
      subtext: 'Ratio grano seco / baba',
      definition: 'Porcentaje de grano seco obtenido tras los procesos de fermentación y secado solar.'
    },
    {
      id: 4,
      title: 'Fermentación promedio',
      val: '78 %',
      badge: 'Cumple',
      badgeType: 'positive',
      subtext: 'Mín: 75% · Prueba de corte en seco',
      definition: 'Porcentaje de granos con grado de fermentación óptimo verificado mediante prueba de corte física.'
    },
    {
      id: 5,
      title: 'Humedad promedio',
      val: '7,2 %',
      badge: 'Seguro',
      badgeType: 'positive',
      subtext: 'Máx: 7,5% · Parámetro para estiba/sacos',
      definition: 'Humedad certificada en sacos para evitar moho durante transporte y exportación internacional.'
    },
    {
      id: 6,
      title: 'Lotes beneficiados',
      val: '1.402 Lotes',
      badge: '100% trazables con código QR',
      badgeType: 'info',
      subtext: '+6,2% · Con código QR EUDR',
      definition: 'Partidas registradas y georreferenciadas con certificación de deforestación cero EUDR.'
    },
    {
      id: 7,
      title: 'Exportado (EUDR Ready)',
      val: isQQ ? '70.435 qq' : '3.240 t',
      badge: '67,2% del seco',
      badgeType: 'neutral',
      subtext: 'Hacia Europa & Norteamérica',
      definition: 'Volumen despachado a puertos internacionales con certificados aduaneros.'
    },
    {
      id: 8,
      title: 'Precio promedio al productor',
      val: isQQ ? '135,70 USD/qq' : '2.950 USD/t',
      badge: '+4,8% vs mercado',
      badgeType: 'positive',
      subtext: 'Ingreso fresco desde fincas',
      definition: 'Liquidación oficial cancelada al agricultor por unidad entregada en punto de acopio.'
    },
    {
      id: 9,
      title: 'Productores activos',
      val: '5.380 familias',
      badge: 'Óptimo (+0.8%)',
      badgeType: 'info',
      subtext: 'Censo georreferenciado activo',
      definition: 'Productores registrados en el censo con polígono GPS que realizaron entregas este mes.'
    },
    {
      id: 10,
      title: 'Cooperativas activas',
      val: '96 entidades',
      badge: 'Óptimo (+0.8%)',
      badgeType: 'info',
      subtext: 'Puntos de pesaje certificados',
      definition: 'Asociaciones de productores con báscula electrónica calibrada conectada a TRAZA.'
    }
  ];

  // EXACT MONTHLY DATA (ENE - SEP 2026) FROM FIGMA CACAO-2.1 & CACAO-2.2
  const monthlyData = isQQ
    ? [
        { month: 'Ene', val: '85.000', heightPct: 70 },
        { month: 'Feb', val: '78.696', heightPct: 65 },
        { month: 'Mar', val: '75.652', heightPct: 62 },
        { month: 'Abr', val: '85.870', heightPct: 71 },
        { month: 'May', val: '95.217', heightPct: 78 },
        { month: 'Jun', val: '102.174', heightPct: 84 },
        { month: 'Jul', val: '90.217', heightPct: 74 },
        { month: 'Ago', val: '98.696', heightPct: 81 },
        { month: 'Sep *', val: '104.783 qq', heightPct: 87, current: true }
      ]
    : [
        { month: 'Ene', val: '3.910', heightPct: 70 },
        { month: 'Feb', val: '3.620', heightPct: 65 },
        { month: 'Mar', val: '3.480', heightPct: 62 },
        { month: 'Abr', val: '3.950', heightPct: 71 },
        { month: 'May', val: '4.380', heightPct: 78 },
        { month: 'Jun', val: '4.700', heightPct: 84 },
        { month: 'Jul', val: '4.150', heightPct: 74 },
        { month: 'Ago', val: '4.540', heightPct: 81 },
        { month: 'Sep *', val: '4.820 t', heightPct: 87, current: true }
      ];

  // EXACT ACOPIO POR ZONA FROM FIGMA CACAO-2.1 & CACAO-2.2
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

  // EXACT TOP 5 COOPERATIVAS FROM FIGMA CACAO-2.1 & CACAO-2.2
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

  // EXACT RECORRIDO DEL PRODUCTO (6 PASOS) FROM FIGMA CACAO-2.1 & CACAO-2.2
  const productJourney = [
    {
      step: 'Paso 1 · Finca',
      title: 'Cosecha',
      vol: isQQ ? '261.957 qq' : '12.050 t',
      sub1: 'En baba (pulpa fresca)',
      sub2: '5.380 parcelas activas'
    },
    {
      step: 'Paso 2 · Cajones',
      title: 'Fermentación',
      vol: isQQ ? '258.261 qq' : '11.880 t',
      sub1: 'En proceso anaeróbico',
      sub2: isQQ ? '3.696 qq descartadas (1,4%)' : '170 t descartadas (1,4%)'
    },
    {
      step: 'Paso 3 · Patios',
      title: 'Secado',
      vol: isQQ ? '104.783 qq' : '4.820 t',
      sub1: 'Grano seco obtenido',
      sub2: 'Humedad promedio: 7,2%'
    },
    {
      step: 'Paso 4 · Centros',
      title: 'Acopio Central',
      vol: isQQ ? '100.217 qq' : '4.610 t',
      sub1: 'Recibidas y pesadas',
      sub2: isQQ ? '4.565 qq aún en fincas' : '210 t aún en fincas'
    },
    {
      step: 'Paso 5 · Comercial',
      title: 'Venta',
      vol: isQQ ? '94.783 qq' : '4.360 t',
      sub1: 'Total comerciado',
      sub2: isQQ ? 'Export: 70.435 qq / Local: 24.348 qq' : 'Export: 3.240 t / Local: 1.120 t'
    },
    {
      step: 'Paso 6 · Silos',
      title: 'Inventario',
      vol: isQQ ? '5.435 qq' : '250 t',
      sub1: 'En bodegas de centro',
      sub2: 'Pendiente de Venta'
    }
  ];

  return (
    <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-12 py-6 sm:py-8">
      
      {/* ========================================================================= */}
      {/* 1. TOOLBAR SUPERIOR: BUSCAR CENTRO DE ACOPIO + SELECTOR DE PERÍODO */}
      {/* ========================================================================= */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-neutral-200 dark:border-neutral-800">
        
        {/* BUSCADOR */}
        <div className="relative w-full sm:max-w-xs">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchFilter}
            onChange={e => setSearchFilter(e.target.value)}
            placeholder="Buscar centro de acopio..."
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-xs sm:text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#8BC34A]"
          />
        </div>

        {/* SELECTOR DE PERÍODO */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-neutral-500 dark:text-neutral-400 mr-1">
            Periodo:
          </span>
          <div className="flex items-center bg-[#EDEBE4] dark:bg-neutral-800 p-1 rounded-xl border border-neutral-200 dark:border-neutral-700">
            {['Día', 'Semana', 'Mes', 'Trimestre', 'Año', 'Rango personalizado'].map(p => (
              <button
                key={p}
                onClick={() => setSelectedPeriod(p)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  selectedPeriod === p
                    ? 'bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white shadow-xs'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* ========================================================================= */}
      {/* 2. BREADCRUMB & CABECERA: RESUMEN DE CACAO + UNIDAD DE VOLUMEN + GENERAR REPORTE */}
      {/* ========================================================================= */}
      <div className="my-6">
        
        {/* BREADCRUMB (FIGMA I4559:17313) */}
        <nav className="flex items-center gap-2 mb-3 text-xs font-bold text-neutral-500 dark:text-neutral-400">
          <button
            onClick={onNavigateToAntesala}
            className="hover:underline text-neutral-600 dark:text-neutral-300"
          >
            Cadena de Productividad
          </button>
          <span>/</span>
          <span className="text-neutral-900 dark:text-white">Cacao</span>
        </nav>

        {/* HEADER PRINCIPAL */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-neutral-200 dark:border-neutral-800">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-neutral-900 dark:text-white tracking-tight">
              Resumen de Cacao
            </h1>
            <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1">
              Año · ene – sep 2026 · Datos actualizados hace 2 horas · Volúmenes en {isQQ ? 'quintales (qq)' : 'toneladas (t)'}
            </p>
          </div>

          {/* DERECHA: SELECTOR DE UNIDAD + BOTÓN GENERAR REPORTE */}
          <div className="flex flex-wrap items-center gap-3">
            
            {/* SELECTOR SEGMENTADO DE UNIDAD (FIGMA 4523:2266 / 4559:18618) */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-neutral-500 dark:text-neutral-400 hidden sm:inline">
                Unidad de Volumen (1 qq = 46 kg):
              </span>
              <div className="flex items-center bg-[#EDEBE4] dark:bg-neutral-800 p-1 rounded-xl border border-neutral-200 dark:border-neutral-700">
                <button
                  onClick={() => setUnit('t')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    unit === 't'
                      ? 'bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white shadow-xs'
                      : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900'
                  }`}
                >
                  Toneladas
                </button>
                <button
                  onClick={() => setUnit('qq')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    unit === 'qq'
                      ? 'bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white shadow-xs'
                      : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900'
                  }`}
                >
                  Quintales
                </button>
              </div>
            </div>

            {/* BOTÓN VERDE "GENERAR REPORTE" (FIGMA I4523:2272) */}
            <button
              onClick={() => onNavigateToReports({ chain: 'Cacao', period: 'Septiembre 2026', unit })}
              className="px-5 py-2.5 rounded-xl bg-[#8BC34A] hover:bg-[#7CB342] active:bg-[#689F38] text-neutral-950 font-black text-xs sm:text-sm shadow-md transition-all flex items-center gap-2 cursor-pointer"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Generar reporte</span>
            </button>

          </div>
        </div>

      </div>

      {/* ========================================================================= */}
      {/* 3. PRODUCCIÓN Y BENEFICIO (SEPTIEMBRE 2026) — 10 KPIS EN 2 FILAS DE 5 */}
      {/* ========================================================================= */}
      <div className="my-8">
        <div className="flex items-center gap-2.5 mb-4">
          <h2 className="text-lg font-black text-neutral-900 dark:text-white">
            Producción y Beneficio
          </h2>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#EDEBE4] dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300">
            Septiembre 2026
          </span>
        </div>

        {/* GRILLA DE 10 KPIS */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {kpis.map((kpi) => (
            <div
              key={kpi.id}
              className="p-4 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#181b19] shadow-xs relative flex flex-col justify-between hover:border-[#8BC34A] transition-colors"
            >
              <div>
                <div className="flex items-start justify-between gap-1 mb-1">
                  <span className="text-xs font-bold text-neutral-600 dark:text-neutral-400 line-clamp-1">
                    {kpi.title}
                  </span>
                  
                  {/* TOOLTIP BUTTON */}
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setActiveTooltip(activeTooltip === kpi.id ? null : kpi.id)}
                      onMouseEnter={() => setActiveTooltip(kpi.id)}
                      onMouseLeave={() => setActiveTooltip(null)}
                      className="p-0.5 text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200"
                      title="Ver definición técnica"
                    >
                      <Info className="w-3.5 h-3.5" />
                    </button>

                    {activeTooltip === kpi.id && (
                      <div className="absolute right-0 bottom-full mb-2 w-60 p-3 rounded-xl bg-neutral-900 text-white text-[11px] leading-relaxed shadow-xl z-40 border border-neutral-700 pointer-events-none">
                        <p className="font-bold text-[#B0E54D] mb-1">{kpi.title}</p>
                        <p>{kpi.definition}</p>
                      </div>
                    )}
                  </div>
                </div>

                <p className="text-xl sm:text-2xl font-black text-neutral-900 dark:text-white tracking-tight mt-0.5">
                  {kpi.val}
                </p>
              </div>

              <div className="mt-3 pt-2 border-t border-neutral-100 dark:border-neutral-800">
                <div className="flex items-center gap-1.5">
                  <span className={`inline-block px-1.5 py-0.5 rounded text-[10px] font-bold ${
                    kpi.badgeType === 'positive'
                      ? 'bg-[#E8F5E9] text-[#2E7D32] dark:bg-[#122A16] dark:text-[#A5D6A7]'
                      : kpi.badgeType === 'info'
                      ? 'bg-[#E1F5FE] text-[#0277BD] dark:bg-[#0D2538] dark:text-[#81D4FA]'
                      : 'bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300'
                  }`}>
                    {kpi.badge}
                  </span>
                </div>
                <p className="text-[10px] text-neutral-400 dark:text-neutral-500 mt-1 truncate">
                  {kpi.subtext}
                </p>
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 4. EVOLUCIÓN MENSUAL (GRÁFICO ÁREA/LÍNEA MARRÓN CACAO) */}
      {/* ========================================================================= */}
      <div className="my-8 p-5 sm:p-6 rounded-2xl sm:rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#181b19] shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <h2 className="text-lg font-black text-neutral-900 dark:text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[#5C3A21]" />
              Evolución Mensual de Producción de Cacao Seco (2026)
            </h2>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
              {isQQ
                ? 'Datos consolidados de Enero a Septiembre · Acumulado anual: 796.739 qq'
                : 'Datos consolidados de Enero a Septiembre · Acumulado anual: 36.650 t'}
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs font-bold text-neutral-500">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-[#5C3A21] inline-block" /> Grano Seco
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-neutral-400 border-b border-dashed inline-block" />
              Meta ({isQQ ? '113.913 qq' : '5.240 t'})
            </span>
          </div>
        </div>

        {/* BARRAS MENSUALES */}
        <div className="h-60 flex items-end justify-between gap-2 sm:gap-4 pt-6 pb-2 px-2 relative">
          
          {/* LÍNEA DE META MENSUAL FIGMA */}
          <div 
            className="absolute left-0 right-0 border-b-2 border-dashed border-neutral-300 dark:border-neutral-700 pointer-events-none z-10"
            style={{ bottom: '88%' }}
          >
            <span className="absolute right-2 -top-4 text-[10px] font-mono text-neutral-500 font-bold bg-white dark:bg-[#181b19] px-1">
              Meta: {isQQ ? '113.913 qq' : '5.240 t'}
            </span>
          </div>

          {monthlyData.map(d => (
            <div key={d.month} className="flex-1 flex flex-col items-center h-full justify-end group relative">
              
              {/* TOOLTIP ON HOVER */}
              <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute -top-8 px-2 py-1 rounded bg-[#3E2714] text-white text-[10px] font-mono font-bold whitespace-nowrap shadow-md z-20 pointer-events-none">
                {d.month}: {d.val}
              </div>

              {/* BARRA COLOR MARRÓN CACAO */}
              <div
                className={`w-full max-w-[42px] rounded-t-lg transition-all duration-300 group-hover:brightness-110 ${
                  d.current
                    ? 'bg-gradient-to-t from-[#5C3A21] to-[#8D5B36] shadow-md'
                    : 'bg-[#D7CCC8]/70 dark:bg-[#4E342E]/50'
                }`}
                style={{ height: `${d.heightPct}%` }}
              />

              {/* ETIQUETA MES */}
              <span className={`text-xs mt-2 font-bold ${
                d.current ? 'text-[#5C3A21] dark:text-[#D7CCC8]' : 'text-neutral-500'
              }`}>
                {d.month}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 5. ACOPIO POR ZONA Y TOP 5 COOPERATIVAS (FIGMA: 4559:18853 a 4559:18976) */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-8">
        
        {/* COLUMNA IZQUIERDA: ACOPIO POR ZONA */}
        <div className="lg:col-span-7 p-5 sm:p-6 rounded-2xl sm:rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#181b19] shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-black text-neutral-900 dark:text-white flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#8BC34A]" />
                Acopio por Zona (Total: {totalAcopio})
              </h2>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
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
                      ? 'bg-[#FFF6E5] dark:bg-[#2C210E] border-[#F5C26B] dark:border-[#8E641B]'
                      : 'bg-[#FAF9F5] dark:bg-neutral-800/40 border-neutral-200 dark:border-neutral-800'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <div>
                      <span className={`text-xs font-bold ${
                        isSinReporte ? 'text-[#7A4B00] dark:text-[#FFD382]' : 'text-neutral-900 dark:text-white'
                      }`}>
                        {zone.name}
                      </span>
                      {isSinReporte && (
                        <p className="text-[11px] text-[#8C5700] dark:text-[#FFC666] mt-0.5 font-medium">
                          {zone.desc}
                        </p>
                      )}
                    </div>

                    <div className="text-right">
                      {isSinReporte ? (
                        <span className="text-[10px] px-2 py-0.5 rounded font-bold bg-[#FDE2B0] text-[#7A4B00] dark:bg-[#5E3C00] dark:text-[#FFD382]">
                          Sin reporte
                        </span>
                      ) : (
                        <div>
                          <span className="text-xs font-black text-neutral-900 dark:text-white font-mono">
                            {zone.val}
                          </span>
                          <span className="text-[11px] text-neutral-500 ml-1.5 font-bold">
                            {zone.pct}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {!isSinReporte && (
                    <div className="w-full h-2 rounded-full bg-neutral-200 dark:bg-neutral-700 overflow-hidden mt-2">
                      <div
                        className="h-full rounded-full bg-[#8BC34A] transition-all duration-500"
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
        <div className="lg:col-span-5 p-5 sm:p-6 rounded-2xl sm:rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#181b19] shadow-xs">
          <div className="mb-4">
            <h2 className="text-lg font-black text-neutral-900 dark:text-white flex items-center gap-2">
              <Building2 className="w-5 h-5 text-[#8BC34A]" />
              Top 5 Cooperativas
            </h2>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
              Por volumen acopiado
            </p>
          </div>

          <div className="space-y-3">
            {cooperatives.map((coop) => (
              <div
                key={coop.name}
                className="p-3.5 rounded-xl border border-neutral-100 dark:border-neutral-800 bg-[#FAF9F5] dark:bg-neutral-800/40 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#8BC34A]/20 text-[#2E7D32] dark:text-[#A5D6A7] font-black text-xs flex items-center justify-center shrink-0">
                    {coop.rank}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-neutral-900 dark:text-white">
                      {coop.name}
                    </p>
                    <p className="text-[11px] text-neutral-400">
                      {coop.zone}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-xs font-black text-neutral-900 dark:text-white font-mono">
                    {coop.val}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* ========================================================================= */}
      {/* 6. RECORRIDO DEL PRODUCTO (6 PASOS HORIZONTALES FIGMA) */}
      {/* ========================================================================= */}
      <div className="my-8 p-5 sm:p-6 rounded-2xl sm:rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#181b19] shadow-xs">
        <div className="mb-4">
          <h2 className="text-lg font-black text-neutral-900 dark:text-white flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#8BC34A]" />
            Recorrido del producto
          </h2>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
            De la finca a la venta, en el periodo seleccionado
          </p>
        </div>

        {/* 6 PASOS HORIZONTALES */}
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
          {productJourney.map((step) => (
            <div
              key={step.step}
              className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-[#FAF9F5] dark:bg-neutral-800/40 flex flex-col justify-between hover:border-[#8BC34A] transition-colors"
            >
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                  {step.step}
                </span>
                <h3 className="text-sm font-black text-neutral-900 dark:text-white mt-1">
                  {step.title}
                </h3>
                <p className="text-base font-black text-[#5C3A21] dark:text-[#B0E54D] mt-2 font-mono">
                  {step.vol}
                </p>
              </div>

              <div className="mt-3 pt-2 border-t border-neutral-200/80 dark:border-neutral-700/80 text-[10px] text-neutral-500 dark:text-neutral-400 space-y-0.5">
                <p className="font-semibold">{step.sub1}</p>
                <p>{step.sub2}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 7. ALERTAS Y CONTROL DE DATOS (4 ACORDEONES DESPLEGABLES FIGMA) */}
      {/* ========================================================================= */}
      <div className="my-8 p-5 sm:p-6 rounded-2xl sm:rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#181b19] shadow-xs">
        <div className="mb-4">
          <h2 className="text-lg font-black text-neutral-900 dark:text-white flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
            Alertas y control de datos
          </h2>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
            Monitoreo en tiempo real de anomalías operativas y calidad fitosanitaria.
          </p>
        </div>

        <div className="space-y-3">
          
          {/* ACORDEÓN 1: CALIDAD · 3 ALERTAS */}
          <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 overflow-hidden">
            <button
              onClick={() => toggleAccordion('calidad')}
              className="w-full p-4 bg-[#FAF9F5] dark:bg-neutral-800/60 flex items-center justify-between text-left hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="font-black text-xs sm:text-sm text-neutral-900 dark:text-white">
                  Calidad
                </span>
                <span className="text-xs text-neutral-600 dark:text-neutral-400">
                  Lotes con humedad superior al 8 % en Sierra Verde
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#FFF6E5] text-[#7A4B00] border border-[#F5C26B]">
                  3 Alertas
                </span>
                {openAccordions.calidad ? <ChevronUp className="w-4 h-4 text-neutral-400" /> : <ChevronDown className="w-4 h-4 text-neutral-400" />}
              </div>
            </button>
            {openAccordions.calidad && (
              <div className="p-4 bg-white dark:bg-[#181b19] text-xs text-neutral-600 dark:text-neutral-300 border-t border-neutral-200 dark:border-neutral-800 space-y-2">
                <p>• <strong>Lote #402:</strong> 8,2% humedad en centro de beneficio Sierra Verde. Acción: resecado solar de 16h.</p>
                <p>• <strong>Lote #409:</strong> 8,1% humedad reportada en tolva comunitaria #3.</p>
                <p>• <strong>Lote #415:</strong> Presencia de grano mohoso (1,2%) en muestra testigo.</p>
              </div>
            )}
          </div>

          {/* ACORDEÓN 2: REPORTE · 2 ALERTAS */}
          <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 overflow-hidden">
            <button
              onClick={() => toggleAccordion('reporte')}
              className="w-full p-4 bg-[#FAF9F5] dark:bg-neutral-800/60 flex items-center justify-between text-left hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="font-black text-xs sm:text-sm text-neutral-900 dark:text-white">
                  Reporte
                </span>
                <span className="text-xs text-neutral-600 dark:text-neutral-400 truncate max-w-xl">
                  Centros de acopio sin reportar desde hace más de 48 horas en Península de San Elías y Archipiélago del Sur
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#FFF6E5] text-[#7A4B00] border border-[#F5C26B]">
                  2 Alertas
                </span>
                {openAccordions.reporte ? <ChevronUp className="w-4 h-4 text-neutral-400" /> : <ChevronDown className="w-4 h-4 text-neutral-400" />}
              </div>
            </button>
            {openAccordions.reporte && (
              <div className="p-4 bg-white dark:bg-[#181b19] text-xs text-neutral-600 dark:text-neutral-300 border-t border-neutral-200 dark:border-neutral-800 space-y-2">
                <p>• <strong>Punto San Elías Norte:</strong> Sin enlace telemétrico desde hace 52 horas por tormenta costera.</p>
                <p>• <strong>Isla Grande Sur:</strong> Pesajes offline pendientes de subir a la nube central.</p>
              </div>
            )}
          </div>

          {/* ACORDEÓN 3: CONSISTENCIA · 1 ALERTA */}
          <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 overflow-hidden">
            <button
              onClick={() => toggleAccordion('consistencia')}
              className="w-full p-4 bg-[#FAF9F5] dark:bg-neutral-800/60 flex items-center justify-between text-left hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="font-black text-xs sm:text-sm text-neutral-900 dark:text-white">
                  Consistencia
                </span>
                <span className="text-xs text-neutral-600 dark:text-neutral-400">
                  Lote con 4,1 % de diferencia de peso entre la finca y el centro de acopio
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#E1F5FE] text-[#0277BD] border border-[#81D4FA]">
                  1 Alerta
                </span>
                {openAccordions.consistencia ? <ChevronUp className="w-4 h-4 text-neutral-400" /> : <ChevronDown className="w-4 h-4 text-neutral-400" />}
              </div>
            </button>
            {openAccordions.consistencia && (
              <div className="p-4 bg-white dark:bg-[#181b19] text-xs text-neutral-600 dark:text-neutral-300 border-t border-neutral-200 dark:border-neutral-800 space-y-2">
                <p>• <strong>Lote #312 Valle Dorado:</strong> Descuadre de 4,1% (420 kg) entre boleta de salida y recepción en tolva.</p>
              </div>
            )}
          </div>

          {/* ACORDEÓN 4: CERTIFICACION · 1 ALERTA */}
          <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 overflow-hidden">
            <button
              onClick={() => toggleAccordion('certificacion')}
              className="w-full p-4 bg-[#FAF9F5] dark:bg-neutral-800/60 flex items-center justify-between text-left hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="font-black text-xs sm:text-sm text-neutral-900 dark:text-white">
                  Certificacion
                </span>
                <span className="text-xs text-neutral-600 dark:text-neutral-400">
                  Cooperativa Montealto con certificado vencido
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#E1F5FE] text-[#0277BD] border border-[#81D4FA]">
                  1 Alerta
                </span>
                {openAccordions.certificacion ? <ChevronUp className="w-4 h-4 text-neutral-400" /> : <ChevronDown className="w-4 h-4 text-neutral-400" />}
              </div>
            </button>
            {openAccordions.certificacion && (
              <div className="p-4 bg-white dark:bg-[#181b19] text-xs text-neutral-600 dark:text-neutral-300 border-t border-neutral-200 dark:border-neutral-800 space-y-2">
                <p>• <strong>Coop. Montealto:</strong> Certificado de buenas prácticas agrícolas caducado el 15/09/2026. Auditoría de renovación programada.</p>
              </div>
            )}
          </div>

        </div>
      </div>

    </div>
  );
};
