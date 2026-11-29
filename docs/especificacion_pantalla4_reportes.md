# TRAZA - Especificación UI/UX: Pantalla 4 "Generación de Reportes"
**Plataforma de Monitoreo Agrícola y Trazabilidad Multizona | Agrotelia Enterprise**  
*Diseñador UX/UI Senior & Tech Lead Frontend*

---

## 1. Visión General y Contexto Operativo

La **Pantalla 4 ("Generación de Reportes")** de la suite **TRAZA** es el centro neurálgico de extracción y procesamiento analítico utilizado tanto por la **Gerencia General** (para reportes consolidados de directorio y auditorías) como por **Analistas de Cadena** (para descarga de datasets operacionales en bruto y cruces econométricos).

El diseño resuelve la tensión entre **alta densidad de datos** (filtros multivariables, parámetros de acopio y trazabilidad de lotes) y **simplicidad ejecutiva**, adoptando una arquitectura de dos columnas optimizada para resolución de escritorio (1920×1080) con un estricto cumplimiento de los estándares **WCAG 2.1 AA**.

```mermaid
graph TD
    A["Top Nav Global (TRAZA + Laura Méndez)"] --> B["Breadcrumb: Cadenas productivas / Reportes"]
    B --> C["Layout 1920x1080 (2 Columnas)"]
    C --> D["Bloque 1 (Columna Izquierda - 5 cols)<br/>Configuración y Parámetros"]
    C --> E["Bloque 2 (Columna Derecha - 7 cols)<br/>Historial y Estado Asíncrono"]
    D --> D1["Tipo de Reporte"]
    D --> D2["Cadenas (Reglas: Café / Arroz / Deshabilitadas)"]
    D --> D3["Período (Sept 2026) y Macro-Zonas"]
    D --> D4["Unidad (t vs qq)"]
    D --> D5["Tarjetas de Formato (PDF vs Excel)"]
    D --> D6["CTA: Generar Reporte"]
    E --> E1["Completado (📥 Descargar)"]
    E --> E2["Generando en segundo plano (Progreso + No bloqueante)"]
    E --> E3["Error de generación (Motivo + Botón Reintentar)"]
```

---

## 2. Coherencia Visual y Tokens del Sistema de Diseño

### 2.1. Barra de Navegación Global Superior
* **Logotipo e Identidad**: Emblema TRAZA en caja verde esmeralda corporativo (`#065f46` / `#059669`) con badge semántico `"Agrotelia v3.4"` y subtítulo descriptivo del sistema.
* **Migas de Pan (*Breadcrumbs*)**: `Cadenas productivas` / `Reportes` (con estado activo resaltado en badge neutro esmeralda).
* **Selector de Modo Claro / Oscuro**: Botón accesible con persistencia en `localStorage` y adaptación a variables semánticas.
* **Perfil de Usuario**: Avatar con iniciales `LM`, estado conectado en verde, nombre `Laura Méndez` y subtítulo de rol `Gerencia General`.
* **Monitor de Salud**: Indicador visual en tiempo real de conexión al Data Lake y estado de sincronización automática.

### 2.2. Paleta Corporativa y Contraste WCAG 2.1 AA
* **Acentos Primarios (Agrícola / Trazabilidad)**:
  * Verde Esmeralda Corporativo: `#047857` (Light) / `#10b981` (Dark). Relación de contraste > 4.8:1 sobre fondos claros.
  * Tierra / Neutro Cálido: `#44403c` / `#78716c` (Stone) para estructurar contenedores con alta legibilidad.
* **Superficies**:
  * Light: `bg-stone-50` (`#fafaf9`) con tarjetas en blanco puro `bg-white` y bordes sutiles `border-stone-200`.
  * Dark: `bg-stone-950` (`#0c0a09`) con tarjetas en `bg-stone-900` (`#1c1917`) y bordes `border-stone-800`.
* **Tipografía**: Escala tipográfica enterprise con piso mínimo de **12px (`text-xs`)**, evitando cualquier microtexto inaccesible para analistas.

---

## 3. Arquitectura de Componentes

### 3.1. Bloque 1: Configuración y Generación (Columna Izquierda)

