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
  Calendar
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

  // Accordions for Alertas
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

  // 10 KPIS FROM FIGMA CACAO-2.1 & CACAO-2.2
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
      badge: '67,2% del total',
      badgeType: 'neutral',
      subtext: 'Libre deforestación',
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
      val: '5.380 Familias',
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
      subtext: 'En 5 zonas agroforestales',
      definition: 'Asociaciones de productores con báscula electrónica calibrada conectada a TRAZA.'
    }
  ];

  // MONTHLY LINE CHART DATA (ENE - SEP 2026)
  const monthlyData = isQQ
    ? [
        { month: 'Ene', label: '85.000', y: 150 },
        { month: 'Feb', label: '78.696', y: 175 },
        { month: 'Mar', label: '75.652', y: 190 },
        { month: 'Abr', label: '85.870', y: 145 },
        { month: 'May', label: '95.217', y: 105 },
        { month: 'Jun', label: '102.174', y: 80 },
        { month: 'Jul', label: '90.217', y: 130 },
        { month: 'Ago', label: '98.696', y: 95 },
        { month: 'Sep *', label: '104.783 qq', y: 65, current: true }
      ]
    : [
        { month: 'Ene', label: '3.910', y: 150 },
        { month: 'Feb', label: '3.620', y: 175 },
        { month: 'Mar', label: '3.480', y: 190 },
        { month: 'Abr', label: '3.950', y: 145 },
        { month: 'May', label: '4.380', y: 105 },
        { month: 'Jun', label: '4.700', y: 80 },
        { month: 'Jul', label: '4.150', y: 130 },
        { month: 'Ago', label: '4.540', y: 95 },
        { month: 'Sep *', label: '4.820 t', y: 65, current: true }
      ];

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
      desc: 'Falta de enlaces satelitales +48h (No incluye producción rural)', 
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

  // RECORRIDO DEL PRODUCTO (6 PASOS)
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
    <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-12 py-6 sm:py-8 bg-n-50 text-n-950 transition-colors">
      
      {/* 1. TOOLBAR SUPERIOR: BUSCADOR + PERÍODO */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-n-200">
        
        {/* BUSCADOR */}
        <div className="relative w-full sm:max-w-xs">
          <Search className="w-4 h-4 text-n-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchFilter}
            onChange={e => setSearchFilter(e.target.value)}
            placeholder="Buscar centro de acopio..."
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-n-200 bg-n-100 text-xs sm:text-sm text-n-950 placeholder:text-n-400 focus:outline-none focus:ring-1 focus:ring-y-600 focus:border-y-600 transition-colors"
          />
        </div>

        {/* SELECTOR DE PERÍODO */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-n-500 mr-1">
            Periodo:
          </span>
          <div className="flex items-center bg-n-100 p-1 rounded-xl border border-n-200">
            {['Día', 'Semana', 'Mes', 'Trimestre', 'Año'].map(p => (
              <button
                key={p}
                onClick={() => setSelectedPeriod(p)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  selectedPeriod === p
                    ? 'bg-n-50 text-n-950 border border-n-200 shadow-xs'
                    : 'text-n-500 hover:text-n-900'
                }`}
              >
                {p}
              </button>
            ))}
          </div>

          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-n-200 bg-n-100 hover:bg-n-200/50 text-n-950 text-xs font-bold transition-colors">
            <Calendar className="w-3.5 h-3.5 text-n-500" />
            <span className="hidden sm:inline">Rango personalizado</span>
          </button>
        </div>

      </div>

      {/* 2. BREADCRUMB & CABECERA: RESUMEN DE CACAO + UNIDAD DE VOLUMEN + GENERAR REPORTE */}
      <div className="my-6">
        
        {/* BREADCRUMB */}
        <nav className="flex items-center gap-2 mb-3 text-xs font-bold text-n-500">
          <button
            onClick={onNavigateToAntesala}
            className="hover:underline text-n-600"
          >
            Cadena de Productividad
          </button>
          <span>/</span>
          <span className="text-n-950 font-bold">Cacao</span>
        </nav>

        {/* HEADER PRINCIPAL */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-n-200">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-n-950 tracking-tight flex items-center gap-2">
              <span>Resumen de Cacao</span>
              <ChevronDown className="w-5 h-5 text-n-400" />
            </h1>
            <p className="text-xs sm:text-sm text-n-500 mt-1">
              Año · ene – sep 2026 · Datos actualizados hace 2 horas · Volúmenes en {isQQ ? 'quintales (qq)' : 'toneladas (t)'}
            </p>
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
                      ? 'bg-n-50 text-n-950 border border-n-200 shadow-xs'
                      : 'text-n-500 hover:text-n-900'
                  }`}
                >
                  Toneladas
                </button>
                <button
                  onClick={() => setUnit('qq')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    unit === 'qq'
                      ? 'bg-n-50 text-n-950 border border-n-200 shadow-xs'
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
              className="px-5 py-2.5 rounded-xl bg-y-400 hover:bg-y-500 active:bg-y-600 text-n-950 font-bold text-xs sm:text-sm shadow-xs transition-all flex items-center gap-2 cursor-pointer"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Generar reporte</span>
            </button>

          </div>
        </div>

      </div>

      {/* 3. PRODUCCIÓN Y BENEFICIO (SEPTIEMBRE 2026) — 10 KPIS */}
      <div className="my-8">
        <div className="flex items-center gap-2.5 mb-4">
          <h2 className="text-lg font-extrabold text-n-950">
            Producción y Beneficio
          </h2>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-n-100 text-n-600 border border-n-200">
            Septiembre 2026
          </span>
        </div>

        {/* GRILLA DE 10 KPIS EN 2 FILAS */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {kpis.map((kpi) => (
            <div
              key={kpi.id}
              className="p-4 rounded-2xl border border-n-200 bg-n-100 shadow-xs relative flex flex-col justify-between hover:border-n-300 transition-colors"
            >
              <div>
                <div className="flex items-start justify-between gap-1 mb-1">
                  <span className="text-xs font-bold text-n-600 line-clamp-1">
                    {kpi.title}
                  </span>
                  
                  {/* TOOLTIP BUTTON */}
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setActiveTooltip(activeTooltip === kpi.id ? null : kpi.id)}
                      onMouseEnter={() => setActiveTooltip(kpi.id)}
                      onMouseLeave={() => setActiveTooltip(null)}
                      className="p-0.5 text-n-400 hover:text-n-700"
                      title="Ver definición técnica"
                    >
                      <Info className="w-3.5 h-3.5" />
                    </button>

                    {activeTooltip === kpi.id && (
                      <div className="absolute right-0 bottom-full mb-2 w-60 p-3 rounded-xl bg-n-900 text-n-50 text-[11px] leading-relaxed shadow-xl z-40 border border-n-700 pointer-events-none">
                        <p className="font-bold text-y-400 mb-1">{kpi.title}</p>
                        <p>{kpi.definition}</p>
                      </div>
                    )}
                  </div>
                </div>

                <p className="text-xl sm:text-2xl font-black text-n-950 tracking-tight mt-0.5">
                  {kpi.val}
                </p>
              </div>

              <div className="mt-3 pt-2 border-t border-n-200">
                <div className="flex items-center gap-1.5">
                  <span className={`inline-block px-1.5 py-0.5 rounded text-[10px] font-bold border ${
                    kpi.badgeType === 'positive'
                      ? 'bg-s-10 text-s-1 border-s-1/30'
                      : kpi.badgeType === 'info'
                      ? 'bg-i-10 text-i-1 border-i-1/30'
                      : 'bg-n-200/50 text-n-600 border-n-300'
                  }`}>
                    {kpi.badge}
                  </span>
                </div>
                <p className="text-[10px] text-n-500 mt-1 truncate">
                  {kpi.subtext}
                </p>
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* 4. EVOLUCIÓN MENSUAL (GRÁFICO ÁREA/LÍNEA MARRÓN CACAO) */}
      <div className="my-8 p-5 sm:p-6 rounded-2xl sm:rounded-3xl border border-n-200 bg-n-100 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <h2 className="text-lg font-extrabold text-n-950 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[#A46434]" />
              Evolución Mensual de Producción de Cacao Seco (2026)
            </h2>
            <p className="text-xs text-n-500 mt-0.5">
              {isQQ
                ? 'Datos consolidados de Enero a Septiembre · Acumulado anual: 796.739 qq'
                : 'Datos consolidados de Enero a Septiembre · Acumulado anual: 38.650 t'}
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs font-bold text-n-500">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[#A46434] inline-block" /> Grano Seco
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-n-400 border-b border-dashed inline-block" />
              Meta ({isQQ ? '113.913 qq' : '5.240 t'})
            </span>
          </div>
        </div>

        {/* SVG LINE & AREA GRAPHIC WITH FIGMA COCOA PALETTE */}
        <div className="relative w-full h-64 sm:h-72">
          
          {/* HORIZONTAL GRID LINES IN --n-200 */}
          <div className="absolute inset-0 flex flex-col justify-between pointer-events-none pb-8">
            <div className="w-full border-b border-n-200 flex justify-between text-[10px] text-n-400">
              <span>5.000 t</span>
            </div>
            <div className="w-full border-b border-n-200 flex justify-between text-[10px] text-n-400">
              <span>4.000 t</span>
            </div>
            <div className="w-full border-b border-n-200 flex justify-between text-[10px] text-n-400">
              <span>3.000 t</span>
            </div>
            <div className="w-full border-b border-n-200 flex justify-between text-[10px] text-n-400">
              <span>2.000 t</span>
            </div>
          </div>

          {/* SVG VECTOR CURVE */}
          <svg className="w-full h-full overflow-visible" viewBox="0 0 900 240" preserveAspectRatio="none">
            <defs>
              <linearGradient id="cacaoAreaGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#A46434" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#A46434" stopOpacity="0.0" />
              </linearGradient>
            </defs>

            {/* AREA UNDER PATH */}
            <path
              d="M 50 150 L 150 175 L 250 190 L 350 145 L 450 105 L 550 80 L 650 130 L 750 95 L 850 65 L 850 220 L 50 220 Z"
              fill="url(#cacaoAreaGradient)"
            />

            {/* LINE PATH */}
            <path
              d="M 50 150 L 150 175 L 250 190 L 350 145 L 450 105 L 550 80 L 650 130 L 750 95 L 850 65"
              fill="none"
              stroke="#A46434"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* DOTS AND DATA LABELS AT EACH POINT */}
            {monthlyData.map((d, idx) => {
              const cx = 50 + idx * 100;
              const cy = d.y;
              return (
                <g key={d.month} className="cursor-pointer group">
                  {/* DATA VALUE ABOVE DOT */}
                  <text
                    x={cx}
                    y={cy - 12}
                    textAnchor="middle"
                    className="text-[11px] font-mono font-bold fill-n-950 transition-opacity"
                  >
                    {d.label}
                  </text>

                  {/* CIRCLE DOT */}
                  <circle
                    cx={cx}
                    cy={cy}
                    r={d.current ? 5 : 4}
                    fill={d.current ? "#A46434" : "var(--n-100)"}
                    stroke="#A46434"
                    strokeWidth={d.current ? "3" : "2"}
                  />

                  {/* X-AXIS MONTH LABEL */}
                  <text
                    x={cx}
                    y={235}
                    textAnchor="middle"
                    className={`text-[12px] font-bold ${
                      d.current ? 'fill-n-950 font-black' : 'fill-n-500'
                    }`}
                  >
                    {d.month}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* 5. ACOPIO POR ZONA Y TOP 5 COOPERATIVAS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-8">
        
        {/* COLUMNA IZQUIERDA: ACOPIO POR ZONA */}
        <div className="lg:col-span-7 p-5 sm:p-6 rounded-2xl sm:rounded-3xl border border-n-200 bg-n-100 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-extrabold text-n-950 flex items-center gap-2">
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
                        isSinReporte ? 'text-w-1' : 'text-n-950'
                      }`}>
                        {zone.name}
                      </span>
                      {isSinReporte && (
                        <p className="text-[11px] text-n-500 mt-0.5 font-medium">
                          {zone.desc}
                        </p>
                      )}
                    </div>

                    <div className="text-right">
                      {isSinReporte ? (
                        <span className="text-[10px] px-2 py-0.5 rounded font-bold bg-w-10 text-w-1 border border-w-1">
                          Sin reporte
                        </span>
                      ) : (
                        <div>
                          <span className="text-xs font-black text-n-950 font-mono">
                            {zone.val}
                          </span>
                          <span className="text-[11px] text-n-500 ml-1.5 font-bold">
                            {zone.pct}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {!isSinReporte && (
                    <div className="w-full h-2 rounded-full bg-n-200 overflow-hidden mt-2">
                      <div
                        className="h-full rounded-full bg-comp-1 transition-all duration-500"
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
        <div className="lg:col-span-5 p-5 sm:p-6 rounded-2xl sm:rounded-3xl border border-n-200 bg-n-100 shadow-xs">
          <div className="mb-4">
            <h2 className="text-lg font-extrabold text-n-950 flex items-center gap-2">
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
                className="p-3.5 rounded-xl border border-n-200 bg-n-50 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-n-200 text-n-950 font-black text-xs flex items-center justify-center shrink-0">
                    {coop.rank}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-n-950">
                      {coop.name}
                    </p>
                    <p className="text-[11px] text-n-500">
                      {coop.zone}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-xs font-black text-n-950 font-mono">
                    {coop.val}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* 6. RECORRIDO DEL PRODUCTO (6 PASOS HORIZONTALES) */}
      <div className="my-8 p-5 sm:p-6 rounded-2xl sm:rounded-3xl border border-n-200 bg-n-100 shadow-xs">
        <div className="mb-4">
          <h2 className="text-lg font-extrabold text-n-950 flex items-center gap-2">
            <Layers className="w-5 h-5 text-y-600" />
            Recorrido del producto
          </h2>
          <p className="text-xs text-n-500 mt-0.5">
            De la finca a la venta, en el periodo seleccionado
          </p>
        </div>

        {/* 6 PASOS HORIZONTALES */}
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
          {productJourney.map((step) => (
            <div
              key={step.step}
              className="p-4 rounded-xl border border-n-200 bg-n-50 flex flex-col justify-between hover:border-n-300 transition-colors"
            >
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-n-400">
                  {step.step}
                </span>
                <h3 className="text-sm font-black text-n-950 mt-1">
                  {step.title}
                </h3>
                <p className="text-base font-black text-[#A46434] mt-2 font-mono">
                  {step.vol}
                </p>
              </div>

              <div className="mt-3 pt-2 border-t border-n-200 text-[10px] text-n-500 space-y-0.5">
                <p className="font-semibold text-n-700">{step.sub1}</p>
                <p>{step.sub2}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 7. ALERTAS Y CONTROL DE DATOS (4 ACORDEONES) */}
      <div className="my-8 p-5 sm:p-6 rounded-2xl sm:rounded-3xl border border-n-200 bg-n-100 shadow-xs">
        <div className="mb-4">
          <h2 className="text-lg font-extrabold text-n-950 flex items-center gap-2">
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
              className="w-full p-4 bg-n-50 flex items-center justify-between text-left hover:bg-n-200/40 transition-colors"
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
              className="w-full p-4 bg-n-50 flex items-center justify-between text-left hover:bg-n-200/40 transition-colors"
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
              className="w-full p-4 bg-n-50 flex items-center justify-between text-left hover:bg-n-200/40 transition-colors"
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
              className="w-full p-4 bg-n-50 flex items-center justify-between text-left hover:bg-n-200/40 transition-colors"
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
