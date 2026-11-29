import React, { useState } from 'react';
import { 
  Search, 
  ArrowUpRight, 
  ArrowDownRight, 
  Lock,
  Sparkles,
  Users,
  ShieldAlert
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

  // Exact 6 chains from Figma Dashboard-2.0 (4195:11908)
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
    <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-12 py-6 sm:py-8">
      
      {/* TOOLBAR SUPERIOR: BUSCAR CADENA + SELECTOR DE PERÍODO (FIGMA 4517:1351) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-neutral-200 dark:border-neutral-800">
        
        {/* BUSCADOR */}
        <div className="relative w-full sm:max-w-xs">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Buscar cadena..."
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-xs sm:text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#8BC34A]"
          />
        </div>

        {/* SELECTOR DE PERIODO */}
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

      {/* HEADER DE SECCIÓN: TÍTULO + BADGE (FIGMA 4262:3379) */}
      <div className="my-6">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl sm:text-3xl font-black text-neutral-900 dark:text-white tracking-tight">
            Cadenas Productivas
          </h1>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#E8F5E9] dark:bg-[#122A16] text-[#2E7D32] dark:text-[#A5D6A7] border border-[#A5D6A7] dark:border-[#2E7D32] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#7BAE28]" />
            2 de 6 cadenas en operación · 1 en implementación · 3 en fase preliminar
          </span>
        </div>
        <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 mt-1 max-w-3xl leading-relaxed">
          Supervisa el rendimiento, los volúmenes de acopio y el estado operativo de cada cadena en tiempo real.
        </p>
      </div>

      {/* 6 TARJETAS OPERATIVAS (FIGMA: 4262:2378 a 4262:2915) */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredChains.map((chain) => {
          const isCacao = chain.id === 'cacao';
          const isOperacion = chain.status === 'operacion';
          const isDesactualizado = chain.status === 'desactualizado';
          const isImplementacion = chain.status === 'implementacion';
          const isProximamente = chain.status === 'proximamente';

          return (
            <div
              key={chain.id}
              className={`rounded-2xl sm:rounded-3xl border p-5 sm:p-6 transition-all duration-200 flex flex-col justify-between ${
                isProximamente
                  ? 'bg-[#F9F8F5]/80 dark:bg-neutral-900/40 border-neutral-200 dark:border-neutral-800 opacity-75'
                  : 'bg-white dark:bg-[#181b19] border-neutral-200 dark:border-neutral-800 shadow-sm hover:shadow-md'
              }`}
            >
              <div>
                {/* CABECERA DE TARJETA: NOMBRE + BADGE ESTADO */}
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div>
                    <h2 className="text-xl font-black text-neutral-900 dark:text-white">
                      {chain.name}
                    </h2>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                      {chain.category}
                    </p>
                  </div>

                  {/* ESTADO BADGE */}
                  <div>
                    {isOperacion && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#E8F5E9] dark:bg-[#122A16] text-[#2E7D32] dark:text-[#A5D6A7] border border-[#A5D6A7] dark:border-[#2E7D32]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#2E7D32] inline-block" />
                        {chain.statusTag}
                      </span>
                    )}

                    {isDesactualizado && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#FFF6E5] dark:bg-[#2C210E] text-[#7A4B00] dark:text-[#FFD382] border border-[#F5C26B] dark:border-[#8E641B]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E68A00] inline-block" />
                        {chain.statusTag}
                      </span>
                    )}

                    {isImplementacion && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#E1F5FE] dark:bg-[#0D2538] text-[#0277BD] dark:text-[#81D4FA] border border-[#81D4FA] dark:border-[#0277BD]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#0288D1] inline-block" />
                        {chain.statusTag}
                      </span>
                    )}

                    {isProximamente && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-neutral-200 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400">
                        <Lock className="w-3 h-3 text-neutral-400" />
                        {chain.statusTag}
                      </span>
                    )}
                  </div>
                </div>

                {/* BLOQUE CENTRAL DE DATOS (CADENAS CON DATOS) */}
                {!isProximamente ? (
                  <div className="space-y-4 my-4 pt-2">
                    
                    {/* FILA 1: PRODUCCIÓN Y ACOPIADO */}
                    <div className="grid grid-cols-2 gap-3">
                      
                      {/* PRODUCCIÓN */}
                      <div className="p-3 rounded-xl bg-[#FAF9F5] dark:bg-neutral-800/40 border border-neutral-100 dark:border-neutral-800">
                        <p className="text-[11px] text-neutral-500 font-medium">Producción</p>
                        <div className="flex items-baseline gap-1 mt-1">
                          <span className="text-xl sm:text-2xl font-black text-neutral-900 dark:text-white">
                            {chain.production}
                          </span>
                          <span className="text-xs font-bold text-neutral-400">
                            {chain.productionUnit}
                          </span>
                        </div>
                        <div className={`text-[10px] font-bold flex items-center gap-0.5 mt-1 ${
                          chain.neutralTrend
                            ? 'text-neutral-500'
                            : chain.productionPositive
                            ? 'text-[#2E7D32] dark:text-[#A5D6A7]'
                            : 'text-[#C62828] dark:text-[#EF9A9A]'
                        }`}>
                          {chain.productionPositive && <ArrowUpRight className="w-3 h-3" />}
                          {!chain.productionPositive && !chain.neutralTrend && <ArrowDownRight className="w-3 h-3" />}
                          <span>{chain.productionTrend}</span>
                        </div>
                      </div>

                      {/* ACOPIADO */}
                      <div className="p-3 rounded-xl bg-[#FAF9F5] dark:bg-neutral-800/40 border border-neutral-100 dark:border-neutral-800">
                        <p className="text-[11px] text-neutral-500 font-medium">Acopiado</p>
                        <div className="flex items-baseline gap-1 mt-1">
                          <span className="text-xl sm:text-2xl font-black text-neutral-900 dark:text-white">
                            {chain.collected}
                          </span>
                          <span className="text-xs font-bold text-neutral-400">
                            {chain.collectedUnit}
                          </span>
                        </div>
                        <p className="text-[10px] text-neutral-500 font-semibold mt-1">
                          {chain.collectedMeta}
                        </p>
                      </div>

                    </div>

                    {/* FILA 2: PRODUCTORES ACTIVOS Y ALERTAS */}
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      
                      {/* PRODUCTORES */}
                      <div className="p-3 rounded-xl bg-[#FAF9F5] dark:bg-neutral-800/40 border border-neutral-100 dark:border-neutral-800">
                        <p className="text-[11px] text-neutral-500 font-medium flex items-center gap-1">
                          <Users className="w-3 h-3 text-neutral-400" /> Productores activos
                        </p>
                        <p className="text-base font-black text-neutral-900 dark:text-white mt-1">
                          {chain.producers}
                        </p>
                        <p className="text-[10px] text-neutral-400 mt-0.5">
                          {chain.producersSub}
                        </p>
                      </div>

                      {/* ALERTAS */}
                      <div className="p-3 rounded-xl bg-[#FAF9F5] dark:bg-neutral-800/40 border border-neutral-100 dark:border-neutral-800">
                        <p className="text-[11px] text-neutral-500 font-medium flex items-center gap-1">
                          <ShieldAlert className="w-3 h-3 text-amber-500" /> Alertas abiertas
                        </p>
                        <p className="text-base font-black text-neutral-900 dark:text-white mt-1 flex items-center gap-2">
                          <span>{chain.alerts}</span>
                          <span className={`text-[10px] px-1.5 py-0.2 rounded font-bold ${
                            chain.alertsTag === 'Requiere atención'
                              ? 'bg-[#FFF6E5] text-[#7A4B00]'
                              : 'bg-[#E1F5FE] text-[#0277BD]'
                          }`}>
                            {chain.alertsTag}
                          </span>
                        </p>
                        <p className="text-[10px] text-neutral-400 mt-0.5">
                          {chain.alertsSub}
                        </p>
                      </div>

                    </div>

                    {/* BADGES INFERIORES: ACTUALIZADO Y SELLO */}
                    <div className="flex items-center justify-between text-[11px] text-neutral-400 pt-1">
                      <span>{chain.updated}</span>
                      <span className="font-bold text-[#2E7D32] dark:text-[#A5D6A7] bg-[#E8F5E9] dark:bg-[#122A16] px-2 py-0.5 rounded text-[10px]">
                        {chain.badgeExtra}
                      </span>
                    </div>

                  </div>
                ) : (
                  
                  /* BLOQUE PARA CADENAS EN FASE PRELIMINAR (MAÍZ, CAÑA, PALMA) */
                  <div className="py-8 text-center space-y-2">
                    <div className="w-12 h-12 rounded-full bg-neutral-200/60 dark:bg-neutral-800 text-neutral-400 flex items-center justify-center mx-auto">
                      <Lock className="w-5 h-5" />
                    </div>
                    <p className="text-xs font-bold text-neutral-700 dark:text-neutral-300">
                      {chain.statusDesc}
                    </p>
                    <p className="text-[11px] text-neutral-500 max-w-xs mx-auto leading-relaxed">
                      {chain.detailDesc}
                    </p>
                  </div>

                )}
              </div>

              {/* BOTÓN INFERIOR DE ACCIÓN (FIGMA 4262:2618) */}
              <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800">
                {chain.clickable ? (
                  <button
                    onClick={() => {
                      if (isCacao) {
                        onSelectChain('cacao');
                      } else {
                        alert(`Visualizando módulo de ${chain.name}`);
                      }
                    }}
                    className={`w-full py-2.5 px-4 rounded-xl font-bold text-xs transition-all shadow-xs flex items-center justify-center gap-1.5 ${
                      isCacao
                        ? 'bg-[#8BC34A] hover:bg-[#7CB342] text-neutral-950 font-black cursor-pointer'
                        : 'border border-neutral-300 dark:border-neutral-700 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                    }`}
                  >
                    <span>{chain.btnText}</span>
                  </button>
                ) : (
                  <button
                    disabled
                    className="w-full py-2.5 px-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 text-neutral-400 text-xs font-bold cursor-not-allowed"
                  >
                    {chain.btnText}
                  </button>
                )}
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