| Campo / Control | Tipo de Componente | Comportamiento & Reglas de Negocio |
| :--- | :--- | :--- |
| **Tipo de reporte** | Dropdown personalizado | 4 opciones: *Resumen mensual de cadena*, *Acopio por zona y cooperativa*, *Trazabilidad de lotes*, *Alertas y control de datos*. |
| **Cadenas productivas** | Checkboxes en grilla 3x2 | • **Cacao**: Activo por defecto.<br>• **Café**: Activo. Al marcarse, despliega banner de advertencia: *"Datos desactualizados (última sincronización de cooperativas hace 42 días)"*.<br>• **Arroz**: Activo. Al marcarse, despliega banner informativo: *"Datos parciales por cobertura de 5 de 8 zonas operativas"*.<br>• **Maíz, Caña y Palma**: Deshabilitadas con badge *"Próximamente"*, cursor no permitido y estado no interactivo. |
| **Período de análisis** | Selector temporal | Valor por defecto: **Septiembre 2026 (Cierre mensual)**. Incluye períodos trimestrales y anuales masivos (>6 meses). |
| **Zonas de operación** | Selector de macro-zonas | Opciones: *Todas las macro-zonas (5)*, *Costa Azul*, *Río Claro*, *Sierra Verde*, *Valle Dorado*, *Montealto*. |
| **Unidad de medida** | Segmented Control | Alterna entre **Toneladas métricas (t)** y **Quintales agrícolas (qq)** con recordatorio de factor de conversión visible (`1 qq = 46 kg`). |
| **Formato de salida** | Tarjetas de selección visual | • **PDF**: Presentación a directorio, ejecutiva, con KPI vectoriales.<br>• **Excel / CSV**: Para analistas, matrices tabulares en bruto sin agregación. |
| **Acción Principal** | Botón CTA Sólido | `"Generar Reporte"` en verde esmeralda sólido (`#047857`) con sombra de elevación y estado hover/active. |

---

### 3.2. Bloque 2: Historial y Estado de Reportes (Columna Derecha)

El historial implementa un patrón asíncrono para gestionar reportes que demoran entre 3 segundos y 10 minutos (consultas multizona o históricas de más de 6 meses):

```mermaid
stateDiagram-v2
    [*] --> Encolado: Clic en Generar Reporte
    Encolado --> Generando_Segundo_Plano: Inicio de worker asíncrono
    Generando_Segundo_Plano --> Completado: Extracción exitosa
    Generando_Segundo_Plano --> Error_Generacion: Timeout de conexión / Error de nodo
    Error_Generacion --> Generando_Segundo_Plano: Clic en Reintentar
    Completado --> [*]: Descarga del archivo (📥)
```

#### Los 3 Estados Operativos Obligatorios:

1. **Estado "Completado"**:
   * **Badge visual**: Verde esmeralda con icono de verificación (`✓`).
   * **Detalles**: Tamaño final del archivo (`4.2 MB`), fecha/hora y hash de integridad.
   * **Acción**: Botón explícito `📥 Descargar` con feedback inmediato por toast y previsualización.

2. **Estado "Generando en segundo plano"**:
   * **Badge visual**: Ámbar pulsante con spinner circular continuo.
   * **Barra de Progreso Viva**: Indicador porcentual incremental (`68%`), microcopy de etapa (`"Extrayendo lotes..."`).
   * **No Bloqueante**: Mensaje explicativo: *"Reporte masivo multizona (>6 meses). Tiempo estimado restante: ~3 min. Puede continuar navegando sin interrumpir el proceso."*
   * **Acción secundaria**: Enlace para cancelar la tarea en el servidor si fue emitida por error.

3. **Estado "Error de generación"**:
   * **Badge visual**: Carmín / Rojo advertencia con icono de alerta (`✕`).
   * **Diagnóstico explícito**: Contenedor con la causa técnica del fallo: *"Motivo: Timeout de conexión con nodo remoto de Sierra Verde (504 Gateway Timeout)"*.
   * **Acción de Recuperación**: Botón explícito **"Reintentar"** que restablece la conexión usando el canal réplica sin perder los parámetros seleccionados.

---

## 4. Matriz de Accesibilidad (WCAG 2.1 AA)

| Criterio WCAG | Solución Implementada en TRAZA |
| :--- | :--- |
| **1.4.3 Contraste Mínimo** | Todos los textos tienen una relación superior a 4.5:1. Los botones y badges de estado superan 3:1 respecto a su fondo. |
| **1.4.1 Uso del Color** | Ningún estado depende exclusivamente del color: se acompañan siempre de iconos vectoriales claros (`✓`, `✕`, `spinner`) y texto explicativo. |
| **2.1.1 Accesible por Teclado** | Todos los elementos de formulario, botones de formato, reintentos y descargas cuentan con `focus-visible` y navegación por tabulador. |
| **2.2.1 Tiempo Ajustable** | Para reportes en segundo plano no se bloquea la sesión ni se requiere permanencia en la pantalla. |
| **3.3.1 Identificación de Errores** | El reporte fallido describe con claridad la causa y ofrece una ruta directa de reintentos con un solo clic. |

---

## 5. Prototipo Interactivo Entregado

El prototipo funcional de alta fidelidad se encuentra disponible como artefacto web interactivo:
* Archivo: [pantalla4_traza_reportes.html](file:///Users/yartz4u/.gemini/antigravity/brain/ce6b1851-c7a2-492a-a84e-56ebd42a88ac/pantalla4_traza_reportes.html)
* Características interactivas:
  1. Alternancia en tiempo real de **Modo Claro / Oscuro**.
  2. Detección reactiva de advertencias al marcar **Café** o **Arroz**.
  3. Estados inhabilitados con tooltip para **Maíz, Caña y Palma**.
  4. Selector de unidades con persistencia del factor de conversión.
  5. Tarjetas de formato con radio buttons animados.
  6. Encolado dinámico de nuevos reportes con simulación de progreso de 0 a 100%.
  7. Recuperación con botón **"Reintentar"** funcional para el reporte con error.
