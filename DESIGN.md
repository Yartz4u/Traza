# TRAZA — Documentación del Sistema de Diseño (Design Tokens)

**Fuente de Verdad en Figma:** Archivo `TRAZA` (`v389Ugdxb5SFAEANpFST79`), Nodo `8:50` (Design System)  
**Plataforma:** Agrotelia Enterprise v3.4  
**Estándar de Accesibilidad:** WCAG 2.1 AA  

---

## 1. Identidad Visual & Reglas de Marca

* **Logo Oficial**: Ubicado en `public/Logo/` (`svg/` y `png/`). No redibujado; implementado mediante etiquetas `<img>` con `object-contain`.
  * Modo Claro: `/Logo/svg/Traza logo green.svg`
  * Modo Oscuro: `/Logo/svg/Traza logo white.svg`
  * Variante icono: `/Logo/svg/Traza icon green.svg` / `Traza icon white.svg`

---

## 2. Paleta Cromática y Modos (Light / Dark)

Los colores operan en modo simétrico dual extraído directamente de la colección `Color` de Figma:

### 2.1. Base / Primary — Yellow Green
| Token Figma | Modo Light | Modo Dark | Variable CSS | Clase Tailwind |
| :--- | :--- | :--- | :--- | :--- |
| `Y-50` | `#f6fce9` | `#182b06` | `--color-y-50` | `bg-y-green-50` |
| `Y-100` | `#ebf9cf` | `#344d19` | `--color-y-100` | `bg-y-green-100` |
| `Y-200` | `#d6f2a4` | `#3d5c17` | `--color-y-200` | `bg-y-green-200` |
| `Y-300` | `#b8e96e` | `#497415` | `--color-y-300` | `bg-y-green-300` |
| `Y-400` | `#9cd941` | `#609917` | `--color-y-400` | `bg-y-green-400` |
| `Y-500` *(Primary Brand)* | `#7dbf22` | `#7dbf22` | `--color-y-500` | `bg-y-green-500` |
| `Y-600` | `#609917` | `#9cd941` | `--color-y-600` | `bg-y-green-600` |
| `Y-700` | `#497415` | `#b8e96e` | `--color-y-700` | `bg-y-green-700` |
| `Y-800` | `#3d5c17` | `#d6f2a4` | `--color-y-800` | `bg-y-green-800` |
| `Y-900` | `#344d19` | `#ebf9cf` | `--color-y-900` | `bg-y-green-900` |
| `Y-950` | `#182b06` | `#f6fce9` | `--color-y-950` | `bg-y-green-950` |

### 2.2. Base / Neutral — Stone Grey
| Token Figma | Modo Light | Modo Dark | Variable CSS | Clase Tailwind |
| :--- | :--- | :--- | :--- | :--- |
| `N-50` | `#fafafa` | `#0d0f0e` | `--color-n-50` | `bg-neutral-50` |
| `N-100` | `#f4f4f5` | `#181b19` | `--color-n-100` | `bg-neutral-100` |
| `N-200` | `#e4e7e4` | `#2c302d` | `--color-n-200` | `bg-neutral-200` |
| `N-300` | `#d4d8d5` | `#3e4740` | `--color-n-300` | `bg-neutral-300` |
| `N-400` | `#a0aba3` | `#515c54` | `--color-n-400` | `bg-neutral-400` |
| `N-500` | `#707b73` | `#707b73` | `--color-n-500` | `bg-neutral-500` |
| `N-600` | `#515c54` | `#a0aba3` | `--color-n-600` | `bg-neutral-600` |
| `N-700` | `#3e4740` | `#d4d8d5` | `--color-n-700` | `bg-neutral-700` |
| `N-800` | `#2c302d` | `#e4e7e4` | `--color-n-800` | `bg-neutral-800` |
| `N-900` | `#181b19` | `#f4f4f5` | `--color-n-900` | `bg-neutral-900` |
| `N-950` | `#0d0f0e` | `#fafafa` | `--color-n-950` | `bg-neutral-950` |

### 2.3. Base / Secondary — Rangitoto (Forest Moss)
| Token Figma | Modo Light | Modo Dark | Variable CSS |
| :--- | :--- | :--- | :--- |
| `R-50` | `#f3f7ee` | `#172210` | `--color-r-50` |
| `R-300` | `#adc78f` | `#445b30` | `--color-r-300` |
| `R-500` | `#71954d` | `#71954d` | `--color-r-500` |
| `R-700` | `#445b30` | `#adc78f` | `--color-r-700` |
| `R-950` | `#172210` | `#f3f7ee` | `--color-r-950` |

### 2.4. Estados Semánticos
* **Success**: `#059669` (`s-1`), `#098860` (`s-2`), `rgba(9, 136, 96, 0.08)` (`s-10%`)
* **Warning**: `#ea8c1c` (`w-1`), `#da8219` (`w-2`), `rgba(218, 130, 25, 0.08)` (`w-10%`)
* **Info**: `#2563eb` (`i-1`), `#275ac9` (`i-2`), `rgba(39, 90, 201, 0.08)` (`i-10%`)
* **Error**: `#dc2626` (`e-1`), `#c53030` (`e-2`), `rgba(197, 48, 48, 0.08)` (`e-10%`)

---

## 3. Tipografía (Inter V)

| Nivel | Desktop | Mobile | Weight |
| :--- | :--- | :--- | :--- |
| `Display / D1` | 72px | 56px | Black (900) |
| `Display / D2` | 56px | 36px | Extra Bold (800) |
| `Heading / H1` | 64px | 56px | Bold (700) |
| `Heading / H2` | 64px | 36px | Bold (700) |
| `Heading / H3` | 56px | 28px | Bold (700) |
| `Heading / H4` | 36px | 20px | Semibold (600) |
| `Heading / H5` | 28px | 16px | Semibold (600) |
| `Body / B4` | 24px | 20px | Regular (400) |
| `Body / B5` | 20px | 16px | Regular (400) |
| `Body / B6` | 16px | 12px | Regular (400) / Medium (500) |
| `Label / lbl-md` | 14px | 12px | Medium (500) |
| `Label / lbl-sm` | 12px | 10px | Bold (700) *(Mínimo 12px en UI interactiva)* |

---

## 4. Radios & Esquinas (Corners)

* `Button/sm`: 6px (`rounded-btn-sm`)
* `Button/md`: 8px (`rounded-btn-md`)
* `Button/lg`: 10px (`rounded-btn-lg`)
* `Button/xl`: 12px (`rounded-btn-xl`)
* `Card / Section`: 16px (`rounded-2xl`)

---

## 5. Espaciados Responsivos

* `0,5`: Mobile 0.5px / Desktop 1px
* `1`: Mobile 1px / Desktop 4px
* `2`: Mobile 2px / Desktop 8px
* `4`: Mobile 4px / Desktop 8px
* `8`: Mobile 8px / Desktop 12px
* `12`: Mobile 12px / Desktop 16px
* `16`: Mobile 16px / Desktop 24px
* `24`: Mobile 24px / Desktop 48px
