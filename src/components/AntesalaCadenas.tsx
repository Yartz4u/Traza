import React, { useState } from 'react';
import { 
  Search, 
  ArrowUpRight, 
  ArrowDownRight, 
  Lock,
  Users,
  ShieldAlert,
  Calendar,
  Layers,
  AlertTriangle
} from 'lucide-react';
import { User } from '../types';

interface AntesalaCadenasProps {
  currentUser: User;
  onSelectChain: (chainKey: string) => void;
  onNavigateToReports: () => void;
}

export const AntesalaCadenas: React.FC<AntesalaCadenasProps> = ({
  onSelectChain,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPeriod, setSelectedPeriod] = useState('Mes');

  // 6 cadenas del sistema TRAZA
  const chains = [
    {
      id: 'cacao',
      name: 'Cacao',
      category: 'Grano fino de aroma y exportación.',
      status: 'operacion',
      statusTag: 'En operación',
      production: '4.820',
      productionUnit: 't',
      productionTrend: '+6,2% vs agosto',
      productionPositive: true,
      collected: '4.610',
      collectedUnit: 't',
      collectedMeta: '95,6% meta acopio',
      producers: '5.380',
      producersSub: '14 cooperativas',
      alerts: 7,
      alertsTag: 'Requiere atención',
      alertsSub: '3 fitosanitarias',
      updated: 'Actualizado hace 2 horas',
      badgeExtra: '100% EUDR OK',
      btnText: 'Ver detalle de cadena',
      clickable: true
    },
    {
      id: 'cafe',
      name: 'Café',
      category: 'Café arabica y robusta de altura.',
      status: 'desactualizado',
      statusTag: 'En operación · Datos desactualizados',
      production: '6.140',
      productionUnit: 't',
      productionTrend: '−3,8% vs agosto',
      productionPositive: false,
      collected: '5.720',
      collectedUnit: 't',
      collectedMeta: '93,1% acopio',
      producers: '9.870',
      producersSub: 'Región Andina /Selva',
      alerts: 4,
      alertsTag: 'Requiere atención',
      alertsSub: 'Lotes sin conexión',
      updated: 'Actualizado hace 3 días',
      badgeExtra: 'Telemetría offline',
      btnText: 'Ver detalle de cadena',
      clickable: true
    },
    {
      id: 'arroz',
      name: 'Arroz',
      category: 'Grano fino de aroma y exportación.',
      status: 'implementacion',
      statusTag: 'En implementación · 5 de 8 zonas',
      production: '38.600',
      productionUnit: 't',
      productionTrend: '1er mes - Sin comparativo',
      neutralTrend: true,
      collected: '31.900',
      collectedUnit: 't',
      collectedMeta: '82,6% procesado',
      producers: '6.390',
      producersSub: 'Zonas Costa Norte',
      alerts: 2,
      alertsTag: 'En seguimiento',
      alertsSub: 'Riego programado',
      updated: 'Actualizado hace 5 horas',
      badgeExtra: '62,5% despliegue',
      btnText: 'Ver implementación (Zonas)',
      clickable: true
    },
    {
      id: 'maiz',
      name: 'Maíz',
      category: 'Maíz amarillo duro y forraje industrial.',
      status: 'proximamente',
      statusTag: 'Próximamente',
      statusDesc: 'En desarrollo / Próximamente disponible',
      detailDesc: 'Módulos de trazabilidad y modelos de rendimiento agronómico en fase de estructuración.',
      btnText: 'Acceso no disponible',
      clickable: false
    },
    {
      id: 'cana',
      name: 'Caña de azúcar',
      category: 'Materia prima para azúcar, melaza y bioenergía.',
      status: 'proximamente',
      statusTag: 'Próximamente',
      statusDesc: 'En desarrollo / Próximamente disponible',
      detailDesc: 'Módulos de trazabilidad y modelos de rendimiento agronómico en fase de estructuración.',
      btnText: 'Acceso no disponible',
      clickable: false
    },
    {
      id: 'palma',
      name: 'Palma aceitera',
      category: 'Aceite de palma para uso industrial y alimentario.',
      status: 'proximamente',
      statusTag: 'Próximamente',
      statusDesc: 'En desarrollo / Próximamente disponible',
      detailDesc: 'Módulos de trazabilidad y modelos de rendimiento agronómico en fase de estructuración.',
      btnText: 'Acceso no disponible',
      clickable: false
    }
  ];

  const filteredChains = chains.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-12 py-6 sm:py-8 bg-n-50 text-n-950 font-sans transition-colors">
      
      {/* 2. BARRA DE FILTRO Y BÚSQUEDA (BORDER-RADIUS COHERENTE: rounded-2xl, NO rounded-full EXCESIVO) */}
      <div className="bg-n-100 border border-n-200 rounded-2xl p-3 sm:px-5 sm:py-3 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-3 mb-8">
        
        {/* IZQUIERDA: INPUT EN FORMATO PILL AMPLIO */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-n-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Buscar cadena..."
            className="w-full pl-11 pr-4 py-2 rounded-full bg-n-50 border border-n-200 text-xs sm:text-sm text-n-950 placeholder:text-n-400 focus:outline-none focus:ring-1 focus:ring-y-600 focus:border-y-600 transition-colors"
          />
        </div>

        {/* DERECHA: ETIQUETA 'Período:' + BOTONES + 'Rango personalizado' OUTLINE 2 */}
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap justify-end">
          <span className="text-xs font-bold text-n-500 hidden sm:inline">Período:</span>
          
          <div className="flex items-center bg-n-50 p-1 rounded-full border border-n-200">
            {['Día', 'Semana', 'Mes', 'Trimestre', 'Año'].map(p => {
              const isActive = selectedPeriod === p;
              return (
                <button
                  key={p}
                  onClick={() => setSelectedPeriod(p)}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-n-950 text-n-50 shadow-xs'
                      : 'text-n-500 hover:text-n-900'
                  }`}
                >
                  {p}
                </button>
              );
            })}
          </div>

          <button className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-[#1F2922] dark:border-n-300 bg-transparent text-n-950 text-xs font-bold transition-colors hover:bg-n-200/50 cursor-pointer">
            <Calendar className="w-3.5 h-3.5 text-n-600" />
            <span className="hidden sm:inline">Rango personalizado</span>
          </button>
        </div>

      </div>

      {/* 2. TÍTULO SUELTO SOBRE EL FONDO (SIN CAJA/BORDE GIGANTE) + SUBTÍTULO EN PÍLDORA GRIS SUAVE */}
      <div className="mb-8 space-y-2.5">
        
        {/* PÍLDORA DE CONTEO */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-n-100 border border-n-200 text-xs font-semibold text-n-700 shadow-xs">
          <span className="w-2 h-2 rounded-full bg-s-1 animate-pulse" />
          <span>2 de 6 cadenas en operación</span>
          <span className="text-n-400">·</span>
          <span>1 en implementación</span>
          <span className="text-n-400">·</span>
          <span>3 en fase preliminar</span>
        </div>

        {/* TÍTULO SUELTO CON TIPOGRAFÍA INTER Y COLOR GRIS CARBÓN OSCURO */}
        <h1 className="text-2xl sm:text-3xl font-bold text-[#2E3830] dark:text-n-950 tracking-tight">
          Cadenas Productivas
        </h1>

        {/* SUBTÍTULO EN PÍLDORA/RECUADRO GRIS SUAVE */}
        <div>
          <div className="inline-block px-3.5 py-1.5 rounded-xl bg-n-100 border border-n-200 text-xs sm:text-sm text-n-600 font-normal">
            Supervisa el rendimiento, los volúmenes de acopio y el estado operativo de cada cadena en tiempo real.
          </div>
        </div>

      </div>

      {/* GRID DE LAS 6 CADENAS (CON SOMBRA SUAVE shadow-sm VISIBLE DESDE EL INICIO) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredChains.map(chain => {
          const isCacao = chain.id === 'cacao';
          const isCafe = chain.id === 'cafe';
          const isArroz = chain.id === 'arroz';

          // =========================================================================
          // TARJETAS ACTIVAS (CACAO, CAFÉ, ARROZ)
          // =========================================================================
          if (chain.clickable) {
            return (
              <div
                key={chain.id}
                className="rounded-2xl border border-n-200 bg-n-100 p-5 flex flex-col justify-between transition-all duration-200 shadow-sm hover:shadow-md"
              >
                <div>
                  
                  {/* CABECERA: NOMBRE → BADGE DE ESTADO DEBAJO → DESCRIPCIÓN CORTA */}
                  <div>
                    <h2 className="text-xl font-bold text-[#2E3830] dark:text-n-950 tracking-tight">
                      {chain.name}
                    </h2>

                    <div className="my-1.5">
                      <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-0.5 rounded-full border ${
                        isCacao
                          ? 'bg-s-10 text-s-1 border-s-1/30'
                          : isCafe
                          ? 'bg-w-10 text-w-1 border-w-1/30'
                          : 'bg-i-10 text-i-1 border-i-1/30'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${
                          isCacao ? 'bg-s-1' : isCafe ? 'bg-w-1' : 'bg-i-1'
                        }`} />
                        <span>{chain.statusTag}</span>
                      </span>
                    </div>

                    <p className="text-xs text-n-500 mt-0.5 font-normal">
                      {chain.category}
                    </p>
                  </div>

                  {/* LÍNEA DIVISORIA FINA */}
                  <hr className="my-3.5 border-n-200" />

                  {/* CUERPO: GRID 2×2 DE 4 SUB-TARJETAS INTERNAS */}
                  <div className="grid grid-cols-2 gap-2.5">
                    
                    {/* 1. PRODUCCIÓN */}
                    <div className="p-3 rounded-xl bg-n-50 border border-n-200 flex flex-col justify-between shadow-xs">
                      <p className="text-[11px] text-n-500 font-medium">
                        Producción
                      </p>
                      <p className="text-base sm:text-lg font-bold text-[#2E3830] dark:text-n-950 mt-1 tabular-nums">
                        {chain.production} <span className="text-xs font-normal text-n-500">{chain.productionUnit}</span>
                      </p>
                      <div className="mt-1">
                        <span className={`inline-flex items-center gap-0.5 text-[10px] font-bold px-1.5 py-0.2 rounded-full border ${
                          chain.productionPositive 
                            ? 'bg-s-10 text-s-1 border-s-1/30' 
                            : chain.neutralTrend 
                            ? 'bg-i-10 text-i-1 border-i-1/30' 
                            : 'bg-e-10 text-e-1 border-e-1/30'
                        }`}>
                          {chain.productionPositive ? (
                            <ArrowUpRight className="w-3 h-3" />
                          ) : chain.neutralTrend ? (
                            <span className="w-1.5 h-1.5 rounded-full bg-i-1 inline-block mr-0.5" />
                          ) : (
                            <ArrowDownRight className="w-3 h-3" />
                          )}
                          <span>{chain.productionTrend}</span>
                        </span>
                      </div>
                    </div>

                    {/* 2. ACOPIADO */}
                    <div className="p-3 rounded-xl bg-n-50 border border-n-200 flex flex-col justify-between shadow-xs">
                      <p className="text-[11px] text-n-500 font-medium">
                        Acopiado
                      </p>
                      <p className="text-base sm:text-lg font-bold text-[#2E3830] dark:text-n-950 mt-1 tabular-nums">
                        {chain.collected} <span className="text-xs font-normal text-n-500">{chain.collectedUnit}</span>
                      </p>
                      <p className="text-[10px] text-n-500 mt-1">
                        {chain.collectedMeta}
                      </p>
                    </div>

                    {/* 3. PRODUCTORES ACTIVOS */}
                    <div className="p-3 rounded-xl bg-n-50 border border-n-200 flex flex-col justify-between shadow-xs">
                      <p className="text-[11px] text-n-500 font-medium flex items-center gap-1">
                        <Users className="w-3 h-3 text-n-400" />
                        <span>Productores activos</span>
                      </p>
                      <p className="text-base sm:text-lg font-bold text-[#2E3830] dark:text-n-950 mt-1 tabular-nums">
                        {chain.producers}
                      </p>
                      <p className="text-[10px] text-n-500 mt-1">
                        {chain.producersSub}
                      </p>
                    </div>

                    {/* 4. ALERTAS ABIERTAS */}
                    <div className="p-3 rounded-xl bg-n-50 border border-n-200 flex flex-col justify-between shadow-xs">
                      <p className="text-[11px] text-n-500 font-medium flex items-center gap-1">
                        <ShieldAlert className="w-3 h-3 text-w-1" />
                        <span>Alertas abiertas</span>
                      </p>
                      <div className="flex items-center gap-1.5 mt-1">
                        <span className="text-base sm:text-lg font-bold text-[#2E3830] dark:text-n-950 tabular-nums">
                          {chain.alerts}
                        </span>
                        <span className={`inline-flex items-center gap-0.5 text-[10px] px-1.5 py-0.2 rounded-full font-bold border ${
                          chain.alertsTag === 'Requiere atención'
                            ? 'bg-w-10 text-w-1 border-w-1/30'
                            : 'bg-i-10 text-i-1 border-i-1/30'
                        }`}>
                          <AlertTriangle className="w-2.5 h-2.5" />
                          <span>{chain.alertsTag}</span>
                        </span>
                      </div>
                      <p className="text-[10px] text-n-500 mt-1">
                        {chain.alertsSub}
                      </p>
                    </div>

                  </div>

                  {/* LÍNEA DIVISORIA FINA */}
                  <hr className="my-3.5 border-n-200" />

                  {/* PIE: ACTUALIZADO HACE X A LA IZQ Y METADATO A LA DER */}
                  <div className="flex items-center justify-between text-[11px] text-n-500 pt-0.5">
                    <span>{chain.updated}</span>
                    <span className={`font-bold px-2 py-0.5 rounded-full border text-[10px] ${
                      isCacao 
                        ? 'bg-s-10 text-s-1 border-s-1/30' 
                        : isCafe 
                        ? 'bg-w-10 text-w-1 border-w-1/30' 
                        : 'bg-i-10 text-i-1 border-i-1/30'
                    }`}>
                      {chain.badgeExtra}
                    </span>
                  </div>

                </div>

                {/* BOTÓN INFERIOR DE ACCIÓN: VERDE LIMA SÓLIDO PARA CACAO Y CAFÉ; OUTLINE VERDE PARA ARROZ */}
                <div className="mt-4 pt-1">
                  {isArroz ? (
                    <button
                      onClick={() => alert("Visualizando implementación de Arroz (5 de 8 zonas)")}
                      className="w-full py-2.5 px-4 rounded-xl border border-[#7DBF22] hover:bg-y-50/10 text-n-950 font-bold text-xs shadow-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Layers className="w-3.5 h-3.5 text-[#7DBF22]" />
                      <span>{chain.btnText}</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        if (isCacao) {
                          onSelectChain('cacao');
                        } else {
                          alert(`Visualizando módulo de ${chain.name}`);
                        }
                      }}
                      className="w-full py-2.5 px-4 rounded-xl bg-[#7DBF22] hover:bg-[#6FA81E] active:bg-[#609917] text-[#182B06] font-bold text-xs shadow-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <span>{chain.btnText}</span>
                      <span className="text-sm leading-none">›</span>
                    </button>
                  )}
                </div>

              </div>
            );
          }

          // =========================================================================
          // TARJETAS DESACTIVADAS (MAÍZ, CAÑA DE AZÚCAR, PALMA ACEITERA)
          // =========================================================================
          return (
            <div
              key={chain.id}
              className="rounded-2xl border border-n-200 bg-n-100 p-5 flex flex-col justify-between transition-all duration-200 shadow-sm hover:shadow-md"
            >
              <div>
                {/* CABECERA: NOMBRE → PILL PRÓXIMAMENTE → DESCRIPCIÓN */}
                <div>
                  <h2 className="text-xl font-bold text-n-600 tracking-tight">
                    {chain.name}
                  </h2>

                  <div className="my-1.5">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-0.5 rounded-full border border-n-200 bg-n-50 text-n-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-n-400" />
                      <span>{chain.statusTag}</span>
                    </span>
                  </div>

                  <p className="text-xs text-n-400 mt-0.5">
                    {chain.category}
                  </p>
                </div>

                {/* LÍNEA DIVISORIA FINA */}
                <hr className="my-3.5 border-n-200" />

                {/* RECUADRO CENTRAL CON BORDE FINO */}
                <div className="p-5 rounded-xl border border-n-200 bg-n-50/60 text-center my-3 shadow-xs">
                  <div className="w-10 h-10 rounded-full bg-n-200/50 text-n-400 flex items-center justify-center mx-auto mb-2">
                    <Lock className="w-4 h-4" />
                  </div>
                  <p className="text-xs font-bold text-n-600">
                    {chain.statusDesc}
                  </p>
                  <p className="text-[11px] text-n-400 mt-1 leading-relaxed max-w-xs mx-auto">
                    {chain.detailDesc}
                  </p>
                </div>

                {/* LÍNEA DIVISORIA FINA */}
                <hr className="my-3.5 border-n-200" />

              </div>

              {/* BOTÓN GRIS DESHABILITADO: 🔒 ACCESO NO DISPONIBLE */}
              <div className="mt-4 pt-1">
                <button
                  disabled
                  className="w-full py-2.5 px-4 rounded-xl border border-n-200 bg-n-200/40 text-n-400 text-xs font-bold cursor-not-allowed flex items-center justify-center gap-1.5"
                >
                  <Lock className="w-3.5 h-3.5 text-n-400" />
                  <span>{chain.btnText}</span>
                </button>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
