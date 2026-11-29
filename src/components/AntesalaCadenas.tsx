import React, { useState } from 'react';
import { 
  Search, 
  ArrowUpRight, 
  ArrowDownRight, 
  Lock,
  Users,
  ShieldAlert,
  Calendar,
  Layers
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

  // 6 chains from Figma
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
    <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-12 py-6 sm:py-8 bg-n-50 text-n-950 transition-colors">
      
      {/* TOOLBAR SUPERIOR: BUSCAR CADENA + SELECTOR DE PERÍODO */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-n-200">
        
        {/* BUSCADOR */}
        <div className="relative w-full sm:max-w-xs">
          <Search className="w-4 h-4 text-n-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Buscar cadena..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-n-100 border border-n-200 text-xs sm:text-sm text-n-950 placeholder:text-n-400 focus:outline-none focus:ring-1 focus:ring-y-600 focus:border-y-600 transition-colors"
          />
        </div>

        {/* SELECTOR DE PERÍODO */}
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
          <div className="flex items-center bg-n-100 p-1 rounded-xl border border-n-200">
            <span className="text-[11px] font-bold text-n-500 px-2 hidden sm:inline">Período:</span>
            {['Día', 'Semana', 'Mes', 'Trimestre', 'Año'].map(p => (
              <button
                key={p}
                onClick={() => setSelectedPeriod(p)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                  selectedPeriod === p
                    ? 'bg-n-50 text-n-950 border border-n-200 shadow-xs'
                    : 'text-n-500 hover:text-n-800'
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

      {/* TÍTULO Y DESCRIPCIÓN DE LA ANTESALA */}
      <div className="pt-6 pb-6">
        
        {/* BADGE DE CONTEO */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-n-100 border border-n-200 text-xs font-bold text-n-600 mb-3">
          <span className="w-2 h-2 rounded-full bg-s-1 animate-pulse"></span>
          <span>2 de 6 cadenas en operación</span>
          <span className="text-n-400">·</span>
          <span>1 en implementación</span>
          <span className="text-n-400">·</span>
          <span>3 en fase preliminar</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-n-950 tracking-tight">
          Cadenas Productivas
        </h1>
        <p className="text-xs sm:text-sm text-n-500 mt-1 max-w-2xl font-medium">
          Supervisa el rendimiento, los volúmenes de acopio y el estado operativo de cada cadena en tiempo real.
        </p>
      </div>

      {/* GRID DE LAS 6 CADENAS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredChains.map(chain => {
          const isCacao = chain.id === 'cacao';
          const isCafe = chain.id === 'cafe';
          const isArroz = chain.id === 'arroz';

          return (
            <div
              key={chain.id}
              className={`rounded-2xl border p-5 flex flex-col justify-between transition-all duration-200 shadow-xs ${
                chain.clickable
                  ? 'bg-n-100 border-n-200 hover:border-n-300'
                  : 'bg-n-100/60 border-n-200/60'
              }`}
            >
              
              {/* PARTE SUPERIOR DE LA TARJETA */}
              <div>
                
                {/* CABECERA: NOMBRE Y TAG DE ESTADO */}
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <h2 className="text-lg font-bold text-n-950">
                      {chain.name}
                    </h2>
                    <p className="text-xs text-n-500 mt-0.5 line-clamp-1">
                      {chain.category}
                    </p>
                  </div>

                  {/* TAG DE ESTADO */}
                  <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap border flex items-center gap-1.5 ${
                    isCacao
                      ? 'bg-s-10 text-s-1 border-s-1/30'
                      : isCafe
                      ? 'bg-w-10 text-w-1 border-w-1/30'
                      : isArroz
                      ? 'bg-i-10 text-i-1 border-i-1/30'
                      : 'bg-n-200/60 text-n-400 border-n-300'
                  }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${
                      isCacao ? 'bg-s-1' : isCafe ? 'bg-w-1' : isArroz ? 'bg-i-1' : 'bg-n-400'
                    }`} />
                    <span>{chain.statusTag}</span>
                  </span>
                </div>

                {/* CONTENIDO INTERNO: CONDICIONAL SEGÚN FASE */}
                {chain.clickable ? (
                  <div className="mt-4 space-y-4">
                    
                    {/* BLOQUE DE 4 MÉTRICAS COMPACTAS */}
                    <div className="grid grid-cols-2 gap-2.5">
                      
                      {/* PRODUCCIÓN */}
                      <div className="p-3 rounded-xl bg-n-50 border border-n-200">
                        <p className="text-[11px] text-n-500 font-medium">
                          Producción
                        </p>
                        <p className="text-base font-black text-n-950 mt-1">
                          {chain.production} <span className="text-xs font-normal text-n-400">{chain.productionUnit}</span>
                        </p>
                        <p className={`text-[10px] font-bold mt-0.5 flex items-center gap-0.5 ${
                          chain.productionPositive 
                            ? 'text-s-1' 
                            : chain.neutralTrend 
                            ? 'text-i-1' 
                            : 'text-e-1'
                        }`}>
                          {chain.productionPositive ? (
                            <ArrowUpRight className="w-3 h-3" />
                          ) : chain.neutralTrend ? (
                            <span className="w-1.5 h-1.5 rounded-full bg-i-1 inline-block mr-1"></span>
                          ) : (
                            <ArrowDownRight className="w-3 h-3" />
                          )}
                          <span>{chain.productionTrend}</span>
                        </p>
                      </div>

                      {/* ACOPIO */}
                      <div className="p-3 rounded-xl bg-n-50 border border-n-200">
                        <p className="text-[11px] text-n-500 font-medium">
                          Acopiado
                        </p>
                        <p className="text-base font-black text-n-950 mt-1">
                          {chain.collected} <span className="text-xs font-normal text-n-400">{chain.collectedUnit}</span>
                        </p>
                        <p className="text-[10px] text-n-400 mt-0.5">
                          {chain.collectedMeta}
                        </p>
                      </div>
           
                      {/* PRODUCTORES */}
                      <div className="p-3 rounded-xl bg-n-50 border border-n-200">
                        <p className="text-[11px] text-n-500 font-medium flex items-center gap-1">
                          <Users className="w-3 h-3 text-n-400" /> Productores activos
                        </p>
                        <p className="text-base font-black text-n-950 mt-1">
                          {chain.producers}
                        </p>
                        <p className="text-[10px] text-n-400 mt-0.5">
                          {chain.producersSub}
                        </p>
                      </div>

                      {/* ALERTAS */}
                      <div className="p-3 rounded-xl bg-n-50 border border-n-200">
                        <p className="text-[11px] text-n-500 font-medium flex items-center gap-1">
                          <ShieldAlert className="w-3 h-3 text-w-1" /> Alertas abiertas
                        </p>
                        <p className="text-base font-black text-n-950 mt-1 flex items-center gap-2">
                          <span>{chain.alerts}</span>
                          <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold border ${
                            chain.alertsTag === 'Requiere atención'
                              ? 'bg-w-10 text-w-1 border-w-1/30'
                              : 'bg-i-10 text-i-1 border-i-1/30'
                          }`}>
                            {chain.alertsTag}
                          </span>
                        </p>
                        <p className="text-[10px] text-n-400 mt-0.5">
                          {chain.alertsSub}
                        </p>
                      </div>

                    </div>

                    {/* BADGES INFERIORES: ACTUALIZADO Y SELLO */}
                    <div className="flex items-center justify-between text-[11px] text-n-400 pt-1">
                      <span>{chain.updated}</span>
                      <span className="font-bold text-s-1 bg-s-10 border border-s-1/30 px-2 py-0.5 rounded text-[10px]">
                        {chain.badgeExtra}
                      </span>
                    </div>

                  </div>
                ) : (
                  
                  /* BLOQUE PARA CADENAS EN FASE PRELIMINAR (MAÍZ, CAÑA, PALMA) */
                  <div className="py-8 text-center space-y-2">
                    <div className="w-12 h-12 rounded-full bg-n-200 text-n-400 flex items-center justify-center mx-auto">
                      <Lock className="w-5 h-5" />
                    </div>
                    <p className="text-xs font-bold text-n-700">
                      {chain.statusDesc}
                    </p>
                    <p className="text-[11px] text-n-500 max-w-xs mx-auto leading-relaxed">
                      {chain.detailDesc}
                    </p>
                  </div>

                )}
              </div>

              {/* BOTÓN INFERIOR DE ACCIÓN */}
              <div className="mt-4 pt-3 border-t border-n-200">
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
                      isCacao || isCafe
                        ? 'bg-y-400 hover:bg-y-500 text-n-950 font-black cursor-pointer'
                        : 'border border-n-300 hover:border-y-600 text-n-950 hover:text-y-600 bg-n-50'
                    }`}
                  >
                    {isArroz && <Layers className="w-3.5 h-3.5 text-y-600" />}
                    <span>{chain.btnText}</span>
                    {(isCacao || isCafe) && <span className="font-mono">›</span>}
                  </button>
                ) : (
                  <button
                    disabled
                    className="w-full py-2.5 px-4 rounded-xl border border-n-200 bg-n-200/50 text-n-400 text-xs font-bold cursor-not-allowed flex items-center justify-center gap-1.5"
                  >
                    <Lock className="w-3.5 h-3.5 text-n-400" />
                    <span>{chain.btnText}</span>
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
