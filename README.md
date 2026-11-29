# TRAZA — Sistema de Trazabilidad y Monitoreo Agrícola

**Plataforma Enterprise de Agrotelia para Gestión de Cadenas Productivas y Reportes Gerenciales**

TRAZA es una aplicación web interna de alta densidad de datos diseñada para la **Gerencia General** y **Analistas de Cadena** de Agrotelia. Permite monitorear la trazabilidad de lotes, el acopio por zona y cooperativa, y exportar reportes ejecutivos y matrices tabulares operativas.

---

## 🌾 Pantallas del Sistema

### Pantalla 4: "Generación de Reportes"
Centro de parametrización, exportación y control asíncrono de reportes masivos.

* **Archivo principal**: [`index.html`](index.html) (también disponible como [`pantalla4_traza_reportes.html`](pantalla4_traza_reportes.html)).
* **Documentación técnica y UX/UI**: [`docs/especificacion_pantalla4_reportes.md`](docs/especificacion_pantalla4_reportes.md).

#### Características y Reglas de Negocio Implementadas:
1. **Navegación Global Superior**:
   * Identidad institucional TRAZA con selector de modo claro/oscuro persistente.
   * Perfil activo: **Laura Méndez (Gerencia General)**.
   * Migas de pan: `Cadenas productivas / Reportes`.
   * Monitor de estado del Data Lake y sincronización automática.
2. **Configuración y Generación (Bloque Izquierdo)**:
   * **Tipo de reporte**: Resumen mensual de cadena, Acopio por zona y cooperativa, Trazabilidad de lotes, Alertas y control de datos.
   * **Cadenas Productivas**:
     * *Cacao*: Activa por defecto.
     * *Café*: Con aviso reactivo de datos desactualizados (desfase temporal de sincronización).
     * *Arroz*: Con aviso reactivo de datos parciales (cobertura en 5 de 8 macro-zonas).
     * *Maíz, Caña de azúcar y Palma aceitera*: Deshabilitadas con badge *"Próximamente"*.
   * **Período**: Configurable, predeterminado en **Septiembre 2026**.
   * **Zonas de Operación**: Costa Azul, Río Claro, Sierra Verde, Valle Dorado y Montealto.
   * **Unidad de Medida**: Selector segmentado interactivo: Toneladas métricas (`t`) vs. Quintales agrícolas (`qq`) [$1\text{ qq} = 46\text{ kg}$].
   * **Formato de Salida**: Tarjetas visuales seleccionables entre **PDF** (presentación ejecutiva a directorio) y **Excel / CSV** (análisis en bruto).
3. **Historial y Estado Asíncrono (Bloque Derecho)**:
   * **Completado**: Descarga inmediata con verificación hash (`📥 Descargar`).
   * **Generando en segundo plano**: Simulación interactiva con barra de progreso en tiempo real para reportes pesados (>6 meses o multizona), permitiendo seguir usando la plataforma.
   * **Error de generación**: Advertencia con diagnóstico explícito del fallo y botón reactivo de **"Reintentar"**.

---

## ♿ Accesibilidad y Normativa (WCAG 2.1 AA)

* **Contraste de color**: Ratio superior a 4.5:1 para textos estándar y 3:1 para componentes de interfaz.
* **Tipografía accesible**: Escala tipográfica con piso mínimo de `12px` (`text-xs`), eliminando microtextos inaccesibles.
* **Semántica accesible**: Etiquetas accesibles por teclado (`tabindex`, `focus-visible`, `aria-*`).
* **Soporte multimodal**: Ningún estado o validación depende exclusivamente del color; se acompañan siempre de iconografía y microcopy explícito.

---

## 🚀 Visualización y Uso Local

Para previsualizar la plataforma localmente, abre `index.html` en cualquier navegador web moderno o levanta un servidor estático ligero:

```bash
# Con Python 3
python3 -m http.server 8080

# Con Node.js npx serve
npx serve .
```

Abre en tu navegador: `http://localhost:8080`

---

## 📂 Estructura del Repositorio

```
Traza/
├── index.html                           # Prototipo interactivo principal (Pantalla 4)
├── pantalla4_traza_reportes.html        # Respaldo nominal de la Pantalla 4
├── docs/
│   └── especificacion_pantalla4_reportes.md  # Especificación de arquitectura UI/UX
└── README.md                            # Documentación general del repositorio
```
