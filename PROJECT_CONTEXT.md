# CONTEXTO DEL PROYECTO: prism-tape-deck

- **Ruta:** `C:\Projectos\prism-tape-deck`
- **Generado:** 2026-12-02 01:37:59
- **Archivos de código/texto:** 61 (16,681 líneas totales)
- **Assets / binarios:** 8

## 1. Estructura de carpetas y archivos

```text
prism-tape-deck/
├── assets/
│   └── cards/
│       ├── base_dub_dark.png (46.0 KB)
│       ├── base_gain_dark.png (49.9 KB)
│       ├── base_general_dark.png (47.7 KB)
│       ├── base_loop_dark.png (50.9 KB)
│       ├── base_relay_dark.png (55.5 KB)
│       ├── base_scrap_dark.png (52.0 KB)
│       └── base_sync_dark.png (50.5 KB)
├── css/
│   ├── album-progression.css (16.0 KB)
│   ├── card-redesign-v7.css (12.2 KB)
│   ├── crystal-ui-theme.css (23.4 KB)
│   ├── heads-boss-3d.css (8.5 KB)
│   ├── intro-lampyris.css (5.3 KB)
│   ├── layout.css (21.0 KB)
│   ├── live-stats-arc.css (4.7 KB)
│   ├── menu-prism-v8.css (8.5 KB)
│   ├── prism-cards.css (14.2 KB)
│   ├── qol-polish.css (4.5 KB)
│   ├── sidebar-hud-v9.css (11.9 KB)
│   ├── tabletop-unified.css (29.0 KB)
│   ├── theme.css (5.2 KB)
│   └── viewport-lock.css (9.7 KB)
├── shaders/
│   ├── prism_caustics.frag.glsl (4.0 KB)
│   ├── prism_caustics.vert.glsl (262 B)
│   └── prism_fx.wgsl (5.0 KB)
├── src/
│   ├── audio/
│   │   └── prismAudio.js (25.5 KB)
│   ├── data/
│   │   ├── cards/
│   │   │   ├── dub.js (3.9 KB)
│   │   │   ├── gain.js (4.1 KB)
│   │   │   ├── general.js (10.5 KB)
│   │   │   ├── hybrids.js (13.7 KB)
│   │   │   ├── loop.js (4.3 KB)
│   │   │   ├── relay.js (5.1 KB)
│   │   │   ├── scrap.js (4.0 KB)
│   │   │   └── sync.js (3.8 KB)
│   │   ├── bosses.js (8.0 KB)
│   │   ├── cardMods.js (6.6 KB)
│   │   ├── cards.js (2.9 KB)
│   │   ├── hardware.js (8.5 KB)
│   │   ├── heads.js (19.9 KB)
│   │   ├── headsAndBosses.js (156 B)
│   │   ├── sets.js (2.7 KB)
│   │   └── tapes.js (5.1 KB)
│   ├── engine/
│   │   ├── combat.js (26.5 KB)
│   │   └── shop.js (39.3 KB)
│   ├── renderer/
│   │   ├── cardCombatFX.js (22.5 KB)
│   │   ├── crystalEnemy3D.js (22.3 KB)
│   │   ├── glslBackdrop.js (8.3 KB)
│   │   ├── menuPrismArt.js (15.5 KB)
│   │   └── sceneTransition.js (7.4 KB)
│   ├── scenes/
│   │   ├── combatScene.js (29.4 KB)
│   │   ├── introSequence.js (17.6 KB)
│   │   ├── menuScene.js (9.6 KB)
│   │   ├── pauseModal.js (7.5 KB)
│   │   └── planningScene.js (20.9 KB)
│   ├── state/
│   │   ├── gameStore.js (1.3 KB)
│   │   └── profileStore.js (26.1 KB)
│   ├── ui/
│   │   ├── boardUI.js (13.8 KB)
│   │   ├── cardIcons.js (19.0 KB)
│   │   ├── dragDropUI.js (20.9 KB)
│   │   ├── encyclopedia.js (24.0 KB)
│   │   ├── glossaryUI.js (7.1 KB)
│   │   ├── synergyOverlay.js (10.8 KB)
│   │   ├── tooltipUI.js (12.7 KB)
│   │   └── traitSidebar.js (8.4 KB)
│   ├── lampyrislogo.png (176.5 KB)
│   └── main.js (5.4 KB)
├── tools/
│   └── generate-card-bases.ps1 (7.0 KB)
├── 002.gitignore (98 B)
├── index.html (36.6 KB)
└── README.md (3.3 KB)
```

## 2. Índice de código fuente

| Archivo | Líneas | Tamaño |
| :--- | ---: | ---: |
| `002.gitignore` | 9 | 98 B |
| `README.md` | 66 | 3.3 KB |
| `index.html` | 606 | 36.6 KB |
| `css/album-progression.css` | 675 | 16.0 KB |
| `css/card-redesign-v7.css` | 366 | 12.2 KB |
| `css/crystal-ui-theme.css` | 751 | 23.4 KB |
| `css/heads-boss-3d.css` | 106 | 8.5 KB |
| `css/intro-lampyris.css` | 207 | 5.3 KB |
| `css/layout.css` | 256 | 21.0 KB |
| `css/live-stats-arc.css` | 63 | 4.7 KB |
| `css/menu-prism-v8.css` | 344 | 8.5 KB |
| `css/prism-cards.css` | 181 | 14.2 KB |
| `css/qol-polish.css` | 74 | 4.5 KB |
| `css/sidebar-hud-v9.css` | 533 | 11.9 KB |
| `css/tabletop-unified.css` | 1219 | 29.0 KB |
| `css/theme.css` | 113 | 5.2 KB |
| `css/viewport-lock.css` | 139 | 9.7 KB |
| `shaders/prism_caustics.frag.glsl` | 103 | 4.0 KB |
| `shaders/prism_caustics.vert.glsl` | 16 | 262 B |
| `shaders/prism_fx.wgsl` | 135 | 5.0 KB |
| `src/main.js` | 141 | 5.4 KB |
| `src/audio/prismAudio.js` | 470 | 25.5 KB |
| `src/data/bosses.js` | 206 | 8.0 KB |
| `src/data/cardMods.js` | 169 | 6.6 KB |
| `src/data/cards.js` | 66 | 2.9 KB |
| `src/data/hardware.js` | 203 | 8.5 KB |
| `src/data/heads.js` | 359 | 19.9 KB |
| `src/data/headsAndBosses.js` | 2 | 156 B |
| `src/data/sets.js` | 27 | 2.7 KB |
| `src/data/tapes.js` | 74 | 5.1 KB |
| `src/data/cards/dub.js` | 79 | 3.9 KB |
| `src/data/cards/gain.js` | 84 | 4.1 KB |
| `src/data/cards/general.js` | 230 | 10.5 KB |
| `src/data/cards/hybrids.js` | 259 | 13.7 KB |
| `src/data/cards/loop.js` | 94 | 4.3 KB |
| `src/data/cards/relay.js` | 103 | 5.1 KB |
| `src/data/cards/scrap.js` | 80 | 4.0 KB |
| `src/data/cards/sync.js` | 81 | 3.8 KB |
| `src/engine/combat.js` | 667 | 26.5 KB |
| `src/engine/shop.js` | 788 | 39.3 KB |
| `src/renderer/cardCombatFX.js` | 337 | 22.5 KB |
| `src/renderer/crystalEnemy3D.js` | 486 | 22.3 KB |
| `src/renderer/glslBackdrop.js` | 257 | 8.3 KB |
| `src/renderer/menuPrismArt.js` | 422 | 15.5 KB |
| `src/renderer/sceneTransition.js` | 224 | 7.4 KB |
| `src/scenes/combatScene.js` | 595 | 29.4 KB |
| `src/scenes/introSequence.js` | 478 | 17.6 KB |
| `src/scenes/menuScene.js` | 186 | 9.6 KB |
| `src/scenes/pauseModal.js` | 116 | 7.5 KB |
| `src/scenes/planningScene.js` | 417 | 20.9 KB |
| `src/state/gameStore.js` | 46 | 1.3 KB |
| `src/state/profileStore.js` | 604 | 26.1 KB |
| `src/ui/boardUI.js` | 260 | 13.8 KB |
| `src/ui/cardIcons.js` | 155 | 19.0 KB |
| `src/ui/dragDropUI.js` | 509 | 20.9 KB |
| `src/ui/encyclopedia.js` | 492 | 24.0 KB |
| `src/ui/glossaryUI.js` | 184 | 7.1 KB |
| `src/ui/synergyOverlay.js` | 183 | 10.8 KB |
| `src/ui/tooltipUI.js` | 285 | 12.7 KB |
| `src/ui/traitSidebar.js` | 146 | 8.4 KB |
| `tools/generate-card-bases.ps1` | 155 | 7.0 KB |

## 3. Assets y archivos binarios

| Archivo | Tamaño | Dimensiones |
| :--- | ---: | :---: |
| `assets/cards/base_dub_dark.png` | 46.0 KB | 300x420 px |
| `assets/cards/base_gain_dark.png` | 49.9 KB | 300x420 px |
| `assets/cards/base_general_dark.png` | 47.7 KB | 300x420 px |
| `assets/cards/base_loop_dark.png` | 50.9 KB | 300x420 px |
| `assets/cards/base_relay_dark.png` | 55.5 KB | 300x420 px |
| `assets/cards/base_scrap_dark.png` | 52.0 KB | 300x420 px |
| `assets/cards/base_sync_dark.png` | 50.5 KB | 300x420 px |
| `src/lampyrislogo.png` | 176.5 KB | 2048x2048 px |

## 4. Código completo de los archivos

### `002.gitignore` (9 líneas | 98 B)

```
.DS_Store
Thumbs.db
desktop.ini
.vscode/*
!.vscode/extensions.json
*.log
*.bak
*.tmp
*.zip
```

### `README.md` (66 líneas | 3.3 KB)

````markdown
# PRISM TAPE // OPTICAL DECK

Autobattler de secuencia lineal (Izquierda → Derecha) con economía de tienda y fusión de copias estilo auto-chess (2 en 2: `MK.I → MK.II → MK.III → MK.IV`).

Diseñado para desarrollarse en **VS Code** con **HTML + CSS + Vanilla ES Modules JS + WebGL2 (GLSL)** y plantilla base de **WebGPU (WGSL)** lista para expansión.

---

## Cómo ejecutar en VS Code

Al usar ES Modules (`type="module"`) y carga de shaders `.glsl`, el navegador requiere un servidor local:

1. Abre la carpeta `prism-tape-deck` en **VS Code**.
2. Instala la extensión **Live Server** (Ritwick Dey) y haz clic en **Go Live** en la barra inferior.
3. Alternativa desde terminal integrada:
   ```bash
   npx serve .
   # o con Python:
   python -m http.server 5500
   ```
4. Abre `http://localhost:5500` en tu navegador.

---

## Estructura del proyecto

```text
prism-tape-deck/
├── index.html                   # Interfaz principal (VHS Optical Deck)
├── css/
│   ├── theme.css                # Paleta plata/blanco/grafito + bordes arcoíris tornasol y brillo
│   └── layout.css               # Deck (6 slots), Bandeja (8 slots), Tienda, HUD y catálogo
├── shaders/
│   ├── prism_caustics.vert.glsl # Vertex shader WebGL2
│   ├── prism_caustics.frag.glsl # Cáusticas prismáticas + aberración cromática RGB (interactivo)
│   └── prism_fx.wgsl            # Plantilla WebGPU (WGSL) para futuros efectos de partículas/post-FX
└── src/
    ├── main.js                  # Controlador principal, estado de partida y eventos
    ├── data/
    │   └── cards.js             # 48 cartas: 6 arquetipos unificados (sin bloqueo tribal) + generales
    ├── engine/
    │   ├── combat.js            # Motor secuencial izq→der, fórmula universal, 99-trigger cap, Dual Pass MK.IV
    │   └── shop.js              # Tienda, tiers por pista, fusión automática TFT, economía y SCRAP
    ├── renderer/
    │   └── glslBackdrop.js      # Motor WebGL2 que carga los .glsl en vivo y reacciona al combate
    └── ui/
        ├── boardUI.js           # Render de cartas, drag & drop, selección y VFX simples de disparo
        └── encyclopedia.js      # Catálogo de las 48 cartas + modo Sandbox para probar combos al instante
```

---

## Fórmula Universal y Unificación de Sets

No existen bloqueos tribales: todas las cartas (`SIGNAL`, `FILTER`, `MOD`) comparten la misma fórmula matemática y pueden mezclarse libremente:

```text
Lumens = (Base + Plano + GAIN) × (Pulsos + floor(BANDWIDTH / 10) + ExtraHits) × (1 + MultTotal)
```

* **Prism Relay** *(Transferencia)*: pasa daño plano o multiplicadores a la siguiente carta `SIGNAL`.
* **Amp Gain** *(Daño plano por pulso)*: acumula `GAIN` temporal o permanente que suma a cada golpe individual.
* **Tape Loop** *(Retrigger + Charge)*: acumula `CHARGE` (+10% c/u al próximo `SIGNAL`) y re-dispara la carta siguiente en cascada (tope 99).
* **Sync Chain** *(Cadena adyacente)*: acumula `SYNC` entre cintas contiguas para detonar en el slot `OUTRO`.
* **Magnetic Scrap** *(Sacrificio económico)*: vender cintas `[SCRAP]` otorga `BANDWIDTH` permanente (+1 pulso global cada 10).
* **Master Dub** *(Fusión + Eco)*: evolucionar copias al fusionar y escalar `[ECHO]` compartiendo nombre.
````

### `index.html` (606 líneas | 36.6 KB)

```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>PRISM TAPE // Optical Deck</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;700;800&family=Orbitron:wght@700;800;900&family=Space+Grotesk:wght@500;600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="./css/theme.css" />
  <link rel="stylesheet" href="./css/layout.css" />
  <link rel="stylesheet" href="./css/prism-cards.css" />
  <link rel="stylesheet" href="./css/heads-boss-3d.css" />
  <link rel="stylesheet" href="./css/viewport-lock.css" />
  <link rel="stylesheet" href="./css/live-stats-arc.css" />
  <link rel="stylesheet" href="./css/qol-polish.css" />
  <link rel="stylesheet" href="./css/card-redesign-v7.css" />
  <link rel="stylesheet" href="./css/menu-prism-v8.css" />
  <link rel="stylesheet" href="./css/sidebar-hud-v9.css" />
  <link rel="stylesheet" href="./css/album-progression.css" />
  <link rel="stylesheet" href="./css/tabletop-unified.css" />
  <link rel="stylesheet" href="./css/crystal-ui-theme.css" />
  <link rel="stylesheet" href="./css/intro-lampyris.css" />
</head>
<body>
  <canvas id="prism-canvas"></canvas>
  <div class="vhs-overlay"></div>
  <canvas id="combat-fx-canvas"></canvas>
  <div id="synergy-overlay-layer" aria-hidden="true"></div>
  <canvas id="scene-transition-canvas" aria-hidden="true"></canvas>

  <div class="app-root">
    <!-- ESCENA 0: MENU PRINCIPAL (ESTILO CRISTALES Y PRISMAS) -->
    <section class="scene scene-menu active" id="scene-menu">
      <canvas id="menu-prism-canvas" aria-hidden="true"></canvas>

      <div class="menu-prism-stage">
        <div class="menu-brand-header">
          <h1 class="prism-title-lockup" aria-label="PRISM TAPE">
            <span class="pt-word">
              <span class="pt-ch pt-crystal">P</span>
              <span class="pt-ch pt-tape">R</span>
              <span class="pt-ch pt-crystal">I</span>
              <span class="pt-ch pt-crystal">S</span>
              <span class="pt-ch pt-crystal">M</span>
            </span>
            <span class="pt-word">
              <span class="pt-ch pt-tape">T</span>
              <span class="pt-ch" aria-hidden="true">
                <svg class="pt-svg-glyph pt-diamond-a" viewBox="0 0 46 56" fill="none">
                  <defs>
                    <linearGradient id="ptAGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stop-color="#ffffff"/>
                      <stop offset="30%" stop-color="#7ceeff"/>
                      <stop offset="62%" stop-color="#d8b4fe"/>
                      <stop offset="100%" stop-color="#ff86d2"/>
                    </linearGradient>
                  </defs>
                  <polygon points="23,2 43,27 23,54 3,27" fill="url(#ptAGrad)" fill-opacity="0.28" stroke="url(#ptAGrad)" stroke-width="2.2"/>
                  <polygon points="23,2 32,27 23,54 14,27" fill="#ffffff" fill-opacity="0.22"/>
                  <polyline points="3,27 23,19 43,27 23,37 3,27" stroke="#ffffff" stroke-opacity="0.72" stroke-width="1.2"/>
                  <line x1="23" y1="2" x2="23" y2="54" stroke="#ffffff" stroke-opacity="0.65" stroke-width="1.1"/>
                </svg>
              </span>
              <span class="pt-ch" aria-hidden="true">
                <svg class="pt-svg-glyph pt-ribbon-p" viewBox="0 0 44 56" fill="none">
                  <path d="M12 50 C10 38, 17 34, 15 24 C13 13, 18 6, 28 7 C38 8, 40 21, 31 27 C23 32, 16 28, 19 37 C21 44, 14 48, 8 52" stroke="#181c26" stroke-width="8" stroke-linecap="round"/>
                  <path d="M12 50 C10 38, 17 34, 15 24 C13 13, 18 6, 28 7 C38 8, 40 21, 31 27 C23 32, 16 28, 19 37 C21 44, 14 48, 8 52" stroke="#8b9ab8" stroke-opacity="0.48" stroke-width="1.5" stroke-linecap="round"/>
                </svg>
              </span>
              <span class="pt-ch pt-crystal">E</span>
            </span>
          </h1>
          <div class="menu-prism-sub"><span class="rec-dot"></span><span>OPTICAL VHS DECK // AUTOBATTLER</span></div>
        </div>

        <nav class="menu-crystal-stack" aria-label="Menu principal">
          <div class="menu-continue-group hidden" id="menu-continue-wrap">
            <div class="crystal-btn-wrap shard-1">
              <button class="crystal-btn" id="menu-btn-continue">
                <svg class="shard-frame-svg" viewBox="0 0 260 48" preserveAspectRatio="none" aria-hidden="true">
                  <polygon points="18,7 57,2 218,3 259,25 234,43 42,46 1,35" fill="none" stroke="rgba(232,246,255,0.78)" stroke-width="1.6"/>
                  <polyline points="18,7 48,22 42,46" fill="none" stroke="rgba(120,234,255,0.34)" stroke-width="1"/>
                  <polyline points="218,3 212,24 234,43" fill="none" stroke="rgba(255,140,214,0.34)" stroke-width="1"/>
                </svg>
                <span class="crystal-btn-label">CONTINUAR</span>
              </button>
            </div>
            <div class="menu-save-meta hidden" id="menu-save-meta"></div>
          </div>

          <div class="crystal-btn-wrap shard-2">
            <button class="crystal-btn" id="menu-btn-new">
              <svg class="shard-frame-svg" viewBox="0 0 260 48" preserveAspectRatio="none" aria-hidden="true">
                <polygon points="31,4 244,1 259,12 226,46 47,44 1,38" fill="none" stroke="rgba(232,246,255,0.8)" stroke-width="1.6"/>
                <polyline points="31,4 54,24 47,44" fill="none" stroke="rgba(120,234,255,0.38)" stroke-width="1"/>
                <polyline points="244,1 215,24 226,46" fill="none" stroke="rgba(255,216,118,0.34)" stroke-width="1"/>
              </svg>
              <span class="crystal-btn-label">NUEVO JUEGO</span>
            </button>
          </div>

          <div class="crystal-btn-wrap shard-3">
            <button class="crystal-btn" id="menu-btn-catalog">
              <svg class="shard-frame-svg" viewBox="0 0 260 48" preserveAspectRatio="none" aria-hidden="true">
                <polygon points="10,18 57,2 216,5 255,33 221,45 47,47 3,30" fill="none" stroke="rgba(232,246,255,0.75)" stroke-width="1.6"/>
                <polyline points="57,2 44,26 47,47" fill="none" stroke="rgba(182,140,255,0.35)" stroke-width="1"/>
                <polyline points="216,5 208,26 221,45" fill="none" stroke="rgba(112,232,255,0.35)" stroke-width="1"/>
              </svg>
              <span class="crystal-btn-label" id="menu-album-label">ALBUM</span>
            </button>
          </div>

          <div class="crystal-btn-wrap shard-4">
            <button class="crystal-btn" id="menu-btn-guide">
              <svg class="shard-frame-svg" viewBox="0 0 260 48" preserveAspectRatio="none" aria-hidden="true">
                <polygon points="26,9 229,2 259,20 224,44 36,46 1,29" fill="none" stroke="rgba(232,246,255,0.75)" stroke-width="1.6"/>
                <polyline points="26,9 52,25 36,46" fill="none" stroke="rgba(255,132,208,0.35)" stroke-width="1"/>
                <polyline points="229,2 204,24 224,44" fill="none" stroke="rgba(112,232,255,0.35)" stroke-width="1"/>
              </svg>
              <span class="crystal-btn-label">GUIA // SETS</span>
            </button>
          </div>

          <div class="crystal-btn-wrap shard-5">
            <button class="crystal-btn" id="menu-btn-settings">
              <svg class="shard-frame-svg" viewBox="0 0 260 48" preserveAspectRatio="none" aria-hidden="true">
                <polygon points="36,5 203,2 257,22 218,46 62,45 5,27" fill="none" stroke="rgba(232,246,255,0.74)" stroke-width="1.6"/>
                <polyline points="36,5 62,25 62,45" fill="none" stroke="rgba(120,234,255,0.34)" stroke-width="1"/>
                <polyline points="203,2 198,25 218,46" fill="none" stroke="rgba(255,120,200,0.34)" stroke-width="1"/>
              </svg>
              <span class="crystal-btn-label">AJUSTES</span>
            </button>
          </div>
        </nav>
      </div>
    </section>

    <!-- ESCENA 1: SELECTOR DE CINTAS -->
    <section class="scene scene-tapes" id="scene-tapes">
      <div class="tapes-shell prism-border">
        <div class="tapes-header">
          <div><h2 class="brand-title">SELECCIONAR CINTA DE JUEGO</h2><div class="brand-sub">COMPLETA CADA CINTA PARA DESBLOQUEAR EL SIGUIENTE SET</div></div>
          <button class="btn" id="tapes-btn-back">VOLVER AL MENU</button>
        </div>
        <div class="tape-carousel">
          <button class="btn carousel-arrow" id="tape-prev" aria-label="Anterior"><svg class="ui-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="15 6 9 12 15 18"/></svg></button>
          <div class="tape-stage" id="tape-stage"></div>
          <button class="btn carousel-arrow" id="tape-next" aria-label="Siguiente"><svg class="ui-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="9 6 15 12 9 18"/></svg></button>
        </div>
        <div class="tapes-dots" id="tapes-dots"></div>
        <div style="display:flex; justify-content:flex-end;">
          <button class="btn btn-play btn-icon-flex" id="tapes-btn-start">INSERTAR CINTA // INICIAR</button>
        </div>
      </div>
    </section>

    <!-- ESCENA 2 UNIFICADA: MESA OPTICA (PLANEAMIENTO + COMBATE ESTILO BALATRO) -->
    <section class="scene scene-planning scene-tabletop" id="scene-planning">
      <div class="workspace-split">
        <div class="workspace-main">
          <!-- ZONA SUPERIOR: ARENA 3D PERSISTENTE + HUD DE COMBATE -->
          <section class="tabletop-arena-panel prism-border">
            <div class="tabletop-arena-stage" id="combat-arena">
              <canvas id="enemy-3d-canvas"></canvas>
              <div class="arena-hit-layer" id="arena-hit-layer"></div>
            </div>

            <div class="tabletop-idle-hud" id="tabletop-idle-hud">
              <div class="tabletop-idle-pill" id="tabletop-idle-enemy-pill">
                <span id="tabletop-idle-badge">ENEMIGO // PISTA 01</span>
                <strong id="tabletop-idle-name">PRISMA</strong>
              </div>
              <div class="tabletop-idle-pill" id="tabletop-idle-affix-pill">
                <span id="tabletop-idle-affix"></span>
              </div>
            </div>

            <div class="tabletop-combat-hud">
              <header class="combat-top-hud prism-border">
                <span class="combat-pass-badge hidden" id="combat-pass-badge">LADO A</span>
                <div class="milestone-bar-wrap">
                  <div class="milestone-track-box">
                    <div class="milestone-fill" id="combat-milestone-fill"></div>
                    <div class="milestone-node" id="ms-node-1" style="left:45%;"><svg class="ui-svg ui-svg-xs" viewBox="0 0 24 24" fill="currentColor"><polygon points="12,2 15,9 22,12 15,15 12,22 9,15 2,12 9,9"/></svg><span class="milestone-node-label" id="ms-val-1">90</span></div>
                    <div class="milestone-node" id="ms-node-2" style="left:72%;"><svg class="ui-svg ui-svg-xs" viewBox="0 0 24 24" fill="currentColor"><polygon points="12,2 15,9 22,12 15,15 12,22 9,15 2,12 9,9"/></svg><span class="milestone-node-label" id="ms-val-2">135</span></div>
                    <div class="milestone-node" id="ms-node-3" style="left:97%;"><svg class="ui-svg ui-svg-xs" viewBox="0 0 24 24" fill="currentColor"><polygon points="12,2 15,9 22,12 15,15 12,22 9,15 2,12 9,9"/></svg><span class="milestone-node-label" id="ms-val-3">198</span></div>
                  </div>
                </div>
                <button class="btn btn-icon-flex" id="combat-btn-speed" title="Velocidad de combate">
                  <svg class="ui-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><polygon points="4,6 12,12 4,18" fill="currentColor" fill-opacity="0.25"/><polygon points="12,6 20,12 12,18" fill="currentColor" fill-opacity="0.25"/></svg>
                  <span id="combat-speed-label">x1</span>
                </button>
              </header>

              <div class="combat-telemetry-strip">
                <div class="combat-lumens-readout" id="combat-lumens-box"><span id="combat-cur-lumens">0</span><span class="quota-target-sub"> / <span id="combat-quota-target">90</span> LM (<span id="combat-quota-pct">0%</span>)</span></div>
                <div class="live-resources">
                  <span class="res-badge" data-glossary="GAIN">GAIN <strong id="live-gain">0</strong></span>
                  <span class="res-badge" data-glossary="CHARGE">CHARGE <strong id="live-charge">0</strong></span>
                  <span class="res-badge" data-glossary="SYNC">SYNC <strong id="live-sync">0</strong></span>
                  <span class="res-badge" data-glossary="BW">BW <strong id="live-bw">0 (+0 hits)</strong></span>
                </div>
              </div>
            </div>
          </section>

          <!-- ZONA MEDIA: PLAYBACK DECK (PLANEAMIENTO) / RIEL ACTIVO (COMBATE) -->
          <section class="section-panel prism-border deck-panel tabletop-deck-panel">
            <div class="section-header">
              <div class="section-title">
                <svg class="ui-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="5" width="20" height="14" rx="2.5"/><circle cx="8" cy="12" r="2.2"/><circle cx="16" cy="12" r="2.2"/><line x1="10.2" y1="12" x2="13.8" y2="12"/></svg>
                <span id="tabletop-deck-title">PLAYBACK DECK (6 SLOTS + CABEZALES)</span>
              </div>
              <span class="flow-arrow" id="plan-flow-hint">Hover: sinergias, fusiones y recetas hibridas</span>
            </div>
            <div class="deck-telemetry-strip" id="plan-deck-telemetry"></div>

            <div class="tabletop-planning-deck-wrap">
              <div class="deck-grid" id="deck-grid"></div>
              <div class="deck-heads-row" id="deck-heads-row"></div>
            </div>
            <div class="tabletop-combat-rail-wrap">
              <div class="combat-rail-grid" id="combat-rail"></div>
            </div>
          </section>

          <!-- ZONA INFERIOR: ESTUCHE / ALMACEN DE RESERVA (SE PLIEGA AL INICIAR COMBATE) -->
          <section class="section-panel prism-border bench-panel tabletop-bench-drawer">
            <div class="section-header">
              <div class="section-title">
                <svg class="ui-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="4" rx="1"/><rect x="3" y="10" width="18" height="4" rx="1"/><rect x="3" y="16" width="18" height="4" rx="1"/></svg>
                <span>ESTUCHE // ALMACEN DE RESERVA</span>
                <span class="flow-arrow">Copias iguales = Fusion MK · 2 MK.I distintos = Hibrida</span>
              </div>
            </div>
            <div class="bench-row">
              <div class="bench-grid" id="bench-grid"></div>
              <div class="eject-zone" id="eject-zone">
                <svg class="ui-svg ui-svg-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><polygon points="12,5 20,14 4,14" fill="currentColor" fill-opacity="0.16"/><rect x="4" y="17" width="16" height="2.6" rx="1" fill="currentColor"/></svg>
                <strong>EJECT / SCRAP</strong>
                <span>Expulsar o vender</span>
              </div>
            </div>
            <div class="bench-extras-bar">
              <div class="mod-bench-group">
                <span class="section-title">ESTUCHE CABEZALES:</span>
                <div class="head-bench-slots" id="plan-head-bench"></div>
              </div>
              <div class="mod-bench-group">
                <span class="section-title">BANDEJA GRABADOS:</span>
                <div class="mod-bench-slots" id="plan-mod-bench"></div>
              </div>
            </div>
          </section>

          <div class="status-ticker" id="plan-ticker">Listo para planear tu cinta.</div>
        </div>

        <aside class="game-sidebar prism-border">
          <div class="sidebar-head-row">
            <div class="sidebar-head-flex">
              <div class="sidebar-title-block">
                <h2 class="sidebar-scene-title" id="tabletop-scene-title">MESA OPTICA</h2>
                <div class="sidebar-scene-sub" id="plan-sets-label">SETS:</div>
              </div>
              <button class="btn btn-quick-glossary" title="Glosario Rapido de Mecanicas (?)">?</button>
            </div>
          </div>

          <div class="sidebar-cta-wrap">
            <button class="btn btn-play btn-icon-flex sidebar-cta-btn" id="plan-btn-fight">
              <svg class="ui-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="6,4 20,12 6,20" fill="currentColor" fill-opacity="0.24"/></svg>
              <span>INICIAR BATALLA</span>
            </button>
          </div>

          <div class="sidebar-hearts-bar">
            <span class="metric-label">VIDAS</span>
            <div class="hearts-row" id="plan-hearts"></div>
          </div>

          <div class="sidebar-stats-grid">
            <div class="metric-chip chip-round"><span class="metric-label">Pista</span><span class="metric-value" id="plan-round">1 / 9</span></div>
            <div class="metric-chip chip-quota"><span class="metric-label">Cuota Min</span><span class="metric-value" id="plan-quota">90 LM</span></div>
            <div class="metric-chip chip-credits"><span class="metric-label">Creditos</span><span class="metric-value" id="plan-credits">8 CR</span></div>
            <div class="metric-chip chip-rerolls"><span class="metric-label">Rerolls</span><span class="metric-value" id="plan-rerolls">0</span></div>
            <div class="metric-chip chip-shop"><span class="metric-label">Proxima Tienda</span><span class="metric-value" id="plan-next-shop">3 vict.</span></div>
          </div>

          <div class="sidebar-hardware-box" id="plan-hardware-box">
            <div class="sidebar-hw-head"><span>HARDWARE (RELIQUIAS)</span><span id="plan-hw-count">0 / 3</span></div>
            <div class="sidebar-hw-slots" id="plan-hardware-row"></div>
          </div>

          <div class="boss-banner" id="plan-boss-banner"></div>

          <div class="sidebar-traits-box" id="plan-traits"></div>

          <div class="sidebar-footer-action">
            <button class="btn btn-icon-flex sidebar-menu-btn" id="plan-btn-pause" title="Menu (Esc)">
              <svg class="ui-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>
              <span>MENU</span>
            </button>
          </div>
        </aside>
      </div>
    </section>
    <!-- ESCENA 4: RESULTADOS + TABLA DE DESGLOSE + 2 RECOMPENSAS -->
    <section class="scene scene-results" id="scene-results">
      <div class="results-window prism-border">
        <div class="results-summary-bar">
          <div>
            <h2 class="results-headline" id="res-headline">COMBATE SUPERADO</h2>
            <div class="brand-sub" id="res-subline">PISTA 01 COMPLETADA</div>
          </div>
          <div class="hud-metrics">
            <div class="metric-chip"><span class="metric-label">Lumens</span><span class="metric-value" id="res-lumens">0</span></div>
            <div class="metric-chip"><span class="metric-label">Hitos</span><span class="metric-value" id="res-tiers">1 / 3</span></div>
            <div class="metric-chip"><span class="metric-label">Bono</span><span class="metric-value" id="res-bonus">+0 CR</span></div>
            <div class="hearts-row" id="res-hearts"></div>
            <button class="btn btn-quick-glossary" title="Glosario Rapido (?)">?</button>
          </div>
        </div>

        <div class="res-unlocks-banner hidden" id="res-unlocks-banner">
          <div class="res-unlocks-title"><svg class="ui-svg ui-svg-xs" viewBox="0 0 24 24" fill="currentColor"><path d="M12 1 L14.8 9.2 L23 12 L14.8 14.8 L12 23 L9.2 14.8 L1 12 L9.2 9.2 Z"/></svg> NUEVOS DESBLOQUEOS EN EL ALBUM</div>
          <div class="res-unlocks-list" id="res-unlocks-list"></div>
        </div>

        <div class="res-breakdown-panel" id="res-breakdown-wrap">
          <div class="res-breakdown-head">
            <span class="section-title">DESGLOSE DEL COMBATE (APORTE POR CARTA)</span>
            <span class="flow-arrow" id="res-breakdown-summary"></span>
          </div>
          <table class="res-breakdown-table">
            <thead>
              <tr>
                <th>Slot</th>
                <th>Cinta</th>
                <th class="num">Mult Final</th>
                <th class="num">Aporte Total</th>
              </tr>
            </thead>
            <tbody id="res-breakdown-body"></tbody>
          </table>
        </div>

        <div id="res-rewards-wrap">
          <div class="section-header" style="margin-bottom:6px;"><span class="section-title" id="res-reward-title">ELIGE 1 DE LAS 2 RECOMPENSAS</span><span class="flow-arrow" id="res-shop-notice"></span></div>
          <div class="rewards-grid" id="rewards-grid"></div>
        </div>
        <div class="hidden" id="res-continue-wrap" style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
          <div class="brand-sub" id="res-grant-summary"></div>
          <div class="res-end-actions">
            <button class="btn btn-endless hidden" id="res-btn-endless">CONTINUAR (MODO INFINITO)</button>
            <button class="btn btn-play" id="res-btn-next">CONTINUAR</button>
          </div>
        </div>
      </div>
    </section>

    <!-- ESCENA 5: TIENDA Y TALLER (VITRINA OPTICA ORDENADA) -->
    <section class="scene scene-shop" id="scene-shop">
      <div class="workspace-split">
        <div class="workspace-main">
          <section class="section-panel prism-border shop-storefront">
            <div class="shop-awning-bar">
              <div class="shop-awning-brand">
                <svg class="ui-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12,2 21,8 12,22 3,8" fill="currentColor" fill-opacity="0.16"/><line x1="3" y1="8" x2="21" y2="8"/><line x1="12" y1="2" x2="12" y2="22"/></svg>
                <span class="shop-awning-title">VITRINA OPTICA // TIENDA</span>
                <span class="shop-awning-tag">COMPRA Y EQUIPA EN VIVO</span>
              </div>
              <span class="shop-awning-hint">Clic para comprar · Arrastra abajo para armar tu cinta</span>
            </div>

            <div class="shop-showcase-grid">
              <!-- VITRINA 1: CINTAS A LA VENTA -->
              <div class="shop-rack shop-rack-cards">
                <div class="shop-rack-head">
                  <span class="shop-rack-title">
                    <svg class="ui-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="5" width="20" height="14" rx="2.5"/><circle cx="8" cy="12" r="2"/><circle cx="16" cy="12" r="2"/></svg>
                    <span>ESCAPARATE DE CINTAS</span>
                  </span>
                  <span class="shop-rack-sub">3 OFERTAS</span>
                </div>
                <div class="shop-grid" id="shop-grid"></div>
              </div>

              <!-- VITRINA 2: CABEZALES OPTICOS -->
              <div class="shop-rack shop-rack-heads">
                <div class="shop-rack-head">
                  <span class="shop-rack-title">
                    <svg class="ui-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/></svg>
                    <span>CABEZALES OPTICOS</span>
                  </span>
                  <span class="shop-rack-sub">MODULOS</span>
                </div>
                <div class="head-shop-list" id="head-shop-list"></div>
              </div>

              <!-- VITRINA 3: TALLER (GRABADOS, HARDWARE Y REROLL) -->
              <div class="shop-rack shop-rack-workshop">
                <div class="shop-rack-head">
                  <span class="shop-rack-title">
                    <svg class="ui-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5"/><circle cx="12" cy="12" r="2.5"/></svg>
                    <span>TALLER // EXTRAS</span>
                  </span>
                  <span class="shop-rack-sub">MOD + HW</span>
                </div>
                <div class="shop-extras-strip" id="shop-extras-strip"></div>
                <button class="btn shop-reroll-btn" id="shop-btn-reroll" title="Renovar vitrina de cintas, cabezales y extras">
                  <span class="rr-left">
                    <svg class="ui-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M20 11a8 8 0 1 0 2 5.2"/><polyline points="20 4 20 11 13 11"/></svg>
                    <span class="rr-text-col"><span class="rr-title">REROLL</span><span class="rr-next-hint">Sig: 3 CR</span></span>
                  </span>
                  <span class="rr-cost">2 CR</span>
                </button>
              </div>
            </div>
          </section>

          <section class="section-panel prism-border shop-deck-panel">
            <div class="section-header">
              <div class="section-title">
                <svg class="ui-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="5" width="20" height="14" rx="2.5"/><circle cx="8" cy="12" r="2.2"/><circle cx="16" cy="12" r="2.2"/><line x1="10.2" y1="12" x2="13.8" y2="12"/></svg>
                <span>CINTA DE REPRODUCCION (DECK + CABEZALES)</span>
              </div>
              <span class="flow-arrow" id="shop-flow-hint">Arrastra cartas, cabezales o grabados para equipar o fusionar</span>
            </div>
            <div class="deck-telemetry-strip" id="shop-deck-telemetry"></div>
            <div class="deck-grid" id="shop-deck-grid"></div>
            <div class="deck-heads-row" id="shop-deck-heads-row"></div>
          </section>

          <section class="section-panel prism-border shop-storage-panel">
            <div class="section-header">
              <div class="section-title">
                <svg class="ui-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="4" rx="1"/><rect x="3" y="10" width="18" height="4" rx="1"/><rect x="3" y="16" width="18" height="4" rx="1"/></svg>
                <span>ESTUCHE // ALMACEN DE RESERVA Y EJECT</span>
              </div>
            </div>
            <div class="bench-row">
              <div class="bench-grid" id="shop-bench-grid"></div>
              <div class="eject-zone" id="shop-eject-zone">
                <svg class="ui-svg ui-svg-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><polygon points="12,5 20,14 4,14" fill="currentColor" fill-opacity="0.16"/><rect x="4" y="17" width="16" height="2.6" rx="1" fill="currentColor"/></svg>
                <strong>EJECT / SCRAP</strong>
                <span>Expulsar / Vender</span>
              </div>
            </div>
            <div class="bench-extras-bar">
              <div class="mod-bench-group">
                <span class="section-title">ESTUCHE CABEZALES:</span>
                <div class="head-bench-slots" id="shop-head-bench"></div>
              </div>
              <div class="mod-bench-group">
                <span class="section-title">BANDEJA GRABADOS:</span>
                <div class="mod-bench-slots" id="shop-mod-bench"></div>
              </div>
            </div>
          </section>

          <div class="status-ticker" id="shop-ticker">Vitrina de Tienda abierta.</div>
        </div>

        <aside class="game-sidebar prism-border">
          <div class="sidebar-head-row">
            <div class="sidebar-head-flex">
              <div class="sidebar-title-block">
                <h2 class="sidebar-scene-title">TIENDA Y TALLER</h2>
                <div class="sidebar-scene-sub" id="shop-sets-sub">SETS HABILITADOS + GEN</div>
              </div>
              <button class="btn btn-quick-glossary" title="Glosario Rapido de Mecanicas (?)">?</button>
            </div>
          </div>

          <div class="sidebar-cta-wrap">
            <button class="btn btn-play btn-icon-flex sidebar-cta-btn" id="shop-btn-leave">
              <svg class="ui-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="6,4 20,12 6,20" fill="currentColor" fill-opacity="0.24"/></svg>
              <span>INICIAR BATALLA</span>
            </button>
          </div>

          <div class="sidebar-hearts-bar">
            <span class="metric-label">VIDAS</span>
            <div class="hearts-row" id="shop-hearts"></div>
          </div>

          <div class="sidebar-stats-grid">
            <div class="metric-chip chip-round"><span class="metric-label">Pista</span><span class="metric-value" id="shop-next-round">2 / 9</span></div>
            <div class="metric-chip chip-quota"><span class="metric-label">Cuota Min</span><span class="metric-value" id="shop-quota">90 LM</span></div>
            <div class="metric-chip chip-credits"><span class="metric-label">Creditos</span><span class="metric-value" id="shop-credits">0 CR</span></div>
            <div class="metric-chip chip-rerolls"><span class="metric-label">Rerolls</span><span class="metric-value" id="shop-free-rerolls">0</span></div>
          </div>

          <div class="sidebar-hardware-box" id="shop-hardware-box">
            <div class="sidebar-hw-head"><span>HARDWARE (RELIQUIAS)</span><span id="shop-hw-count">0 / 3</span></div>
            <div class="sidebar-hw-slots" id="shop-hardware-row"></div>
          </div>

          <div class="boss-banner" id="shop-boss-banner"></div>

          <div class="sidebar-traits-box" id="shop-traits"></div>

          <div class="sidebar-footer-action">
            <button class="btn btn-icon-flex sidebar-menu-btn" id="shop-btn-pause" title="Menu (Esc)">
              <svg class="ui-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>
              <span>MENU</span>
            </button>
          </div>
        </aside>
      </div>
    </section>
  </div>
  <!-- MODAL PAUSA Y AJUSTES -->
  <div class="modal-backdrop" id="pause-modal">
    <div class="modal-window pause-window prism-border">
      <div class="modal-header">
        <div><h2 class="brand-title" id="pause-title">PAUSA</h2><div class="brand-sub" id="pause-sub">PRISM TAPE // CONTROL DE SESION</div></div>
        <button class="btn btn-icon-flex" id="pause-btn-close"><svg class="ui-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg><span>CERRAR</span></button>
      </div>
      <div class="pause-nav">
        <button class="btn btn-active" data-ptab="main" id="ptab-btn-main">MENU</button>
        <button class="btn" data-ptab="guide" id="ptab-btn-guide">SETS Y COMO JUGARLOS</button>
        <button class="btn" data-ptab="settings" id="ptab-btn-settings">AJUSTES</button>
      </div>
      <div class="pause-section active" id="ptab-main">
        <div class="set-picker-box">
          <span class="set-picker-title">MULTIPLICADOR DE VELOCIDAD DE COMBATE</span>
          <div class="speed-selector" id="pause-speed-selector">
            <button class="btn" data-speed="1">x1</button>
            <button class="btn" data-speed="2">x2</button>
            <button class="btn" data-speed="3">x3</button>
            <button class="btn" data-speed="4">x4</button>
          </div>
        </div>
        <div class="pause-actions-col">
          <button class="btn btn-play" id="pause-btn-resume">CONTINUAR</button>
          <button class="btn" id="pause-btn-catalog">ALBUM Y COLECCION</button>
          <button class="btn" id="pause-btn-guide-jump">SETS Y COMO JUGARLOS</button>
          <button class="btn" id="pause-btn-settings-jump">AJUSTES</button>
          <button class="btn btn-danger" id="pause-btn-menu">VOLVER AL MENU (GUARDA PARTIDA)</button>
        </div>
      </div>
      <div class="pause-section" id="ptab-guide"><div class="guide-list" id="guide-list"></div></div>
      <div class="pause-section" id="ptab-settings">
        <div class="settings-group-title">AUDIO Y GRAFICOS</div>
        <div class="settings-row"><div><strong>Audio y Banda Sonora (WebAudio)</strong><div class="brand-sub">OST adaptativo por set y efectos de sonido unicos</div></div><button class="btn" id="set-toggle-mute">ACTIVO</button></div>
        <div class="settings-row"><div><strong>Volumen Musica OST</strong><div class="brand-sub">Cicla entre 0%, 25%, 48%, 72% y 95%</div></div><button class="btn" id="set-music-vol">48%</button></div>
        <div class="settings-row"><div><strong>Volumen Efectos SFX</strong><div class="brand-sub">Cicla entre 0%, 35%, 72% y 100%</div></div><button class="btn" id="set-sfx-vol">72%</button></div>
        <div class="settings-row"><div><strong>Fondo Shader GPU (WebGPU / WebGL2)</strong><div class="brand-sub" id="set-shader-backend-sub">Causticas prismáticas en tiempo real</div></div><button class="btn" id="set-toggle-shader">ACTIVO</button></div>

        <div class="settings-group-title">UTILIDADES TECNICAS Y PRUEBAS</div>
        <div class="settings-row"><div><strong>Modo Tester (Desbloquear Cintas)</strong><div class="brand-sub">Desbloquea las 7 cintas del selector al instante</div></div><button class="btn" id="set-toggle-tester">DESACTIVADO</button></div>
        <div class="settings-row"><div><strong>Modo Sandbox (Inyectar Cartas)</strong><div class="brand-sub">Permite inyectar cualquier carta desde el Catalogo</div></div><button class="btn" id="set-toggle-sandbox">DESACTIVADO</button></div>
        <div class="settings-row"><div><strong>Inyectar Creditos (Debug)</strong><div class="brand-sub">Anade +25 CR a la partida activa (requiere Modo Sandbox)</div></div><button class="btn" id="set-btn-add-cr">+25 CR</button></div>
        <div class="settings-row"><div><strong>Borrar partida guardada</strong><div class="brand-sub">Elimina el guardado local del boton Continuar</div></div><button class="btn btn-danger" id="set-btn-clear-save">BORRAR GUARDADO</button></div>
      </div>
    </div>
  </div>

  <!-- MODAL ALBUM Y COLECCION -->
  <div class="modal-backdrop" id="catalog-modal">
    <div class="modal-window album-window prism-border">
      <div class="modal-header">
        <div>
          <h2 class="brand-title">ALBUM // COLECCION Y RECORDS</h2>
          <div class="brand-sub" id="catalog-subtitle">Progreso de cartas, cabezales opticos, records e historial de partidas</div>
        </div>
        <div class="album-header-right">
          <div class="album-progress-pill" id="album-progress-pill"></div>
          <button class="btn btn-icon-flex" id="catalog-close"><svg class="ui-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg><span>CERRAR</span></button>
        </div>
      </div>
      <div class="album-tabs" id="album-tabs">
        <button class="btn btn-active" data-atab="cards">CARTAS (69)</button>
        <button class="btn" data-atab="heads">CABEZALES (20)</button>
        <button class="btn" data-atab="mods">GRABADOS Y HARDWARE</button>
        <button class="btn" data-atab="records">RECORDS Y LOGROS</button>
        <button class="btn" data-atab="history">HISTORIAL</button>
      </div>
      <div class="filter-bar" id="catalog-filters"></div>
      <div class="catalog-grid" id="catalog-grid"></div>
      <div class="album-panel hidden" id="album-panel"></div>
    </div>
  </div>

  <!-- GLOSARIO RAPIDO FLOTANTE (?) -->
  <div class="quick-glossary-popover prism-border" id="quick-glossary-popover" aria-hidden="true">
    <div class="qg-header">
      <div>
        <strong class="brand-title">GLOSARIO RAPIDO</strong>
        <div class="brand-sub">FORMULA UNIVERSAL Y RECURSOS EN VIVO</div>
      </div>
      <button class="btn btn-icon-flex" id="quick-glossary-close"><span>CERRAR</span></button>
    </div>
    <div class="qg-body" id="quick-glossary-body"></div>
  </div>

  <div class="glossary-tooltip" id="glossary-tooltip" aria-hidden="true"></div>
  <div class="card-tooltip prism-border" id="card-tooltip" aria-hidden="true"></div>
  <div class="hybrid-fusion-preview prism-border" id="hybrid-fusion-preview" aria-hidden="true"></div>
  <div class="trait-popover" id="trait-popover" aria-hidden="true"></div>
  <script type="module" src="./src/main.js"></script>
</body>
</html>
```

### `css/album-progression.css` (675 líneas | 16.0 KB)

```css
/* =========================================================
   CINTAS COMPLETADAS (CAMBIO DE COLOR DORADO/PRISMA) Y LOGROS
   ========================================================= */
.tape-stage.is-completed {
  background: linear-gradient(135deg, rgba(44, 34, 14, 0.72) 0%, rgba(16, 20, 34, 0.84) 55%, rgba(28, 22, 46, 0.76) 100%);
  border-color: rgba(250, 204, 21, 0.62);
  box-shadow: 0 0 28px rgba(250, 204, 21, 0.16), inset 0 1px 0 rgba(255, 244, 184, 0.2);
}

.cassette-art.completed {
  background: linear-gradient(145deg, rgba(64, 48, 18, 0.94), rgba(24, 20, 14, 0.96), rgba(44, 24, 52, 0.9));
  border-color: rgba(250, 204, 21, 0.82);
  box-shadow: 0 0 26px rgba(250, 204, 21, 0.34), 0 0 42px rgba(112, 232, 255, 0.16), var(--shadow-card);
}

.tag.tag-mastered {
  background: linear-gradient(90deg, rgba(250, 204, 21, 0.28), rgba(255, 142, 210, 0.22));
  border-color: rgba(250, 204, 21, 0.88);
  color: #fef08a;
  font-weight: 800;
  text-shadow: 0 0 10px rgba(250, 204, 21, 0.45);
}

.tape-mini-clears {
  font-family: var(--font-mono);
  font-size: 0.64rem;
  letter-spacing: 0.08em;
  color: var(--text-muted);
  text-transform: uppercase;
}
.cassette-art.completed .tape-mini-clears {
  color: #fde68a;
}

.tape-dot.completed {
  background: linear-gradient(135deg, #fde047, #f59e0b);
  border-color: #fef08a;
  box-shadow: 0 0 10px rgba(250, 204, 21, 0.65);
}
.tape-dot.completed.active {
  transform: scale(1.28);
  box-shadow: 0 0 14px rgba(250, 204, 21, 0.95), 0 0 18px rgba(112, 232, 255, 0.55);
}

.tape-records-panel {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  padding: 9px 11px;
  border-radius: 12px;
  background: rgba(14, 18, 30, 0.72);
  border: 1px solid rgba(186, 198, 226, 0.24);
}
.tape-stage.is-completed .tape-records-panel {
  border-color: rgba(250, 204, 21, 0.42);
  background: rgba(24, 20, 12, 0.62);
}

.tape-record-metric {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.tape-record-val {
  font-family: 'Orbitron', var(--font-mono);
  font-size: 0.88rem;
  font-weight: 800;
  color: #ffffff;
}
.tape-stage.is-completed .tape-record-val {
  color: #fef08a;
}

.tape-ach-row {
  grid-column: 1 / -1;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding-top: 6px;
  border-top: 1px solid rgba(186, 198, 226, 0.14);
}

.tape-ach-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: 999px;
  font-family: var(--font-mono);
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(186, 198, 226, 0.2);
  color: var(--text-muted);
}
.tape-ach-pill.earned {
  background: linear-gradient(90deg, rgba(250, 204, 21, 0.24), rgba(112, 232, 255, 0.16));
  border-color: rgba(250, 204, 21, 0.8);
  color: #fef08a;
  box-shadow: 0 0 10px rgba(250, 204, 21, 0.22);
}
.tape-ach-pill .ach-dot {
  font-size: 0.66rem;
}

/* =========================================================
   CABEZALES: NIVELES MK.I / MK.II / MK.III Y FUSION
   ========================================================= */
.head-rank-pip {
  position: absolute;
  bottom: -6px;
  left: 50%;
  transform: translateX(-50%);
  padding: 1px 5px;
  border-radius: 999px;
  background: rgba(8, 12, 22, 0.95);
  border: 1px solid rgba(186, 198, 226, 0.55);
  font-family: var(--font-mono);
  font-size: 0.48rem;
  font-weight: 800;
  color: #e6f2ff;
  letter-spacing: 0.04em;
  white-space: nowrap;
  pointer-events: none;
}

.head-disc.hd-rank-2 {
  box-shadow: 0 0 16px var(--hd-glow, rgba(112, 232, 255, 0.6)), 0 0 0 1.5px rgba(112, 232, 255, 0.8);
}
.head-disc.hd-rank-2 .head-rank-pip {
  border-color: #70e8ff;
  color: #9beeff;
}

.head-disc.hd-rank-3 {
  box-shadow: 0 0 22px rgba(250, 204, 21, 0.8), 0 0 0 2px #fde047;
}
.head-disc.hd-rank-3 .head-rank-pip {
  background: linear-gradient(90deg, #fde047, #ff86d2);
  border-color: #ffffff;
  color: #090d16;
}

.head-socket.drop-merge-ready,
.head-socket.hover-merge-match {
  border-style: solid !important;
  border-color: #facc15 !important;
  animation: hover-merge-glow 1.15s ease-in-out infinite;
  z-index: 8;
}
.head-socket.drop-merge-ready::after,
.head-socket.hover-merge-match::after,
.head-offer-card.hover-merge-match::after,
.head-offer-card.hover-merge-origin::after {
  content: attr(data-merge-label);
  position: absolute;
  top: -12px;
  left: 50%;
  transform: translateX(-50%);
  padding: 2px 7px;
  border-radius: 999px;
  background: linear-gradient(90deg, #facc15, #5be2ff);
  color: #070b14;
  font-family: var(--font-mono);
  font-size: 0.54rem;
  font-weight: 800;
  white-space: nowrap;
  z-index: 18;
  pointer-events: none;
}
.head-socket.hover-merge-match::after,
.head-offer-card.hover-merge-match::after,
.head-offer-card.hover-merge-origin::after {
  content: attr(data-hover-merge);
}
.head-offer-card {
  position: relative;
}
.head-offer-card.hover-merge-match,
.head-offer-card.hover-merge-origin {
  border-color: #facc15 !important;
  box-shadow: 0 0 18px rgba(250, 204, 21, 0.45);
}

/* =========================================================
   TIENDA REROLL ESCALADO + BOTON MODO INFINITO
   ========================================================= */
.shop-reroll-btn .rr-next-hint {
  font-family: var(--font-mono);
  font-size: 0.6rem;
  color: var(--text-muted);
  letter-spacing: 0.05em;
}

.res-end-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.btn-endless {
  background: linear-gradient(120deg, rgba(250, 204, 21, 0.28), rgba(192, 132, 252, 0.34), rgba(91, 226, 255, 0.28));
  border-color: #fde047;
  color: #fffbe6;
  font-weight: 800;
  box-shadow: 0 0 18px rgba(250, 204, 21, 0.32);
}
.btn-endless:hover {
  transform: translateY(-2px);
  box-shadow: 0 0 24px rgba(250, 204, 21, 0.58), 0 0 18px rgba(112, 232, 255, 0.4);
}

/* =========================================================
   MODAL ALBUM // COLECCION, CABEZALES, RECORDS E HISTORIAL
   ========================================================= */
.album-window {
  width: min(1260px, 96vw);
  max-height: 90vh;
}
.album-header-right {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}
.album-progress-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 11px;
  border-radius: 999px;
  background: rgba(14, 19, 32, 0.9);
  border: 1px solid rgba(112, 232, 255, 0.42);
  font-family: var(--font-mono);
  font-size: 0.66rem;
  color: var(--text-secondary);
}
.album-progress-pill strong {
  color: #fde047;
}
.alb-prog-sep {
  opacity: 0.4;
}

.album-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  padding-bottom: 6px;
  border-bottom: 1px solid rgba(186, 198, 226, 0.16);
}
.album-tabs .btn.btn-active {
  background: linear-gradient(90deg, rgba(112, 232, 255, 0.28), rgba(255, 120, 200, 0.26));
  border-color: #70e8ff;
  color: #ffffff;
}
.alb-reveal-btn {
  margin-left: auto;
  border-style: dashed;
}

.album-panel {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 4px 4px 10px;
}
.album-panel.hidden,
.catalog-grid.hidden,
.filter-bar.hidden {
  display: none !important;
}

/* Cartas descubiertas y bloqueadas */
.album-card-cell {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.album-card-cell.is-unseen-preview .tape-card {
  filter: saturate(0.55) brightness(0.84);
}
.album-card-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 3px 8px;
  border-radius: 7px;
  background: rgba(10, 14, 24, 0.84);
  border: 1px solid rgba(186, 198, 226, 0.2);
  font-family: var(--font-mono);
  font-size: 0.58rem;
  color: var(--text-secondary);
}
.alb-meta-ok {
  color: #86efac;
  font-weight: 800;
}
.alb-meta-unseen {
  color: var(--text-muted);
}

.album-locked-card {
  min-height: 238px;
  border-radius: 14px;
  padding: 12px;
  background: linear-gradient(160deg, rgba(16, 20, 32, 0.92), rgba(8, 10, 18, 0.96));
  border: 1px dashed rgba(186, 198, 226, 0.28);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  opacity: 0.78;
}
.alb-lock-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}
.alb-lock-center {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  text-align: center;
}
.alb-lock-q {
  width: 54px;
  height: 54px;
  border-radius: 50%;
  border: 1.5px dashed rgba(186, 198, 226, 0.35);
  background: rgba(255, 255, 255, 0.03);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Orbitron', var(--font-mono);
  font-size: 1.5rem;
  font-weight: 800;
  color: rgba(186, 198, 226, 0.45);
}
.alb-lock-label {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  color: var(--text-muted);
}
.alb-lock-sub {
  font-family: var(--font-mono);
  font-size: 0.6rem;
  color: rgba(160, 175, 205, 0.6);
}

/* Cabezales en Album */
.album-heads-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(295px, 1fr));
  gap: 10px;
}
.album-head-card {
  padding: 12px;
  border-radius: 14px;
  background: rgba(12, 16, 28, 0.88);
  border: 1px solid rgba(186, 198, 226, 0.26);
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.album-head-card.is-discovered {
  border-color: rgba(112, 232, 255, 0.46);
}
.album-head-card.is-locked {
  border-style: dashed;
  opacity: 0.7;
}
.alb-head-top {
  display: flex;
  align-items: center;
  gap: 10px;
}
.alb-head-mystery {
  font-family: 'Orbitron', var(--font-mono);
  font-size: 1.2rem;
  font-weight: 800;
  color: rgba(186, 198, 226, 0.55);
  pointer-events: none;
  flex-shrink: 0;
}
.alb-head-titles {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.alb-head-name-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}
.alb-head-sub {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  font-family: var(--font-mono);
  font-size: 0.6rem;
  color: var(--text-muted);
}
.alb-head-desc {
  margin: 0;
  font-size: 0.72rem;
  line-height: 1.38;
  color: var(--text-secondary);
}

/* Records y Logros en Album */
.album-records-wrap {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.album-kpi-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(185px, 1fr));
  gap: 9px;
}
.album-kpi-card {
  padding: 11px 13px;
  border-radius: 12px;
  background: rgba(12, 16, 28, 0.88);
  border: 1px solid rgba(186, 198, 226, 0.25);
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.album-kpi-card strong {
  font-family: 'Orbitron', var(--font-mono);
  font-size: 1.05rem;
  color: #ffffff;
}
.album-kpi-card small {
  font-family: var(--font-mono);
  font-size: 0.6rem;
  color: var(--text-muted);
}
.album-kpi-card.kpi-gold { border-color: rgba(250, 204, 21, 0.6); }
.album-kpi-card.kpi-gold strong { color: #fde047; }
.album-kpi-card.kpi-cyan { border-color: rgba(91, 226, 255, 0.56); }
.album-kpi-card.kpi-cyan strong { color: #7ceeff; }
.album-kpi-card.kpi-purple { border-color: rgba(192, 132, 252, 0.56); }
.album-kpi-card.kpi-purple strong { color: #e4c2ff; }

.album-section-heading {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  color: var(--text-secondary);
  padding-bottom: 4px;
  border-bottom: 1px solid rgba(186, 198, 226, 0.16);
}

.album-tapes-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(330px, 1fr));
  gap: 9px;
}
.album-tape-row {
  padding: 10px 12px;
  border-radius: 12px;
  background: rgba(12, 16, 28, 0.84);
  border: 1px solid rgba(186, 198, 226, 0.22);
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.album-tape-row.is-completed {
  border-color: rgba(250, 204, 21, 0.62);
  background: linear-gradient(120deg, rgba(44, 34, 14, 0.52), rgba(12, 16, 28, 0.88));
}
.alb-tape-head {
  display: flex;
  align-items: center;
  gap: 8px;
}
.alb-tape-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  font-family: var(--font-mono);
  font-size: 0.66rem;
  color: var(--text-secondary);
}
.alb-tape-stats strong {
  color: #ffffff;
}

.album-ach-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 8px;
}
.album-ach-card {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 11px;
  border-radius: 11px;
  background: rgba(10, 14, 24, 0.72);
  border: 1px solid rgba(186, 198, 226, 0.18);
  opacity: 0.65;
}
.album-ach-card.earned {
  opacity: 1;
  border-color: rgba(250, 204, 21, 0.68);
  background: linear-gradient(120deg, rgba(48, 36, 12, 0.56), rgba(14, 18, 30, 0.9));
}
.alb-ach-icon {
  width: 30px;
  height: 30px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.05);
  color: var(--text-muted);
  font-size: 0.95rem;
  flex-shrink: 0;
}
.album-ach-card.earned .alb-ach-icon {
  background: rgba(250, 204, 21, 0.22);
  color: #fde047;
}
.alb-ach-title {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 800;
  color: #ffffff;
}
.alb-ach-desc {
  font-size: 0.64rem;
  color: var(--text-secondary);
  line-height: 1.3;
}

/* Historial de partidas */
.album-empty-state {
  padding: 36px 20px;
  text-align: center;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--text-muted);
  border: 1px dashed rgba(186, 198, 226, 0.25);
  border-radius: 14px;
}
.album-history-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.album-history-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding: 10px 13px;
  border-radius: 12px;
  background: rgba(12, 16, 28, 0.88);
  border: 1px solid rgba(186, 198, 226, 0.22);
}
.album-history-item.out-win { border-left: 3px solid #fde047; }
.album-history-item.out-endless { border-left: 3px solid #c084fc; }
.album-history-item.out-loss { border-left: 3px solid #fb7185; }

.alb-hist-left {
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.alb-hist-top {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 7px;
  font-size: 0.8rem;
}
.alb-hist-date {
  font-family: var(--font-mono);
  font-size: 0.62rem;
  color: var(--text-muted);
}
.alb-outcome-pill {
  font-family: var(--font-mono);
  font-size: 0.62rem;
  font-weight: 800;
  padding: 2px 8px;
  border-radius: 999px;
}
.alb-outcome-pill.out-win { background: rgba(250, 204, 21, 0.22); border: 1px solid #fde047; color: #fef08a; }
.alb-outcome-pill.out-endless { background: rgba(192, 132, 252, 0.24); border: 1px solid #c084fc; color: #f3e8ff; }
.alb-outcome-pill.out-loss { background: rgba(251, 113, 133, 0.2); border: 1px solid #fb7185; color: #fecdd3; }

.alb-hist-metrics {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  font-family: var(--font-mono);
  font-size: 0.66rem;
  color: var(--text-secondary);
}
.alb-hist-metrics strong { color: #ffffff; }

.alb-hist-deck {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.alb-hist-card-chip {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 4px 5px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(186, 198, 226, 0.24);
  font-family: var(--font-mono);
  font-size: 0.5rem;
  color: var(--text-secondary);
}
.alb-hist-card-chip .card-icon-svg {
  width: 24px;
  height: 24px;
}

/* =========================================================
   MODIFICADORES DE INSTANCIA DE CARTA (MODS / GRABADOS)
   ========================================================= */
.card-mod-pill {
  display: inline-flex;
  align-items: center;
  padding: 1px 5px;
  border-radius: 5px;
  font-family: var(--font-mono);
  font-size: 0.48rem;
  font-weight: 800;
  letter-spacing: 0.05em;
  color: #070b14;
  background: var(--mod-c, #5be2ff);
  box-shadow: 0 0 8px color-mix(in srgb, var(--mod-c, #5be2ff) 60%, transparent);
}
.tt-mods-box {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 6px 8px;
  border-radius: 9px;
  background: rgba(16, 22, 36, 0.85);
  border: 1px solid rgba(186, 198, 226, 0.22);
}
.tt-mod-line {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.66rem;
  color: var(--text-secondary);
}
```

### `css/card-redesign-v7.css` (366 líneas | 12.2 KB)

```css
#synergy-overlay-layer { position: fixed; inset: 0; width: 100vw; height: 100vh; z-index: 45; pointer-events: none; }
.synergy-svg-fixed { display: block; width: 100%; height: 100%; overflow: visible; }

/* =========================================================
   ESTRUCTURA BASE DE CARTA (CENTRADA, PROPORCIONAL Y SIN DESBORDE)
   ========================================================= */
.slot {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 0;
  min-width: 0;
}
.slot-label {
  width: 100%;
  flex-shrink: 0;
}

.tape-card {
  width: 100%;
  min-width: 0;
  min-height: 0;
  flex: 1 1 0;
  height: auto;
  display: flex;
  flex-direction: column;
  margin: 0 auto;
}

/* FIX CRITICO: grid-template-columns: minmax(0, 1fr) + justify-content: stretch
   evita que todo el contenido se encoja y pegue a la izquierda */
.card-content {
  flex: 1 1 0;
  min-height: 0;
  min-width: 0;
  width: 100%;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: auto minmax(24px, 1fr) auto auto;
  justify-content: stretch;
  justify-items: stretch;
  align-items: center;
  gap: 3px;
  padding: 5px 6px 4px;
  overflow: hidden;
  border-radius: inherit;
}

.mode-shop .card-content,
.mode-catalog .card-content {
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: auto minmax(30px, 0.85fr) auto minmax(0, 0.9fr) auto;
  gap: 3px;
  padding: 5px 7px 4px;
}

.cassette-strip {
  width: 100%;
  min-width: 0;
  min-height: 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
  padding: 2px 5px;
  border-radius: 6px;
  background: rgba(8, 12, 22, 0.66);
  border: 1px solid rgba(186, 198, 226, 0.22);
}

.card-icon-stage {
  width: 100%;
  height: 100%;
  min-height: 0;
  min-width: 0;
  padding: 2px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.card-icon-svg {
  display: block;
  aspect-ratio: 1 / 1;
  width: auto !important;
  height: 100% !important;
  max-width: 100%;
  max-height: 64px;
  object-fit: contain;
  flex-shrink: 0;
}

.mode-deck .card-icon-svg    { max-height: clamp(32px, 6.8vh, 66px); }
.mode-combat .card-icon-svg  { max-height: clamp(30px, 5.4vh, 52px); }
.mode-bench .card-icon-svg   { max-height: clamp(22px, 4.2vh, 42px); }
.mode-shop .card-icon-svg    { max-height: clamp(28px, 5.2vh, 48px); }
.mode-catalog .card-icon-svg { max-height: 52px; }

.card-header-block {
  width: 100%;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center !important;
  gap: 2px;
  padding: 0 2px;
}

.card-name {
  width: 100%;
  text-align: center;
  font-size: clamp(0.64rem, 0.82vw, 0.78rem);
  font-weight: 700;
  line-height: 1.15;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.card-meta-row {
  width: 100%;
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  justify-content: center !important;
  gap: 3px;
  overflow: hidden;
}
.card-meta-row .tag { font-size: 0.48rem; padding: 1px 4px; white-space: nowrap; }

.card-desc {
  width: 100%;
  min-height: 0;
  align-self: center;
  text-align: center;
  padding: 0 3px;
  font-size: 0.61rem;
  line-height: 1.25;
  color: var(--text-secondary);
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.mode-catalog .card-desc { -webkit-line-clamp: 4; font-size: 0.68rem; }

.card-power-arc {
  width: 100%;
  margin-top: 0;
  padding-top: 1px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.power-arc-svg {
  width: 100%;
  max-width: 152px;
  height: 36px;
  display: block;
  overflow: visible;
}
.mode-deck .power-arc-svg    { height: clamp(30px, 4.4vh, 42px); max-width: 162px; }
.mode-combat .power-arc-svg  { height: clamp(28px, 4.0vh, 40px); max-width: 154px; }
.mode-bench .power-arc-svg   { height: clamp(24px, 3.2vh, 30px); max-width: 122px; }
.mode-shop .power-arc-svg    { height: clamp(28px, 3.8vh, 36px); max-width: 144px; }
.mode-catalog .power-arc-svg { height: 38px; max-width: 156px; }

/* =========================================================
   PLANEAMIENTO: PROPORCIONES Y CABEZALES VISIBLES
   ========================================================= */
.scene-planning .deck-panel  { flex: 1.24; min-height: 0; }
.scene-planning .bench-panel { flex: 0.90; min-height: 0; }
.scene-planning .deck-grid   { flex: 1 1 0; min-height: 0; }
.scene-planning .deck-grid .slot { height: 100%; min-height: 0; padding: 4px; }
.scene-planning .deck-grid .tape-card { max-width: 210px; }

.scene-planning .bench-row   { flex: 1 1 0; min-height: 0; }
.scene-planning .bench-grid  { height: 100%; min-height: 0; }
.scene-planning .bench-grid .slot { height: 100%; min-height: 0; padding: 4px; }
.scene-planning .bench-grid .tape-card { max-width: 158px; }

/* =========================================================
   TIENDA: CARTAS PROPORCIONALES + CABEZALES SIN ESPACIO MUERTO
   ========================================================= */
.scene-shop .shop-dual-top {
  flex: 1.12;
  min-height: 0;
  grid-template-columns: minmax(0, 1.32fr) minmax(350px, 0.95fr);
  gap: 8px;
}

.scene-shop .shop-grid {
  flex: 1 1 0;
  min-height: 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 198px));
  justify-content: center;
  align-items: stretch;
  gap: 12px;
}

.scene-shop .shop-slot {
  min-height: 0;
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.scene-shop .shop-slot .tape-card {
  width: 100%;
  max-width: 198px;
  flex: 1 1 0;
  height: auto;
  min-height: 0;
}

.scene-shop .head-shop-list {
  flex: 1 1 0;
  min-height: 0;
  display: grid;
  grid-template-rows: repeat(2, minmax(0, 1fr));
  gap: 8px;
  align-content: stretch;
}

.scene-shop .head-offer-card {
  height: 100%;
  min-height: 0;
  padding: 8px 12px;
  gap: 12px;
  align-items: center;
}
.scene-shop .head-offer-card .head-disc { width: 46px; height: 46px; }
.scene-shop .head-offer-card .head-icon-svg { width: 36px; height: 36px; }
.scene-shop .head-offer-name { font-size: 0.84rem; }
.scene-shop .head-offer-cost { font-size: 0.76rem; }
.scene-shop .head-offer-desc { font-size: 0.68rem; line-height: 1.32; -webkit-line-clamp: 3; }

/* DECK EN TIENDA: MAS ALTURA Y MODO COMPACTO CON ICONOS VISIBLES */
.scene-shop .shop-deck-panel {
  flex: 1.18;
  min-height: 0;
}
.scene-shop .shop-deck-panel .deck-grid {
  flex: 1 1 0;
  min-height: 0;
  gap: 8px;
}
.scene-shop .shop-deck-panel .slot {
  height: 100%;
  min-height: 0;
  padding: 3px 4px;
}
.scene-shop .shop-deck-panel .slot-label {
  font-size: 0.54rem;
  margin-bottom: 2px;
}
.scene-shop .shop-deck-panel .tape-card {
  max-width: 178px;
}
.scene-shop .shop-deck-panel .card-content {
  grid-template-rows: auto minmax(22px, 1fr) auto auto;
  gap: 2px;
  padding: 3px 5px 2px;
}
.scene-shop .shop-deck-panel .card-icon-svg {
  max-height: clamp(22px, 4.2vh, 42px);
}
.scene-shop .shop-deck-panel .power-arc-svg {
  height: clamp(23px, 3.2vh, 30px);
  max-width: 138px;
}
.scene-shop .deck-heads-row {
  margin-top: 3px;
  gap: 6px;
}
.scene-shop .deck-heads-row .head-socket { width: 34px; height: 34px; }
.scene-shop .deck-heads-row .head-disc   { width: 30px; height: 30px; }
.scene-shop .deck-heads-row .head-icon-svg { width: 24px; height: 24px; }
.scene-shop .deck-heads-row .head-socket-caption { font-size: 0.5rem; }

/* ALMACEN EN TIENDA: SIN DESBORDAR SOBRE CABEZALES */
.scene-shop .shop-storage-panel {
  flex: 0.90;
  min-height: 0;
}
.scene-shop .bench-row  { flex: 1 1 0; min-height: 0; }
.scene-shop .bench-grid { height: 100%; min-height: 0; }
.scene-shop .bench-grid .slot { height: 100%; min-height: 0; padding: 3px; }
.scene-shop .bench-grid .slot-label { font-size: 0.52rem; margin-bottom: 2px; }
.scene-shop .bench-grid .tape-card { max-width: 146px; }
.scene-shop .mode-bench .card-content {
  grid-template-rows: auto minmax(18px, 1fr) auto auto;
  gap: 1px;
  padding: 2px 4px 2px;
}
.scene-shop .mode-bench .cassette-strip { min-height: 15px; padding: 1px 4px; }
.scene-shop .mode-bench .card-icon-svg { max-height: clamp(18px, 3.4vh, 34px); }
.scene-shop .mode-bench .card-name { font-size: 0.62rem; }
.scene-shop .mode-bench .card-type-pill,
.scene-shop .mode-bench .card-set-badge { font-size: 0.46rem; padding: 0 3px; }
.scene-shop .mode-bench .power-arc-svg { height: 22px; max-width: 112px; }

/* BARRA DE CABEZALES EN ALMACEN (COMPACTA Y SIEMPRE VISIBLE) */
.head-bench-bar {
  flex-shrink: 0;
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  justify-content: flex-start;
  gap: 10px;
  margin-top: 4px;
  padding-top: 4px;
  min-height: 44px;
  border-top: 1px solid rgba(186, 198, 226, 0.16);
}
.head-bench-slots {
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: 8px;
}
.head-bench-bar .head-socket-wrap { gap: 2px; }
.head-bench-bar .head-socket { width: 32px; height: 32px; }
.head-bench-bar .head-disc   { width: 28px; height: 28px; }
.head-bench-bar .head-icon-svg { width: 22px; height: 22px; }
.head-bench-bar .head-socket-caption { font-size: 0.48rem; max-width: 68px; }

/* COMBATE Y CATALOGO */
.rail-slot { align-items: center; }
.rail-slot-num { width: 100%; }
.rail-slot > .tape-card { max-width: 176px; min-height: 122px; }
.catalog-grid .tape-card { min-height: 234px; }

/* BADGES, ANIMACIONES SIN SALTO Y SCROLL EN RESULTADOS */
.syn-order-pill { bottom: auto !important; top: -10px; left: 50%; transform: translateX(-50%); }
.slot.slot-boss-disabled::before { bottom: auto !important; top: -9px; }
.rail-dmg-badge { top: -30px; }

@keyframes fx-relay-fire   { 0% { transform: translateY(-12px) scale(1.05); } 35% { transform: translate(6px,-16px) scale(1.09); filter: brightness(1.42) drop-shadow(-4px 0 12px #6ce5ff) drop-shadow(4px 0 12px #ff78c8); } 100% { transform: translateY(-12px) scale(1.05); } }
@keyframes fx-gain-fire    { 0% { transform: translateY(-12px) scale(1.05); } 30% { transform: translateY(-18px) scale(1.09,1.12); box-shadow: 0 0 28px rgba(56,232,198,0.9), inset 0 0 20px rgba(255,255,255,0.7); } 100% { transform: translateY(-12px) scale(1.05); } }
@keyframes fx-loop-fire    { 0% { transform: translateY(-12px) scale(1.05); } 25% { transform: translateY(-16px) scale(1.1) rotate(-1.4deg); box-shadow: 0 0 34px rgba(152,96,255,0.95), 0 0 16px rgba(80,238,255,0.9); filter: brightness(1.45); } 55% { transform: translateY(-14px) scale(1.07) rotate(1.4deg); } 100% { transform: translateY(-12px) scale(1.05) rotate(0); } }
@keyframes fx-sync-fire    { 0% { transform: translateY(-12px) scale(1.05); } 30% { transform: translate(5px,-15px) scale(1.09); box-shadow: 12px 0 28px rgba(255,110,190,0.95), -8px 0 22px rgba(255,178,92,0.85); } 100% { transform: translateY(-12px) scale(1.05); } }
@keyframes fx-scrap-fire   { 0% { transform: translateY(-12px) scale(1.05) skewX(0); } 25% { transform: translateY(-15px) scale(1.08) skewX(-5deg); filter: contrast(1.3) drop-shadow(-3px 0 8px #ff965a) drop-shadow(3px 0 8px #4ce4f2); } 60% { transform: translateY(-13px) scale(1.06) skewX(3deg); } 100% { transform: translateY(-12px) scale(1.05) skewX(0); } }
@keyframes fx-dub-fire     { 0% { transform: translateY(-12px) scale(1.05); } 35% { transform: translateY(-16px) scale(1.09); box-shadow: 0 0 0 6px rgba(255,214,118,0.55), 0 0 0 13px rgba(196,128,255,0.35); } 100% { transform: translateY(-12px) scale(1.05); } }
@keyframes fx-general-fire { 0% { transform: translateY(-12px) scale(1.05); filter: brightness(1.18); } 35% { transform: translateY(-16px) scale(1.09); filter: brightness(1.42) drop-shadow(-3px 0 10px rgba(95,232,255,0.8)) drop-shadow(3px 0 10px rgba(255,110,200,0.8)); } 100% { transform: translateY(-12px) scale(1.05); filter: brightness(1.18); } }
.tape-card.fx-general { animation: fx-general-fire 0.34s ease; }

.results-window { max-height: calc(100vh - 20px); overflow-y: auto; scrollbar-width: thin; }
.res-breakdown-panel { max-height: 36vh; overflow-y: auto; scrollbar-width: thin; }

/* ADAPTACION EXTRA PARA PANTALLAS DE LAPTOP CON POCA ALTURA */
@media (max-height: 820px) {
  .scene-shop .mode-bench .card-meta-row { display: none; }
  .scene-shop .shop-deck-panel .card-meta-row .tag { display: none; }
  .head-bench-bar { min-height: 38px; }
  .head-bench-bar .head-socket { width: 28px; height: 28px; }
  .head-bench-bar .head-disc   { width: 24px; height: 24px; }
  .head-bench-bar .head-icon-svg { width: 18px; height: 18px; }
}
```

### `css/crystal-ui-theme.css` (751 líneas | 23.4 KB)

```css
/* ============================================================================
   PRISM TAPE // CRYSTAL & OPTICAL DECK UI THEME
   Estetica unificada derivada del menu principal:
   - Cristal ahumado facetado (biseles, aristas plateadas, destellos especulares)
   - Cinta magnetica / pletina Hi-Fi mate (sin ondas neon sobrecargadas)
   - NO altera estilos internos de cartas (.tape-card) ni objetos/iconos.
   ============================================================================ */

:root {
  --cry-obsidian: rgba(9, 12, 19, 0.90);
  --cry-glass-dark: linear-gradient(152deg, rgba(24, 30, 44, 0.86) 0%, rgba(11, 14, 22, 0.94) 54%, rgba(18, 23, 35, 0.90) 100%);
  --cry-glass-elevated: linear-gradient(148deg, rgba(36, 44, 62, 0.84) 0%, rgba(13, 17, 26, 0.94) 58%, rgba(25, 31, 46, 0.88) 100%);
  --cry-tape-matte: linear-gradient(180deg, #121620 0%, #0b0e16 50%, #141925 100%);
  --cry-edge: rgba(214, 228, 250, 0.24);
  --cry-edge-bright: rgba(236, 245, 255, 0.56);
  --cry-spec-line: linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.42) 22%, rgba(142, 234, 255, 0.36) 50%, rgba(226, 184, 255, 0.32) 78%, transparent 100%);
  --cry-title-grad: linear-gradient(132deg, #ffffff 0%, #c8f1ff 24%, #8da0bf 48%, #f8fbff 64%, #e2c8ff 84%, #ffffff 100%);
  --cry-shadow: 0 14px 34px rgba(0, 0, 0, 0.68), inset 0 1px 0 rgba(255, 255, 255, 0.14);
}

/* Fondo general mas sobrio y cristalino (sin scanlines neones fuertes) */
.vhs-overlay {
  opacity: 0.26;
}

/* ============================================================================
   1. SUPERFICIES DE CRISTAL FACETADO (REEMPLAZA EL BORDE NEON GIRATORIO)
   ============================================================================ */
.prism-border {
  border: 1px solid var(--cry-edge);
  box-shadow: var(--cry-shadow);
}
.prism-border::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1px;
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.42) 0%,
    rgba(168, 232, 255, 0.22) 26%,
    rgba(120, 136, 168, 0.08) 52%,
    rgba(220, 186, 255, 0.22) 78%,
    rgba(255, 255, 255, 0.32) 100%
  );
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  opacity: 0.78;
  pointer-events: none;
  transition: opacity 0.22s ease;
  animation: none !important;
}
.prism-border:hover::before {
  opacity: 1;
  animation: none !important;
}

.section-panel {
  position: relative;
  background: var(--cry-glass-dark);
  border-radius: 12px;
  backdrop-filter: blur(18px);
}
.section-panel::after {
  content: "";
  position: absolute;
  top: 0;
  left: 16px;
  right: 16px;
  height: 1px;
  background: var(--cry-spec-line);
  opacity: 0.65;
  pointer-events: none;
}

/* Titulos de escena estilo PRISM TAPE (cristal facetado + sombra profunda) */
.brand-title,
.sidebar-scene-title {
  font-family: 'Orbitron', var(--font-display);
  font-weight: 900;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  background: var(--cry-title-grad);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  filter: drop-shadow(0 2px 10px rgba(0, 0, 0, 0.82)) drop-shadow(-1px 0 3px rgba(130, 232, 255, 0.24));
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-bottom: 5px;
  margin-bottom: 6px;
  border-bottom: 1px solid rgba(214, 228, 250, 0.12);
}

.section-title {
  color: #dfe8f8;
  font-family: 'Orbitron', var(--font-mono);
  font-size: 0.66rem;
  font-weight: 800;
  letter-spacing: 0.12em;
}
.section-title .ui-svg {
  color: #b7d7f8;
  opacity: 0.9;
}

/* Botones de cristal biselado (misma familia visual que los shards del menu) */
.btn {
  border-radius: 6px;
  border: 1px solid rgba(214, 228, 250, 0.30);
  background: linear-gradient(132deg, rgba(255, 255, 255, 0.10) 0%, rgba(22, 28, 42, 0.88) 38%, rgba(12, 15, 24, 0.94) 100%);
  color: #eef4ff;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.52), inset 0 1px 0 rgba(255, 255, 255, 0.16);
  clip-path: polygon(7px 0, 100% 0, 100% calc(100% - 7px), calc(100% - 7px) 100%, 0 100%, 0 7px);
  overflow: hidden;
}
.btn::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(108deg, transparent 25%, rgba(255, 255, 255, 0.18) 50%, transparent 75%);
  transform: translateX(-120%);
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
  pointer-events: none;
}
.btn:hover:not(:disabled)::after {
  transform: translateX(120%);
}
.btn:hover:not(:disabled) {
  border-color: rgba(236, 246, 255, 0.68);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.28), -2px 0 10px rgba(135, 232, 255, 0.25), 2px 0 10px rgba(232, 174, 255, 0.22);
}

.btn-play {
  background: linear-gradient(135deg, #ffffff 0%, #dbe7f9 44%, #b9cae4 74%, #f4f8ff 100%);
  color: #090c14;
  border: 1px solid rgba(255, 255, 255, 0.92);
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.58), 0 0 16px rgba(215, 238, 255, 0.28), inset 0 1px 0 #ffffff;
}
.btn-play:hover:not(:disabled) {
  color: #05070d;
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.68), -3px 0 16px rgba(130, 234, 255, 0.45), 3px 0 16px rgba(242, 178, 255, 0.42);
}

.btn-active {
  background: linear-gradient(132deg, rgba(210, 236, 255, 0.24) 0%, rgba(28, 36, 56, 0.92) 55%, rgba(226, 192, 255, 0.20) 100%);
  border-color: rgba(220, 240, 255, 0.72);
  color: #ffffff;
}

.btn-quick-glossary {
  clip-path: none;
  border-radius: 50% !important;
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.14), rgba(14, 18, 28, 0.94));
  border-color: rgba(214, 232, 255, 0.45) !important;
  color: #e8f4ff !important;
}

/* ============================================================================
   2. SELECTOR DE CINTAS (ESTUCHE CRISTALINO + BANDEJA DE CARGA OPTICA)
   ============================================================================ */
.tapes-shell {
  background: var(--cry-glass-elevated);
  border-radius: 14px;
  clip-path: polygon(16px 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%, 0 16px);
  position: relative;
}
.tapes-shell::after {
  content: "";
  position: absolute;
  top: 0;
  left: 24px;
  right: 24px;
  height: 1px;
  background: var(--cry-spec-line);
  pointer-events: none;
}

.tapes-header {
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(214, 228, 250, 0.14);
}

.tape-stage {
  background: linear-gradient(160deg, rgba(16, 20, 31, 0.92) 0%, rgba(9, 12, 19, 0.96) 100%);
  border: 1px solid rgba(214, 228, 250, 0.22);
  border-radius: 12px;
  box-shadow: inset 0 2px 18px rgba(0, 0, 0, 0.62), inset 0 1px 0 rgba(255, 255, 255, 0.08);
  position: relative;
}
.tape-stage::before {
  content: "";
  position: absolute;
  inset: 6px;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.05);
  pointer-events: none;
}
.tape-stage.is-completed {
  border-color: rgba(250, 224, 128, 0.56);
  box-shadow: inset 0 0 26px rgba(250, 214, 102, 0.08), 0 0 22px rgba(250, 214, 102, 0.12);
}

.cassette-art {
  background: linear-gradient(155deg, rgba(28, 34, 48, 0.78), rgba(10, 13, 21, 0.96));
  border-radius: 10px;
}

.tape-records-panel {
  background: rgba(8, 11, 18, 0.74);
  border: 1px solid rgba(214, 228, 250, 0.16);
  border-radius: 8px;
}
.set-picker-box {
  background: rgba(9, 12, 20, 0.78);
  border: 1px solid rgba(214, 228, 250, 0.18);
  border-radius: 8px;
}
.carousel-arrow {
  width: 44px;
  height: 58px;
  padding: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

/* ============================================================================
   3. EL DECK: CINTA DE REPRODUCCION OPTICA (PLETINA + PERFORACIONES + FLUJO)
   ============================================================================ */
.deck-panel,
.shop-deck-panel {
  background: var(--cry-tape-matte) !important;
  border-color: rgba(214, 228, 250, 0.28);
  box-shadow: inset 0 0 28px rgba(0, 0, 0, 0.72), 0 12px 30px rgba(0, 0, 0, 0.58);
}

/* Riel de cinta con perforaciones de traccion VHS arriba y abajo */
.deck-panel .tabletop-planning-deck-wrap,
.deck-panel .tabletop-combat-rail-wrap,
.shop-deck-panel .deck-grid {
  position: relative;
}

.deck-panel .deck-grid,
.shop-deck-panel .deck-grid,
.deck-panel .combat-rail-grid {
  position: relative;
  padding: 13px 10px 13px;
  border-radius: 9px;
  background:
    /* Perforaciones superiores de cinta magnetica */
    repeating-linear-gradient(90deg, transparent 0 10px, rgba(214, 228, 250, 0.16) 10px 18px, transparent 18px 28px) top 4px left 12px / calc(100% - 24px) 4px no-repeat,
    /* Perforaciones inferiores de cinta magnetica */
    repeating-linear-gradient(90deg, transparent 0 10px, rgba(214, 228, 250, 0.16) 10px 18px, transparent 18px 28px) bottom 4px left 12px / calc(100% - 24px) 4px no-repeat,
    /* Linea guia central de reproduccion */
    linear-gradient(90deg, rgba(160, 232, 255, 0.16) 0%, rgba(255, 255, 255, 0.08) 50%, rgba(242, 166, 228, 0.16) 100%) center / calc(100% - 20px) 1px no-repeat,
    /* Cuerpo de banda magnetica */
    linear-gradient(180deg, rgba(19, 23, 34, 0.94) 0%, rgba(10, 12, 19, 0.98) 50%, rgba(17, 21, 31, 0.94) 100%);
  border: 1px solid rgba(214, 228, 250, 0.20);
  box-shadow: inset 0 3px 14px rgba(0, 0, 0, 0.8), inset 0 -2px 10px rgba(0, 0, 0, 0.6);
}

/* Estado PLAY activo en combate */
.scene-tabletop.is-combat-mode .deck-panel {
  border-color: rgba(214, 240, 255, 0.48);
}
.scene-tabletop.is-combat-mode .deck-panel .combat-rail-grid {
  border-color: rgba(168, 236, 255, 0.34);
}

/* Ranuras de insercion dentro de la cinta de reproduccion */
.deck-grid .slot {
  border-radius: 8px;
  border: 1px solid rgba(214, 228, 250, 0.22);
  background: linear-gradient(165deg, rgba(24, 30, 44, 0.62) 0%, rgba(9, 12, 19, 0.88) 100%);
  box-shadow: inset 0 2px 10px rgba(0, 0, 0, 0.65);
}
.deck-grid .slot.slot-intro {
  border-color: rgba(168, 234, 255, 0.56);
  box-shadow: inset 0 2px 10px rgba(0, 0, 0, 0.65), inset 0 2px 0 rgba(168, 234, 255, 0.48);
}
.deck-grid .slot.slot-outro {
  border-color: rgba(240, 178, 232, 0.54);
  box-shadow: inset 0 2px 10px rgba(0, 0, 0, 0.65), inset 0 2px 0 rgba(240, 178, 232, 0.44);
}
.deck-grid .slot .slot-label {
  padding: 2px 5px;
  border-radius: 4px;
  background: rgba(7, 10, 16, 0.72);
  border-bottom: 1px solid rgba(214, 228, 250, 0.12);
  color: #b8c6df;
  font-weight: 700;
}

/* Barra de telemetria del deck (placa de cristal sobria) */
.deck-telemetry-strip {
  padding: 4px 8px;
  margin-bottom: 6px;
  border-radius: 7px;
  background: rgba(8, 11, 18, 0.76);
  border: 1px solid rgba(214, 228, 250, 0.14);
}
.deck-telemetry-strip .dt-pill {
  background: rgba(24, 30, 44, 0.72);
  border: 1px solid rgba(214, 228, 250, 0.20);
  border-radius: 5px;
}

/* Fila de cabezales lectores bajo la cinta (riel de cabezales fisicos) */
.deck-heads-row {
  margin-top: 6px;
  padding: 5px 10px 3px;
  border-radius: 7px;
  background: linear-gradient(180deg, rgba(16, 20, 30, 0.85), rgba(9, 12, 18, 0.92));
  border: 1px solid rgba(214, 228, 250, 0.14);
}
.deck-heads-row .head-socket {
  border: 1.5px solid rgba(214, 228, 250, 0.26);
  background: radial-gradient(circle at 38% 32%, rgba(36, 44, 62, 0.62), rgba(8, 11, 18, 0.96));
  box-shadow: inset 0 2px 8px rgba(0, 0, 0, 0.8);
}

/* ============================================================================
   4. EL ALMACEN: ESTUCHE / BANDEJA MODULAR DE RESERVA (DIFERENTE AL DECK)
   ============================================================================ */
.bench-panel,
.shop-storage-panel {
  background: linear-gradient(168deg, rgba(16, 20, 30, 0.86) 0%, rgba(10, 13, 20, 0.94) 100%) !important;
  border-color: rgba(186, 200, 226, 0.22);
}

.bench-grid {
  padding: 6px;
  border-radius: 8px;
  background: rgba(7, 10, 16, 0.72);
  border: 1px solid rgba(214, 228, 250, 0.12);
  box-shadow: inset 0 3px 12px rgba(0, 0, 0, 0.65);
}

.bench-grid .slot {
  border-radius: 6px;
  border: 1px dashed rgba(186, 200, 226, 0.24);
  background: rgba(16, 21, 32, 0.56);
}
.bench-grid .slot:hover {
  border-color: rgba(214, 232, 255, 0.44);
  background: rgba(24, 31, 46, 0.70);
}
.bench-grid .slot .slot-label {
  color: rgba(162, 178, 208, 0.75);
}

/* Boton fisico EJECT / DESCARTE tipo casetera */
.eject-zone {
  border-radius: 8px;
  border: 1px solid rgba(236, 148, 176, 0.40);
  background:
    repeating-linear-gradient(-45deg, rgba(255, 130, 168, 0.05) 0 8px, transparent 8px 16px),
    linear-gradient(155deg, rgba(34, 18, 28, 0.88) 0%, rgba(14, 11, 18, 0.94) 100%);
  box-shadow: inset 0 1px 0 rgba(255, 200, 216, 0.16), 0 6px 16px rgba(0, 0, 0, 0.52);
  color: #f3cddb;
  gap: 4px;
}
.eject-zone strong {
  font-family: 'Orbitron', var(--font-mono);
  font-size: 0.68rem;
  letter-spacing: 0.1em;
  color: #ffe2ec;
}
.eject-zone span {
  font-size: 0.6rem;
  color: rgba(236, 190, 206, 0.78);
}
.eject-zone.drag-over {
  border-color: #ff84b4;
  background: linear-gradient(155deg, rgba(72, 24, 46, 0.94), rgba(26, 12, 22, 0.96));
  box-shadow: 0 0 20px rgba(255, 120, 175, 0.35), inset 0 0 14px rgba(255, 120, 175, 0.25);
}

/* Estuche inferior de cabezales y grabados en almacen */
.bench-extras-bar {
  margin-top: 6px;
  padding: 5px 9px;
  border-radius: 7px;
  background: rgba(7, 10, 16, 0.76);
  border: 1px solid rgba(214, 228, 250, 0.12);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.mod-bench-group {
  display: flex;
  align-items: center;
  gap: 8px;
}
.mod-bench-group .section-title {
  font-size: 0.58rem;
  color: #9cb0d1;
}

/* ============================================================================
   5. ARENA 3D UNIFICADA (CRISTAL TRANSPARENTE EN REPOSO Y COMBATE)
   ============================================================================ */
.tabletop-arena-panel {
  border-radius: 12px;
  background:
    radial-gradient(ellipse at 50% 65%, rgba(190, 228, 255, 0.08) 0%, rgba(11, 14, 22, 0.78) 64%, rgba(7, 9, 15, 0.92) 100%);
  border: 1px solid rgba(214, 228, 250, 0.24);
}
.scene-tabletop.is-combat-mode .tabletop-arena-panel {
  border-color: rgba(226, 240, 255, 0.48);
  box-shadow: 0 0 28px rgba(170, 224, 255, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.16);
}
.tabletop-idle-pill {
  border-radius: 6px;
  background: rgba(9, 12, 19, 0.84);
  border: 1px solid rgba(214, 228, 250, 0.24);
}
.tabletop-idle-pill.is-boss {
  border-color: rgba(244, 154, 206, 0.62);
  background: linear-gradient(135deg, rgba(44, 18, 38, 0.88), rgba(12, 15, 24, 0.92));
}
.tabletop-combat-hud .combat-top-hud {
  border-radius: 10px;
  background: rgba(9, 12, 20, 0.88);
  border-color: rgba(214, 228, 250, 0.28);
}

/* ============================================================================
   6. TIENDA REDISEÑADA: ESCAPARATE CRISTALINO ORDENADO (3 SECCIONES CLARAS)
   ============================================================================ */
.scene-shop .shop-storefront {
  flex: 1.26;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 7px;
  padding: 8px 10px 9px !important;
  background: linear-gradient(155deg, rgba(22, 28, 42, 0.90) 0%, rgba(10, 13, 21, 0.95) 55%, rgba(19, 24, 36, 0.92) 100%) !important;
  border-color: rgba(222, 236, 255, 0.30);
}
.scene-shop .shop-deck-panel {
  flex: 1.08;
}

/* Marquesina superior de tienda */
.shop-awning-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 5px 10px;
  border-radius: 8px;
  background: linear-gradient(90deg, rgba(255, 255, 255, 0.08) 0%, rgba(16, 21, 33, 0.88) 45%, rgba(214, 234, 255, 0.07) 100%);
  border: 1px solid rgba(214, 228, 250, 0.20);
  flex-shrink: 0;
}
.shop-awning-brand {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.shop-awning-title {
  font-family: 'Orbitron', var(--font-display);
  font-size: 0.78rem;
  font-weight: 900;
  letter-spacing: 0.14em;
  background: var(--cry-title-grad);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.shop-awning-tag {
  font-family: var(--font-mono);
  font-size: 0.56rem;
  letter-spacing: 0.09em;
  padding: 2px 7px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(214, 228, 250, 0.22);
  color: #c8d8f0;
}
.shop-awning-hint {
  font-family: var(--font-mono);
  font-size: 0.6rem;
  color: #9cb0d0;
}

/* Grid de 3 vitrinas + control de Reroll en orden limpio */
.shop-showcase-grid {
  flex: 1 1 0;
  min-height: 0;
  display: grid;
  grid-template-columns: minmax(0, 1.48fr) minmax(225px, 0.88fr) minmax(215px, 0.78fr);
  gap: 8px;
  align-items: stretch;
}

.shop-rack {
  min-height: 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 7px 8px;
  border-radius: 9px;
  background: linear-gradient(168deg, rgba(14, 18, 28, 0.92) 0%, rgba(8, 11, 18, 0.95) 100%);
  border: 1px solid rgba(214, 228, 250, 0.18);
  box-shadow: inset 0 2px 12px rgba(0, 0, 0, 0.55);
}
.shop-rack-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding-bottom: 4px;
  border-bottom: 1px solid rgba(214, 228, 250, 0.12);
  flex-shrink: 0;
}
.shop-rack-title {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-family: 'Orbitron', var(--font-mono);
  font-size: 0.6rem;
  font-weight: 800;
  letter-spacing: 0.11em;
  color: #d6e4f8;
}
.shop-rack-title .ui-svg {
  width: 13px;
  height: 13px;
  color: #a8d8f8;
}
.shop-rack-sub {
  font-family: var(--font-mono);
  font-size: 0.54rem;
  color: #8496b5;
  text-transform: uppercase;
}

/* Vitrina 1: Cintas en exhibicion */
.scene-shop .shop-grid {
  flex: 1 1 0;
  min-height: 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
  align-items: stretch;
  justify-content: stretch;
}
.scene-shop .shop-slot {
  min-height: 0;
  height: 100%;
  border-radius: 9px;
  background: radial-gradient(ellipse at 50% 95%, rgba(214, 232, 255, 0.08), rgba(8, 11, 18, 0.72) 68%);
  border: 1px solid rgba(214, 228, 250, 0.16);
  padding: 4px;
}

/* Vitrina 2: Cabezales Opticos */
.scene-shop .head-shop-list {
  flex: 1 1 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 7px;
}
.scene-shop .head-offer-card {
  flex: 1 1 0;
  min-height: 0;
  border-radius: 8px;
  padding: 7px 9px;
  background: linear-gradient(148deg, rgba(24, 30, 44, 0.86), rgba(11, 14, 22, 0.94));
  border: 1px solid rgba(214, 228, 250, 0.22);
}
.scene-shop .head-offer-card:hover:not(.sold):not(.is-locked-feature) {
  border-color: rgba(232, 244, 255, 0.65);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.55), 0 0 14px rgba(176, 226, 255, 0.20);
}

/* Vitrina 3: Grabados + Hardware + Boton Reroll cristalino integrado */
.shop-rack-workshop {
  justify-content: space-between;
}
.scene-shop .shop-extras-strip {
  margin-top: 0;
  flex: 1 1 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.scene-shop .shop-extra-offer {
  flex: 1 1 0;
  min-height: 0;
  border-radius: 8px;
  padding: 6px 8px;
  background: linear-gradient(148deg, rgba(22, 28, 42, 0.86), rgba(10, 13, 21, 0.94));
  border: 1px solid color-mix(in srgb, var(--extra-c, #c8d8f0) 44%, rgba(214, 228, 250, 0.18));
}

/* Boton REROLL cristalino compacto y nitido al pie del mostrador de taller */
.scene-shop .shop-reroll-btn {
  flex: 0 0 auto;
  height: auto;
  min-height: 46px;
  padding: 7px 10px !important;
  flex-direction: row;
  justify-content: space-between;
  gap: 8px;
  border-radius: 7px;
  border: 1px solid rgba(220, 238, 255, 0.44);
  background: linear-gradient(132deg, rgba(255, 255, 255, 0.14) 0%, rgba(24, 32, 48, 0.92) 45%, rgba(12, 16, 26, 0.96) 100%);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.24), 0 6px 16px rgba(0, 0, 0, 0.55);
}
.scene-shop .shop-reroll-btn .ui-svg {
  width: 20px;
  height: 20px;
  color: #e4f2ff;
  filter: drop-shadow(0 0 6px rgba(180, 232, 255, 0.45));
  flex-shrink: 0;
}
.scene-shop .shop-reroll-btn .rr-left {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  text-align: left;
}
.scene-shop .shop-reroll-btn .rr-text-col {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1px;
  line-height: 1.1;
}
.scene-shop .shop-reroll-btn .rr-title {
  font-size: 0.72rem;
  letter-spacing: 0.12em;
  text-shadow: none;
}
.scene-shop .shop-reroll-btn .rr-cost {
  font-size: 0.66rem;
  padding: 2px 8px;
  border-radius: 4px;
}
.scene-shop .shop-reroll-btn .rr-next-hint {
  font-size: 0.54rem;
  color: #9cb0d0;
}
.scene-shop .shop-reroll-btn:hover:not(:disabled) {
  border-color: rgba(245, 250, 255, 0.85);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.65), -2px 0 12px rgba(135, 232, 255, 0.35), 2px 0 12px rgba(235, 175, 255, 0.32);
}

/* ============================================================================
   7. SIDEBAR DERECHO DE CRISTAL AHUMADO (SOBRIO, FACETADO, SIN NEON SATURADO)
   ============================================================================ */
.game-sidebar {
  background: linear-gradient(166deg, rgba(19, 24, 36, 0.92) 0%, rgba(9, 12, 19, 0.96) 58%, rgba(14, 18, 28, 0.94) 100%);
  border-radius: 12px;
}
.sidebar-head-row {
  border-bottom: 1px solid rgba(214, 228, 250, 0.14);
}
.sidebar-hearts-bar {
  border-radius: 8px;
  background: rgba(11, 14, 22, 0.88);
  border: 1px solid rgba(236, 152, 184, 0.32);
}
.sidebar-stats-grid .metric-chip {
  border-radius: 7px;
  background: linear-gradient(135deg, rgba(22, 28, 42, 0.84) 0%, rgba(11, 14, 22, 0.94) 100%);
  border: 1px solid rgba(214, 228, 250, 0.20);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08);
}
.sidebar-stats-grid .metric-chip.chip-quota {
  border-color: rgba(246, 214, 114, 0.44);
  background: linear-gradient(135deg, rgba(32, 29, 22, 0.86) 0%, rgba(12, 14, 22, 0.94) 100%);
}
.sidebar-stats-grid .metric-chip.chip-credits {
  border-color: rgba(154, 224, 252, 0.44);
  background: linear-gradient(135deg, rgba(20, 30, 42, 0.88) 0%, rgba(11, 14, 22, 0.94) 100%);
}
.sidebar-stats-grid .metric-chip.chip-rerolls {
  border-color: rgba(206, 178, 248, 0.40);
  background: linear-gradient(135deg, rgba(26, 22, 38, 0.88) 0%, rgba(11, 14, 22, 0.94) 100%);
}

.sidebar-hardware-box {
  border-radius: 8px;
  background: rgba(9, 12, 19, 0.84);
  border: 1px solid rgba(214, 228, 250, 0.18);
}
.game-sidebar .boss-banner {
  border-radius: 9px;
  background: linear-gradient(155deg, rgba(20, 25, 38, 0.90), rgba(10, 13, 21, 0.96));
  border: 1px solid rgba(214, 228, 250, 0.24);
}
.game-sidebar .boss-banner.is-boss {
  background: linear-gradient(150deg, rgba(44, 18, 38, 0.92) 0%, rgba(14, 17, 28, 0.96) 65%, rgba(22, 28, 42, 0.94) 100%);
  border-color: rgba(244, 154, 206, 0.65);
  box-shadow: 0 0 18px rgba(244, 154, 206, 0.16);
}
.sidebar-traits-box .trait-pill {
  border-radius: 8px;
  background: rgba(14, 18, 28, 0.84);
  border-color: rgba(214, 228, 250, 0.18);
}
.status-ticker {
  border-radius: 7px;
  background: rgba(9, 12, 19, 0.86);
  border: 1px solid rgba(214, 228, 250, 0.16);
  color: #aebed8;
}

/* ============================================================================
   8. RESULTADOS Y MODALES (MISMA FAMILIA CRISTALINA)
   ============================================================================ */
.results-window,
.modal-window {
  background: var(--cry-glass-elevated);
  border-radius: 14px;
}
.results-summary-bar,
.reward-card {
  background: linear-gradient(155deg, rgba(20, 25, 38, 0.88), rgba(10, 13, 21, 0.95));
  border: 1px solid rgba(214, 228, 250, 0.22);
  border-radius: 10px;
}
.reward-card:hover {
  border-color: rgba(232, 244, 255, 0.68);
  box-shadow: 0 12px 26px rgba(0, 0, 0, 0.62), -2px 0 14px rgba(140, 232, 255, 0.28), 2px 0 14px rgba(236, 176, 255, 0.26);
}

/* Responsive tienda en pantallas mas estrechas */
@media (max-width: 1180px) {
  .shop-showcase-grid {
    grid-template-columns: minmax(0, 1.25fr) minmax(190px, 0.85fr) minmax(185px, 0.8fr);
  }
}
```

### `css/heads-boss-3d.css` (106 líneas | 8.5 KB)

```css
.boss-banner {
  display: flex; align-items: center; justify-content: space-between; gap: 14px; flex-wrap: wrap;
  padding: 10px 15px; border-radius: 14px; background: rgba(16,20,32,0.84); backdrop-filter: blur(18px); border: 1px solid var(--border-silver);
}
.boss-banner.is-boss {
  background: linear-gradient(95deg, rgba(46,16,44,0.88) 0%, rgba(18,22,38,0.92) 55%, rgba(20,38,54,0.88) 100%);
  border-color: rgba(255,112,194,0.72); box-shadow: 0 0 24px rgba(255,112,194,0.2), inset 0 1px 0 rgba(255,255,255,0.16);
}
.boss-left { display: flex; align-items: center; gap: 12px; }
.boss-crystal-pill { width: 38px; height: 38px; border-radius: 10px; display: flex; align-items: center; justify-content: center; background: rgba(255,255,255,0.06); border: 1px solid var(--border-silver); color: #70e8ff; flex-shrink: 0; }
.boss-banner.is-boss .boss-crystal-pill { border-color: #ff78c8; color: #ff98d6; box-shadow: 0 0 14px rgba(255,120,200,0.45); }
.boss-title-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.boss-name { font-size: 0.92rem; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; }
.boss-badge { font-family: var(--font-mono); font-size: 0.62rem; font-weight: 800; padding: 2px 7px; border-radius: 6px; letter-spacing: 0.08em; background: rgba(112,232,255,0.16); border: 1px solid rgba(112,232,255,0.5); color: #bff4ff; }
.boss-banner.is-boss .boss-badge { background: linear-gradient(90deg, rgba(255,110,190,0.3), rgba(250,204,21,0.25)); border-color: #ff78c8; color: #ffe6f5; }
.boss-rule { font-size: 0.78rem; color: var(--text-secondary); margin-top: 2px; }
.boss-rule strong { color: #ffffff; }

.slot.slot-boss-disabled { border-color: rgba(255,92,138,0.85) !important; background: repeating-linear-gradient(-45deg, rgba(255,70,120,0.12) 0 10px, rgba(14,17,26,0.72) 10px 20px) !important; }
.slot.slot-boss-disabled::before {
  content: "BLOQUEADO POR JEFE"; position: absolute; bottom: 8px; left: 50%; transform: translateX(-50%);
  padding: 2px 7px; border-radius: 6px; background: rgba(255,62,118,0.9); color: #fff;
  font-family: var(--font-mono); font-size: 0.56rem; font-weight: 800; white-space: nowrap; z-index: 8; pointer-events: none;
}

.deck-grid { position: relative; }
.deck-heads-row { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 10px; margin-top: 8px; }
.head-socket-wrap { display: flex; flex-direction: column; align-items: center; gap: 4px; }
.head-socket {
  position: relative; width: 58px; height: 58px; border-radius: 50%;
  border: 1.5px dashed rgba(186,198,226,0.34);
  background: radial-gradient(circle at 35% 30%, rgba(42,50,72,0.6), rgba(12,16,26,0.86));
  display: flex; align-items: center; justify-content: center; transition: transform 0.16s ease, border-color 0.18s ease, box-shadow 0.2s ease;
}
.head-socket.drag-over { border-style: solid; border-color: #70e8ff; box-shadow: 0 0 18px rgba(112,232,255,0.65); transform: scale(1.08); }
.head-socket-caption { font-family: var(--font-mono); font-size: 0.58rem; color: var(--text-muted); text-align: center; max-width: 112px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.head-socket-wrap.has-head .head-socket-caption { color: var(--text-primary); font-weight: 700; }

.head-disc {
  position: relative; width: 52px; height: 52px; border-radius: 50%;
  background: radial-gradient(circle at 32% 28%, rgba(58,68,96,0.96), rgba(14,18,29,0.98));
  border: 2px solid var(--hd-border, #70e8ff); box-shadow: 0 0 14px var(--hd-glow, rgba(112,232,255,0.4)), inset 0 1px 2px rgba(255,255,255,0.25);
  display: flex; align-items: center; justify-content: center; cursor: grab; transition: transform 0.16s ease, box-shadow 0.2s ease;
}
.head-disc:active { cursor: grabbing; }
.head-disc:hover { transform: scale(1.1); box-shadow: 0 0 22px var(--hd-glow, rgba(112,232,255,0.72)), 0 0 10px rgba(255,255,255,0.4); }
.head-disc.is-dragging { opacity: 0.45; }
.head-disc.hd-r2 { --hd-border: #38bdf8; --hd-glow: rgba(56,189,248,0.45); }
.head-disc.hd-r3 { --hd-border: #c084fc; --hd-glow: rgba(192,132,252,0.55); }
.head-disc.hd-r4 { --hd-border: #facc15; --hd-glow: rgba(250,204,21,0.65); }

.head-icon-svg { width: 42px; height: 42px; }
.head-icon-svg .hd-ring-outer { stroke: var(--hd-c1, #5be2ff); stroke-width: 1.8; opacity: 0.65; }
.head-icon-svg .hd-ring-inner { stroke: var(--hd-c2, #ff7cc8); stroke-width: 1.4; opacity: 0.55; }
.head-icon-svg .hd-core { stroke: #f5f8ff; stroke-width: 2.3; fill: rgba(255,255,255,0.08); }
.head-icon-svg .hd-acc  { stroke: var(--hd-c1, #5be2ff); stroke-width: 2.3; }

.head-bench-bar { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; margin-top: 10px; padding-top: 10px; border-top: 1px solid rgba(186,198,226,0.16); }
.head-bench-slots { display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start; }

.shop-dual-top { display: grid; grid-template-columns: 1fr 330px; gap: 12px; align-items: stretch; }
.head-shop-list { display: flex; flex-direction: column; gap: 8px; }
.head-offer-card {
  display: flex; align-items: center; gap: 10px; padding: 8px 10px; border-radius: 13px;
  background: rgba(12,16,26,0.85); border: 1px solid var(--border-silver); cursor: pointer;
  transition: transform 0.15s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}
.head-offer-card:hover { transform: translateY(-2px); border-color: #70e8ff; box-shadow: 0 0 16px rgba(112,232,255,0.28); }
.head-offer-card.sold { opacity: 0.34; pointer-events: none; justify-content: center; min-height: 68px; font-family: var(--font-mono); font-size: 0.68rem; color: var(--text-muted); }
.head-offer-info { flex: 1; display: flex; flex-direction: column; gap: 3px; }
.head-offer-top { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
.head-offer-name { font-size: 0.78rem; font-weight: 700; color: #ffffff; }
.head-offer-cost { font-family: var(--font-mono); font-size: 0.7rem; font-weight: 800; color: #facc15; }
.head-offer-desc { font-size: 0.64rem; line-height: 1.32; color: var(--text-secondary); }

.rail-head-chip { display: inline-flex; align-items: center; justify-content: center; gap: 4px; padding: 2px 6px; border-radius: 999px; background: rgba(14,18,29,0.9); border: 1px solid var(--hd-border, #70e8ff); font-family: var(--font-mono); font-size: 0.56rem; font-weight: 700; color: #e6f6ff; margin-top: 2px; }
.rail-head-chip .head-icon-svg { width: 16px; height: 16px; }
.rail-slot.active-slot .rail-head-chip { box-shadow: 0 0 12px rgba(112,232,255,0.75); }

#enemy-3d-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.arena-enemy-hud {
  position: absolute; top: 10px; left: 50%; transform: translateX(-50%);
  display: flex; flex-direction: column; align-items: center; gap: 3px; padding: 5px 14px; border-radius: 999px;
  background: rgba(10,14,24,0.74); backdrop-filter: blur(10px); border: 1px solid var(--border-silver); z-index: 4; text-align: center;
}
.arena-enemy-hud.is-boss { border-color: rgba(255,120,200,0.75); box-shadow: 0 0 18px rgba(255,120,200,0.3); }
.arena-enemy-name { font-family: var(--font-mono); font-size: 0.74rem; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase; color: #ffffff; }
.arena-enemy-rule { font-size: 0.68rem; color: var(--text-secondary); }

.synergy-svg-overlay { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; pointer-events: none; z-index: 25; }
@keyframes syn-dash-flow { from { stroke-dashoffset: 36; } to { stroke-dashoffset: 0; } }
.syn-arc-flow { stroke-dasharray: 8 5; animation: syn-dash-flow 0.7s linear infinite; }
.slot.syn-source { border-style: solid !important; border-color: #70e8ff !important; box-shadow: 0 0 18px rgba(112,232,255,0.35); }
.slot.syn-target { border-style: solid !important; border-color: #ff7cc8 !important; box-shadow: 0 0 18px rgba(255,124,200,0.38); }
.syn-order-pill {
  position: absolute; bottom: -10px; left: 50%; transform: translateX(-50%); padding: 2px 7px; border-radius: 999px;
  background: rgba(10,14,24,0.94); border: 1px solid rgba(186,198,226,0.45); color: var(--text-secondary);
  font-family: var(--font-mono); font-size: 0.58rem; font-weight: 800; letter-spacing: 0.04em; white-space: nowrap; z-index: 26; pointer-events: none;
}
.syn-order-pill.syn-active { background: linear-gradient(90deg, #5be2ff, #c084fc); color: #090d16; border-color: transparent; }
.syn-order-pill.syn-blocked { background: #ff3e76; color: #ffffff; border-color: transparent; }

@media (max-width: 1120px) {
  .shop-dual-top { grid-template-columns: 1fr; }
  .deck-heads-row { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
```

### `css/intro-lampyris.css` (207 líneas | 5.3 KB)

```css
/* ============================================================================
   LAMPYRIS GAMES // INTRO CINEMATICA DIRECTA AL MENU
   Archivo 100% independiente: puedes editar tiempos, colores o efectos
   sin afectar ninguna otra escena del juego.
   ============================================================================ */

#intro-lampyris-overlay {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  z-index: 220;
  background: #030408;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  user-select: none;
}

#intro-lampyris-overlay.is-revealing {
  background: transparent;
  pointer-events: none;
}

/* Velo negro que se abre con corte diagonal prismatico revelando el Menu */
.intro-black-veil {
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at 50% 48%, #0d1220 0%, #05070d 55%, #020306 100%);
  z-index: 1;
  will-change: clip-path;
}

/* Canvas trasero: halos, anillos geometricos de cristal y particulas */
#intro-bg-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 2;
  pointer-events: none;
}

/* Canvas frontal: dispersion prismatica del logo + frente de cristales */
#intro-prism-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 4;
  pointer-events: none;
}

/* ============================================================================
   ESCENARIO DEL LOGO LAMPYRIS GAMES (ENFOQUE OPTICO + REFRACCION CROMATICA)
   ============================================================================ */
.intro-logo-stage {
  position: relative;
  z-index: 3;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  pointer-events: none;
  opacity: 0;
  transform: scale(0.88);
  will-change: opacity, transform, filter;
}

.intro-logo-wrap {
  position: relative;
  width: min(390px, 68vw);
  aspect-ratio: 1 / 1;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Capas fantasma RGB de convergencia optica en la entrada */
.intro-logo-chroma {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  pointer-events: none;
  mix-blend-mode: screen;
  opacity: 0;
  will-change: transform, opacity;
}

.intro-logo-chroma.chroma-cyan {
  filter: drop-shadow(0 0 18px rgba(96, 234, 255, 0.9)) hue-rotate(155deg) saturate(2.2) brightness(1.25);
}

.intro-logo-chroma.chroma-magenta {
  filter: drop-shadow(0 0 18px rgba(244, 126, 212, 0.9)) hue-rotate(275deg) saturate(2.2) brightness(1.18);
}

.intro-logo-img {
  position: relative;
  z-index: 2;
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
  filter: drop-shadow(0 0 30px rgba(255, 208, 64, 0.28))
          drop-shadow(0 0 14px rgba(130, 232, 255, 0.16))
          drop-shadow(0 16px 38px rgba(0, 0, 0, 0.9));
}

/* Barrido especular diagonal sobre las alas cristalinas y el texto */
.intro-logo-sheen {
  position: absolute;
  inset: 10%;
  z-index: 3;
  pointer-events: none;
  background: linear-gradient(
    114deg,
    transparent 24%,
    rgba(116, 236, 255, 0.24) 41%,
    rgba(255, 255, 255, 0.52) 49%,
    rgba(255, 218, 108, 0.34) 56%,
    rgba(226, 152, 255, 0.22) 63%,
    transparent 76%
  );
  mix-blend-mode: screen;
  opacity: 0;
  transform: translateX(-115%);
}

.intro-logo-stage.is-sheen .intro-logo-sheen {
  animation: intro-prism-sheen 1.1s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

@keyframes intro-prism-sheen {
  0%   { opacity: 0; transform: translateX(-115%); }
  18%  { opacity: 1; }
  82%  { opacity: 0.9; }
  100% { opacity: 0; transform: translateX(118%); }
}

.intro-studio-caption {
  font-family: var(--font-mono, 'JetBrains Mono', monospace);
  font-size: 0.64rem;
  letter-spacing: 0.32em;
  text-transform: uppercase;
  color: rgba(226, 236, 252, 0.64);
  text-shadow: 0 0 12px rgba(255, 214, 102, 0.28);
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 0.65s ease, transform 0.65s ease;
}
.intro-logo-stage.is-caption-on .intro-studio-caption {
  opacity: 1;
  transform: translateY(0);
}

/* ============================================================================
   BARRA DISCRETA DE PRECARGA (PARTE INFERIOR)
   ============================================================================ */
.intro-loader-bar-wrap {
  position: absolute;
  bottom: clamp(22px, 4.4vh, 40px);
  left: 50%;
  transform: translateX(-50%);
  z-index: 3;
  width: min(300px, 74vw);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  transition: opacity 0.38s ease, transform 0.38s ease;
}
.intro-loader-bar-wrap.is-hidden {
  opacity: 0;
  transform: translateX(-50%) translateY(8px);
  pointer-events: none;
}

.intro-loader-label {
  font-family: var(--font-mono, 'JetBrains Mono', monospace);
  font-size: 0.56rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: rgba(188, 206, 234, 0.58);
}

.intro-loader-track {
  width: 100%;
  height: 2.5px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.1);
  overflow: hidden;
}

.intro-loader-fill {
  height: 100%;
  width: 0%;
  border-radius: 999px;
  background: linear-gradient(90deg, #7ceeff 0%, #ffffff 48%, #d8b4fe 76%, #ffd66b 100%);
  box-shadow: 0 0 12px rgba(124, 238, 255, 0.65);
  transition: width 0.22s cubic-bezier(0.22, 1, 0.36, 1);
}
```

### `css/layout.css` (256 líneas | 21.0 KB)

```css
.app-root { position: relative; z-index: 2; min-height: 100vh; display: flex; flex-direction: column; }

.scene {
  display: none; flex: 1; width: 100%; max-width: 1400px;
  margin: 0 auto; padding: 16px 18px 26px; flex-direction: column; gap: 12px;
}
.scene.active { display: flex; }

/* MENU PRINCIPAL */
.scene-menu { justify-content: center; align-items: center; text-align: center; min-height: 100vh; gap: 26px; }
.menu-card {
  width: min(520px, 94vw); padding: 36px 32px 30px; border-radius: 22px;
  background: var(--bg-panel); backdrop-filter: blur(22px); box-shadow: var(--shadow-soft);
  display: flex; flex-direction: column; align-items: center; gap: 20px;
}
.menu-logo-badge {
  display: inline-flex; align-items: center; gap: 10px; font-family: var(--font-mono);
  font-size: 0.72rem; letter-spacing: 0.16em; color: var(--text-secondary);
  padding: 5px 12px; border-radius: 999px; border: 1px solid var(--border-silver); background: rgba(255,255,255,0.05);
}
.menu-title {
  margin: 0; font-size: clamp(2.1rem, 5vw, 3.1rem); font-weight: 800; letter-spacing: 0.18em; text-transform: uppercase;
  background: linear-gradient(90deg, #ffffff 0%, #98eeff 30%, #e4b8ff 62%, #ffffff 100%);
  -webkit-background-clip: text; background-clip: text; color: transparent;
  filter: drop-shadow(0 0 24px rgba(112,232,255,0.35));
}
.menu-subtitle { margin: -10px 0 4px; font-family: var(--font-mono); font-size: 0.76rem; letter-spacing: 0.12em; color: var(--text-muted); }
.menu-buttons { width: 100%; display: flex; flex-direction: column; gap: 10px; }
.menu-buttons .btn { width: 100%; padding: 0.82rem 1.2rem; font-size: 0.88rem; justify-content: center; }
.menu-save-meta { font-family: var(--font-mono); font-size: 0.68rem; color: var(--text-muted); margin-top: -4px; }

/* SELECTOR DE CINTAS (BALATRO) */
.scene-tapes { justify-content: center; align-items: center; min-height: 100vh; gap: 18px; }
.tapes-shell {
  width: min(880px, 96vw); padding: 24px 26px; border-radius: 22px;
  background: var(--bg-panel); backdrop-filter: blur(22px); box-shadow: var(--shadow-soft);
  display: flex; flex-direction: column; gap: 18px;
}
.tapes-header { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
.tape-carousel { display: grid; grid-template-columns: 52px 1fr 52px; align-items: center; gap: 14px; }
.carousel-arrow { height: 52px; width: 52px; padding: 0; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; }
.tape-stage {
  display: grid; grid-template-columns: 270px 1fr; gap: 22px; align-items: center;
  padding: 20px; border-radius: 16px; background: rgba(10,13,20,0.72); border: 1px solid var(--border-silver);
}
.cassette-art {
  position: relative; border-radius: 14px; padding: 16px;
  background: linear-gradient(145deg, rgba(46,54,74,0.92), rgba(16,20,30,0.96));
  box-shadow: var(--shadow-card); display: flex; flex-direction: column; align-items: center; gap: 10px;
}
.cassette-art.locked { filter: grayscale(0.75) brightness(0.65); }
.cassette-art svg.cassette-hero-svg { width: 220px; height: 140px; }
.cassette-art .reel-spin { animation: spin-slow 9s linear infinite; }
.cassette-art.locked .reel-spin { animation: none; }
.tape-info { display: flex; flex-direction: column; gap: 10px; }
.tape-mode-name { margin: 0; font-size: 1.35rem; letter-spacing: 0.06em; text-transform: uppercase; }
.tape-mode-desc { margin: 0; font-size: 0.86rem; line-height: 1.5; color: var(--text-secondary); }
.tape-rules-row { display: flex; flex-wrap: wrap; gap: 7px; }
.set-picker-box { display: flex; flex-direction: column; gap: 8px; padding: 10px 12px; border-radius: 12px; background: rgba(255,255,255,0.04); border: 1px solid var(--border-silver); }
.set-picker-title { font-family: var(--font-mono); font-size: 0.68rem; letter-spacing: 0.08em; color: var(--text-muted); text-transform: uppercase; }
.set-toggle-grid { display: flex; flex-wrap: wrap; gap: 7px; }
.set-chip {
  display: inline-flex; align-items: center; gap: 6px; padding: 5px 10px; border-radius: 8px;
  font-family: var(--font-mono); font-size: 0.7rem; font-weight: 700;
  border: 1px solid var(--border-silver); background: rgba(20,24,36,0.85); color: var(--text-secondary); cursor: pointer; transition: all 0.16s ease;
}
.set-chip.enabled { background: linear-gradient(90deg, rgba(112,232,255,0.22), rgba(255,120,200,0.22)); border-color: #70e8ff; color: #ffffff; box-shadow: 0 0 12px rgba(112,232,255,0.28); }
.set-chip:disabled { opacity: 0.35; cursor: not-allowed; }
.tapes-dots { display: flex; justify-content: center; gap: 8px; }
.tape-dot { width: 10px; height: 10px; border-radius: 50%; background: rgba(255,255,255,0.2); border: 1px solid var(--border-silver); cursor: pointer; }
.tape-dot.active { background: linear-gradient(135deg, #70e8ff, #ff78c8); box-shadow: 0 0 10px rgba(112,232,255,0.7); }

/* HUD COMPARTIDO */
.hud-bar {
  display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
  gap: 10px; padding: 10px 14px; border-radius: 15px;
  background: var(--bg-panel); backdrop-filter: blur(18px); box-shadow: var(--shadow-soft);
}
.hud-left, .hud-right, .hud-metrics { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.rec-dot { width: 9px; height: 9px; border-radius: 50%; background: linear-gradient(135deg, #6ce5ff, #ff7ac6); box-shadow: 0 0 10px rgba(108,229,255,0.85), 0 0 14px rgba(255,122,198,0.7); }
.brand-title { font-size: 1rem; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; margin: 0; }
.brand-sub { font-family: var(--font-mono); font-size: 0.66rem; color: var(--text-muted); letter-spacing: 0.08em; }
.metric-chip { display: flex; flex-direction: column; padding: 4px 10px; border-radius: 9px; background: var(--bg-pill); border: 1px solid var(--border-silver); min-width: 78px; }
.metric-label { font-family: var(--font-mono); font-size: 0.58rem; letter-spacing: 0.08em; color: var(--text-muted); text-transform: uppercase; }
.metric-value { font-family: var(--font-mono); font-size: 0.9rem; font-weight: 700; color: var(--text-primary); }

.hearts-row { display: inline-flex; align-items: center; gap: 4px; padding: 5px 10px; border-radius: 999px; background: rgba(20,24,36,0.88); border: 1px solid var(--border-silver); }
.heart-svg { width: 16px; height: 16px; }
.heart-full { color: #ff6b9e; filter: drop-shadow(0 0 6px rgba(255,107,158,0.65)); }
.heart-empty { color: rgba(255,255,255,0.18); }

/* PANELES DECK / BENCH */
.section-panel { padding: 12px 14px 14px; border-radius: 16px; background: var(--bg-surface); backdrop-filter: blur(18px); box-shadow: var(--shadow-soft); }
.section-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; gap: 10px; flex-wrap: wrap; }
.section-title { font-family: var(--font-mono); font-size: 0.75rem; font-weight: 700; letter-spacing: 0.11em; text-transform: uppercase; color: var(--text-secondary); display: flex; align-items: center; gap: 8px; }
.flow-arrow { font-family: var(--font-mono); font-size: 0.68rem; color: var(--text-muted); }

.deck-grid { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 10px; }
.slot {
  position: relative; min-height: 208px; border-radius: 14px;
  border: 1.5px dashed var(--border-silver); background: var(--bg-slot);
  padding: 6px; display: flex; flex-direction: column; transition: border-color 0.2s ease, background 0.2s ease, transform 0.15s ease;
}
.slot.drag-over { border-style: solid; border-color: #70e8ff; background: rgba(112,232,255,0.14); transform: scale(1.015); }
.slot.slot-intro { border-color: rgba(112,232,255,0.65); }
.slot.slot-outro { border-color: rgba(255,120,200,0.65); }
.slot-label { font-family: var(--font-mono); font-size: 0.6rem; letter-spacing: 0.08em; color: var(--text-muted); display: flex; justify-content: space-between; margin-bottom: 4px; padding: 0 2px; }
.slot-empty-hint { flex: 1; display: flex; align-items: center; justify-content: center; text-align: center; font-family: var(--font-mono); font-size: 0.64rem; color: var(--text-muted); opacity: 0.72; padding: 8px; }

.bench-row { display: grid; grid-template-columns: 1fr 175px; gap: 12px; align-items: stretch; }
.bench-grid { display: grid; grid-template-columns: repeat(8, minmax(0, 1fr)); gap: 8px; }
.eject-zone {
  border-radius: 14px; border: 1.5px dashed rgba(255,120,175,0.55); background: var(--bg-slot);
  display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center;
  padding: 12px; gap: 6px; font-family: var(--font-mono); font-size: 0.7rem; color: var(--text-secondary); cursor: pointer; transition: all 0.2s ease;
}
.eject-zone.drag-over { background: rgba(255,120,175,0.18); border-style: solid; border-color: #ff78c8; transform: scale(1.02); }

/* ESCENA COMBATE (HUD ARRIBA + ARENA VACIA + RIEL ABAJO) */
.scene-combat { max-width: 100%; height: 100vh; padding: 14px 20px 16px; justify-content: space-between; gap: 10px; }
.combat-top-hud {
  max-width: 1380px; width: 100%; margin: 0 auto;
  display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 18px;
  padding: 9px 14px; border-radius: 16px; background: rgba(14,17,27,0.84); backdrop-filter: blur(18px); box-shadow: var(--shadow-soft);
}
.combat-hud-left { display: flex; align-items: center; gap: 10px; }
.round-pill { font-family: var(--font-mono); font-size: 0.8rem; font-weight: 800; padding: 5px 11px; border-radius: 999px; background: rgba(255,255,255,0.07); border: 1px solid var(--border-silver); }

.milestone-bar-wrap { display: flex; flex-direction: column; gap: 6px; padding: 0 12px 14px; }
.milestone-track-box { position: relative; height: 15px; border-radius: 999px; background: rgba(8,10,16,0.88); border: 1px solid var(--border-silver); overflow: visible; }
.milestone-fill { height: 100%; width: 0%; border-radius: 999px; background: var(--prism-line); transition: width 0.28s cubic-bezier(0.22, 1, 0.36, 1); box-shadow: 0 0 16px rgba(112,232,255,0.65); }
.milestone-node {
  position: absolute; top: 50%; transform: translate(-50%, -50%);
  width: 24px; height: 24px; border-radius: 50%; background: #141928;
  border: 2px solid var(--border-silver); display: flex; align-items: center; justify-content: center; color: var(--text-muted); transition: all 0.25s ease; z-index: 3;
}
.milestone-node.reached { border-color: #70e8ff; background: linear-gradient(135deg, #273554, #141b2e); color: #ffffff; box-shadow: 0 0 16px rgba(112,232,255,0.85), 0 0 24px rgba(255,120,200,0.6); }
.milestone-node-label { position: absolute; top: 23px; left: 50%; transform: translateX(-50%); font-family: var(--font-mono); font-size: 0.66rem; font-weight: 700; color: var(--text-secondary); white-space: nowrap; }
.milestone-node.reached .milestone-node-label { color: #ffffff; text-shadow: 0 0 8px rgba(112,232,255,0.8); }

.combat-telemetry-strip { max-width: 1380px; width: 100%; margin: 6px auto 0; display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
.combat-lumens-readout { font-family: var(--font-mono); font-size: 1.05rem; font-weight: 800; padding: 4px 12px; border-radius: 999px; background: rgba(16,20,32,0.82); border: 1px solid var(--border-silver); text-shadow: -1px 0 8px rgba(112,232,255,0.6), 1px 0 8px rgba(255,120,200,0.6); }
.live-resources { display: flex; flex-wrap: wrap; gap: 7px; align-items: center; }
.res-badge { font-family: var(--font-mono); font-size: 0.7rem; padding: 3px 9px; border-radius: 999px; background: var(--bg-pill); border: 1px solid var(--border-silver); color: var(--text-secondary); }
.res-badge strong { color: var(--text-primary); }

.combat-arena-stage {
  position: relative; flex: 1; max-width: 1380px; width: 100%; margin: 0 auto; min-height: 210px;
  border-radius: 18px; border: 1px solid rgba(186,198,226,0.14);
  background: radial-gradient(ellipse at 50% 85%, rgba(112,232,255,0.06) 0%, rgba(12,15,24,0.18) 60%, transparent 100%);
  overflow: hidden; pointer-events: none;
}
.arena-hit-layer { position: absolute; inset: 0; pointer-events: none; }
.arena-big-pop {
  position: absolute; font-family: var(--font-mono); font-size: clamp(1.6rem, 3.2vw, 2.5rem); font-weight: 800; color: #ffffff;
  text-shadow: -2.5px 0 12px #70e8ff, 2.5px 0 12px #ff78c8, 0 4px 18px rgba(0,0,0,0.8);
  animation: float-up 0.9s ease-out forwards; white-space: nowrap;
}

.combat-rail-dock { max-width: 1120px; width: 100%; margin: 0 auto; padding: 12px 14px 10px; border-radius: 18px; background: rgba(14,17,26,0.88); backdrop-filter: blur(20px); box-shadow: var(--shadow-soft); }
.combat-rail-grid { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 10px; align-items: end; }
.rail-slot { position: relative; display: flex; flex-direction: column; align-items: stretch; gap: 5px; min-height: 174px; }
.rail-slot-num { text-align: center; font-family: var(--font-mono); font-size: 0.66rem; font-weight: 700; color: var(--text-muted); padding: 2px 0; border-radius: 6px; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); }
.rail-slot.active-slot .rail-slot-num { background: linear-gradient(90deg, rgba(112,232,255,0.28), rgba(255,120,200,0.28)); border-color: #70e8ff; color: #ffffff; }
.rail-dmg-badge {
  position: absolute; top: -26px; left: 50%; transform: translateX(-50%);
  font-family: var(--font-mono); font-size: 0.72rem; font-weight: 800; padding: 2px 8px; border-radius: 999px;
  background: rgba(12,16,26,0.92); border: 1px solid rgba(112,232,255,0.75); color: #ffffff; white-space: nowrap; opacity: 0; transition: opacity 0.2s ease; z-index: 6;
}
.rail-slot.has-output .rail-dmg-badge { opacity: 1; }
.rail-slot .tape-card { min-height: 146px; cursor: default; transition: transform 0.22s ease, opacity 0.22s ease, filter 0.22s ease; }
.rail-slot.spent .tape-card { opacity: 0.45; filter: saturate(0.65); }
.rail-slot.active-slot .tape-card { transform: translateY(-16px) scale(1.06); opacity: 1; filter: brightness(1.18); z-index: 5; }

/* RESULTADOS Y 3 RECOMPENSAS */
.scene-results { justify-content: center; align-items: center; min-height: 100vh; }
.results-window { width: min(980px, 96vw); padding: 26px; border-radius: 20px; background: var(--bg-panel); backdrop-filter: blur(22px); box-shadow: var(--shadow-soft); display: flex; flex-direction: column; gap: 18px; }
.results-summary-bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px; padding: 14px 16px; border-radius: 14px; background: rgba(10,13,20,0.72); border: 1px solid var(--border-silver); }
.results-headline { margin: 0; font-size: 1.45rem; letter-spacing: 0.08em; text-transform: uppercase; }
.rewards-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
.reward-card {
  padding: 18px 16px; border-radius: 16px; background: linear-gradient(155deg, rgba(34,40,56,0.92), rgba(16,20,30,0.95));
  display: flex; flex-direction: column; justify-content: space-between; gap: 12px; cursor: pointer; transition: transform 0.18s ease, box-shadow 0.2s ease; text-align: left;
}
.reward-card:hover { transform: translateY(-4px); box-shadow: -3px 0 18px rgba(112,232,255,0.45), 3px 0 18px rgba(255,120,200,0.45), 0 14px 30px rgba(0,0,0,0.55); }
.reward-icon-box { width: 46px; height: 46px; border-radius: 12px; background: rgba(255,255,255,0.06); border: 1px solid var(--border-silver); display: flex; align-items: center; justify-content: center; color: #9beeff; }
.reward-title { font-size: 0.98rem; font-weight: 700; color: var(--text-primary); }
.reward-desc { font-size: 0.8rem; line-height: 1.45; color: var(--text-secondary); flex: 1; }
.reward-tag-row { display: flex; align-items: center; justify-content: space-between; font-family: var(--font-mono); font-size: 0.66rem; color: var(--text-muted); }

/* TIENDA */
.shop-grid { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 10px; }
.shop-slot { position: relative; min-height: 242px; display: flex; flex-direction: column; }
.shop-slot .tape-card { cursor: pointer; }
.shop-slot.sold { opacity: 0.34; pointer-events: none; align-items: center; justify-content: center; border-radius: 12px; border: 1px dashed var(--border-silver); font-family: var(--font-mono); font-size: 0.72rem; color: var(--text-muted); }

/* MODALES: PAUSA Y CATALOGO */
.modal-backdrop { position: fixed; inset: 0; z-index: 60; background: rgba(5,7,12,0.72); backdrop-filter: blur(14px); display: none; align-items: center; justify-content: center; padding: 18px; }
.modal-backdrop.open { display: flex; }
.modal-window { width: min(1220px, 96vw); max-height: 88vh; display: flex; flex-direction: column; gap: 12px; padding: 20px; border-radius: 18px; background: var(--bg-panel); box-shadow: 0 24px 60px rgba(0,0,0,0.62); overflow: hidden; }
.pause-window { width: min(680px, 95vw); }
.modal-header { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
.pause-nav { display: flex; flex-wrap: wrap; gap: 6px; }
.pause-section { display: none; flex-direction: column; gap: 12px; overflow-y: auto; max-height: 62vh; padding-right: 4px; }
.pause-section.active { display: flex; }
.speed-selector { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
.pause-actions-col { display: flex; flex-direction: column; gap: 9px; }
.pause-actions-col .btn { width: 100%; justify-content: center; padding: 0.74rem 1rem; }
.guide-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 10px; }
.guide-card { padding: 12px; border-radius: 12px; background: rgba(10,13,20,0.76); border: 1px solid var(--border-silver); display: flex; flex-direction: column; gap: 6px; }
.guide-card.active-set { border-color: rgba(112,232,255,0.65); }
.guide-card-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.guide-card p { margin: 0; font-size: 0.76rem; line-height: 1.45; color: var(--text-secondary); }
.settings-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 11px 13px; border-radius: 12px; background: rgba(10,13,20,0.72); border: 1px solid var(--border-silver); }
.filter-bar { display: flex; flex-wrap: wrap; gap: 6px; }
.filter-btn.active { background: linear-gradient(90deg, rgba(112,232,255,0.3), rgba(255,120,200,0.3)); border-color: #70e8ff; }
.catalog-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(212px, 1fr)); gap: 10px; overflow-y: auto; padding: 4px; }
.catalog-grid .tape-card { min-height: 214px; cursor: pointer; }

.log-panel { max-height: 112px; overflow-y: auto; font-family: var(--font-mono); font-size: 0.68rem; line-height: 1.46; padding: 9px 12px; border-radius: 12px; background: var(--bg-panel); border: 1px solid var(--border-silver); color: var(--text-secondary); }
.log-entry { border-bottom: 1px solid rgba(150,165,190,0.14); padding: 2px 0; }
.highlight { color: var(--text-primary); font-weight: 600; }

.cassette-strip { display: flex; align-items: center; justify-content: space-between; padding: 3px 5px; border-radius: 6px; background: rgba(255,255,255,0.06); border: 1px solid rgba(186,198,226,0.22); }
.spools { display: flex; align-items: center; gap: 5px; }
.card-code { font-family: var(--font-mono); font-size: 0.57rem; color: var(--text-muted); letter-spacing: 0.06em; }
.card-rank-badge { font-family: var(--font-mono); font-size: 0.6rem; font-weight: 700; padding: 1px 5px; border-radius: 5px; background: linear-gradient(90deg, rgba(112,232,255,0.2), rgba(255,120,200,0.2)); border: 1px solid var(--border-silver); }
.card-name { font-size: 0.8rem; font-weight: 700; line-height: 1.15; color: var(--text-primary); }
.card-meta-row { display: flex; flex-wrap: wrap; gap: 4px; align-items: center; }
.card-type-pill { font-family: var(--font-mono); font-size: 0.56rem; font-weight: 700; padding: 1px 5px; border-radius: 4px; background: rgba(255,255,255,0.1); color: var(--text-primary); }
.card-set-pill { font-family: var(--font-mono); font-size: 0.55rem; color: var(--text-muted); }
.card-desc { font-size: 0.68rem; line-height: 1.32; color: var(--text-secondary); flex: 1; }
.card-desc strong { color: var(--text-primary); }
.card-footer { display: flex; align-items: center; justify-content: space-between; padding-top: 5px; border-top: 1px solid rgba(186,198,226,0.2); font-family: var(--font-mono); font-size: 0.66rem; font-weight: 700; }
.card-stat-out { color: var(--text-primary); }
.card-cost { color: var(--text-secondary); }

.floating-pop {
  position: absolute; left: 50%; top: 8%; pointer-events: none;
  font-family: var(--font-mono); font-size: 0.86rem; font-weight: 800; color: #ffffff;
  background: rgba(12,16,26,0.9); padding: 2px 8px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.65);
  text-shadow: -1.5px 0 #70e8ff, 1.5px 0 #ff78c8; animation: float-up 0.9s ease-out forwards; z-index: 20; white-space: nowrap;
}

@media (max-width: 1120px) {
  .deck-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .bench-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .shop-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .bench-row { grid-template-columns: 1fr; }
  .rewards-grid { grid-template-columns: 1fr; }
  .tape-stage { grid-template-columns: 1fr; }
}
@media (max-width: 760px) {
  .combat-rail-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .combat-top-hud { grid-template-columns: 1fr; }
}
```

### `css/live-stats-arc.css` (63 líneas | 4.7 KB)

```css
.strip-right-group { display: inline-flex; align-items: center; gap: 4px; }
.card-cost-pill {
  font-family: var(--font-mono); font-size: 0.56rem; font-weight: 800; padding: 1px 5px;
  border-radius: 5px; background: rgba(250,204,21,0.16); border: 1px solid rgba(250,204,21,0.72); color: #fde047;
}

.card-power-arc {
  position: relative; width: 100%; display: flex; justify-content: center; align-items: flex-end;
  margin-top: auto; padding-top: 2px; pointer-events: none;
}
.power-arc-svg { width: 100%; max-width: 162px; height: 44px; overflow: visible; display: block; }
.mode-deck .power-arc-svg { height: clamp(36px, 5.2vh, 50px); max-width: 176px; }
.mode-combat .power-arc-svg { height: clamp(34px, 4.6vh, 46px); max-width: 166px; }
.mode-bench .power-arc-svg { height: 32px; max-width: 132px; }
.mode-shop .power-arc-svg { height: 32px; max-width: 146px; }
.mode-catalog .power-arc-svg { height: 40px; max-width: 160px; }

.arc-plate { fill: rgba(8,12,22,0.88); stroke: rgba(186,198,226,0.28); stroke-width: 1.2; }
.arc-crest-line { fill: none; stroke-width: 2.4; stroke-linecap: round; opacity: 0.85; }
.arc-dmg-text { font-family: 'Orbitron', var(--font-display); font-weight: 900; letter-spacing: 0.04em; fill: #f8fbff; filter: drop-shadow(0 1px 4px rgba(0,0,0,0.85)); }
.arc-mult-text { font-family: 'Orbitron', var(--font-mono); font-weight: 800; letter-spacing: 0.08em; fill: #9eb4d6; }

.power-arc-svg.dmg-buffed .arc-dmg-text { fill: #7ef4ff; filter: drop-shadow(0 0 8px rgba(91,226,255,0.9)) drop-shadow(0 0 14px rgba(255,124,200,0.55)); }
.power-arc-svg.dmg-buffed .arc-plate { fill: rgba(10,22,36,0.92); stroke: rgba(91,226,255,0.65); }
.power-arc-svg.dmg-debuffed .arc-dmg-text { fill: #ff7b9c; }
.power-arc-svg.dmg-filter .arc-dmg-text { fill: #e4d4ff; filter: drop-shadow(0 0 6px rgba(192,132,252,0.75)); }
.power-arc-svg.mult-buffed .arc-mult-text { fill: #facc15; filter: drop-shadow(0 0 7px rgba(250,204,21,0.92)); }
.power-arc-svg.mult-buffed .arc-crest-line { stroke-width: 3.2; opacity: 1; filter: drop-shadow(0 0 8px rgba(250,204,21,0.75)); }
.power-arc-svg.mult-debuffed .arc-mult-text { fill: #fb7185; }

@keyframes arc-pop-anim { 0% { transform: scale(1); } 35% { transform: scale(1.15); filter: brightness(1.45); } 100% { transform: scale(1); filter: brightness(1); } }
.card-power-arc.arc-stat-flash { animation: arc-pop-anim 0.42s cubic-bezier(0.22, 1, 0.36, 1); }

.deck-telemetry-strip {
  flex-shrink: 0; display: flex; align-items: center; justify-content: space-between; gap: 6px; flex-wrap: wrap;
  padding: 3px 8px; margin-bottom: 4px; border-radius: 9px;
  background: rgba(9,13,22,0.84); border: 1px solid rgba(186,198,226,0.22);
}
.dt-group { display: flex; align-items: center; gap: 5px; flex-wrap: wrap; }
.dt-label { font-family: var(--font-mono); font-size: 0.52rem; font-weight: 800; letter-spacing: 0.08em; color: var(--text-muted); text-transform: uppercase; }
.dt-pill { display: inline-flex; align-items: center; gap: 4px; padding: 1px 6px; border-radius: 999px; background: rgba(255,255,255,0.05); border: 1px solid rgba(186,198,226,0.24); font-family: var(--font-mono); font-size: 0.6rem; color: var(--text-secondary); }
.dt-pill strong { color: #ffffff; font-weight: 800; }
.dt-pill.dt-perm-gain { border-color: rgba(69,235,208,0.55); background: rgba(69,235,208,0.1); }
.dt-pill.dt-perm-gain strong { color: #5eead4; }
.dt-pill.dt-perm-bw { border-color: rgba(255,142,82,0.55); background: rgba(255,142,82,0.1); }
.dt-pill.dt-perm-bw strong { color: #fdba74; }
.dt-pill.dt-perm-merge { border-color: rgba(250,204,21,0.45); background: rgba(250,204,21,0.08); }
.dt-pill.dt-perm-merge strong { color: #fde047; }
.dt-pill.dt-acc-gain { border-color: rgba(69,235,208,0.42); }
.dt-pill.dt-acc-charge { border-color: rgba(167,125,255,0.5); }
.dt-pill.dt-acc-charge strong { color: #c4b5fd; }
.dt-pill.dt-acc-sync { border-color: rgba(255,120,190,0.5); }
.dt-pill.dt-acc-sync strong { color: #f9a8d4; }
.dt-pill.dt-total-est { font-family: 'Orbitron', var(--font-mono); font-size: 0.64rem; font-weight: 800; padding: 1px 8px; border-color: rgba(250,204,21,0.65); background: rgba(250,204,21,0.1); }
.dt-pill.dt-total-est.quota-ok { border-color: rgba(74,222,128,0.82); background: linear-gradient(90deg, rgba(74,222,128,0.16), rgba(91,226,255,0.16)); box-shadow: 0 0 12px rgba(74,222,128,0.25); }
.dt-pill.dt-total-est.quota-ok strong { color: #86efac; }

.tt-live-row {
  display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 5px 8px; border-radius: 8px;
  background: linear-gradient(90deg, rgba(91,226,255,0.14), rgba(250,204,21,0.12)); border: 1px solid rgba(91,226,255,0.45);
  font-family: var(--font-mono); font-size: 0.68rem; color: var(--text-secondary);
}
.tt-live-row strong { color: #ffffff; }
```

### `css/menu-prism-v8.css` (344 líneas | 8.5 KB)

```css
/* =========================================================
   TRANSICION DIAGONAL DE ESCENAS (TOP-LEFT -> BOTTOM-RIGHT)
   ========================================================= */
#scene-transition-canvas {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  z-index: 80;
  pointer-events: none;
}

.scene.scene-leaving {
  display: flex !important;
  position: fixed !important;
  inset: 0 !important;
  width: 100vw !important;
  height: 100vh !important;
  z-index: 2 !important;
  pointer-events: none !important;
}

.scene.scene-entering {
  display: flex !important;
  position: fixed !important;
  inset: 0 !important;
  width: 100vw !important;
  height: 100vh !important;
  z-index: 3 !important;
  pointer-events: none !important;
  will-change: clip-path;
}

/* =========================================================
   MENU PRINCIPAL: ESTETICA CRISTALES Y PRISMAS (PRISM TAPE)
   ========================================================= */
.scene-menu {
  position: relative;
  display: none;
  justify-content: flex-end !important;
  align-items: flex-start !important;
  text-align: left !important;
  padding: clamp(24px, 5vh, 52px) clamp(26px, 5.2vw, 76px) clamp(28px, 6.5vh, 64px) !important;
  overflow: hidden;
  background: transparent;
}
.scene-menu.active {
  display: flex !important;
}

#menu-prism-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  pointer-events: none;
}

.menu-prism-stage {
  position: relative;
  z-index: 2;
  width: min(500px, 90vw);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: clamp(18px, 3.4vh, 34px);
}

/* TITULO PRISM TAPE (LETRAS MIXTAS: CRISTAL FACETADO + CINTA MAGNETICA) */
.menu-brand-header {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
}

.prism-title-lockup {
  margin: 0;
  display: flex;
  align-items: center;
  flex-wrap: nowrap;
  gap: clamp(12px, 1.8vw, 22px);
  font-family: 'Orbitron', var(--font-display);
  font-size: clamp(2.15rem, 4.3vw, 3.65rem);
  font-weight: 900;
  line-height: 1;
  letter-spacing: 0.04em;
  user-select: none;
}

.pt-word {
  display: inline-flex;
  align-items: center;
  gap: clamp(2px, 0.35vw, 5px);
}

.pt-ch {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.pt-crystal {
  background: linear-gradient(
    132deg,
    #ffffff 0%,
    #a8efff 18%,
    #3d4963 36%,
    #f6faff 50%,
    #d4b3ff 64%,
    #ff9bd8 78%,
    #eef6ff 92%,
    #8ee9ff 100%
  );
  background-size: 200% 200%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  filter: drop-shadow(-1.5px 0 4px rgba(105, 232, 255, 0.55))
          drop-shadow(1.5px 0 4px rgba(255, 118, 204, 0.5))
          drop-shadow(0 4px 14px rgba(0, 0, 0, 0.85));
  animation: pt-prism-gleam 7s ease-in-out infinite;
}

.pt-tape {
  background: linear-gradient(165deg, #4b5263 0%, #191d27 42%, #313746 60%, #0e1118 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  -webkit-text-stroke: 1px rgba(178, 194, 224, 0.32);
  filter: drop-shadow(0 4px 10px rgba(0, 0, 0, 0.9));
}

.pt-svg-glyph {
  height: 0.96em;
  width: auto;
  display: block;
  overflow: visible;
}

.pt-diamond-a {
  filter: drop-shadow(0 0 10px rgba(120, 234, 255, 0.65))
          drop-shadow(0 0 18px rgba(255, 122, 202, 0.38));
}

.pt-ribbon-p {
  filter: drop-shadow(0 4px 10px rgba(0, 0, 0, 0.9));
}

@keyframes pt-prism-gleam {
  0%, 100% { background-position: 0% 50%; }
  50%      { background-position: 100% 50%; }
}

.menu-prism-sub {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-mono);
  font-size: clamp(0.62rem, 0.82vw, 0.72rem);
  letter-spacing: 0.16em;
  color: rgba(196, 210, 236, 0.72);
  text-transform: uppercase;
}

/* PILA DE BOTONES DE CRISTAL FRAGMENTADO (INFERIOR IZQUIERDA) */
.menu-crystal-stack {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: clamp(8px, 1.35vh, 13px);
  width: clamp(236px, 24vw, 310px);
}

.menu-continue-group {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 5px;
}
.menu-continue-group.hidden {
  display: none !important;
}

.menu-save-meta {
  margin: 0 0 2px 12px;
  padding: 2px 9px;
  border-radius: 6px;
  background: rgba(8, 12, 22, 0.74);
  border: 1px solid rgba(112, 232, 255, 0.28);
  font-family: var(--font-mono);
  font-size: 0.6rem;
  letter-spacing: 0.05em;
  color: rgba(194, 214, 244, 0.82);
  max-width: 100%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.crystal-btn-wrap {
  position: relative;
  width: 100%;
  filter: drop-shadow(0 0 8px rgba(155, 220, 255, 0.2))
          drop-shadow(0 6px 14px rgba(0, 0, 0, 0.72));
  transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), filter 0.22s ease;
}

.crystal-btn-wrap.shard-1 { transform: rotate(-0.85deg); width: 96%; }
.crystal-btn-wrap.shard-2 { transform: rotate(0.65deg);  width: 100%; }
.crystal-btn-wrap.shard-3 { transform: rotate(-0.45deg); width: 88%; margin-left: 6px; }
.crystal-btn-wrap.shard-4 { transform: rotate(0.75deg);  width: 93%; margin-left: 2px; }
.crystal-btn-wrap.shard-5 { transform: rotate(-0.55deg); width: 82%; margin-left: 10px; }

.crystal-btn-wrap:hover {
  transform: translateX(8px) rotate(0deg) scale(1.03);
  filter: drop-shadow(-3px 0 12px rgba(98, 232, 255, 0.72))
          drop-shadow(3px 0 12px rgba(255, 118, 202, 0.68))
          drop-shadow(0 8px 18px rgba(0, 0, 0, 0.8));
}

.crystal-btn-wrap:active {
  transform: translateX(4px) scale(0.99);
}

/* Destello especular en la esquina del cristal */
.crystal-btn-wrap::after {
  content: "";
  position: absolute;
  top: 2px;
  right: 8px;
  width: 18px;
  height: 18px;
  pointer-events: none;
  opacity: 0.75;
  background: radial-gradient(circle, #ffffff 0%, rgba(160, 236, 255, 0.65) 28%, transparent 72%);
  clip-path: polygon(50% 0%, 58% 42%, 100% 50%, 58% 58%, 50% 100%, 42% 58%, 0% 50%, 42% 42%);
  transition: transform 0.25s ease, opacity 0.25s ease;
}
.crystal-btn-wrap:hover::after {
  opacity: 1;
  transform: scale(1.35) rotate(22deg);
}

.crystal-btn {
  position: relative;
  appearance: none;
  width: 100%;
  height: clamp(38px, 5.2vh, 46px);
  padding: 0 22px;
  border: none;
  outline: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(
    118deg,
    rgba(255, 255, 255, 0.16) 0%,
    rgba(28, 36, 54, 0.42) 24%,
    rgba(10, 14, 22, 0.62) 54%,
    rgba(56, 68, 96, 0.34) 82%,
    rgba(255, 255, 255, 0.22) 100%
  );
  backdrop-filter: blur(10px);
  color: #f3f7ff;
  font-family: var(--font-display);
  font-size: clamp(0.76rem, 1.02vw, 0.92rem);
  font-weight: 700;
  letter-spacing: 0.13em;
  text-transform: uppercase;
  overflow: hidden;
  transition: background 0.22s ease, color 0.2s ease;
}

.crystal-btn::before {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(
    105deg,
    transparent 20%,
    rgba(112, 232, 255, 0.24) 44%,
    rgba(255, 255, 255, 0.44) 50%,
    rgba(255, 120, 200, 0.22) 56%,
    transparent 78%
  );
  transform: translateX(-115%);
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
  pointer-events: none;
}
.crystal-btn-wrap:hover .crystal-btn::before {
  transform: translateX(115%);
}

.crystal-btn-wrap:hover .crystal-btn {
  background: linear-gradient(
    118deg,
    rgba(130, 236, 255, 0.24) 0%,
    rgba(28, 38, 60, 0.54) 30%,
    rgba(16, 20, 34, 0.72) 60%,
    rgba(255, 132, 210, 0.26) 100%
  );
  color: #ffffff;
}

.crystal-btn-label {
  position: relative;
  z-index: 2;
  text-shadow: 0 1px 8px rgba(0, 0, 0, 0.9), 0 0 14px rgba(155, 224, 255, 0.28);
}

.shard-frame-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  pointer-events: none;
}

.shard-1 .crystal-btn { clip-path: polygon(7% 14%, 22% 4%, 84% 7%, 100% 52%, 90% 90%, 16% 96%, 0% 72%); }
.shard-2 .crystal-btn { clip-path: polygon(12% 8%, 94% 2%, 100% 24%, 87% 95%, 18% 92%, 0% 80%); }
.shard-3 .crystal-btn { clip-path: polygon(4% 38%, 22% 5%, 83% 10%, 98% 68%, 85% 94%, 18% 97%, 1% 62%); }
.shard-4 .crystal-btn { clip-path: polygon(10% 18%, 88% 4%, 100% 42%, 86% 92%, 14% 96%, 0% 60%); }
.shard-5 .crystal-btn { clip-path: polygon(14% 10%, 78% 4%, 99% 46%, 84% 95%, 24% 93%, 2% 56%); }

@media (max-width: 760px) {
  .scene-menu {
    align-items: center !important;
    padding: 20px !important;
  }
  .menu-prism-stage,
  .menu-brand-header,
  .menu-crystal-stack {
    align-items: center;
  }
  .menu-crystal-stack {
    width: min(290px, 86vw);
  }
}
```

### `css/prism-cards.css` (181 líneas | 14.2 KB)

```css
.ui-svg { width: 15px; height: 15px; flex-shrink: 0; display: inline-block; vertical-align: middle; }
.ui-svg-xs { width: 12px; height: 12px; }
.ui-svg-lg { width: 26px; height: 26px; }
.btn-icon-flex { display: inline-flex; align-items: center; gap: 6px; }

.tape-card {
  position: relative; flex: 1; display: flex; flex-direction: column; overflow: visible; padding: 0;
  border-radius: 11px; background: var(--bg-card); box-shadow: var(--shadow-card); cursor: grab; isolation: isolate;
  border: 2px solid var(--rarity-border, rgba(186,198,226,0.35));
  transition: transform 0.16s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}
.tape-card:active { cursor: grabbing; }
.tape-card:hover { transform: translateY(-3px); box-shadow: 0 0 20px var(--rarity-glow, rgba(112,232,255,0.45)), 0 10px 26px rgba(0,0,0,0.55); }
.tape-card.merged-anim { animation: merge-flash 0.6s ease; }
.tape-card.is-dragging { opacity: 0.45; transform: scale(0.96); }

/* 4 RAREZAS: 1* Verde, 2* Azul, 3* Morada, 4* Amarilla */
.tape-card.rarity-1 { --rarity-color: #4ade80; --rarity-border: rgba(74,222,128,0.72); --rarity-glow: rgba(74,222,128,0.34); box-shadow: 0 0 12px rgba(74,222,128,0.16), var(--shadow-card); }
.tape-card.rarity-2 { --rarity-color: #38bdf8; --rarity-border: rgba(56,189,248,0.82); --rarity-glow: rgba(56,189,248,0.42); box-shadow: 0 0 15px rgba(56,189,248,0.22), var(--shadow-card); }
.tape-card.rarity-3 { --rarity-color: #c084fc; --rarity-border: rgba(192,132,252,0.88); --rarity-glow: rgba(192,132,252,0.52); box-shadow: 0 0 18px rgba(192,132,252,0.3), var(--shadow-card); }
.tape-card.rarity-4 { --rarity-color: #facc15; --rarity-border: rgba(250,204,21,0.95); --rarity-glow: rgba(250,204,21,0.62); box-shadow: 0 0 22px rgba(250,204,21,0.38), -3px 0 16px rgba(112,232,255,0.32), 3px 0 16px rgba(255,120,200,0.32), var(--shadow-card); }

.tape-card.rank-3::before, .tape-card.rank-4::before {
  content: ""; position: absolute; inset: -3px; border-radius: inherit; padding: 2px;
  background: var(--prism-gradient);
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor; mask-composite: exclude;
  pointer-events: none; animation: prism-spin 4.5s linear infinite; opacity: 0.85;
}
.tape-card.rank-4::before { inset: -3.5px; padding: 3px; animation-duration: 2.2s; opacity: 1; }

.rarity-stars-wrap { display: inline-flex; align-items: center; gap: 2px; color: var(--rarity-color, #4ade80); filter: drop-shadow(0 0 5px var(--rarity-glow, rgba(74,222,128,0.4))); }
.rarity-star-svg { width: 11px; height: 11px; }

.card-set-badge {
  display: inline-flex; align-items: center; gap: 3px;
  font-family: var(--font-mono); font-size: 0.56rem; font-weight: 800;
  padding: 1px 5px; border-radius: 5px; background: rgba(10,14,24,0.78);
  border: 1px solid var(--set-c1, #70e8ff); color: var(--set-c1, #70e8ff);
}
.card-set-badge .ui-svg { width: 11px; height: 11px; }

@keyframes merge-target-pulse {
  0%, 100% { box-shadow: 0 0 0 2px #facc15, 0 0 20px rgba(250,204,21,0.7); }
  50%      { box-shadow: 0 0 0 3px #70e8ff, 0 0 30px rgba(112,232,255,0.85); }
}
.slot.drop-merge-ready { border-style: solid !important; border-color: #facc15 !important; background: rgba(250,204,21,0.14) !important; animation: merge-target-pulse 1.1s ease-in-out infinite; }
.slot.drop-merge-ready::after {
  content: attr(data-merge-label); position: absolute; top: -11px; left: 50%; transform: translateX(-50%);
  padding: 2px 8px; border-radius: 999px; background: linear-gradient(90deg, #facc15, #70e8ff); color: #090d16;
  font-family: var(--font-mono); font-size: 0.6rem; font-weight: 800; letter-spacing: 0.05em; white-space: nowrap; z-index: 12; pointer-events: none; box-shadow: 0 4px 12px rgba(0,0,0,0.6);
}

.card-base-png { position: absolute; inset: 0; z-index: 0; border-radius: inherit; overflow: hidden; background-size: cover; background-position: center; opacity: 0.94; pointer-events: none; }
.set-general .card-base-png { background-image: url("../assets/cards/base_general_dark.png"); }
.set-relay   .card-base-png { background-image: url("../assets/cards/base_relay_dark.png"); }
.set-gain    .card-base-png { background-image: url("../assets/cards/base_gain_dark.png"); }
.set-loop    .card-base-png { background-image: url("../assets/cards/base_loop_dark.png"); }
.set-sync    .card-base-png { background-image: url("../assets/cards/base_sync_dark.png"); }
.set-scrap   .card-base-png { background-image: url("../assets/cards/base_scrap_dark.png"); }
.set-dub     .card-base-png { background-image: url("../assets/cards/base_dub_dark.png"); }

.card-fx-layer { position: absolute; inset: 0; z-index: 1; border-radius: inherit; overflow: hidden; pointer-events: none; }
.card-content { position: relative; z-index: 2; flex: 1; display: flex; flex-direction: column; justify-content: space-between; gap: 5px; padding: 8px 9px; }

.card-icon-stage { position: relative; display: flex; align-items: center; justify-content: center; padding: 4px 0 2px; }
.mode-deck .card-icon-stage { flex: 1; padding: 10px 0; }
.mode-bench .card-icon-stage, .mode-combat .card-icon-stage { flex: 1; padding: 3px 0; }

.card-icon-svg { width: 58px; height: 58px; transition: transform 0.22s ease; }
.mode-deck .card-icon-svg { width: 76px; height: 76px; }
.mode-bench .card-icon-svg { width: 48px; height: 48px; }
.mode-combat .card-icon-svg { width: 56px; height: 56px; }
.mode-shop .card-icon-svg, .mode-catalog .card-icon-svg { width: 52px; height: 52px; }
.tape-card:hover .card-icon-svg { transform: scale(1.07); }

.card-icon-svg .svg-frame { stroke: var(--set-c1, #70e8ff); stroke-width: 2; fill: rgba(255,255,255,0.05); }
.card-icon-svg .svg-sub { stroke: var(--text-muted); stroke-width: 1.5; opacity: 0.75; }
.card-icon-svg .svg-core { stroke: #f5f8ff; stroke-width: 2.3; fill: var(--set-c1-soft, rgba(112,232,255,0.16)); }
.card-icon-svg .svg-accent { stroke: var(--set-c2, #ff78c8); stroke-width: 2.2; }
.card-icon-svg .svg-dot { fill: var(--set-c2, #ff78c8); stroke: none; }

@keyframes prism-text-shift { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
.kw-prism {
  font-family: var(--font-mono); font-weight: 800; font-size: 0.94em; padding: 0 3px; border-radius: 4px;
  background-image: linear-gradient(90deg, #70e8ff 0%, #c09cff 26%, #ff86d0 52%, #ffe082 76%, #70e8ff 100%);
  background-size: 220% 100%; -webkit-background-clip: text; background-clip: text; color: transparent;
  animation: prism-text-shift 5s ease infinite; border-bottom: 1px solid rgba(180,225,255,0.38);
}
.kw-loop { border-bottom-color: rgba(176,136,255,0.85); }
.kw-sync { border-bottom-color: rgba(255,140,185,0.85); }
.kw-gain { border-bottom-color: rgba(82,238,210,0.85); }
.kw-scrap { border-bottom-color: rgba(255,158,104,0.85); }
.kw-dub { border-bottom-color: rgba(255,216,104,0.85); }

.set-general, .set-badge-general { --set-c1: #93b4ff; --set-c2: #c5b3ff; --set-c1-soft: rgba(147,180,255,0.18); }
.set-relay, .set-badge-relay     { --set-c1: #5be2ff; --set-c2: #ff7cc8; --set-c1-soft: rgba(91,226,255,0.2); }
.set-relay .card-fx-layer { background: linear-gradient(125deg, transparent 35%, rgba(112,232,255,0.18) 49%, rgba(255,128,210,0.14) 53%, transparent 65%); }
.set-gain, .set-badge-gain       { --set-c1: #45ebd0; --set-c2: #6eb2ff; --set-c1-soft: rgba(69,235,208,0.2); }
.set-gain .card-fx-layer { background: repeating-linear-gradient(90deg, transparent 0 18px, rgba(64,226,196,0.09) 18px 20px); }
.set-loop, .set-badge-loop       { --set-c1: #a77dff; --set-c2: #4ceeff; --set-c1-soft: rgba(167,125,255,0.24); }
.set-loop .card-fx-layer { box-shadow: inset 0 0 22px rgba(154,104,255,0.28), inset 0 0 6px rgba(72,232,255,0.32); }
.set-sync, .set-badge-sync       { --set-c1: #ff9c52; --set-c2: #ff62b0; --set-c1-soft: rgba(255,156,82,0.22); }
.set-sync .card-fx-layer::before, .set-sync .card-fx-layer::after { content: ""; position: absolute; top: 44%; width: 6px; height: 28px; border-radius: 3px; background: linear-gradient(180deg, #ffb45c, #ff5eb4); box-shadow: 0 0 10px rgba(255,128,175,0.75); }
.set-sync .card-fx-layer::before { left: 0; }
.set-sync .card-fx-layer::after { right: 0; }
.set-scrap, .set-badge-scrap     { --set-c1: #ff8e52; --set-c2: #4be2f2; --set-c1-soft: rgba(255,142,82,0.2); }
.set-scrap .card-fx-layer { background: repeating-linear-gradient(-45deg, transparent 0 10px, rgba(255,152,92,0.1) 10px 13px); }
.set-dub, .set-badge-dub         { --set-c1: #ffd269; --set-c2: #c484ff; --set-c1-soft: rgba(255,210,105,0.22); }
.set-dub .card-fx-layer { border: 2px solid rgba(255,210,105,0.34); inset: 4px; border-radius: 8px; }

@keyframes fx-relay-fire { 0% { transform: translateY(-16px) scale(1.06); } 35% { transform: translate(6px,-20px) scale(1.1); filter: brightness(1.42) drop-shadow(-4px 0 12px #6ce5ff) drop-shadow(4px 0 12px #ff78c8); } 100% { transform: translateY(-16px) scale(1.06); } }
@keyframes fx-gain-fire { 0% { transform: translateY(-16px) scale(1.06); } 30% { transform: translateY(-22px) scale(1.1,1.13); box-shadow: 0 0 28px rgba(56,232,198,0.9), inset 0 0 20px rgba(255,255,255,0.7); } 100% { transform: translateY(-16px) scale(1.06); } }
@keyframes fx-loop-fire { 0% { transform: translateY(-16px) scale(1.06); } 25% { transform: translateY(-20px) scale(1.12) rotate(-1.5deg); box-shadow: 0 0 34px rgba(152,96,255,0.95), 0 0 16px rgba(80,238,255,0.9); filter: brightness(1.45); } 55% { transform: translateY(-18px) scale(1.08) rotate(1.5deg); } 100% { transform: translateY(-16px) scale(1.06) rotate(0); } }
@keyframes fx-sync-fire { 0% { transform: translateY(-16px) scale(1.06); } 30% { transform: translate(5px,-18px) scale(1.09); box-shadow: 12px 0 28px rgba(255,110,190,0.95), -8px 0 22px rgba(255,178,92,0.85); } 100% { transform: translateY(-16px) scale(1.06); } }
@keyframes fx-scrap-fire { 0% { transform: translateY(-16px) skewX(0); } 25% { transform: translateY(-18px) skewX(-5deg) scale(1.08); filter: contrast(1.3) drop-shadow(-3px 0 8px #ff965a) drop-shadow(3px 0 8px #4ce4f2); } 60% { transform: translateY(-16px) skewX(3deg); } 100% { transform: translateY(-16px) skewX(0); } }
@keyframes fx-dub-fire { 0% { transform: translateY(-16px) scale(1.06); } 35% { transform: translateY(-20px) scale(1.1); box-shadow: 0 0 0 6px rgba(255,214,118,0.55), 0 0 0 13px rgba(196,128,255,0.35); } 100% { transform: translateY(-16px) scale(1.06); } }

.tape-card.fx-relay { animation: fx-relay-fire 0.36s ease; }
.tape-card.fx-gain { animation: fx-gain-fire 0.34s ease; }
.tape-card.fx-loop { animation: fx-loop-fire 0.38s ease; }
.tape-card.fx-sync { animation: fx-sync-fire 0.34s ease; }
.tape-card.fx-scrap { animation: fx-scrap-fire 0.32s ease; }
.tape-card.fx-dub { animation: fx-dub-fire 0.4s ease; }
.tape-card.fx-general { animation: flare-pulse 0.34s ease; }

@keyframes sync-link-beam { 0% { box-shadow: inset 0 0 0 2px rgba(255,178,96,0.9), 8px 0 24px rgba(255,110,194,0.85); } 100% { box-shadow: none; } }
.rail-slot.slot-sync-pulse { animation: sync-link-beam 0.45s ease-out; }

.floating-pop.pop-loop { border-color: #b492ff; }
.floating-pop.pop-sync { border-color: #ff9c66; }
.floating-pop.pop-gain { border-color: #5eead4; }
.floating-pop.pop-scrap { border-color: #fb923c; }
.floating-pop.pop-dub { border-color: #fcd34d; }

/* TOOLTIP FLOTANTE INTELIGENTE SOBRE LA CARTA */
.card-tooltip {
  position: fixed; z-index: 90; width: 315px; max-width: calc(100vw - 24px);
  padding: 12px 13px 11px; border-radius: 14px;
  background: rgba(12, 16, 26, 0.96); backdrop-filter: blur(20px);
  box-shadow: 0 20px 44px rgba(0,0,0,0.72); pointer-events: none;
  opacity: 0; transform: translateY(6px) scale(0.97);
  transition: opacity 0.14s ease, transform 0.14s ease;
  display: flex; flex-direction: column; gap: 8px; overflow: hidden;
}
.card-tooltip.visible { opacity: 1; transform: translateY(0) scale(1); }

.tt-bar { position: absolute; top: 0; left: 0; right: 0; height: 3px; }
.tt-rarity-1 { background: linear-gradient(90deg, #22c55e, #86efac); }
.tt-rarity-2 { background: linear-gradient(90deg, #0284c7, #7dd3fc); }
.tt-rarity-3 { background: linear-gradient(90deg, #9333ea, #e879f9); }
.tt-rarity-4 { background: linear-gradient(90deg, #facc15, #70e8ff, #ff78c8, #facc15); }

.tt-head { display: flex; align-items: center; gap: 10px; }
.tt-icon { width: 44px; height: 44px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; border-radius: 10px; background: rgba(255,255,255,0.05); border: 1px solid var(--border-silver); }
.tt-icon .card-icon-svg { width: 38px; height: 38px; }
.tt-titles { flex: 1; display: flex; flex-direction: column; gap: 4px; }
.tt-name-row { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
.tt-name { font-size: 0.92rem; color: #ffffff; }
.tt-meta-row { display: flex; flex-wrap: wrap; align-items: center; gap: 5px; }

.tt-rarity-tag { display: inline-flex; align-items: center; gap: 3px; font-family: var(--font-mono); font-size: 0.6rem; font-weight: 700; padding: 1px 6px; border-radius: 5px; background: rgba(255,255,255,0.06); }
.tt-r-1 { color: #4ade80; border: 1px solid rgba(74,222,128,0.45); }
.tt-r-2 { color: #38bdf8; border: 1px solid rgba(56,189,248,0.45); }
.tt-r-3 { color: #c084fc; border: 1px solid rgba(192,132,252,0.5); }
.tt-r-4 { color: #facc15; border: 1px solid rgba(250,204,21,0.55); }

.tt-desc { font-size: 0.78rem; line-height: 1.44; color: var(--text-secondary); }
.tt-mk-row { display: flex; flex-wrap: wrap; gap: 5px; }
.tt-mk-pill { font-family: var(--font-mono); font-size: 0.62rem; padding: 2px 6px; border-radius: 5px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.12); color: var(--text-muted); }
.tt-mk-pill.active { color: #ffffff; border-color: #70e8ff; background: rgba(112,232,255,0.16); font-weight: 700; }
.tt-hint { font-family: var(--font-mono); font-size: 0.61rem; color: var(--text-muted); border-top: 1px solid rgba(255,255,255,0.1); padding-top: 6px; }

.bench-grid .slot { min-height: 152px; }
.card-header-block { text-align: center; }
.mode-shop .card-header-block, .mode-catalog .card-header-block { text-align: left; }
.mode-deck .card-meta-row, .mode-bench .card-meta-row, .mode-combat .card-meta-row { justify-content: center; }

.reward-card.rw-r2 { border-color: rgba(56,189,248,0.68); }
.reward-card.rw-r3 { border-color: rgba(192,132,252,0.78); }
.reward-card.rw-r4 { border-color: rgba(250,204,21,0.88); box-shadow: 0 0 18px rgba(250,204,21,0.22); }
```

### `css/qol-polish.css` (74 líneas | 4.5 KB)

```css
.rarity-inline {
  display: inline-flex; align-items: center; gap: 1.5px;
  font-family: var(--font-mono); font-weight: 800; vertical-align: baseline; line-height: 1; padding: 0 2px;
}
.inline-star-svg { width: 0.94em; height: 0.94em; display: inline-block; transform: translateY(0.08em); flex-shrink: 0; }
.rarity-inline.ri-1 { color: #4ade80; text-shadow: 0 0 8px rgba(74,222,128,0.55); }
.rarity-inline.ri-2 { color: #38bdf8; text-shadow: 0 0 8px rgba(56,189,248,0.62); }
.rarity-inline.ri-3 { color: #c084fc; text-shadow: 0 0 9px rgba(192,132,252,0.7); }
.rarity-inline.ri-4 { color: #facc15; text-shadow: 0 0 10px rgba(250,204,21,0.8); }

@keyframes hover-merge-glow {
  0%, 100% { box-shadow: 0 0 0 2px #facc15, 0 0 18px rgba(250,204,21,0.75), 0 0 28px rgba(91,226,255,0.35); }
  50%      { box-shadow: 0 0 0 3px #5be2ff, 0 0 26px rgba(91,226,255,0.9), 0 0 34px rgba(250,204,21,0.55); }
}

.slot.hover-merge-match,
.shop-slot.hover-merge-match .tape-card {
  border-style: solid !important; border-color: #facc15 !important;
  animation: hover-merge-glow 1.15s ease-in-out infinite; z-index: 8;
}
.slot.hover-merge-origin,
.shop-slot.hover-merge-origin .tape-card {
  box-shadow: 0 0 0 2px #5be2ff, 0 0 22px rgba(91,226,255,0.72);
}
.slot.hover-merge-match::after,
.shop-slot.hover-merge-match::after,
.shop-slot.hover-merge-origin::after {
  content: attr(data-hover-merge); position: absolute; top: -10px; left: 50%; transform: translateX(-50%);
  padding: 2px 7px; border-radius: 999px; background: linear-gradient(90deg, #facc15, #5be2ff); color: #070b14;
  font-family: var(--font-mono); font-size: 0.56rem; font-weight: 800; letter-spacing: 0.05em;
  white-space: nowrap; z-index: 16; pointer-events: none; box-shadow: 0 4px 12px rgba(0,0,0,0.65);
}

.results-window { gap: 11px; padding: 16px 20px; }
.res-breakdown-panel {
  padding: 9px 12px; border-radius: 14px; background: rgba(10,14,24,0.8);
  border: 1px solid var(--border-silver); display: flex; flex-direction: column; gap: 6px;
}
.res-breakdown-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.res-breakdown-table { width: 100%; border-collapse: collapse; font-family: var(--font-mono); font-size: 0.7rem; }
.res-breakdown-table th {
  text-align: left; font-size: 0.57rem; letter-spacing: 0.08em; text-transform: uppercase;
  color: var(--text-muted); padding: 3px 6px 5px; border-bottom: 1px solid rgba(186,198,226,0.16);
}
.res-breakdown-table th.num, .res-breakdown-table td.num { text-align: right; }
.res-breakdown-table td { padding: 4px 6px; border-bottom: 1px solid rgba(186,198,226,0.09); vertical-align: middle; color: var(--text-secondary); }
.res-breakdown-table tr:last-child td { border-bottom: none; }
.res-breakdown-table tr.rb-mvp { background: linear-gradient(90deg, rgba(250,204,21,0.12), rgba(91,226,255,0.06), transparent); }

.rb-card-cell { display: flex; align-items: center; gap: 7px; }
.rb-mini-icon {
  width: 24px; height: 24px; border-radius: 6px; background: rgba(255,255,255,0.05);
  border: 1px solid rgba(186,198,226,0.25); display: flex; align-items: center; justify-content: center; flex-shrink: 0;
}
.rb-mini-icon .card-icon-svg { width: 20px; height: 20px; }
.rb-card-name { font-family: var(--font-display); font-weight: 700; font-size: 0.78rem; color: #ffffff; }
.rb-mvp-badge {
  font-family: var(--font-mono); font-size: 0.54rem; font-weight: 800; padding: 1px 5px;
  border-radius: 5px; background: linear-gradient(90deg, #facc15, #ff9c52); color: #0b0e18; letter-spacing: 0.06em;
}
.rb-mult-pill { font-family: 'Orbitron', var(--font-mono); font-size: 0.7rem; font-weight: 800; color: #facc15; }
.rb-mult-pill.is-filter { color: #c4b5fd; font-family: var(--font-mono); }

.rb-dmg-cell { display: flex; align-items: center; justify-content: flex-end; gap: 8px; }
.rb-bar-track { width: 96px; height: 6px; border-radius: 999px; background: rgba(255,255,255,0.08); overflow: hidden; flex-shrink: 0; }
.rb-bar-fill { height: 100%; border-radius: 999px; background: linear-gradient(90deg, #5be2ff, #c084fc, #ff7cc8); }
.rb-dmg-val { font-family: 'Orbitron', var(--font-mono); font-size: 0.74rem; font-weight: 800; color: #ffffff; min-width: 66px; text-align: right; }
.rb-pct { font-size: 0.62rem; color: var(--text-muted); min-width: 34px; text-align: right; }

.settings-group-title {
  font-family: var(--font-mono); font-size: 0.62rem; font-weight: 800; letter-spacing: 0.12em;
  text-transform: uppercase; color: var(--text-muted); padding: 6px 2px 2px;
  border-bottom: 1px solid rgba(186,198,226,0.16);
}
```

### `css/sidebar-hud-v9.css` (533 líneas | 11.9 KB)

```css
/* =========================================================
   PANEL LATERAL DERECHO UNIFICADO (MAS GRANDE Y LEGIBLE)
   ========================================================= */
.workspace-split {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr) clamp(268px, 21.5vw, 320px);
  gap: 10px;
  overflow: hidden;
}

.game-sidebar {
  min-height: 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: clamp(7px, 1.1vh, 11px);
  padding: clamp(10px, 1.3vh, 14px);
  border-radius: 15px;
  background: rgba(11, 15, 25, 0.9);
  backdrop-filter: blur(18px);
  box-shadow: var(--shadow-soft);
  overflow: hidden;
}

/* ENCABEZADO DE ESCENA */
.sidebar-head-row {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 3px;
  padding-bottom: 7px;
  border-bottom: 1px solid rgba(186, 198, 226, 0.18);
  flex-shrink: 0;
}

.sidebar-title-block {
  width: 100%;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.sidebar-scene-title {
  margin: 0;
  font-family: 'Orbitron', var(--font-display);
  font-size: clamp(1.06rem, 1.35vw, 1.28rem);
  font-weight: 900;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  background: linear-gradient(90deg, #ffffff 0%, #8eeeff 62%, #e4b8ff 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.sidebar-scene-sub {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  line-height: 1.25;
  letter-spacing: 0.06em;
  color: var(--text-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* BOTON PRINCIPAL ARRIBA (INICIAR BATALLA / IR A PLANEAMIENTO) */
.sidebar-cta-wrap {
  flex-shrink: 0;
}

.sidebar-cta-btn {
  width: 100%;
  min-height: clamp(48px, 6.4vh, 62px);
  justify-content: center;
  gap: 10px;
  padding: 12px 16px !important;
  border-radius: 12px;
  font-family: 'Orbitron', var(--font-display);
  font-size: clamp(0.88rem, 1.05vw, 1.02rem) !important;
  font-weight: 900 !important;
  letter-spacing: 0.1em;
}

.sidebar-cta-btn .ui-svg {
  width: 20px;
  height: 20px;
}

/* VIDAS */
.sidebar-hearts-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: clamp(7px, 1vh, 10px) 12px;
  border-radius: 10px;
  background: rgba(18, 23, 36, 0.88);
  border: 1px solid rgba(255, 107, 158, 0.34);
  flex-shrink: 0;
}

.sidebar-hearts-bar .metric-label {
  font-size: 0.7rem;
  font-weight: 800;
  color: var(--text-secondary);
}

.sidebar-hearts-bar .hearts-row {
  padding: 0;
  gap: 6px;
  background: transparent;
  border: none;
}

.sidebar-hearts-bar .heart-svg {
  width: 21px;
  height: 21px;
}

/* STATS EN UNA SOLA COLUMNA (PISTA, CUOTA, CREDITOS, REROLLS SEPARADOS Y GRANDES) */
.sidebar-stats-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: clamp(5px, 0.8vh, 8px);
  flex-shrink: 0;
}

.sidebar-stats-grid .metric-chip {
  min-width: 0;
  width: 100%;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: clamp(7px, 1.05vh, 11px) 13px;
  border-radius: 10px;
  background: rgba(20, 26, 40, 0.9);
  border: 1px solid rgba(186, 198, 226, 0.26);
}

.sidebar-stats-grid .metric-label {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--text-secondary);
}

.sidebar-stats-grid .metric-value {
  font-family: 'Orbitron', var(--font-mono);
  font-size: clamp(0.96rem, 1.15vw, 1.16rem);
  font-weight: 800;
  color: #ffffff;
  white-space: nowrap;
}

.sidebar-stats-grid .metric-chip.chip-round {
  border-color: rgba(186, 198, 226, 0.38);
}

.sidebar-stats-grid .metric-chip.chip-quota {
  border-color: rgba(250, 204, 21, 0.56);
  background: linear-gradient(90deg, rgba(20, 26, 40, 0.92), rgba(250, 204, 21, 0.1));
}
.sidebar-stats-grid .metric-chip.chip-quota .metric-value {
  color: #fde047;
  text-shadow: 0 0 10px rgba(250, 204, 21, 0.35);
}

.sidebar-stats-grid .metric-chip.chip-credits {
  border-color: rgba(91, 226, 255, 0.56);
  background: linear-gradient(90deg, rgba(20, 26, 40, 0.92), rgba(91, 226, 255, 0.1));
}
.sidebar-stats-grid .metric-chip.chip-credits .metric-value {
  color: #8eeeff;
  text-shadow: 0 0 10px rgba(91, 226, 255, 0.35);
}

.sidebar-stats-grid .metric-chip.chip-rerolls {
  border-color: rgba(192, 132, 252, 0.48);
  background: linear-gradient(90deg, rgba(20, 26, 40, 0.92), rgba(192, 132, 252, 0.09));
}
.sidebar-stats-grid .metric-chip.chip-rerolls .metric-value {
  color: #e4c2ff;
}

.sidebar-stats-grid .metric-chip.chip-shop .metric-value {
  font-family: var(--font-mono);
  font-size: 0.92rem;
  color: #e2ecf9;
}

/* TARJETA DE ENEMIGO / JEFE */
.game-sidebar .boss-banner,
.game-sidebar .arena-enemy-hud {
  position: static !important;
  top: auto !important;
  left: auto !important;
  transform: none !important;
  width: 100%;
  flex-direction: column;
  align-items: stretch;
  justify-content: flex-start;
  text-align: left;
  gap: 7px;
  padding: clamp(9px, 1.2vh, 12px) 12px;
  border-radius: 11px;
  background: rgba(16, 21, 34, 0.9);
  border: 1px solid rgba(186, 198, 226, 0.3);
  flex-shrink: 0;
}

.game-sidebar .boss-banner.is-boss,
.game-sidebar .arena-enemy-hud.is-boss {
  background: linear-gradient(145deg, rgba(52, 18, 48, 0.92) 0%, rgba(16, 21, 36, 0.95) 62%, rgba(18, 38, 54, 0.92) 100%);
  border-color: rgba(255, 112, 194, 0.8);
  box-shadow: 0 0 20px rgba(255, 112, 194, 0.24);
}

.sb-enemy-top {
  display: flex;
  align-items: center;
  gap: 9px;
}

.sb-enemy-top .boss-crystal-pill {
  width: 34px;
  height: 34px;
  border-radius: 9px;
}
.sb-enemy-top .boss-crystal-pill .ui-svg {
  width: 18px;
  height: 18px;
}

.sb-enemy-head-meta {
  min-width: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.sb-enemy-badge-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 5px;
  flex-wrap: wrap;
}

.game-sidebar .boss-badge {
  font-size: 0.6rem;
  padding: 2px 6px;
}

.game-sidebar .boss-name,
.game-sidebar .arena-enemy-name {
  font-size: 0.9rem;
  font-weight: 800;
  line-height: 1.18;
  letter-spacing: 0.05em;
  color: #ffffff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.game-sidebar .boss-rule,
.game-sidebar .arena-enemy-rule {
  font-size: 0.74rem;
  line-height: 1.38;
  color: var(--text-secondary);
  margin: 0;
}

.sb-enemy-quota-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 6px;
  border-top: 1px solid rgba(186, 198, 226, 0.16);
  font-family: var(--font-mono);
  font-size: 0.66rem;
  color: var(--text-secondary);
}
.sb-enemy-quota-row strong {
  font-family: 'Orbitron', var(--font-mono);
  color: #fde047;
  font-size: 0.8rem;
}

/* ARQUETIPOS ACTIVOS (MAS GRANDES Y LEGIBLES) */
.sidebar-traits-box {
  flex: 1 1 0;
  min-height: 64px;
  display: flex;
  flex-direction: column;
  gap: 7px;
  overflow-y: auto;
  scrollbar-width: thin;
  padding-right: 2px;
}

.sidebar-traits-box .trait-sidebar-title {
  position: sticky;
  top: 0;
  z-index: 2;
  background: rgba(11, 15, 25, 0.96);
  font-size: 0.66rem;
  letter-spacing: 0.1em;
  padding: 3px 4px 5px;
}

.sidebar-traits-box .trait-pill {
  padding: 9px 10px;
  gap: 10px;
  border-radius: 11px;
}

.sidebar-traits-box .trait-pill:hover {
  transform: translateX(-3px);
}

.sidebar-traits-box .trait-hex {
  width: 34px;
  height: 34px;
  border-radius: 9px;
}
.sidebar-traits-box .trait-hex .ui-svg {
  width: 20px;
  height: 20px;
}

.sidebar-traits-box .trait-name {
  font-size: 0.84rem;
}

.sidebar-traits-box .trait-count {
  font-size: 0.74rem;
  padding: 2px 7px;
}

.sidebar-traits-box .trait-sub {
  font-size: 0.68rem;
  color: var(--text-secondary);
}

/* BOTON MENU HASTA ABAJO */
.sidebar-footer-action {
  flex-shrink: 0;
  padding-top: 7px;
  border-top: 1px solid rgba(186, 198, 226, 0.16);
}

.sidebar-menu-btn {
  width: 100%;
  min-height: clamp(40px, 5vh, 48px);
  justify-content: center;
  gap: 9px;
  padding: 10px 14px !important;
  font-size: 0.84rem !important;
  font-weight: 700;
  letter-spacing: 0.12em;
  border-radius: 10px;
}

.sidebar-menu-btn .ui-svg {
  width: 18px;
  height: 18px;
}

/* =========================================================
   TIENDA: BOTON REROLL GRANDE A LA IZQUIERDA DE CARTAS Y CABEZALES
   ========================================================= */
.scene-shop .shop-dual-top {
  flex: 1.14;
  min-height: 0;
  display: grid;
  grid-template-columns: clamp(122px, 11vw, 162px) minmax(0, 1.38fr) minmax(285px, 0.92fr);
  gap: 8px;
  align-items: stretch;
}

.shop-reroll-panel {
  padding: 7px !important;
  min-height: 0;
  display: flex;
  flex-direction: column;
}

.shop-reroll-btn {
  flex: 1 1 0;
  width: 100%;
  height: 100%;
  min-height: 0;
  padding: 12px 10px !important;
  border-radius: 12px;
  border: 1.5px solid rgba(112, 232, 255, 0.58);
  background: linear-gradient(155deg, rgba(24, 38, 62, 0.92) 0%, rgba(15, 20, 34, 0.96) 55%, rgba(46, 24, 58, 0.9) 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 9px;
  text-align: center;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.18), 0 0 20px rgba(91, 226, 255, 0.18);
  transition: transform 0.16s ease, box-shadow 0.2s ease, border-color 0.2s ease, filter 0.2s ease;
}

.shop-reroll-btn .ui-svg {
  width: 38px;
  height: 38px;
  color: #70e8ff;
  filter: drop-shadow(0 0 10px rgba(112, 232, 255, 0.7));
  transition: transform 0.38s cubic-bezier(0.22, 1, 0.36, 1);
}

.shop-reroll-btn:hover:not(:disabled) {
  transform: translateY(-2px) scale(1.015);
  border-color: #9beeff;
  box-shadow: -3px 0 20px rgba(91, 226, 255, 0.55), 3px 0 20px rgba(255, 120, 200, 0.5), 0 10px 24px rgba(0, 0, 0, 0.55);
}

.shop-reroll-btn:hover:not(:disabled) .ui-svg {
  transform: rotate(-180deg) scale(1.08);
}

.shop-reroll-btn:active:not(:disabled) {
  transform: scale(0.98);
}

.shop-reroll-btn .rr-title {
  font-family: 'Orbitron', var(--font-display);
  font-size: clamp(0.88rem, 1.08vw, 1.08rem);
  font-weight: 900;
  letter-spacing: 0.12em;
  color: #ffffff;
  text-shadow: 0 0 12px rgba(112, 232, 255, 0.45);
}

.shop-reroll-btn .rr-cost {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 800;
  padding: 3px 10px;
  border-radius: 999px;
  background: rgba(250, 204, 21, 0.16);
  border: 1px solid rgba(250, 204, 21, 0.72);
  color: #fde047;
}

.shop-reroll-btn .rr-cost.rr-free {
  background: rgba(74, 222, 128, 0.18);
  border-color: rgba(74, 222, 128, 0.78);
  color: #86efac;
}

.scene-shop .shop-grid {
  grid-template-columns: repeat(3, minmax(0, 190px));
  gap: 10px;
}

/* =========================================================
   COMBATE / BATALLA: LAYOUT CON PANEL DERECHO
   ========================================================= */
.scene-combat {
  padding: 8px 12px 10px;
  gap: 0;
}

.combat-main-col {
  min-height: 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
  overflow: hidden;
}

.combat-main-col .combat-top-hud {
  max-width: none;
  width: 100%;
  margin: 0;
  grid-template-columns: 1fr auto;
  gap: 14px;
  padding: 8px 14px;
}

.combat-main-col .combat-telemetry-strip {
  max-width: none;
  width: 100%;
  margin: 0;
}

.combat-main-col .combat-arena-stage {
  max-width: none;
  width: 100%;
  margin: 0;
  flex: 1 1 0;
  min-height: 0;
}

.combat-main-col .combat-rail-dock {
  max-width: none;
  width: 100%;
  margin: 0;
}

/* ADAPTACION PARA PANTALLAS DE MENOR ALTURA */
@media (max-height: 820px) {
  .game-sidebar { gap: 6px; padding: 8px 10px; }
  .sidebar-cta-btn { min-height: 44px; padding: 9px 12px !important; }
  .sidebar-stats-grid .metric-chip { padding: 5px 10px; }
  .sidebar-stats-grid .metric-value { font-size: 0.92rem; }
  .game-sidebar .boss-banner,
  .game-sidebar .arena-enemy-hud { padding: 7px 9px; gap: 4px; }
  .sidebar-traits-box .trait-pill { padding: 6px 8px; }
  .sidebar-menu-btn { min-height: 36px; padding: 7px 10px !important; }
}

@media (max-width: 1120px) {
  .workspace-split {
    grid-template-columns: minmax(0, 1fr) 244px;
  }
  .scene-shop .shop-dual-top {
    grid-template-columns: 108px 1fr 245px;
  }
}
```

### `css/tabletop-unified.css` (1219 líneas | 29.0 KB)

```css
/* =========================================================
   P1.1 ESCENA UNIFICADA DE MESA (PLANEAMIENTO + COMBATE)
   Estilo Balatro: 3D Arena arriba -> Deck al centro -> Bench abajo
   ========================================================= */
.scene-tabletop .workspace-main {
  display: flex;
  flex-direction: column;
  gap: 7px;
  min-height: 0;
  overflow: hidden;
}

.tabletop-arena-panel {
  position: relative;
  flex: 0.74;
  min-height: 112px;
  border-radius: 16px;
  background: radial-gradient(ellipse at 50% 82%, rgba(112, 232, 255, 0.09) 0%, rgba(11, 15, 25, 0.72) 68%, rgba(8, 11, 18, 0.86) 100%);
  border: 1px solid rgba(186, 198, 226, 0.24);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: flex 0.44s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease, box-shadow 0.3s ease;
}

.scene-tabletop.is-combat-mode .tabletop-arena-panel {
  flex: 1.95;
  border-color: rgba(112, 232, 255, 0.56);
  box-shadow: 0 0 28px rgba(91, 226, 255, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.12);
}

.tabletop-arena-stage {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.tabletop-idle-hud {
  position: relative;
  z-index: 4;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 7px 12px;
  pointer-events: none;
  transition: opacity 0.28s ease, transform 0.28s ease;
}
.scene-tabletop.is-combat-mode .tabletop-idle-hud {
  opacity: 0;
  transform: translateY(-10px);
  pointer-events: none;
  position: absolute;
  inset: 0 0 auto 0;
}

.tabletop-idle-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 4px 11px;
  border-radius: 999px;
  background: rgba(10, 14, 24, 0.76);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(186, 198, 226, 0.3);
  font-family: var(--font-mono);
  font-size: 0.66rem;
  color: var(--text-secondary);
}
.tabletop-idle-pill strong { color: #ffffff; }
.tabletop-idle-pill.is-boss {
  border-color: rgba(255, 112, 194, 0.76);
  background: rgba(44, 14, 42, 0.8);
}

.tabletop-combat-hud {
  position: relative;
  z-index: 5;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 8px 12px 0;
  opacity: 0;
  max-height: 0;
  overflow: hidden;
  pointer-events: none;
  transform: translateY(-12px);
  transition: opacity 0.32s ease, max-height 0.38s ease, transform 0.32s ease;
}
.scene-tabletop.is-combat-mode .tabletop-combat-hud {
  opacity: 1;
  max-height: 220px;
  overflow: visible;
  pointer-events: auto;
  transform: translateY(0);
}

.tabletop-combat-hud .combat-top-hud {
  max-width: none;
  width: 100%;
  margin: 0;
  padding: 8px 14px;
  display: flex;
  align-items: center;
  gap: 14px;
}

.tabletop-combat-hud .milestone-bar-wrap {
  flex: 1 1 auto;
  min-width: 180px;
  padding: 4px 16px 20px;
}

.tabletop-combat-hud .milestone-track-box {
  width: 100%;
  height: 16px;
  background: rgba(6, 10, 20, 0.92);
  border: 1px solid rgba(186, 198, 226, 0.42);
  box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.65);
}

.tabletop-combat-hud .milestone-fill {
  height: 100%;
  width: 0%;
  border-radius: 999px;
  background: linear-gradient(90deg, #5be2ff 0%, #c084fc 52%, #ff7cc8 82%, #fde047 100%);
  box-shadow: 0 0 14px rgba(112, 232, 255, 0.78);
}

.quota-target-sub {
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--text-secondary);
  text-shadow: none;
  margin-left: 4px;
}

.combat-lumens-readout.quota-met {
  border-color: rgba(112, 232, 255, 0.85);
  box-shadow: 0 0 14px rgba(112, 232, 255, 0.35);
}
.combat-lumens-readout.quota-met .quota-target-sub {
  color: #8eeeff;
}

.combat-pass-badge {
  font-family: 'Orbitron', var(--font-mono);
  font-size: 0.68rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  padding: 4px 10px;
  border-radius: 999px;
  background: linear-gradient(90deg, rgba(91, 226, 255, 0.24), rgba(255, 124, 200, 0.24));
  border: 1px solid rgba(112, 232, 255, 0.75);
  color: #ffffff;
  white-space: nowrap;
}
.combat-pass-badge.is-side-b {
  background: linear-gradient(90deg, rgba(250, 204, 21, 0.3), rgba(192, 132, 252, 0.32));
  border-color: #fde047;
  color: #fef08a;
  box-shadow: 0 0 14px rgba(250, 204, 21, 0.45);
}

.tabletop-combat-hud .combat-telemetry-strip {
  max-width: none;
  margin: 0;
}

/* ZONA MEDIA: DECK ACTIVO / RIEL */
.tabletop-deck-panel {
  flex: 1.05;
  min-height: 0;
  display: flex;
  flex-direction: column;
  transition: flex 0.42s cubic-bezier(0.22, 1, 0.36, 1);
}
.scene-tabletop.is-combat-mode .tabletop-deck-panel {
  flex: 0.92;
}
.scene-tabletop .deck-grid {
  flex: 1 1 0;
  min-height: 0;
  gap: 8px;
}
.scene-tabletop .deck-grid .slot {
  min-height: 0;
  height: 100%;
  padding: 4px;
}

.tabletop-combat-rail-wrap {
  display: none;
  flex: 1 1 0;
  min-height: 0;
}
.scene-tabletop.is-combat-mode .tabletop-planning-deck-wrap {
  display: none !important;
}
.scene-tabletop.is-combat-mode .tabletop-combat-rail-wrap {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
}
.tabletop-planning-deck-wrap {
  flex: 1 1 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
}

/* ZONA INFERIOR: ALMACEN DESPLEGABLE (SE PLIEGA AL INICIAR COMBATE) */
.tabletop-bench-drawer {
  flex: 0.88;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: flex 0.42s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.28s ease, transform 0.38s ease, padding 0.36s ease, border-width 0.36s ease;
}
.scene-tabletop.is-combat-mode .tabletop-bench-drawer {
  flex: 0 0 0 !important;
  min-height: 0 !important;
  height: 0 !important;
  padding-top: 0 !important;
  padding-bottom: 0 !important;
  border-width: 0 !important;
  opacity: 0;
  transform: translateY(28px);
  pointer-events: none;
}

.scene-tabletop .bench-row {
  flex: 1 1 0;
  min-height: 0;
  gap: 8px;
  grid-template-columns: 1fr 138px;
}
.scene-tabletop .bench-grid {
  height: 100%;
  gap: 6px;
}
.scene-tabletop .bench-grid .slot {
  min-height: 0;
  height: 100%;
  padding: 4px;
}

.scene-tabletop.is-combat-mode .sidebar-cta-wrap {
  opacity: 0.35;
  pointer-events: none;
}

/* =========================================================
   GLOSARIO INTERACTIVO Y TOOLTIPS DE TELEMETRIA EN VIVO
   ========================================================= */
[data-glossary] {
  cursor: help;
  transition: border-color 0.16s ease, box-shadow 0.16s ease;
}
[data-glossary]:hover {
  border-color: rgba(112, 232, 255, 0.78) !important;
  box-shadow: 0 0 12px rgba(112, 232, 255, 0.3);
}

.sidebar-head-flex {
  width: 100%;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
}

.btn-quick-glossary {
  width: 30px;
  height: 30px;
  padding: 0 !important;
  border-radius: 50% !important;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: 'Orbitron', var(--font-mono);
  font-size: 0.82rem !important;
  font-weight: 900 !important;
  color: #8eeeff !important;
  border-color: rgba(112, 232, 255, 0.65) !important;
  flex-shrink: 0;
}
.btn-quick-glossary:hover {
  background: rgba(112, 232, 255, 0.22);
  box-shadow: 0 0 14px rgba(112, 232, 255, 0.55);
}

.glossary-tooltip {
  position: fixed;
  z-index: 120;
  width: min(315px, calc(100vw - 20px));
  padding: 10px 12px;
  border-radius: 12px;
  background: rgba(8, 12, 22, 0.97);
  backdrop-filter: blur(18px);
  border: 1.5px solid var(--gl-c, #5be2ff);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.78), 0 0 16px color-mix(in srgb, var(--gl-c, #5be2ff) 25%, transparent);
  pointer-events: none;
  opacity: 0;
  transform: translateY(4px);
  transition: opacity 0.14s ease, transform 0.14s ease;
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.glossary-tooltip.visible {
  opacity: 1;
  transform: translateY(0);
}
.gl-tip-title {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 800;
  color: var(--gl-c, #5be2ff);
}
.gl-tip-desc {
  font-size: 0.7rem;
  line-height: 1.38;
  color: var(--text-secondary);
}
.gl-tip-desc strong { color: #ffffff; }
.gl-tip-live {
  margin-top: 2px;
  padding: 4px 8px;
  border-radius: 7px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(186, 198, 226, 0.22);
  font-family: var(--font-mono);
  font-size: 0.64rem;
  color: #e6f4ff;
}

.quick-glossary-popover {
  position: fixed;
  top: 50%;
  right: clamp(14px, 2vw, 28px);
  transform: translateY(-50%) translateX(18px);
  z-index: 110;
  width: min(440px, calc(100vw - 24px));
  max-height: 84vh;
  padding: 14px 16px;
  border-radius: 16px;
  background: rgba(10, 14, 24, 0.97);
  backdrop-filter: blur(22px);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.84);
  display: flex;
  flex-direction: column;
  gap: 10px;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.18s ease, transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);
}
.quick-glossary-popover.open {
  opacity: 1;
  pointer-events: auto;
  transform: translateY(-50%) translateX(0);
}
.qg-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-bottom: 6px;
  border-bottom: 1px solid rgba(186, 198, 226, 0.2);
}
.qg-body {
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 9px;
  padding-right: 2px;
}
.qg-formula-box {
  padding: 8px 10px;
  border-radius: 10px;
  background: linear-gradient(120deg, rgba(91, 226, 255, 0.14), rgba(192, 132, 252, 0.14));
  border: 1px solid rgba(112, 232, 255, 0.45);
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.qg-formula-label {
  font-family: var(--font-mono);
  font-size: 0.56rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  color: var(--text-muted);
}
.qg-formula-box code {
  font-family: 'Orbitron', var(--font-mono);
  font-size: 0.74rem;
  color: #ffffff;
}
.qg-terms-list {
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.qg-term-item {
  padding: 8px 10px;
  border-radius: 10px;
  background: rgba(18, 23, 36, 0.85);
  border: 1px solid rgba(186, 198, 226, 0.2);
  border-left: 3px solid var(--gl-c, #5be2ff);
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.qg-term-name {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--gl-c, #5be2ff);
}
.qg-term-desc {
  font-size: 0.68rem;
  line-height: 1.35;
  color: var(--text-secondary);
}
.qg-term-live {
  font-family: var(--font-mono);
  font-size: 0.62rem;
  color: #e6f4ff;
}

/* =========================================================
   P2.2 FUSION CRUZADA HIBRIDA — RESALTADOS PRISMATICOS DISTINTOS
   ========================================================= */
@keyframes hybrid-prism-pulse {
  0%, 100% { box-shadow: 0 0 0 2px #5be2ff, 0 0 20px rgba(91, 226, 255, 0.68), 0 0 32px rgba(255, 124, 200, 0.5); }
  50%      { box-shadow: 0 0 0 2.5px #ff7cc8, 0 0 26px rgba(255, 124, 200, 0.85), 0 0 36px rgba(167, 125, 255, 0.6); }
}

.slot.drop-hybrid-ready,
.slot.hover-hybrid-match {
  border-style: solid !important;
  border-color: #ff7cc8 !important;
  animation: hybrid-prism-pulse 1.35s ease-in-out infinite;
  z-index: 8;
}
.slot.drop-hybrid-ready::after,
.slot.hover-hybrid-match::after {
  content: attr(data-hybrid-label);
  position: absolute;
  top: -10px;
  left: 50%;
  transform: translateX(-50%);
  padding: 2px 8px;
  border-radius: 999px;
  background: linear-gradient(90deg, #5be2ff, #c084fc, #ff7cc8);
  color: #070b14;
  font-family: var(--font-mono);
  font-size: 0.54rem;
  font-weight: 800;
  letter-spacing: 0.05em;
  white-space: nowrap;
  z-index: 17;
  pointer-events: none;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.72);
}

/* Resaltado sutil de afinidad cuando ya existe una Hibrida y haces hover/drag en una carta parte de su receta */
.slot.hover-hybrid-recipe-part {
  border-style: solid !important;
  border-color: rgba(192, 132, 252, 0.82) !important;
  box-shadow: 0 0 18px rgba(192, 132, 252, 0.45), inset 0 0 14px rgba(91, 226, 255, 0.16);
}
.slot.hover-hybrid-recipe-part::after {
  content: attr(data-recipe-label);
  position: absolute;
  bottom: -9px;
  left: 50%;
  transform: translateX(-50%);
  padding: 1px 7px;
  border-radius: 999px;
  background: rgba(20, 16, 36, 0.94);
  border: 1px solid #c084fc;
  color: #e9d5ff;
  font-family: var(--font-mono);
  font-size: 0.5rem;
  font-weight: 800;
  white-space: nowrap;
  z-index: 16;
  pointer-events: none;
}

.tape-card.is-hybrid {
  box-shadow: inset 0 0 0 1.5px rgba(255, 124, 200, 0.55), 0 0 16px rgba(192, 132, 252, 0.25);
}

/* =========================================================
   P2.3 HARDWARE (RELIQUIAS GLOBALES) + BANDEJA DE GRABADOS (MODS)
   ========================================================= */
.sidebar-hardware-box {
  display: flex;
  flex-direction: column;
  gap: 5px;
  flex-shrink: 0;
}
.sidebar-hw-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-family: var(--font-mono);
  font-size: 0.6rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  color: var(--text-muted);
}
.sidebar-hw-slots {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 5px;
}
.hw-slot-chip {
  padding: 5px 6px;
  border-radius: 9px;
  background: rgba(16, 21, 34, 0.88);
  border: 1px dashed rgba(186, 198, 226, 0.24);
  font-family: var(--font-mono);
  font-size: 0.56rem;
  color: var(--text-muted);
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  cursor: default;
  transition: transform 0.14s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}
.hw-slot-chip.filled {
  border-style: solid;
  border-color: var(--hw-c, #5be2ff);
  color: #ffffff;
  font-weight: 700;
  background: linear-gradient(135deg, rgba(24, 32, 52, 0.94), rgba(14, 18, 30, 0.95));
  cursor: pointer;
}
.hw-slot-chip.filled:hover {
  transform: translateY(-2px);
  box-shadow: 0 0 12px color-mix(in srgb, var(--hw-c, #5be2ff) 50%, transparent);
}

.bench-extras-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 5px;
  padding-top: 5px;
  border-top: 1px solid rgba(186, 198, 226, 0.16);
}
.mod-bench-group {
  display: flex;
  align-items: center;
  gap: 6px;
}
.mod-bench-slots {
  display: flex;
  align-items: center;
  gap: 6px;
}
.mod-token {
  padding: 4px 8px;
  border-radius: 8px;
  border: 1.5px solid var(--mod-c, #5be2ff);
  background: rgba(16, 22, 36, 0.95);
  color: #ffffff;
  font-family: var(--font-mono);
  font-size: 0.6rem;
  font-weight: 800;
  cursor: grab;
  box-shadow: 0 0 10px color-mix(in srgb, var(--mod-c, #5be2ff) 35%, transparent);
  transition: transform 0.15s ease;
}
.mod-token:hover { transform: scale(1.06); }
.mod-token-empty {
  padding: 4px 7px;
  border-radius: 8px;
  border: 1px dashed rgba(186, 198, 226, 0.22);
  font-family: var(--font-mono);
  font-size: 0.56rem;
  color: var(--text-muted);
}

.slot.drop-mod-ready {
  border-style: solid !important;
  border-color: #45ebd0 !important;
  box-shadow: 0 0 18px rgba(69, 235, 208, 0.6);
}
.slot.drop-mod-ready::after {
  content: attr(data-mod-label);
  position: absolute;
  top: -10px;
  left: 50%;
  transform: translateX(-50%);
  padding: 2px 7px;
  border-radius: 999px;
  background: #45ebd0;
  color: #070b14;
  font-family: var(--font-mono);
  font-size: 0.52rem;
  font-weight: 800;
  white-space: nowrap;
  z-index: 18;
}

/* Ofertas de Grabados y Hardware en Tienda */
.shop-extras-strip {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px;
  margin-top: 6px;
}
.shop-extra-offer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 9px;
  border-radius: 10px;
  background: rgba(14, 19, 32, 0.9);
  border: 1px solid var(--extra-c, rgba(186, 198, 226, 0.35));
  cursor: pointer;
  transition: transform 0.14s ease, box-shadow 0.2s ease;
}
.shop-extra-offer:hover:not(.sold) {
  transform: translateY(-2px);
  box-shadow: 0 0 14px color-mix(in srgb, var(--extra-c, #5be2ff) 38%, transparent);
}
.shop-extra-offer.sold {
  opacity: 0.35;
  pointer-events: none;
  justify-content: center;
  font-family: var(--font-mono);
  font-size: 0.62rem;
}
.shop-extra-info {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.shop-extra-kicker {
  font-family: var(--font-mono);
  font-size: 0.52rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  color: var(--extra-c, #5be2ff);
}
.shop-extra-name {
  font-size: 0.72rem;
  font-weight: 700;
  color: #ffffff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.shop-extra-desc {
  font-size: 0.58rem;
  color: var(--text-secondary);
  line-height: 1.24;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Banner de Nuevos Desbloqueos en Resultados */
.res-unlocks-banner {
  padding: 10px 13px;
  border-radius: 12px;
  background: linear-gradient(120deg, rgba(250, 204, 21, 0.18), rgba(91, 226, 255, 0.16), rgba(255, 124, 200, 0.18));
  border: 1.5px solid rgba(250, 204, 21, 0.76);
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.res-unlocks-banner.hidden { display: none !important; }
.res-unlocks-title {
  font-family: 'Orbitron', var(--font-mono);
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  color: #fef08a;
}
.res-unlocks-list {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}
.res-unlock-chip {
  padding: 3px 9px;
  border-radius: 999px;
  background: rgba(10, 14, 24, 0.86);
  border: 1px solid rgba(250, 204, 21, 0.65);
  font-family: var(--font-mono);
  font-size: 0.64rem;
  color: #ffffff;
}
.res-unlock-chip strong { color: #fde047; }

/* Slot sellado por Cinta Overclock */
.slot.slot-sealed {
  border-color: rgba(192, 132, 252, 0.65) !important;
  background: repeating-linear-gradient(-45deg, rgba(192, 132, 252, 0.1) 0 10px, rgba(12, 15, 24, 0.76) 10px 20px) !important;
  opacity: 0.68;
}
.slot.slot-sealed::before {
  content: "SLOT SELLADO";
  position: absolute;
  bottom: 8px;
  left: 50%;
  transform: translateX(-50%);
  padding: 2px 7px;
  border-radius: 6px;
  background: rgba(139, 92, 246, 0.9);
  color: #fff;
  font-family: var(--font-mono);
  font-size: 0.54rem;
  font-weight: 800;
  white-space: nowrap;
  z-index: 8;
  pointer-events: none;
}

/* =========================================================
   SELLOS DE GRABADO (ESQUINA SUP. IZQ. DEBAJO DE ESTRELLAS)
   ========================================================= */
.tape-card .card-content {
  position: relative;
}
.card-mod-seals {
  position: absolute;
  top: 26px;
  left: 6px;
  z-index: 7;
  display: flex;
  flex-direction: column;
  gap: 4px;
  pointer-events: none;
}
.tape-card.mode-bench .card-mod-seals {
  top: 22px;
  left: 5px;
}
.card-mod-seal {
  width: 22px;
  height: 22px;
  border-radius: 7px;
  background: radial-gradient(circle at 35% 30%, color-mix(in srgb, var(--mod-c, #5be2ff) 32%, #0c1222), rgba(8, 12, 22, 0.94));
  border: 1.5px solid var(--mod-c, #5be2ff);
  color: var(--mod-c, #5be2ff);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.72), 0 0 10px color-mix(in srgb, var(--mod-c, #5be2ff) 52%, transparent);
}
.tape-card.mode-bench .card-mod-seal {
  width: 18px;
  height: 18px;
  border-radius: 5px;
}
.card-seal-svg {
  width: 13px;
  height: 13px;
}
.tape-card.mode-bench .card-seal-svg {
  width: 11px;
  height: 11px;
}

/* =========================================================
   MEJORAS DE HARDWARE EN SLOTS Y SIDEBAR (SVG + HOVER)
   ========================================================= */
.slot.slot-has-hw {
  border-style: solid;
  border-color: rgba(112, 232, 255, 0.62);
  box-shadow: inset 0 0 18px rgba(91, 226, 255, 0.14);
}
.slot-label {
  align-items: center;
  gap: 4px;
}
.slot-hw-badges {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  margin-left: auto;
  z-index: 9;
}
.rail-hw-badges {
  position: absolute;
  top: 4px;
  right: 4px;
  z-index: 8;
  display: inline-flex;
  gap: 3px;
}
.slot-hw-pip {
  width: 18px;
  height: 18px;
  border-radius: 5px;
  background: rgba(8, 12, 22, 0.94);
  border: 1.3px solid var(--hw-c, #5be2ff);
  color: var(--hw-c, #5be2ff);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: help;
  box-shadow: 0 0 8px color-mix(in srgb, var(--hw-c, #5be2ff) 46%, transparent);
  transition: transform 0.14s ease, box-shadow 0.14s ease;
}
.slot-hw-pip:hover {
  transform: scale(1.18);
  box-shadow: 0 0 14px color-mix(in srgb, var(--hw-c, #5be2ff) 82%, transparent);
}
.slot-hw-svg {
  width: 11px;
  height: 11px;
}

.hw-slot-chip {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
}
.hw-chip-svg {
  width: 13px;
  height: 13px;
  flex-shrink: 0;
  color: var(--hw-c, #5be2ff);
}
.hw-slot-chip.is-locked-feature {
  opacity: 0.65;
  border-style: dashed;
  color: var(--text-muted);
  font-size: 0.54rem;
  cursor: default;
}

/* Tokens SVG de Grabados, Ofertas de Tienda y Emblemas de Album */
.mod-token {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
.mod-tok-svg {
  width: 13px;
  height: 13px;
  flex-shrink: 0;
}

.shop-extra-icon-box,
.locked-emblem-box,
.alb-svg-emblem {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(circle at 35% 30%, color-mix(in srgb, var(--extra-c, var(--emblem-c, #5be2ff)) 24%, #0f1628), rgba(8, 12, 22, 0.94));
  border: 1.5px solid var(--extra-c, var(--emblem-c, rgba(186, 198, 226, 0.4)));
  color: var(--extra-c, var(--emblem-c, #e2e8f0));
  box-shadow: 0 0 12px color-mix(in srgb, var(--extra-c, var(--emblem-c, #5be2ff)) 28%, transparent);
}
.shop-extra-icon-box.is-locked,
.locked-emblem-box {
  background: rgba(14, 18, 30, 0.72);
  border-color: rgba(148, 163, 184, 0.35);
  color: var(--text-muted);
  box-shadow: none;
}
.shop-extra-svg,
.alb-svg-emblem svg {
  width: 19px;
  height: 19px;
}
.shop-extra-offer.is-locked-feature,
.head-offer-card.is-locked-feature {
  opacity: 0.64;
  border-style: dashed;
  border-color: rgba(148, 163, 184, 0.35);
  cursor: default;
  justify-content: flex-start;
  pointer-events: none;
}
.feature-locked-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 9px;
  border-radius: 999px;
  background: rgba(14, 18, 30, 0.75);
  border: 1px dashed rgba(148, 163, 184, 0.38);
  font-family: var(--font-mono);
  font-size: 0.56rem;
  color: var(--text-muted);
  white-space: nowrap;
}

/* Tooltips mejorados con iconos SVG de Grabados y Hardware */
.tt-icon-accent {
  color: var(--tt-ic, #5be2ff);
  border: 1.5px solid color-mix(in srgb, var(--tt-ic, #5be2ff) 65%, transparent);
  background: radial-gradient(circle, color-mix(in srgb, var(--tt-ic, #5be2ff) 20%, #0d1324), rgba(8, 12, 22, 0.92));
}
.tt-svg-lg {
  width: 26px;
  height: 26px;
}
.tt-section-kicker {
  font-family: var(--font-mono);
  font-size: 0.54rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  color: #8eeeff;
  margin-bottom: 3px;
}
.tt-hw-box {
  border-color: rgba(112, 232, 255, 0.34);
  background: rgba(16, 28, 46, 0.52);
}
.tt-mod-seal-badge {
  width: 24px;
  height: 24px;
  border-radius: 7px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: rgba(8, 12, 22, 0.92);
  border: 1.3px solid var(--mod-c, #5be2ff);
  color: var(--mod-c, #5be2ff);
}
.tt-mod-svg {
  width: 14px;
  height: 14px;
}
.tt-mod-text {
  display: flex;
  flex-direction: column;
  gap: 1px;
  font-size: 0.65rem;
  line-height: 1.28;
}

/* =========================================================
   VISTA PREVIA FLOTANTE DE FUSION HIBRIDA AL ARRASTRAR
   ========================================================= */
.hybrid-fusion-preview {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 140;
  width: min(350px, calc(100vw - 24px));
  padding: 12px 14px;
  border-radius: 16px;
  background: linear-gradient(155deg, rgba(16, 14, 34, 0.97), rgba(10, 15, 28, 0.97));
  backdrop-filter: blur(20px);
  box-shadow: 0 22px 54px rgba(0, 0, 0, 0.85), 0 0 28px rgba(192, 132, 252, 0.36);
  pointer-events: none;
  opacity: 0;
  transform: translateY(-6px) scale(0.97);
  transition: opacity 0.12s ease, transform 0.14s cubic-bezier(0.22, 1, 0.36, 1);
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.hybrid-fusion-preview.visible {
  opacity: 1;
  transform: translateY(0) scale(1);
}
.hfp-kicker {
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: 'Orbitron', var(--font-mono);
  font-size: 0.62rem;
  font-weight: 800;
  letter-spacing: 0.09em;
  color: #e9d5ff;
}
.hfp-recipe-row {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  font-family: var(--font-mono);
  font-size: 0.62rem;
}
.hfp-part {
  padding: 2px 7px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(186, 198, 226, 0.28);
  color: #f8fafc;
}
.hfp-plus {
  font-weight: 900;
  color: #f472b6;
}
.hfp-card-head {
  display: flex;
  align-items: center;
  gap: 10px;
}
.hfp-icon {
  width: 52px;
  height: 52px;
  border-radius: 12px;
  flex-shrink: 0;
  background: rgba(8, 12, 22, 0.88);
  border: 1.5px solid rgba(192, 132, 252, 0.65);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
}
.hfp-icon svg {
  width: 42px;
  height: 42px;
}
.hfp-titles {
  min-width: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.hfp-name-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 0.86rem;
  color: #ffffff;
}
.hfp-meta-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px;
}
.hfp-stat-pill {
  align-self: flex-start;
  font-family: var(--font-mono);
  font-size: 0.6rem;
  padding: 2px 7px;
  border-radius: 6px;
  background: rgba(91, 226, 255, 0.14);
  border: 1px solid rgba(91, 226, 255, 0.42);
  color: #d8f6ff;
}
.hfp-desc {
  padding: 7px 9px;
  border-radius: 9px;
  background: rgba(8, 12, 22, 0.72);
  border: 1px solid rgba(192, 132, 252, 0.32);
  font-size: 0.7rem;
  line-height: 1.38;
  color: #e2e8f0;
}
.hfp-foot {
  font-family: var(--font-mono);
  font-size: 0.58rem;
  color: #c4b5fd;
  text-align: center;
}

.res-unlocks-title {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

/* =========================================================
   CATEGORIA ESPECIAL DE CARTAS HIBRIDAS (SIN ESTRELLAS)
   ========================================================= */
.hybrid-tier-badge {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 1px 6px;
  border-radius: 5px;
  background: linear-gradient(90deg, rgba(91, 226, 255, 0.2), rgba(232, 121, 249, 0.28), rgba(255, 124, 200, 0.22));
  border: 1px solid rgba(232, 121, 249, 0.78);
  color: #f5d0fe;
  font-family: 'Orbitron', var(--font-mono);
  font-size: 0.48rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  line-height: 1.1;
  box-shadow: 0 0 8px rgba(232, 121, 249, 0.36);
  white-space: nowrap;
}
.hybrid-tier-badge svg {
  width: 10px;
  height: 10px;
  color: #f0abfc;
}
.hybrid-tier-badge.hybrid-tier-sm {
  font-size: 0.54rem;
  padding: 2px 6px;
}

.tt-rarity-hybrid {
  background: linear-gradient(90deg, #5be2ff 0%, #c084fc 45%, #ff7cc8 80%, #fde047 100%);
}
.tt-r-hybrid {
  background: linear-gradient(90deg, rgba(91, 226, 255, 0.16), rgba(232, 121, 249, 0.26));
  border: 1px solid rgba(232, 121, 249, 0.75);
  color: #f5d0fe;
}
.tape-card.rarity-hybrid {
  border-color: rgba(232, 121, 249, 0.78);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.55), 0 0 18px rgba(192, 132, 252, 0.32);
}

/* =========================================================
   P3.2 TELEMETRIA ENRIQUECIDA EN DESGLOSE Y ALBUM POR SET
   ========================================================= */
.rb-extra-icons {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  margin-left: 2px;
}
.rb-mod-pip,
.rb-head-pip {
  width: 18px;
  height: 18px;
  border-radius: 5px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: rgba(8, 12, 22, 0.92);
  border: 1.2px solid var(--pip-c, #5be2ff);
  color: var(--pip-c, #5be2ff);
}
.rb-mod-pip svg,
.rb-head-pip svg {
  width: 11px;
  height: 11px;
}

.album-set-progress-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
  gap: 9px;
}
.alb-set-prog-card {
  padding: 9px 11px;
  border-radius: 12px;
  background: rgba(12, 16, 28, 0.84);
  border: 1px solid rgba(186, 198, 226, 0.24);
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.alb-set-prog-card.is-locked {
  opacity: 0.62;
  border-style: dashed;
}
.alb-set-prog-card.is-hybrid-group {
  border-color: rgba(232, 121, 249, 0.45);
}
.alb-set-prog-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-family: var(--font-mono);
  font-size: 0.68rem;
  color: #ffffff;
}
.alb-set-prog-title {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-weight: 800;
}
.alb-set-prog-bar {
  position: relative;
  height: 7px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  overflow: hidden;
}
.alb-set-prog-unlocked {
  position: absolute;
  inset: 0 auto 0 0;
  background: rgba(112, 232, 255, 0.34);
  border-radius: 999px;
}
.alb-set-prog-discovered {
  position: absolute;
  inset: 0 auto 0 0;
  background: linear-gradient(90deg, #5be2ff, #c084fc, #ff7cc8);
  border-radius: 999px;
}
.alb-set-prog-meta {
  display: flex;
  justify-content: space-between;
  font-family: var(--font-mono);
  font-size: 0.58rem;
  color: var(--text-secondary);
}
```

### `css/theme.css` (113 líneas | 5.2 KB)

```css
:root {
  --bg-page: #080a10;
  --bg-surface: rgba(14, 17, 26, 0.78);
  --bg-panel: rgba(18, 22, 33, 0.86);
  --bg-card: linear-gradient(148deg, rgba(44, 50, 66, 0.94) 0%, rgba(20, 24, 35, 0.96) 55%, rgba(34, 40, 54, 0.94) 100%);
  --bg-slot: rgba(24, 29, 42, 0.62);
  --bg-pill: rgba(30, 36, 52, 0.86);

  --text-primary: #f3f6fd;
  --text-secondary: #bcc6dc;
  --text-muted: #7f8ca8;

  --border-silver: rgba(186, 198, 226, 0.26);
  --border-bright: rgba(255, 255, 255, 0.48);
  --shadow-soft: 0 14px 36px rgba(0, 0, 0, 0.52), inset 0 1px 0 rgba(255, 255, 255, 0.14);
  --shadow-card: 0 10px 28px rgba(0, 0, 0, 0.55);

  --prism-gradient: conic-gradient(
    from var(--prism-angle, 0deg),
    #d6e2f8, #70e8ff, #a88bff, #ff78c8, #ffd57a, #82ffcf, #eef3fc, #70e8ff, #d6e2f8
  );
  --prism-line: linear-gradient(
    90deg, rgba(255,255,255,0.25), #6ce5ff 18%, #b18cff 38%, #ff7ac6 56%, #ffd670 76%, #7cf7c9 90%, rgba(255,255,255,0.25)
  );

  --font-display: 'Space Grotesk', 'Segoe UI', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', 'Cascadia Code', ui-monospace, monospace;
}

@property --prism-angle { syntax: '<angle>'; initial-value: 0deg; inherits: false; }
@keyframes prism-spin { to { --prism-angle: 360deg; } }
@keyframes spin-slow { to { transform: rotate(360deg); } }

@keyframes flare-pulse {
  0%   { transform: scale(1); filter: brightness(1); }
  35%  { transform: scale(1.06) translateY(-6px); filter: brightness(1.38) drop-shadow(-3px 0 10px rgba(95,232,255,0.8)) drop-shadow(3px 0 10px rgba(255,110,200,0.8)); }
  100% { transform: scale(1); filter: brightness(1); }
}

@keyframes float-up {
  0%   { opacity: 0; transform: translate(-50%, 10px) scale(0.82); }
  20%  { opacity: 1; transform: translate(-50%, -10px) scale(1.1); }
  100% { opacity: 0; transform: translate(-50%, -52px) scale(0.95); }
}

@keyframes merge-flash {
  0%   { box-shadow: 0 0 0 0 rgba(255,255,255,0.95); }
  50%  { box-shadow: 0 0 36px 8px rgba(130,232,255,0.85), 0 0 60px 14px rgba(255,128,212,0.65); }
  100% { box-shadow: var(--shadow-card); }
}

* { box-sizing: border-box; }
html, body {
  margin: 0; padding: 0; min-height: 100vh;
  font-family: var(--font-display); color: var(--text-primary);
  background: var(--bg-page); overflow-x: hidden; user-select: none;
}

#prism-canvas { position: fixed; inset: 0; width: 100vw; height: 100vh; z-index: 0; pointer-events: none; transition: opacity 0.35s ease; }
body.no-shader #prism-canvas { opacity: 0; }

.vhs-overlay {
  position: fixed; inset: 0; z-index: 1; pointer-events: none;
  background: repeating-linear-gradient(to bottom, rgba(255,255,255,0.022) 0px, rgba(255,255,255,0.022) 1px, transparent 1px, transparent 3px);
  opacity: 0.6;
}

.prism-border { position: relative; border: 1px solid var(--border-silver); }
.prism-border::before {
  content: ""; position: absolute; inset: -1.5px; border-radius: inherit; padding: 1.5px;
  background: var(--prism-gradient);
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor; mask-composite: exclude;
  opacity: 0.65; pointer-events: none; transition: opacity 0.25s ease;
}
.prism-border:hover::before { opacity: 1; animation: prism-spin 4s linear infinite; }

.btn {
  appearance: none; font-family: var(--font-mono); font-size: 0.78rem; font-weight: 600;
  letter-spacing: 0.05em; text-transform: uppercase; padding: 0.54rem 0.98rem;
  border-radius: 10px; border: 1px solid var(--border-silver); background: var(--bg-pill);
  color: var(--text-primary); cursor: pointer; backdrop-filter: blur(12px);
  box-shadow: var(--shadow-soft); transition: transform 0.14s ease, box-shadow 0.2s ease, border-color 0.2s ease;
  position: relative;
}
.btn:hover:not(:disabled) {
  transform: translateY(-1px); border-color: rgba(160,224,255,0.6);
  box-shadow: -2px 0 14px rgba(108,229,255,0.42), 2px 0 14px rgba(255,122,198,0.42), 0 8px 20px rgba(0,0,0,0.45);
}
.btn:active:not(:disabled) { transform: translateY(0); }
.btn:disabled { opacity: 0.38; cursor: not-allowed; }

.btn-play {
  background: linear-gradient(135deg, #f6f9ff 0%, #c8d6ee 55%, #ffffff 100%);
  color: #0b0e18; padding: 0.64rem 1.45rem; font-size: 0.84rem; font-weight: 800;
  border: 1.5px solid transparent;
  box-shadow: -3px 0 18px rgba(108,229,255,0.55), 3px 0 18px rgba(255,122,198,0.55), 0 6px 18px rgba(0,0,0,0.45);
}
.btn-play:hover:not(:disabled) {
  color: #070910;
  box-shadow: -4px 0 22px rgba(108,229,255,0.78), 4px 0 22px rgba(255,122,198,0.78), 0 8px 22px rgba(0,0,0,0.5);
}
.btn-danger { border-color: rgba(255,110,150,0.5); color: #ff9ec0; }
.btn-active { background: linear-gradient(90deg, rgba(112,232,255,0.28), rgba(255,120,200,0.28)); border-color: #70e8ff; }

.tag {
  font-family: var(--font-mono); font-size: 0.62rem; letter-spacing: 0.06em; text-transform: uppercase;
  padding: 2px 6px; border-radius: 6px; border: 1px solid var(--border-silver);
  background: rgba(255,255,255,0.08); color: var(--text-secondary);
}
.tag-intro { background: linear-gradient(90deg, rgba(112,232,255,0.22), rgba(255,255,255,0.1)); border-color: rgba(112,232,255,0.65); color: #d8f8ff; }
.tag-outro { background: linear-gradient(90deg, rgba(255,120,200,0.24), rgba(255,213,122,0.18)); border-color: rgba(255,120,200,0.65); color: #ffe2f2; }
.hidden { display: none !important; }
```

### `css/viewport-lock.css` (139 líneas | 9.7 KB)

```css
html, body { width: 100vw; height: 100vh; max-height: 100vh; overflow: hidden !important; }
.app-root { width: 100vw; height: 100vh; max-height: 100vh; overflow: hidden; }
.scene { height: 100vh; max-height: 100vh; max-width: 100vw; overflow: hidden; padding: 8px 12px 10px; gap: 7px; }

#combat-fx-canvas { position: fixed; inset: 0; width: 100vw; height: 100vh; z-index: 38; pointer-events: none; }

.workspace-split { flex: 1; min-height: 0; display: grid; grid-template-columns: 192px minmax(0, 1fr); gap: 9px; overflow: hidden; }
.workspace-main { min-height: 0; min-width: 0; display: flex; flex-direction: column; gap: 7px; overflow: hidden; }

.trait-sidebar {
  min-height: 0; display: flex; flex-direction: column; gap: 6px; padding: 8px;
  border-radius: 14px; background: rgba(12,16,26,0.84); backdrop-filter: blur(18px); box-shadow: var(--shadow-soft); overflow: hidden;
}
.trait-sidebar-title { font-family: var(--font-mono); font-size: 0.6rem; font-weight: 800; letter-spacing: 0.1em; color: var(--text-muted); text-transform: uppercase; padding: 2px 4px 4px; border-bottom: 1px solid rgba(186,198,226,0.16); }
.trait-empty { font-family: var(--font-mono); font-size: 0.66rem; color: var(--text-muted); padding: 10px 6px; text-align: center; }

.trait-pill {
  display: flex; align-items: center; gap: 8px; padding: 6px 7px; border-radius: 11px;
  background: rgba(20,25,38,0.82); border: 1px solid rgba(186,198,226,0.22); cursor: help;
  transition: transform 0.14s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}
.trait-pill.active-in-deck { border-color: var(--tr-c1, #5be2ff); background: linear-gradient(125deg, rgba(28,36,54,0.94), rgba(14,18,30,0.92)); }
.trait-pill.bench-only { opacity: 0.68; }
.trait-pill:hover { transform: translateX(3px); opacity: 1; border-color: var(--tr-c1, #5be2ff); box-shadow: 0 0 16px rgba(112,232,255,0.32); }

.trait-hex { width: 28px; height: 28px; flex-shrink: 0; border-radius: 8px; display: flex; align-items: center; justify-content: center; background: rgba(10,14,24,0.88); border: 1.5px solid var(--tr-c1, #5be2ff); color: var(--tr-c1, #5be2ff); }
.trait-hex .ui-svg { width: 16px; height: 16px; }
.trait-info { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.trait-name-row { display: flex; align-items: center; justify-content: space-between; gap: 4px; }
.trait-name { font-size: 0.72rem; font-weight: 700; color: #ffffff; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.trait-count { font-family: var(--font-mono); font-size: 0.64rem; font-weight: 800; padding: 1px 5px; border-radius: 5px; background: rgba(255,255,255,0.08); border: 1px solid var(--tr-c1, #5be2ff); color: var(--tr-c1, #5be2ff); }
.trait-sub { font-size: 0.58rem; line-height: 1.2; color: var(--text-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

.trait-popover {
  position: fixed; z-index: 95; width: 340px; max-width: calc(100vw - 24px);
  padding: 13px 14px; border-radius: 15px; background: rgba(10,14,24,0.97); backdrop-filter: blur(22px);
  border: 1.5px solid var(--tr-c1, #5be2ff); box-shadow: 0 22px 50px rgba(0,0,0,0.78);
  pointer-events: none; opacity: 0; transform: translateX(-6px); transition: opacity 0.14s ease, transform 0.14s ease;
  display: flex; flex-direction: column; gap: 8px;
}
.trait-popover.visible { opacity: 1; transform: translateX(0); }
.tp-head { display: flex; align-items: center; gap: 9px; padding-bottom: 7px; border-bottom: 1px solid rgba(186,198,226,0.18); }
.tp-emblem { width: 34px; height: 34px; flex-shrink: 0; border-radius: 9px; display: flex; align-items: center; justify-content: center; background: rgba(255,255,255,0.05); border: 1.5px solid var(--tr-c1, #5be2ff); color: var(--tr-c1, #5be2ff); }
.tp-emblem .ui-svg { width: 20px; height: 20px; }
.tp-titles { flex: 1; display: flex; flex-direction: column; gap: 1px; }
.tp-titles strong { font-size: 0.9rem; color: #ffffff; }
.tp-titles span { font-family: var(--font-mono); font-size: 0.62rem; color: var(--tr-c1, #5be2ff); }
.tp-block { display: flex; flex-direction: column; gap: 2px; }
.tp-label { font-family: var(--font-mono); font-size: 0.58rem; font-weight: 800; letter-spacing: 0.08em; color: var(--text-muted); }
.tp-block p { margin: 0; font-size: 0.74rem; line-height: 1.38; color: var(--text-secondary); }
.tp-tip { font-size: 0.72rem; line-height: 1.36; color: #e2f2ff; padding: 6px 8px; border-radius: 8px; background: rgba(112,232,255,0.08); border: 1px solid rgba(112,232,255,0.25); }

.hud-bar { padding: 6px 11px; gap: 8px; flex-shrink: 0; }
.metric-chip { padding: 3px 8px; min-width: 68px; }
.metric-label { font-size: 0.54rem; }
.metric-value { font-size: 0.82rem; }
.btn { padding: 0.42rem 0.78rem; font-size: 0.72rem; }
.btn-play { padding: 0.48rem 1.05rem; font-size: 0.76rem; }

.boss-banner { padding: 6px 12px; gap: 10px; flex-shrink: 0; }
.boss-crystal-pill { width: 30px; height: 30px; }
.boss-name { font-size: 0.82rem; }
.boss-rule { font-size: 0.71rem; margin-top: 1px; }

.section-panel { padding: 7px 10px 8px; }
.section-header { margin-bottom: 5px; gap: 6px; }
.section-title { font-size: 0.68rem; }
.flow-arrow { font-size: 0.61rem; }

.status-ticker {
  flex-shrink: 0; height: 24px; line-height: 24px; padding: 0 10px; border-radius: 8px;
  background: rgba(14,18,28,0.82); border: 1px solid rgba(186,198,226,0.2);
  font-family: var(--font-mono); font-size: 0.64rem; color: var(--text-secondary);
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}

.scene-planning .deck-panel { flex: 1.18; min-height: 0; display: flex; flex-direction: column; }
.scene-planning .bench-panel { flex: 0.88; min-height: 0; display: flex; flex-direction: column; }
.scene-planning .deck-grid { flex: 1; min-height: 0; gap: 8px; }
.scene-planning .deck-grid .slot { min-height: 0; height: 100%; padding: 4px; }
.scene-planning .bench-row { flex: 1; min-height: 0; gap: 8px; grid-template-columns: 1fr 140px; }
.scene-planning .bench-grid { height: 100%; gap: 6px; }
.scene-planning .bench-grid .slot { min-height: 0; height: 100%; padding: 4px; }

.scene-shop .shop-dual-top { flex: 1.06; min-height: 0; grid-template-columns: 1fr 290px; gap: 8px; }
.scene-shop .shop-cards-panel, .scene-shop .shop-heads-panel { min-height: 0; display: flex; flex-direction: column; }
.scene-shop .shop-grid { flex: 1; min-height: 0; gap: 7px; }
.scene-shop .shop-slot { min-height: 0; height: 100%; }
.scene-shop .head-shop-list { flex: 1; min-height: 0; justify-content: space-between; gap: 5px; }
.scene-shop .head-offer-card { flex: 1; padding: 5px 8px; min-height: 0; }
.scene-shop .head-offer-desc { font-size: 0.6rem; line-height: 1.24; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.scene-shop .shop-deck-panel { flex: 0.92; min-height: 0; display: flex; flex-direction: column; }
.scene-shop .shop-deck-panel .deck-grid { flex: 1; min-height: 0; gap: 7px; }
.scene-shop .shop-deck-panel .slot { min-height: 0; height: 100%; padding: 4px; }
.scene-shop .shop-storage-panel { flex: 0.72; min-height: 0; display: flex; flex-direction: column; }
.scene-shop .bench-row { flex: 1; min-height: 0; gap: 8px; grid-template-columns: 1fr 135px; }
.scene-shop .bench-grid { height: 100%; gap: 6px; }
.scene-shop .bench-grid .slot { min-height: 0; height: 100%; padding: 3px; }

.deck-heads-row { flex-shrink: 0; margin-top: 5px; gap: 8px; }
.head-socket { width: 42px; height: 42px; }
.head-disc { width: 38px; height: 38px; }
.head-icon-svg { width: 30px; height: 30px; }
.head-socket-caption { font-size: 0.54rem; }
.head-bench-bar { flex-shrink: 0; margin-top: 5px; padding-top: 5px; gap: 8px; }
.head-bench-slots { gap: 8px; }

.card-content { padding: 5px 6px; gap: 3px; min-height: 0; }
.cassette-strip { padding: 2px 4px; }
.rarity-star-svg { width: 9px; height: 9px; }
.card-rank-badge { font-size: 0.54rem; padding: 1px 4px; }
.card-name { font-size: clamp(0.66rem, 0.85vw, 0.78rem); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.card-type-pill, .card-set-badge { font-size: 0.5rem; padding: 1px 4px; }
.card-footer { padding-top: 3px; font-size: 0.6rem; }
.card-desc { font-size: 0.6rem; line-height: 1.24; overflow: hidden; }
.card-icon-stage { padding: 2px 0; min-height: 0; }
.mode-deck .card-icon-svg { width: clamp(38px, 6.2vh, 66px); height: clamp(38px, 6.2vh, 66px); }
.mode-bench .card-icon-svg { width: clamp(30px, 4.4vh, 46px); height: clamp(30px, 4.4vh, 46px); }
.mode-shop .card-icon-svg { width: clamp(30px, 4.2vh, 44px); height: clamp(30px, 4.2vh, 44px); }
.mode-combat .card-icon-svg { width: clamp(34px, 5vh, 52px); height: clamp(34px, 5vh, 52px); }

.scene-combat { padding: 8px 12px 10px; gap: 6px; }
.combat-mid-split { flex: 1; min-height: 0; max-width: 1380px; width: 100%; margin: 0 auto; display: grid; grid-template-columns: 192px minmax(0, 1fr); gap: 10px; }
.combat-arena-stage { height: 100%; min-height: 0; margin: 0; }
.combat-rail-dock { flex-shrink: 0; padding: 8px 12px 7px; }
.rail-slot { min-height: 144px; gap: 3px; }
.rail-slot .tape-card { min-height: 118px; }
.rail-slot.active-slot .tape-card { transform: translateY(-12px) scale(1.05); }

.results-window { max-height: calc(100vh - 24px); padding: 20px; gap: 14px; overflow: hidden; }
.reward-card { padding: 14px 14px; gap: 8px; }
.tapes-shell { max-height: calc(100vh - 24px); padding: 18px 22px; gap: 12px; }
/* PATCH-BALANCE-V6: 3 cartas en tienda, 2 cabezales y 2 recompensas centradas */
.scene-shop .shop-dual-top { grid-template-columns: 1fr 340px; }
.scene-shop .shop-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.scene-shop .head-shop-list { justify-content: center; gap: 8px; }
.scene-shop .head-offer-card { flex: 0 1 auto; padding: 9px 11px; }
.scene-shop .head-offer-desc { -webkit-line-clamp: 3; font-size: 0.65rem; }
.rewards-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); max-width: 720px; width: 100%; margin: 0 auto; }
```

### `shaders/prism_caustics.frag.glsl` (103 líneas | 4.0 KB)

```glsl
#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform vec2 uResolution;
uniform float uTime;
uniform vec2 uMouse;
uniform float uBurst;      // Pulso reactivo cuando una carta dispara en combate
uniform float uLightMode;  // 0.0 = Obsidian Silver | 1.0 = Luminous White/Silver

// Hash y ruido suave para cáusticas líquidas
float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
}

float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
        mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
        mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
        u.y
    );
}

// Campo de filamentos de luz líquida (inspirado en refracción de prisma / video_1)
float causticField(vec2 uv, float t, float phase) {
    vec2 p = uv;
    float w1 = sin(p.x * 3.1 + t * 0.45 + phase + sin(p.y * 2.2 - t * 0.32));
    float w2 = cos(p.y * 2.8 - t * 0.38 + phase * 0.7 + cos(p.x * 2.6 + t * 0.41));
    float n = noise(p * 1.9 + vec2(t * 0.14, -t * 0.18));
    float ribbon = abs(w1 * 0.55 + w2 * 0.45 + (n - 0.5) * 0.9);
    // Filamento nítido brillante en las crestas
    float core = 0.045 / (ribbon + 0.032);
    // Segundo haz vertical tipo cinta óptica
    float vert = abs(sin(p.x * 2.2 + n * 2.4 - t * 0.25 + phase * 0.4));
    float silk = 0.025 / (vert + 0.045);
    return clamp(core * 0.55 + silk * 0.38, 0.0, 2.5);
}

// Destello de estrella de 4 puntas (lens flare)
float starFlare(vec2 p, float size) {
    float d = length(p);
    float core = exp(-d * 10.0) * 0.85;
    float crossX = exp(-abs(p.y) * 42.0) * exp(-abs(p.x) * 3.5);
    float crossY = exp(-abs(p.x) * 42.0) * exp(-abs(p.y) * 3.5);
    return (core + (crossX + crossY) * 0.45) * size;
}

void main() {
    vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
    vec2 uv = (vUv - 0.5) * aspect;
    vec2 mouse = (uMouse - 0.5) * aspect;

    // Distorsión sutil hacia el cursor y energía de combate
    float t = uTime * 0.85;
    vec2 flowUv = uv * 1.35 + (uv - mouse) * (-0.12);

    // Dispersión cromática espectral (desfase óptico R, G, B en los bordes)
    float disp = 0.022 + uBurst * 0.028;
    vec2 dir = normalize(uv + vec2(0.0001));

    float cR = causticField(flowUv + dir * disp, t, 0.0);
    float cG = causticField(flowUv, t, 0.18);
    float cB = causticField(flowUv - dir * disp, t, 0.36);

    // Arcoíris iridiscente en gradientes de borde
    vec3 prism = vec3(cR, cG, cB);
    float luma = (cR + cG + cB) / 3.0;
    vec3 silverCore = vec3(luma) * vec3(0.96, 0.98, 1.04);

    // Mezcla entre plata pura en el centro del haz y arcoíris en la aberración cromática
    vec3 chromaEdge = (prism - vec3(luma)) * (2.6 + uBurst * 1.4);
    vec3 light = silverCore * 0.42 + max(chromaEdge + silverCore * 0.25, 0.0);

    // Destello central / cursor con fulgor plateado
    float flare = starFlare(uv - mouse * 0.55, 0.35 + uBurst * 0.55);
    light += vec3(0.95, 0.97, 1.05) * flare;

    // Viñeta suave + líneas sutiles VHS scanline
    float vig = 1.0 - dot(uv * 0.65, uv * 0.65);
    float scan = 0.985 + 0.015 * sin(gl_FragCoord.y * 1.5 + uTime * 4.0);

    // Modo Plata Luminosa (tonos blancos/grises con bordes tornasol) vs Obsidiana Plateada
    vec3 darkBase = mix(vec3(0.055, 0.062, 0.082), vec3(0.11, 0.125, 0.155), clamp(vig, 0.0, 1.0));
    vec3 darkCol = (darkBase + light * (0.48 + uBurst * 0.32)) * scan;

    vec3 silverBase = mix(vec3(0.84, 0.86, 0.90), vec3(0.95, 0.96, 0.98), clamp(vig, 0.0, 1.0));
    // En modo claro, la dispersión prismática tiñe suavemente el blanco/plata como nácar tornasol
    vec3 pearlescent = silverBase
        + chromaEdge * (0.38 + uBurst * 0.25)
        + vec3(0.14, 0.15, 0.18) * (luma - 0.45) * 0.35
        + vec3(1.0) * flare * 0.45;
    vec3 lightCol = clamp(pearlescent * scan, 0.0, 1.0);

    vec3 finalCol = mix(darkCol, lightCol, uLightMode);
    fragColor = vec4(finalCol, 1.0);
}
```

### `shaders/prism_caustics.vert.glsl` (16 líneas | 262 B)

```glsl
#version 300 es
precision highp float;

const vec2 POS[3] = vec2[3](
    vec2(-1.0, -1.0),
    vec2( 3.0, -1.0),
    vec2(-1.0,  3.0)
);

out vec2 vUv;

void main() {
    vec2 p = POS[gl_VertexID];
    vUv = p * 0.5 + 0.5;
    gl_Position = vec4(p, 0.0, 1.0);
}
```

### `shaders/prism_fx.wgsl` (135 líneas | 5.0 KB)

```wgsl
// ============================================================================
// PRISM TAPE // WebGPU (WGSL) Optical Caustics & Chromatic Dispersion Shader
// Renderizado nativo en GPU con causticas liquidas, dispersion prismatica,
// destellos de combate reactivos y tinte adaptativo por Set activo.
// ============================================================================

struct Uniforms {
    resolution : vec2<f32>,
    mouse      : vec2<f32>,
    time       : f32,
    burst      : f32,
    lightMode  : f32,
    _pad0      : f32,
    tint       : vec3<f32>,
    _pad1      : f32,
};

@group(0) @binding(0) var<uniform> u : Uniforms;

struct VertexOut {
    @builtin(position) pos : vec4<f32>,
    @location(0) uv : vec2<f32>,
};

@vertex
fn vs_main(@builtin(vertex_index) idx : u32) -> VertexOut {
    var positions = array<vec2<f32>, 3>(
        vec2<f32>(-1.0, -1.0),
        vec2<f32>( 3.0, -1.0),
        vec2<f32>(-1.0,  3.0)
    );
    var out : VertexOut;
    let p = positions[idx];
    out.pos = vec4<f32>(p, 0.0, 1.0);
    out.uv = p * 0.5 + vec2<f32>(0.5, 0.5);
    return out;
}

fn hash21(p_in : vec2<f32>) -> f32 {
    var p = fract(p_in * vec2<f32>(123.34, 456.21));
    p = p + vec2<f32>(dot(p, p + vec2<f32>(45.32, 45.32)));
    return fract(p.x * p.y);
}

fn noise2(p : vec2<f32>) -> f32 {
    let i = floor(p);
    let f = fract(p);
    let u2 = f * f * (vec2<f32>(3.0, 3.0) - 2.0 * f);
    let a = hash21(i + vec2<f32>(0.0, 0.0));
    let b = hash21(i + vec2<f32>(1.0, 0.0));
    let c = hash21(i + vec2<f32>(0.0, 1.0));
    let d = hash21(i + vec2<f32>(1.0, 1.0));
    return mix(mix(a, b, u2.x), mix(c, d, u2.x), u2.y);
}

fn caustic_field(p : vec2<f32>, t : f32, phase : f32) -> f32 {
    let w1 = sin(p.x * 3.1 + t * 0.45 + phase + sin(p.y * 2.2 - t * 0.32));
    let w2 = cos(p.y * 2.8 - t * 0.38 + phase * 0.7 + cos(p.x * 2.6 + t * 0.41));
    let n = noise2(p * 1.9 + vec2<f32>(t * 0.14, -t * 0.18));
    let ribbon = abs(w1 * 0.55 + w2 * 0.45 + (n - 0.5) * 0.9);
    let core = 0.046 / (ribbon + 0.032);
    let vert = abs(sin(p.x * 2.2 + n * 2.4 - t * 0.25 + phase * 0.4));
    let silk = 0.026 / (vert + 0.044);
    return clamp(core * 0.56 + silk * 0.38, 0.0, 2.5);
}

fn star_flare(p : vec2<f32>, size : f32) -> f32 {
    let d = length(p);
    let core = exp(-d * 10.0) * 0.85;
    let crossX = exp(-abs(p.y) * 42.0) * exp(-abs(p.x) * 3.5);
    let crossY = exp(-abs(p.x) * 42.0) * exp(-abs(p.y) * 3.5);
    return (core + (crossX + crossY) * 0.45) * size;
}

fn spectral_band(x : f32) -> vec3<f32> {
    let a = vec3<f32>(0.55, 0.58, 0.66);
    let b = vec3<f32>(0.42, 0.40, 0.44);
    let c = vec3<f32>(1.0, 1.0, 1.0);
    let d = vec3<f32>(0.00, 0.33, 0.67);
    return a + b * cos(6.28318 * (c * x + d));
}

@fragment
fn fs_main(in : VertexOut) -> @location(0) vec4<f32> {
    let aspect = vec2<f32>(u.resolution.x / max(u.resolution.y, 1.0), 1.0);
    let uv = (in.uv - vec2<f32>(0.5, 0.5)) * aspect;
    let mouse = (u.mouse - vec2<f32>(0.5, 0.5)) * aspect;

    let t = u.time * 0.85;
    let flowUv = uv * 1.35 + (uv - mouse) * (-0.12);

    // Dispersion cromatica espectral reactiva al burst de combate
    let disp = 0.022 + u.burst * 0.030;
    let dir = normalize(uv + vec2<f32>(0.0001, 0.0001));

    let cR = caustic_field(flowUv + dir * disp, t, 0.0);
    let cG = caustic_field(flowUv, t, 0.18);
    let cB = caustic_field(flowUv - dir * disp, t, 0.36);

    let prism = vec3<f32>(cR, cG, cB);
    let luma = (cR + cG + cB) / 3.0;
    let silverCore = vec3<f32>(luma) * vec3<f32>(0.96, 0.98, 1.04);

    let chromaEdge = (prism - vec3<f32>(luma)) * (2.65 + u.burst * 1.45);
    let specGlow = spectral_band(luma * 0.45 + u.time * 0.08) * (0.14 + u.burst * 0.22);
    let tinted = mix(vec3<f32>(1.0, 1.0, 1.0), u.tint, 0.32);

    var light = (silverCore * 0.42 + max(chromaEdge + silverCore * 0.25, vec3<f32>(0.0))) * tinted;
    light = light + specGlow * u.tint * (0.35 + luma * 0.22);

    // Anillo prismatico suave al disparar cartas (burst bloom)
    let radial = length(uv);
    let shock = exp(-abs(radial - (0.28 + u.burst * 0.32)) * 9.0) * u.burst * 0.42;
    light = light + u.tint * shock;

    // Destello en cursor con fulgor plateado
    let flare = star_flare(uv - mouse * 0.55, 0.35 + u.burst * 0.55);
    light = light + vec3<f32>(0.95, 0.97, 1.05) * flare;

    // Vineta suave + scanline VHS sutil
    let vig = clamp(1.0 - dot(uv * 0.65, uv * 0.65), 0.0, 1.0);
    let scan = 0.985 + 0.015 * sin(in.pos.y * 1.5 + u.time * 4.0);

    let darkBase = mix(vec3<f32>(0.052, 0.060, 0.082), vec3<f32>(0.105, 0.122, 0.156), vig);
    let darkCol = (darkBase + light * (0.48 + u.burst * 0.34)) * scan;

    let silverBase = mix(vec3<f32>(0.84, 0.86, 0.90), vec3<f32>(0.95, 0.96, 0.98), vig);
    let pearlescent = clamp(
        (silverBase + chromaEdge * (0.38 + u.burst * 0.25) + vec3<f32>(1.0) * flare * 0.45) * scan,
        vec3<f32>(0.0), vec3<f32>(1.0)
    );

    let finalCol = clamp(mix(darkCol, pearlescent, u.lightMode), vec3<f32>(0.0), vec3<f32>(1.0));
    return vec4<f32>(finalCol, 1.0);
}
```

### `src/main.js` (141 líneas | 5.4 KB)

```javascript
import { store, $, addLog, getDominantDeckSet } from './state/gameStore.js';
import { TAPE_MODES, spawnSandboxCard, saveRun } from './engine/shop.js';
import { PrismBackdrop } from './renderer/glslBackdrop.js';
import { CrystalEnemy3D } from './renderer/crystalEnemy3D.js';
import { CardCombatFX } from './renderer/cardCombatFX.js';
import { MenuPrismArt } from './renderer/menuPrismArt.js';
import { SceneTransitionEngine } from './renderer/sceneTransition.js';
import { PrismAudioEngine } from './audio/prismAudio.js';
import { initEncyclopedia } from './ui/encyclopedia.js';
import { hideCardTooltip, clearHoverMergeHighlights } from './ui/tooltipUI.js';
import { hideTraitPopover } from './ui/traitSidebar.js';
import { clearSynergyOverlay } from './ui/synergyOverlay.js';
import { initGlossaryBindings, hideGlossaryTooltip, toggleQuickGlossary } from './ui/glossaryUI.js';
import { refreshActiveWorkspace } from './ui/dragDropUI.js';
import { renderMenu, renderTapeSelector, initMenuBindings } from './scenes/menuScene.js';
import { renderPlanning, renderShopScene, initPlanningAndShopBindings } from './scenes/planningScene.js';
import { renderCombatSceneShell, runCombatSequence, renderResults, syncSpeedUI, initCombatBindings } from './scenes/combatScene.js';
import { openPauseModal, initPauseBindings } from './scenes/pauseModal.js';
import { runLampyrisIntro } from './scenes/introSequence.js';

store.backdrop = new PrismBackdrop($('prism-canvas'));
store.backdrop.init();
store.backdrop.setEnabled(store.settings.shaderEnabled);

store.crystal3D = new CrystalEnemy3D($('enemy-3d-canvas'));
store.cardFX = new CardCombatFX($('combat-fx-canvas'));
store.audio = new PrismAudioEngine();
store.audio.applySettings(store.settings);

const menuArt = new MenuPrismArt($('menu-prism-canvas'));
const sceneTransition = new SceneTransitionEngine($('scene-transition-canvas'));
let hasBooted = false;

function getSceneElement(name) {
  // P1.1: 'planning' y 'combat' comparten la misma escena unificada (#scene-planning)
  if (name === 'combat') return $('scene-planning');
  return $(`scene-${name}`);
}

function renderSceneContent(name) {
  const tabletopEl = $('scene-planning');
  if (tabletopEl) tabletopEl.classList.toggle('is-combat-mode', name === 'combat');

  if (name === 'menu') { renderMenu(); menuArt.start(); }
  if (name === 'tapes') renderTapeSelector();
  if (name === 'planning') renderPlanning();
  if (name === 'combat') renderCombatSceneShell();
  if (name === 'results') renderResults();
  if (name === 'shop') renderShopScene();
}

function setScene(name, { instant = false } = {}) {
  hideCardTooltip();
  hideTraitPopover();
  hideGlossaryTooltip();
  clearHoverMergeHighlights();
  clearSynergyOverlay();
  if (name === 'menu') toggleQuickGlossary(false);

  const prevName = store.currentScene;
  const fromEl = getSceneElement(prevName);
  const targetEl = getSceneElement(name);
  const isTabletopModeToggle =
    (prevName === 'planning' && name === 'combat') ||
    (prevName === 'combat' && name === 'planning');
  const shouldAnimate = hasBooted && !instant && !isTabletopModeToggle && fromEl && targetEl && fromEl !== targetEl;

  hasBooted = true;
  store.currentScene = name;

  if (store.run && ['planning', 'results', 'shop'].includes(name)) {
    store.run.scene = name;
    saveRun(store.run);
  }

  const themeSet = name === 'results'
    ? (store.lastCombatGenre || getDominantDeckSet())
    : name === 'tapes'
      ? (TAPE_MODES[store.tapeCursor]?.defaultSets?.[0] || 'general')
      : getDominantDeckSet();
  store.audio.setSceneContext(name, themeSet);
  store.backdrop.setTheme(themeSet);

  const onTabletop = name === 'planning' || name === 'combat';

  if (shouldAnimate) {
    store.backdrop.pulse(0.65);
    sceneTransition.run(fromEl, targetEl, {
      duration: 600,
      onBeforeReveal: () => renderSceneContent(name),
      onComplete: () => {
        if (!onTabletop) store.crystal3D.stop();
        if (name !== 'combat') store.cardFX.stop();
        if (name !== 'menu') menuArt.stop();
      },
    });
  } else {
    sceneTransition.cancelActive();
    if (!onTabletop) store.crystal3D.stop();
    if (name !== 'combat') store.cardFX.stop();
    if (name !== 'menu') menuArt.stop();
    document.querySelectorAll('.scene').forEach((s) => s.classList.remove('active'));
    if (targetEl) targetEl.classList.add('active');
    renderSceneContent(name);
  }
}

store.setScene = setScene;
store.openPauseModal = openPauseModal;
store.renderPlanning = renderPlanning;
store.renderShopScene = renderShopScene;

store.catalog = initEncyclopedia({
  modalEl: $('catalog-modal'),
  tabsEl: $('album-tabs'),
  progressEl: $('album-progress-pill'),
  filterBarEl: $('catalog-filters'),
  gridEl: $('catalog-grid'),
  panelEl: $('album-panel'),
  subtitleEl: $('catalog-subtitle'),
  closeBtn: $('catalog-close'),
  canSpawn: () => !!store.run && store.settings.sandboxEnabled && ['planning', 'shop'].includes(store.currentScene),
  onSpawnCard: (id) => {
    if (!store.run) return;
    const tl = [];
    if (spawnSandboxCard(store.run, id, tl)) { tl.forEach((m) => addLog(m)); store.audio.playUI('buy'); store.backdrop.pulse(0.4); refreshActiveWorkspace(); }
  },
});

initMenuBindings();
initPlanningAndShopBindings(runCombatSequence);
initCombatBindings();
initPauseBindings();
initGlossaryBindings();

syncSpeedUI();
runLampyrisIntro({
  audio: store.audio,
  backdrop: store.backdrop,
  onRevealMenu: () => setScene('menu', { instant: true }),
});
```

### `src/audio/prismAudio.js` (470 líneas | 25.5 KB)

```javascript
import { getCardDef } from '../data/cards.js';

const MIDI_TO_HZ = (m) => 440 * Math.pow(2, (m - 69) / 12);

const CHORD_PROG = [
  { root: 38, notes: [50, 53, 57, 60, 64] }, // Dm9
  { root: 34, notes: [46, 50, 53, 57, 60] }, // Bbmaj9
  { root: 43, notes: [55, 58, 62, 65, 69] }, // Gm9
  { root: 45, notes: [48, 52, 55, 58, 62] }, // C9 / A7
];

const GENRE_PROFILES = {
  general: {
    name: 'VHS Electro-Jazz Lounge', bpm: 104, swing: 0.032,
    kickSteps:  [1,0,0,0, 0,0,0,0, 1,0,1,0, 0,0,0,0],
    snareSteps: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,1],
    hatSteps:   [1,0,1,0, 1,0,1,0, 1,0,1,0, 1,0,1,0],
    bassSteps:  [1,0,0,1, 0,0,1,0, 0,0,1,0, 0,1,0,0],
    arpSteps:   [1,0,0,0, 0,0,1,0, 0,0,1,0, 0,0,0,1],
    chordWave: 'triangle', bassWave: 'sine', arpWave: 'sine', filterBase: 950, echoMix: 0.24,
  },
  relay: {
    name: 'Prismatic Neon Synthwave', bpm: 116, swing: 0.0,
    kickSteps:  [1,0,0,0, 1,0,0,0, 1,0,0,0, 1,0,0,0],
    snareSteps: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0],
    hatSteps:   [0,0,1,0, 0,0,1,0, 0,0,1,0, 0,0,1,1],
    bassSteps:  [1,0,1,0, 1,0,1,0, 1,0,1,0, 1,0,1,0],
    arpSteps:   [1,1,0,1, 1,0,1,1, 1,1,0,1, 1,0,1,1],
    chordWave: 'sawtooth', bassWave: 'sawtooth', arpWave: 'triangle', filterBase: 1400, echoMix: 0.32,
  },
  gain: {
    name: 'Electro-Jazz Funk', bpm: 114, swing: 0.042,
    kickSteps:  [1,0,0,0, 0,0,1,0, 0,0,1,0, 0,1,0,0],
    snareSteps: [0,0,0,0, 1,0,0,1, 0,1,0,0, 1,0,0,0],
    hatSteps:   [1,1,1,0, 1,0,1,1, 1,1,1,0, 1,0,1,1],
    bassSteps:  [1,0,1,1, 0,1,0,0, 1,0,0,1, 0,1,1,0],
    arpSteps:   [0,0,1,0, 0,1,0,0, 0,0,1,0, 1,0,0,1],
    chordWave: 'triangle', bassWave: 'sawtooth', arpWave: 'square', filterBase: 1250, echoMix: 0.20,
  },
  loop: {
    name: 'Glitch Hyper-Electro', bpm: 124, swing: 0.012,
    kickSteps:  [1,0,0,1, 0,0,1,0, 0,0,1,0, 0,1,0,0],
    snareSteps: [0,0,0,0, 1,0,0,0, 0,0,0,1, 1,0,1,0],
    hatSteps:   [1,1,1,1, 1,0,1,1, 1,1,1,1, 1,1,0,1],
    bassSteps:  [1,1,0,1, 0,0,1,0, 1,0,1,0, 0,1,0,1],
    arpSteps:   [1,1,1,0, 1,1,0,1, 1,1,1,0, 1,0,1,1],
    chordWave: 'square', bassWave: 'square', arpWave: 'sawtooth', filterBase: 1550, echoMix: 0.36,
  },
  sync: {
    name: 'Cyberpunk Retrowave', bpm: 120, swing: 0.0,
    kickSteps:  [1,0,0,0, 1,0,0,0, 1,0,0,0, 1,0,1,0],
    snareSteps: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0],
    hatSteps:   [1,0,1,1, 1,0,1,1, 1,0,1,1, 1,0,1,1],
    bassSteps:  [1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1],
    arpSteps:   [1,0,1,0, 1,0,1,0, 1,0,1,0, 1,1,1,0],
    chordWave: 'sawtooth', bassWave: 'sawtooth', arpWave: 'square', filterBase: 1320, echoMix: 0.28,
  },
  scrap: {
    name: 'Industrial Bitcrush Electro', bpm: 118, swing: 0.0,
    kickSteps:  [1,0,0,0, 1,0,0,1, 1,0,0,0, 1,0,1,0],
    snareSteps: [0,0,1,0, 1,0,0,0, 0,0,1,0, 1,0,0,1],
    hatSteps:   [1,0,1,0, 1,1,1,0, 1,0,1,0, 1,1,0,1],
    bassSteps:  [1,0,1,0, 0,1,1,0, 1,0,0,1, 1,0,1,0],
    arpSteps:   [1,0,0,1, 0,0,1,0, 1,0,0,1, 0,1,0,0],
    chordWave: 'sawtooth', bassWave: 'square', arpWave: 'square', filterBase: 1050, echoMix: 0.22,
  },
  dub: {
    name: 'Space Dub Jazz-Echo', bpm: 106, swing: 0.038,
    kickSteps:  [1,0,0,0, 0,0,0,0, 0,0,1,0, 0,0,0,0],
    snareSteps: [0,0,0,0, 0,0,1,0, 0,0,0,0, 1,0,0,0],
    hatSteps:   [0,0,1,0, 1,0,1,0, 0,0,1,0, 1,0,1,1],
    bassSteps:  [1,0,0,0, 0,0,1,1, 0,0,1,0, 0,1,0,0],
    arpSteps:   [0,0,0,1, 0,0,1,0, 0,0,0,1, 0,1,0,0],
    chordWave: 'triangle', bassWave: 'sine', arpWave: 'sine', filterBase: 1120, echoMix: 0.52,
  },
};

// Presets reutilizables de SFX. Las cartas pueden declarar `sfx: 'preset_id'`,
// una receta inline `{ wave, notes, dur, glide, fm, noise }`, u omitirlo para
// usar automaticamente el fallback por (set, type).
export const SFX_PRESETS = {
  // General & Economia
  clean_pulse:    { wave: 'triangle', notes: [62, 69],                     dur: 0.16, glide: 0,    fm: 0,   noise: 0.05 },
  bright_chime:   { wave: 'sine',     notes: [74, 77, 81],                 dur: 0.20, glide: 60,   fm: 120, noise: 0.08 },
  coin_jingle:    { wave: 'square',   notes: [83, 88, 95],                 dur: 0.13, glide: 0,    fm: 0,   noise: 0.02 },
  coin_chord:     { wave: 'triangle', notes: [74, 79, 83, 86],             dur: 0.18, glide: 0,    fm: 80,  noise: 0.02 },
  patch_sweep:    { wave: 'sine',     notes: [69, 76, 81],                 dur: 0.16, glide: 180,  fm: 60,  noise: 0.06 },
  patch_gold:     { wave: 'triangle', notes: [74, 81, 86, 93],             dur: 0.24, glide: 220,  fm: 140, noise: 0.05 },
  mirror_clone:   { wave: 'sine',     notes: [81, 74, 81, 88],             dur: 0.22, glide: -90,  fm: 210, noise: 0.04 },
  // Relay / Prisma
  crystal_chime:  { wave: 'triangle', notes: [76, 83],                     dur: 0.18, glide: 0,    fm: 240, noise: 0.03 },
  laser_beam:     { wave: 'sawtooth', notes: [69, 76, 81],                 dur: 0.19, glide: 190,  fm: 110, noise: 0.05 },
  flare_bloom:    { wave: 'sine',     notes: [81, 88, 93, 98],             dur: 0.28, glide: 140,  fm: 320, noise: 0.12 },
  prism_sweep:    { wave: 'triangle', notes: [62, 69, 74, 77],             dur: 0.26, glide: 40,   fm: 70,  noise: 0.03 },
  prism_wash:     { wave: 'sawtooth', notes: [62, 65, 69, 74, 81],         dur: 0.34, glide: 90,   fm: 110, noise: 0.08 },
  relay_surge:    { wave: 'sawtooth', notes: [72, 79, 84, 88],             dur: 0.22, glide: 260,  fm: 190, noise: 0.06 },
  cascade_rise:   { wave: 'triangle', notes: [69, 74, 79, 86, 91],         dur: 0.30, glide: 300,  fm: 280, noise: 0.07 },
  prism_finale:   { wave: 'sawtooth', notes: [50, 62, 69, 74, 81, 86],     dur: 0.44, glide: 120,  fm: 350, noise: 0.15 },
  // Gain / Amp
  amp_punch:      { wave: 'sawtooth', notes: [50, 57, 62],                 dur: 0.18, glide: -45,  fm: 90,  noise: 0.04 },
  deep_sub:       { wave: 'sine',     notes: [45, 57, 64, 69],             dur: 0.26, glide: -30,  fm: 140, noise: 0.03 },
  amp_bus:        { wave: 'triangle', notes: [53, 57, 60, 64],             dur: 0.22, glide: 30,   fm: 70,  noise: 0.05 },
  harmonic_swell: { wave: 'triangle', notes: [62, 66, 69, 74],             dur: 0.28, glide: 130,  fm: 180, noise: 0.03 },
  amp_doubler:    { wave: 'sawtooth', notes: [57, 69, 81],                 dur: 0.24, glide: 210,  fm: 220, noise: 0.06 },
  rapid_burst:    { wave: 'square',   notes: [62, 65, 69, 72, 74],         dur: 0.11, glide: 0,    fm: 120, noise: 0.04 },
  strobe_blast:   { wave: 'sawtooth', notes: [50, 62, 74, 77, 81, 86],     dur: 0.22, glide: 180,  fm: 260, noise: 0.10 },
  // Loop / Charge
  electric_zap:   { wave: 'square',   notes: [72, 79, 86],                 dur: 0.14, glide: 320,  fm: 420, noise: 0.10 },
  capacitor_hum:  { wave: 'sawtooth', notes: [55, 67, 79, 86],             dur: 0.24, glide: 280,  fm: 340, noise: 0.09 },
  circuit_tick:   { wave: 'square',   notes: [64, 71, 76, 83],             dur: 0.16, glide: 90,   fm: 240, noise: 0.05 },
  rewind_warp:    { wave: 'sawtooth', notes: [86, 79, 72, 84],             dur: 0.26, glide: -420, fm: 380, noise: 0.14 },
  voltage_rise:   { wave: 'square',   notes: [67, 74, 81, 88],             dur: 0.22, glide: 360,  fm: 500, noise: 0.08 },
  electric_snap:  { wave: 'sawtooth', notes: [79, 86, 91],                 dur: 0.19, glide: -280, fm: 460, noise: 0.13 },
  supernova_boom: { wave: 'sawtooth', notes: [38, 50, 69, 81, 93],         dur: 0.48, glide: -220, fm: 620, noise: 0.22 },
  // Sync
  sync_tick:      { wave: 'square',   notes: [69, 81],                     dur: 0.14, glide: 0,    fm: 180, noise: 0.06 },
  sync_link:      { wave: 'sawtooth', notes: [64, 71, 76],                 dur: 0.16, glide: 80,   fm: 150, noise: 0.05 },
  sync_link_high: { wave: 'sawtooth', notes: [67, 74, 79, 83],             dur: 0.20, glide: 140,  fm: 170, noise: 0.05 },
  sync_bridge:    { wave: 'triangle', notes: [62, 69, 76, 81],             dur: 0.22, glide: 60,   fm: 140, noise: 0.06 },
  sync_daisy:     { wave: 'square',   notes: [69, 74, 77, 81, 86],         dur: 0.24, glide: 110,  fm: 210, noise: 0.05 },
  sync_finale:    { wave: 'sawtooth', notes: [45, 57, 69, 76, 81, 88],     dur: 0.42, glide: 160,  fm: 340, noise: 0.16 },
  // Scrap
  scrap_crush:    { wave: 'square',   notes: [48, 55],                     dur: 0.16, glide: -110, fm: 280, noise: 0.14 },
  scrap_cut:      { wave: 'sawtooth', notes: [52, 59, 64],                 dur: 0.19, glide: -90,  fm: 320, noise: 0.15 },
  scrap_scan:     { wave: 'square',   notes: [57, 64, 69, 74],             dur: 0.20, glide: 0,    fm: 260, noise: 0.12 },
  scrap_fire:     { wave: 'sawtooth', notes: [50, 57, 65, 72],             dur: 0.22, glide: 140,  fm: 380, noise: 0.16 },
  scrap_convert:  { wave: 'square',   notes: [60, 55, 67, 72],             dur: 0.24, glide: 220,  fm: 440, noise: 0.12 },
  scrap_finale:   { wave: 'sawtooth', notes: [45, 57, 62, 69, 74, 81],     dur: 0.36, glide: 190,  fm: 410, noise: 0.18 },
  // Dub
  dub_wash:       { wave: 'triangle', notes: [50, 57, 62, 65],             dur: 0.28, glide: -40,  fm: 110, noise: 0.04 },
  dub_orb:        { wave: 'sine',     notes: [57, 64, 69],                 dur: 0.24, glide: 30,   fm: 140, noise: 0.03 },
  dub_seed:       { wave: 'triangle', notes: [62, 69, 74, 69],             dur: 0.22, glide: 70,   fm: 160, noise: 0.04 },
  dub_master:     { wave: 'triangle', notes: [62, 69, 74, 81, 86],         dur: 0.34, glide: 50,   fm: 240, noise: 0.05 },
  dub_bridge:     { wave: 'sine',     notes: [65, 72, 77, 81],             dur: 0.28, glide: 90,   fm: 190, noise: 0.04 },
  dub_finale:     { wave: 'sawtooth', notes: [38, 50, 62, 69, 74, 86],     dur: 0.46, glide: 110,  fm: 300, noise: 0.14 },
};

export const SET_TYPE_SFX_FALLBACK = {
  general: { SIGNAL: 'clean_pulse',  FILTER: 'prism_sweep',    MOD: 'patch_sweep' },
  relay:   { SIGNAL: 'laser_beam',   FILTER: 'prism_wash',     MOD: 'crystal_chime' },
  gain:    { SIGNAL: 'amp_punch',    FILTER: 'harmonic_swell', MOD: 'amp_bus' },
  loop:    { SIGNAL: 'electric_snap',FILTER: 'electric_zap',   MOD: 'capacitor_hum' },
  sync:    { SIGNAL: 'sync_link',    FILTER: 'sync_daisy',     MOD: 'sync_tick' },
  scrap:   { SIGNAL: 'scrap_fire',   FILTER: 'scrap_scan',     MOD: 'scrap_crush' },
  dub:     { SIGNAL: 'dub_master',   FILTER: 'dub_wash',       MOD: 'dub_orb' },
};

const TYPE_SFX_FALLBACK = {
  SIGNAL: 'clean_pulse',
  FILTER: 'prism_sweep',
  MOD: 'patch_sweep',
};

export function resolveCardSfxRecipe(cardOrId, setKey = 'general', fallbackType = 'SIGNAL') {
  if (typeof cardOrId === 'string' && SFX_PRESETS[cardOrId]) {
    return SFX_PRESETS[cardOrId];
  }
  const def = typeof cardOrId === 'object' && cardOrId ? cardOrId : getCardDef(cardOrId);
  const spec = def?.sfx;

  if (typeof spec === 'string' && SFX_PRESETS[spec]) return SFX_PRESETS[spec];
  if (spec && typeof spec === 'object') {
    return { ...SFX_PRESETS.clean_pulse, ...spec };
  }

  const effSet = def?.set || setKey || 'general';
  const effType = def?.type || fallbackType || 'SIGNAL';
  const presetKey = SET_TYPE_SFX_FALLBACK[effSet]?.[effType] || TYPE_SFX_FALLBACK[effType] || 'clean_pulse';
  return SFX_PRESETS[presetKey] || SFX_PRESETS.clean_pulse;
}

export class PrismAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.musicFilter = null;
    this.delayNode = null;
    this.delayFeedback = null;
    this.delayWet = null;
    this.noiseBuffer = null;

    this.muted = false;
    this.musicVol = 0.48;
    this.sfxVol = 0.72;
    this.activeGenre = 'general';
    this.targetGenre = 'general';
    this.intensity = 0;
    this.sceneMode = 'menu';
    this.comboAccent = 0;

    this.running = false;
    this.stepIndex = 0;
    this.barIndex = 0;
    this.nextNoteTime = 0;
    this.timerId = null;

    const unlock = () => {
      this.ensureStarted();
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
    };
    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });
  }

  ensureStarted() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      if (!this.running) this._startSequencer();
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();

    const comp = this.ctx.createDynamicsCompressor();
    comp.threshold.value = -14; comp.ratio.value = 3.5;

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = this.muted ? 0 : 0.85;
    this.musicGain = this.ctx.createGain();
    this.musicGain.gain.value = this.musicVol;
    this.sfxGain = this.ctx.createGain();
    this.sfxGain.gain.value = this.sfxVol;

    this.musicFilter = this.ctx.createBiquadFilter();
    this.musicFilter.type = 'lowpass';
    this.musicFilter.frequency.value = 950;
    this.musicFilter.Q.value = 1.6;

    this.delayNode = this.ctx.createDelay(1.2);
    this.delayNode.delayTime.value = 0.268;
    this.delayFeedback = this.ctx.createGain();
    this.delayFeedback.gain.value = 0.34;
    this.delayWet = this.ctx.createGain();
    this.delayWet.gain.value = 0.24;

    const delayFilter = this.ctx.createBiquadFilter();
    delayFilter.type = 'bandpass'; delayFilter.frequency.value = 1500; delayFilter.Q.value = 0.8;

    this.musicFilter.connect(this.musicGain);
    this.musicFilter.connect(this.delayNode);
    this.delayNode.connect(delayFilter);
    delayFilter.connect(this.delayFeedback);
    this.delayFeedback.connect(this.delayNode);
    delayFilter.connect(this.delayWet);
    this.delayWet.connect(this.musicGain);

    this.musicGain.connect(comp);
    this.sfxGain.connect(comp);
    comp.connect(this.masterGain);
    this.masterGain.connect(this.ctx.destination);

    const bufLen = this.ctx.sampleRate;
    this.noiseBuffer = this.ctx.createBuffer(1, bufLen, this.ctx.sampleRate);
    const data = this.noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufLen; i++) data[i] = Math.random() * 2 - 1;

    this._startSequencer();
  }

  applySettings({ muted, musicVol, sfxVol }) {
    if (typeof muted === 'boolean') this.muted = muted;
    if (typeof musicVol === 'number') this.musicVol = musicVol;
    if (typeof sfxVol === 'number') this.sfxVol = sfxVol;
    if (this.ctx) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.setTargetAtTime(this.muted ? 0 : 0.85, now, 0.04);
      this.musicGain.gain.setTargetAtTime(this.musicVol, now, 0.05);
      this.sfxGain.gain.setTargetAtTime(this.sfxVol, now, 0.05);
    }
  }

  setSceneContext(scene, dominantSet = 'general') {
    this.sceneMode = scene;
    if (GENRE_PROFILES[dominantSet]) this.targetGenre = dominantSet;
    if (scene === 'menu') { this.targetGenre = 'general'; this.intensity = 0; } else if (scene === 'tapes') { this.intensity = 0.28; }
    else if (scene === 'planning') this.intensity = 0.45;
    else if (scene === 'shop') this.intensity = 0.7;
    else if (scene === 'results') { this.intensity = Math.max(this.intensity, 2.45); this.comboAccent = 0.65; }
    else if (scene === 'combat') this.intensity = 1.0;
    this._updateFilterAndDelay();
  }

  setCombatState({ setKey, milestoneTier = 0, scoreRatio = 0 }) {
    if (setKey && GENRE_PROFILES[setKey]) { this.targetGenre = setKey; this.activeGenre = setKey; }
    this.intensity = Math.min(3.4, 1.0 + milestoneTier * 0.78 + Math.min(1.0, scoreRatio) * 0.65);
    this.comboAccent = Math.min(1.0, this.comboAccent + 0.35);
    this._updateFilterAndDelay();
  }

  _updateFilterAndDelay() {
    if (!this.ctx || !this.musicFilter) return;
    const now = this.ctx.currentTime;
    const prof = GENRE_PROFILES[this.activeGenre] || GENRE_PROFILES.general;
    const cutoff = Math.min(11500, prof.filterBase + this.intensity * 1950 + this.comboAccent * 1600);
    this.musicFilter.frequency.setTargetAtTime(cutoff, now, 0.18);
    const syncedDelay = Math.min(0.65, (60 / prof.bpm) * 0.75);
    this.delayNode.delayTime.setTargetAtTime(syncedDelay, now, 0.22);
    this.delayWet.gain.setTargetAtTime(prof.echoMix + Math.min(0.22, this.intensity * 0.06), now, 0.25);
    this.delayFeedback.gain.setTargetAtTime(this.activeGenre === 'dub' ? 0.56 : 0.32 + this.intensity * 0.04, now, 0.25);
  }

  _startSequencer() {
    if (this.running || !this.ctx) return;
    this.running = true;
    this.nextNoteTime = this.ctx.currentTime + 0.06;
    this.timerId = setInterval(() => this._scheduler(), 35);
  }

  _scheduler() {
    if (!this.ctx || this.ctx.state !== 'running') return;
    while (this.nextNoteTime < this.ctx.currentTime + 0.14) {
      this._scheduleStep(this.stepIndex, this.barIndex, this.nextNoteTime);
      const prof = GENRE_PROFILES[this.activeGenre] || GENRE_PROFILES.general;
      const stepSec = 60 / prof.bpm / 4;
      const swingOffset = (this.stepIndex % 2 === 1) ? prof.swing : -prof.swing * 0.35;
      this.nextNoteTime += Math.max(0.06, stepSec + swingOffset * 0.45);
      this.stepIndex = (this.stepIndex + 1) % 16;
      if (this.stepIndex === 0) {
        this.barIndex = (this.barIndex + 1) % 4;
        this.activeGenre = this.targetGenre;
        this._updateFilterAndDelay();
      }
      this.comboAccent *= 0.92;
    }
  }

  _scheduleStep(step, bar, t) {
    const prof = GENRE_PROFILES[this.activeGenre] || GENRE_PROFILES.general;
    const chord = CHORD_PROG[bar];
    const inten = this.intensity;

    if (step === 0 || (step === 8 && inten >= 0.45)) {
      const vol = step === 0 ? 0.095 : 0.055, dur = step === 0 ? 1.45 : 0.72;
      chord.notes.slice(0, inten >= 1.5 ? 5 : 4).forEach((n, idx) => {
        const detune = (idx % 2 === 0 ? 1 : -1) * (this.activeGenre === 'relay' ? 6 : 3);
        this._playMusicTone(MIDI_TO_HZ(n), t, dur, prof.chordWave, vol * (idx === 0 ? 1.1 : 0.82), detune);
      });
    }
    if (inten >= 0.35 && prof.bassSteps[step]) {
      const oct = (this.activeGenre === 'relay' && step % 4 === 2) ? 12 : 0;
      const note = (this.activeGenre === 'gain' && step === 14) ? chord.root + 7 : chord.root + oct;
      this._playMusicTone(MIDI_TO_HZ(note), t, 0.22, prof.bassWave, 0.14 + Math.min(0.1, inten * 0.03), 0, this.activeGenre === 'scrap' ? 520 : 0);
    }
    if (inten >= 0.4 && prof.kickSteps[step]) this._playKick(t, inten >= 1.0 ? 0.34 : 0.16, this.activeGenre === 'scrap' ? 125 : 150);
    if ((inten >= 0.65 && prof.hatSteps[step]) || (inten >= 2.2 && step % 2 === 1)) {
      this._playHat(t, (step % 4 === 2 ? 0.09 : 0.05) * Math.min(1.5, 0.6 + inten * 0.3), step % 4 === 2 ? 0.065 : 0.03);
    }
    if (inten >= 1.0 && prof.snareSteps[step]) this._playSnare(t, inten >= 1.6 ? 0.20 : 0.11, this.activeGenre === 'dub' || this.activeGenre === 'relay');
    if (inten >= 1.25 && prof.arpSteps[step]) {
      const note = chord.notes[(step + bar) % chord.notes.length] + (inten >= 2.3 ? 12 : 0);
      this._playMusicTone(MIDI_TO_HZ(note), t, 0.15, prof.arpWave, 0.065 + Math.min(0.06, (inten - 1.0) * 0.025), 4);
    }
    if (inten >= 2.8 && (step === 0 || step === 6 || step === 10 || step === 14)) {
      this._playMusicTone(MIDI_TO_HZ(chord.notes[step % chord.notes.length] + 24), t, 0.20, 'sine', 0.055, 0);
    }
  }

  _playMusicTone(freq, t, dur, type, vol, detune = 0, fmHz = 0) {
    const osc = this.ctx.createOscillator(), g = this.ctx.createGain();
    osc.type = type; osc.frequency.setValueAtTime(freq, t);
    if (detune) osc.detune.setValueAtTime(detune, t);
    if (fmHz > 0) {
      const mod = this.ctx.createOscillator(), modG = this.ctx.createGain();
      mod.frequency.setValueAtTime(fmHz, t); modG.gain.setValueAtTime(freq * 0.45, t);
      mod.connect(modG); modG.connect(osc.frequency); mod.start(t); mod.stop(t + dur + 0.02);
    }
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g); g.connect(this.musicFilter); osc.start(t); osc.stop(t + dur + 0.03);
  }

  _playKick(t, vol, startFreq = 148) {
    const osc = this.ctx.createOscillator(), g = this.ctx.createGain();
    osc.type = 'sine'; osc.frequency.setValueAtTime(startFreq, t); osc.frequency.exponentialRampToValueAtTime(42, t + 0.11);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
    osc.connect(g); g.connect(this.musicGain); osc.start(t); osc.stop(t + 0.2);
  }

  _playSnare(t, vol, toEcho = false) {
    if (!this.noiseBuffer) return;
    const src = this.ctx.createBufferSource(); src.buffer = this.noiseBuffer;
    const flt = this.ctx.createBiquadFilter(); flt.type = 'highpass'; flt.frequency.setValueAtTime(1100, t);
    const g = this.ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
    src.connect(flt); flt.connect(g); g.connect(toEcho ? this.musicFilter : this.musicGain); src.start(t); src.stop(t + 0.16);
  }

  _playHat(t, vol, dur) {
    if (!this.noiseBuffer) return;
    const src = this.ctx.createBufferSource(); src.buffer = this.noiseBuffer;
    const flt = this.ctx.createBiquadFilter(); flt.type = 'highpass'; flt.frequency.setValueAtTime(6800, t);
    const g = this.ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(flt); flt.connect(g); g.connect(this.musicGain); src.start(t); src.stop(t + dur + 0.02);
  }

  playCardSFX(cardId, setKey = 'general', comboStep = 0) {
    this.ensureStarted();
    if (!this.ctx || this.muted) return;
    const recipe = resolveCardSfxRecipe(cardId, setKey);
    const now = this.ctx.currentTime;
    const pitchLift = Math.min(7, Math.floor(comboStep * 0.5));
    const spacing = Math.min(0.068, Math.max(0.032, recipe.dur / Math.max(recipe.notes.length, 1)));

    recipe.notes.forEach((midi, idx) => {
      const t = now + idx * spacing;
      const baseHz = MIDI_TO_HZ(midi + pitchLift);
      const osc = this.ctx.createOscillator(), flt = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
      osc.type = recipe.wave; osc.frequency.setValueAtTime(baseHz, t);
      if (recipe.glide) osc.frequency.exponentialRampToValueAtTime(Math.max(40, baseHz + recipe.glide), t + recipe.dur);
      if (recipe.fm > 0) {
        const mod = this.ctx.createOscillator(), modG = this.ctx.createGain();
        mod.type = setKey === 'loop' || setKey === 'scrap' ? 'square' : 'sine';
        mod.frequency.setValueAtTime(recipe.fm, t); modG.gain.setValueAtTime(baseHz * 0.35, t);
        modG.gain.exponentialRampToValueAtTime(1, t + recipe.dur);
        mod.connect(modG); modG.connect(osc.frequency); mod.start(t); mod.stop(t + recipe.dur + 0.03);
      }
      flt.type = 'lowpass';
      flt.frequency.setValueAtTime(setKey === 'relay' || setKey === 'loop' ? 5200 : 3200, t);
      flt.Q.value = setKey === 'gain' || setKey === 'scrap' ? 4.5 : 1.5;

      const peak = 0.22 / Math.sqrt(Math.max(1, recipe.notes.length * 0.55));
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + recipe.dur);
      osc.connect(flt); flt.connect(g); g.connect(this.sfxGain);
      if (setKey === 'dub' || setKey === 'relay' || setKey === 'loop') g.connect(this.delayNode);
      osc.start(t); osc.stop(t + recipe.dur + 0.04);
    });

    if (recipe.noise > 0 && this.noiseBuffer) {
      const src = this.ctx.createBufferSource(); src.buffer = this.noiseBuffer;
      const flt = this.ctx.createBiquadFilter(); flt.type = 'bandpass'; flt.frequency.setValueAtTime(setKey === 'scrap' ? 1400 : 3200, now);
      const ng = this.ctx.createGain(); ng.gain.setValueAtTime(recipe.noise * 0.45, now); ng.gain.exponentialRampToValueAtTime(0.0001, now + recipe.dur * 0.8);
      src.connect(flt); flt.connect(ng); ng.connect(this.sfxGain); src.start(now); src.stop(now + recipe.dur);
    }
  }

  playUI(kind, extra = 0) {
    this.ensureStarted();
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const ping = (midi, delay, dur, wave = 'triangle', vol = 0.16, slide = 0) => {
      const t = now + delay, osc = this.ctx.createOscillator(), g = this.ctx.createGain(), hz = MIDI_TO_HZ(midi);
      osc.type = wave; osc.frequency.setValueAtTime(hz, t);
      if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(40, hz + slide), t + dur);
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(g); g.connect(this.sfxGain); osc.start(t); osc.stop(t + dur + 0.03);
    };

    switch (kind) {
      case 'snap': ping(55, 0, 0.055, 'triangle', 0.18, -140); ping(79, 0.02, 0.04, 'sine', 0.08); break;
      case 'merge': [62, 69, 74, 81, 86].forEach((n, i) => ping(n, i * 0.045, 0.28, 'triangle', 0.18)); break;
      case 'buy': ping(74, 0, 0.09, 'triangle', 0.16); ping(81, 0.06, 0.14, 'sine', 0.18); break;
      case 'eject': ping(67, 0, 0.14, 'sawtooth', 0.14, -220); ping(50, 0.06, 0.14, 'square', 0.10, -80); break;
      case 'reroll': [60, 65, 69, 74].forEach((n, i) => ping(n, i * 0.03, 0.07, 'square', 0.09)); break;
      case 'milestone': { const b = 69 + extra * 5; [b, b + 4, b + 7, b + 12].forEach((n, i) => ping(n, i * 0.04, 0.34, 'sine', 0.2)); break; }
      case 'shield_break': [86, 81, 74, 67].forEach((n, i) => ping(n, i * 0.025, 0.22, 'sawtooth', 0.16, 120)); break;
      case 'shatter':
        ping(38, 0, 0.55, 'sine', 0.32, -32);
        [74, 81, 86, 91, 93, 98].forEach((n, i) => ping(n, i * 0.035, 0.42, 'triangle', 0.15, i % 2 ? 140 : -110));
        if (this.noiseBuffer) {
          const src = this.ctx.createBufferSource(); src.buffer = this.noiseBuffer;
          const flt = this.ctx.createBiquadFilter(); flt.type = 'highpass'; flt.frequency.value = 1800;
          const ng = this.ctx.createGain(); ng.gain.setValueAtTime(0.28, now); ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
          src.connect(flt); flt.connect(ng); ng.connect(this.sfxGain); src.start(now); src.stop(now + 0.6);
        }
        break;
      case 'lose_life': ping(55, 0, 0.24, 'sawtooth', 0.18, -120); ping(46, 0.14, 0.32, 'sawtooth', 0.18, -90); break;
    }
  }
}
```

### `src/data/bosses.js` (206 líneas | 8.0 KB)

```javascript
// ============================================================================
// PRISM TAPE // Enemigos Normales (con afijos ligeros) y Jefes Declarativos
// Sin mecanicas tediosas de reordenamiento inverso; cada encuentro reta
// el armado de builds, sinonimias, economia o ritmo de disparos.
// ============================================================================

export const NORMAL_ANOMALIES = [
  {
    id: 'anom_ico', name: 'Prisma Icosaedro', baseTheme: 'white', shape: 'icosahedron',
    ruleTitle: 'Faceta Multi-Pulso',
    ruleDesc: 'Ataques de <strong>2+ pulsos</strong> ganan <strong>+20% dano</strong>; ataques de 1 solo pulso infligen <strong>-15%</strong>.',
    onModifyDamage(ctx) {
      if (ctx.shot.hits >= 2) {
        ctx.shot.output *= 1.20;
        ctx.shot.displayMult *= 1.20;
        ctx.addNote('Faceta +20%');
      } else {
        ctx.shot.output *= 0.85;
        ctx.shot.displayMult *= 0.85;
        ctx.addNote('Faceta -15%');
      }
    },
  },
  {
    id: 'anom_spire', name: 'Aguja Obsidiana', baseTheme: 'black', shape: 'bipyramid',
    ruleTitle: 'Enfoque Unico',
    ruleDesc: 'Ataques de <strong>1 solo pulso</strong> ganan <strong>+25% dano</strong>; ataques de 3+ pulsos infligen <strong>-15%</strong>.',
    onModifyDamage(ctx) {
      if (ctx.shot.hits === 1) {
        ctx.shot.output *= 1.25;
        ctx.shot.displayMult *= 1.25;
        ctx.addNote('Enfoque +25%');
      } else if (ctx.shot.hits >= 3) {
        ctx.shot.output *= 0.85;
        ctx.shot.displayMult *= 0.85;
        ctx.addNote('Enfoque -15%');
      }
    },
  },
  {
    id: 'anom_hex', name: 'Cristal Hexagonal', baseTheme: 'white', shape: 'hex_prism',
    ruleTitle: 'Escudo de Resonancia',
    ruleDesc: 'Reduce un <strong>-25% el dano</strong> hasta que se haya activado al menos <strong>1 carta FILTER</strong> en el combate.',
    onCombatStart(ctx) {
      ctx.state.usedFlags.hex_filter_seen = false;
    },
    onAfterFilter(ctx) {
      ctx.state.usedFlags.hex_filter_seen = true;
    },
    onModifyDamage(ctx) {
      if (!ctx.state.usedFlags.hex_filter_seen) {
        ctx.shot.output *= 0.75;
        ctx.shot.displayMult *= 0.75;
        ctx.addNote('Sin FILTER -25%');
      }
    },
  },
  {
    id: 'anom_twin', name: 'Nucleo Dual', baseTheme: 'black', shape: 'twin_octa',
    ruleTitle: 'Eco Singular',
    ruleDesc: 'Cintas <strong>unicas</strong> en el Deck ganan <strong>+20% mult</strong>; copias repetidas pierden <strong>-20% mult</strong>.',
    onBeforeFire(ctx) {
      const cnt = ctx.state.nameCounts[ctx.inst.cardId] || 1;
      if (cnt === 1) {
        ctx.shot.mult += 0.20;
        ctx.addNote('Unica +20%');
      } else {
        ctx.shot.mult -= 0.20;
        ctx.addNote('Repetida -20%');
      }
    },
  },
  {
    id: 'anom_void', name: 'Lente Vacio', baseTheme: 'white', shape: 'torus_lens',
    ruleTitle: 'Espacio Limpio',
    ruleDesc: 'Otorga <strong>+25% mult global</strong> por cada <strong>slot vacio</strong> en tu Deck (recompensa mazos compactos).',
    onCombatStart(ctx) {
      const emptyCount = ctx.line.filter((c) => !c).length;
      if (emptyCount > 0) ctx.state.globalMult += emptyCount * 0.25;
    },
  },
  {
    id: 'anom_prism', name: 'Monolito Armonico', baseTheme: 'black', shape: 'star_crystal',
    ruleTitle: 'Cruce Espectral',
    ruleDesc: 'Si tienes <strong>2+ Sets distintos</strong> en el Deck, las cartas <strong>[OUTRO]</strong> ganan <strong>+45% mult</strong>.',
    onBeforeFire(ctx) {
      if (ctx.isOutro && ctx.state.distinctSetCount >= 2) {
        ctx.shot.mult += 0.45;
        ctx.addNote('Cruce +45%');
      }
    },
  },
];

export const BOSS_DEFS = [
  {
    id: 'dead_slot', name: 'MONOLITO FRACTURADO', ruleTitle: 'Cabezal Desalineado',
    ruleDesc: 'El <strong>Slot 03</strong> queda bloqueado por interferencia y la cinta colocada ahi <strong>no se activara</strong>.',
    baseTheme: 'white', shape: 'boss_monolith', disabledSlot: 2,
    isSlotBlocked(slot) { return slot === this.disabledSlot; },
  },
  {
    id: 'hit_shield', name: 'OCTAEDRO BLINDADO', ruleTitle: 'Blindaje de Frecuencia',
    ruleDesc: 'Reduce un <strong>-45%</strong> el dano recibido hasta que acumules <strong>6 golpes (hits)</strong> totales; al 6.o golpe el escudo se rompe.',
    baseTheme: 'white', shape: 'boss_tesseract', shieldHits: 6,
    onCombatStart(ctx) {
      ctx.state.shieldBroken = false;
    },
    onModifyDamage(ctx) {
      const req = this.shieldHits || 6;
      if (!ctx.state.shieldBroken) {
        const nextTotal = ctx.state.totalHitsLanded + ctx.shot.hits;
        if (nextTotal >= req) {
          ctx.state.shieldBroken = true;
          ctx.shot.shieldJustBroke = true;
          ctx.addNote('ESCUDO ROTO');
        } else {
          ctx.shot.output *= 0.55;
          ctx.shot.displayMult *= 0.55;
          ctx.addNote(`Blindaje ${nextTotal}/${req}`);
        }
      }
    },
  },
  {
    id: 'charge_leech', name: 'SIFON VOLTAICO', ruleTitle: 'Drenaje de Carga',
    ruleDesc: 'Cada <strong>CHARGE</strong> vale <strong>-35% menos</strong> y el jefe drena <strong>2 CHARGE</strong> tras cada SIGNAL sin retencion.',
    baseTheme: 'black', shape: 'boss_orbital',
    onCombatStart(ctx) {
      ctx.state.chargeValue = Number((ctx.state.chargeValue * 0.65).toFixed(4));
    },
    onAfterFire(ctx) {
      if (ctx.state.charge > 0 && ctx.shot.retainChargeRatio <= 0) {
        ctx.state.charge = Math.max(0, ctx.state.charge - 2);
        ctx.addNote('Sifon -2 CHG');
      }
    },
  },
  {
    id: 'filter_drain', name: 'VACIO ESPECTRAL', ruleTitle: 'Atenuador de Filtros',
    ruleDesc: 'Cada carta <strong>FILTER</strong> que se active resta <strong>-20%</strong> al multiplicador global de la ronda.',
    baseTheme: 'black', shape: 'boss_hourglass',
    onAfterFilter(ctx) {
      ctx.state.globalMult -= 0.20;
      ctx.addNote('JEFE -20%');
    },
  },
  {
    id: 'rarity_tax', name: 'CRISTAL ARISTOCRATA', ruleTitle: 'Barrera de Frecuencia',
    ruleDesc: 'Las cintas <strong>1*</strong> pierden <strong>-35% mult</strong>, pero las cintas <strong>3* y 4*</strong> ganan <strong>+25% mult</strong>.',
    baseTheme: 'white', shape: 'boss_crown',
    onBeforeFire(ctx) {
      if (ctx.isHybridCard(ctx.def)) return;
      const rar = ctx.inst.rarity || ctx.def.rarity || 1;
      if (rar <= 1) {
        ctx.shot.mult -= 0.35;
        ctx.addNote('1* -35%');
      } else if (rar >= 3) {
        ctx.shot.mult += 0.25;
        ctx.addNote('3*+ +25%');
      }
    },
  },
  {
    id: 'adaptive_shell', name: 'PRISMA ADAPTATIVO', ruleTitle: 'Coraza Reactiva',
    ruleDesc: 'Al superar el <strong>50% de la cuota</strong>, endurece su coraza (<strong>-25% dano</strong> restante), pero cada golpe posterior da <strong>+1 CR</strong> (max 3).',
    baseTheme: 'black', shape: 'boss_nexus',
    onModifyDamage(ctx) {
      const halfQuota = Math.floor((ctx.quota || 100) * 0.5);
      if (ctx.state.totalLumens >= halfQuota) {
        ctx.shot.output *= 0.75;
        ctx.shot.displayMult *= 0.75;
        const used = ctx.state.slotProcs.adaptive_cr || 0;
        if (used < 3) {
          ctx.state.slotProcs.adaptive_cr = used + 1;
          ctx.state.creditsEarned += 1;
          ctx.addNote('Coraza -25% / +1 CR');
        } else {
          ctx.addNote('Coraza -25%');
        }
      }
    },
  },
];

export const BOSS_MAP = Object.fromEntries(BOSS_DEFS.map((b) => [b.id, b]));
export const ANOMALY_MAP = Object.fromEntries(NORMAL_ANOMALIES.map((a) => [a.id, a]));

export function getBossDef(id) { return BOSS_MAP[id] || null; }
export function getAnomalyDef(id) { return ANOMALY_MAP[id] || null; }

export function resolveEncounterDef(roundEncounter) {
  if (!roundEncounter) return null;
  if (roundEncounter.isBoss) {
    const def = getBossDef(roundEncounter.id) || BOSS_DEFS[0];
    return { ...def, ...roundEncounter, isBoss: true };
  }
  const anom = getAnomalyDef(roundEncounter.id) || NORMAL_ANOMALIES[0];
  return { ...anom, ...roundEncounter, isBoss: false };
}

export function resolveBossDef(roundEncounter) {
  return resolveEncounterDef(roundEncounter);
}

export function isBossRound(round) { return round > 0 && round % 3 === 0; }
```

### `src/data/cardMods.js` (169 líneas | 6.6 KB)

```javascript
// ============================================================================
// PRISM TAPE // Registro Declarativo de Modificadores / Grabados de Carta
// Consumibles arrastrables sobre cualquier carta para alterarla toda la run.
// Agregar un nuevo modificador solo requiere anadir su objeto aqui.
// ============================================================================

export const CARD_MODS = [
  {
    id: 'chrome_etch',
    name: 'Grabado Cromado',
    shortLabel: '+1 HIT',
    cost: 6,
    rarity: 2,
    accent: '#38bdf8',
    glyph: `<polygon points="12,3 20,12 12,21 4,12" fill="currentColor" fill-opacity="0.16"/><line x1="12" y1="6.5" x2="12" y2="17.5"/><line x1="8" y1="12" x2="16" y2="12"/>`,
    desc: 'Anade <strong>+1 Pulso (Hit)</strong> permanente cada vez que esta cinta dispara.',
    onBeforeFire(ctx) {
      ctx.shot.hits += 1;
      ctx.addNote('Cromo +1H');
    },
  },
  {
    id: 'holo_prism',
    name: 'Laminado Prisma',
    shortLabel: 'HOLO',
    cost: 6,
    rarity: 2,
    accent: '#5be2ff',
    glyph: `<polygon points="12,3.5 21,19 3,19" fill="currentColor" fill-opacity="0.16"/><line x1="12" y1="3.5" x2="15.5" y2="19"/><line x1="12" y1="3.5" x2="8.5" y2="19"/>`,
    desc: 'Otorga <strong>+55% mult</strong> adicional cada vez que esta cinta emite.',
    onBeforeFire(ctx) {
      ctx.shot.mult += 0.55;
      ctx.addNote('Holo +55%');
    },
  },
  {
    id: 'gold_foil',
    name: 'Grabado Dorado',
    shortLabel: 'ORO',
    cost: 5,
    rarity: 2,
    accent: '#fde047',
    glyph: `<polygon points="8,3 16,3 21,8 21,16 16,21 8,21 3,16 3,8" fill="currentColor" fill-opacity="0.18"/><circle cx="12" cy="12" r="4"/><line x1="12" y1="6.5" x2="12" y2="17.5"/>`,
    desc: 'Genera <strong>+2 CR</strong> cada vez que esta cinta se activa (max 2 veces por pista).',
    onBeforeSlot(ctx) {
      const key = `mod_gold_${ctx.slot}`;
      const used = ctx.state.slotProcs[key] || 0;
      if (used < 2) {
        ctx.state.slotProcs[key] = used + 1;
        ctx.state.creditsEarned += 2;
        ctx.addNote('Oro +2 CR');
      }
    },
  },
  {
    id: 'magnetic_seal',
    name: 'Sello Magnetico',
    shortLabel: 'SCRAP',
    cost: 4,
    rarity: 1,
    accent: '#ff8e52',
    glyph: `<path d="M6 5 V13 A6 6 0 0 0 18 13 V5" fill="none"/><line x1="4" y1="7" x2="8" y2="7"/><line x1="16" y1="7" x2="20" y2="7"/><polygon points="12,10 15,15 9,15" fill="currentColor" fill-opacity="0.35"/>`,
    desc: 'Anade <strong>[SCRAP]</strong> a esta carta: al venderla en EJECT otorga <strong>+12 BANDWIDTH permanente</strong>.',
    onEject(run, card, { def, log }) {
      const bonus = 12 * (card.rank || 1);
      run.permBandwidth = Math.min(9999, (run.permBandwidth || 0) + bonus);
      log(`[SELLO SCRAP] ${def?.name || 'Cinta'} -> +${bonus} BW perm`);
    },
  },
  {
    id: 'intro_tag',
    name: 'Etiqueta INTRO',
    shortLabel: 'INTRO',
    cost: 5,
    rarity: 2,
    accent: '#5be2ff',
    overrideIntro: true,
    glyph: `<line x1="5" y1="5" x2="5" y2="19" stroke-width="2.4"/><polygon points="9,6 20,12 9,18" fill="currentColor" fill-opacity="0.24"/>`,
    desc: 'Esta carta siempre cuenta como <strong>[INTRO]</strong> sin importar su slot y gana <strong>+20% mult</strong>.',
    onBeforeFire(ctx) {
      ctx.shot.mult += 0.20;
      ctx.addNote('Etiq. INTRO');
    },
  },
  {
    id: 'outro_tag',
    name: 'Etiqueta OUTRO',
    shortLabel: 'OUTRO',
    cost: 5,
    rarity: 2,
    accent: '#ff7cc8',
    overrideOutro: true,
    glyph: `<polygon points="4,6 15,12 4,18" fill="currentColor" fill-opacity="0.24"/><line x1="19" y1="5" x2="19" y2="19" stroke-width="2.4"/>`,
    desc: 'Esta carta siempre cuenta como <strong>[OUTRO]</strong> sin importar su slot y gana <strong>+20% mult</strong>.',
    onBeforeFire(ctx) {
      ctx.shot.mult += 0.20;
      ctx.addNote('Etiq. OUTRO');
    },
  },
  {
    id: 'echo_etch',
    name: 'Cinta Resonante',
    shortLabel: 'ECHO',
    cost: 6,
    rarity: 2,
    accent: '#45ebd0',
    grantEchoTag: true,
    glyph: `<circle cx="12" cy="12" r="3" fill="currentColor" fill-opacity="0.3"/><path d="M7.5 7.5 A6.5 6.5 0 0 0 7.5 16.5"/><path d="M16.5 7.5 A6.5 6.5 0 0 1 16.5 16.5"/><path d="M4.5 4.5 A10.5 10.5 0 0 0 4.5 19.5" stroke-opacity="0.6"/><path d="M19.5 4.5 A10.5 10.5 0 0 1 19.5 19.5" stroke-opacity="0.6"/>`,
    desc: 'Anade <strong>[ECHO]</strong> a la carta, otorga <strong>+18 GAIN</strong> antes de disparar y suma su dano al pozo ECHO.',
    onBeforeSlot(ctx) {
      const g = ctx.addGain(18);
      ctx.addNote(`Reson. +${g} GN`);
    },
  },
  {
    id: 'charge_coat',
    name: 'Capa Voltaica',
    shortLabel: '+6 CHG',
    cost: 6,
    rarity: 3,
    accent: '#a77dff',
    unlockCondition: { id: 'mod_charge_coat', text: 'Genera 25 CHARGE en un combate' },
    glyph: `<polygon points="13.5,2.5 5.5,13 11.5,13 10.5,21.5 18.5,11 12.5,11" fill="currentColor" fill-opacity="0.28"/>`,
    desc: 'Inyecta <strong>+6 CHARGE</strong> justo antes de activar esta cinta.',
    onBeforeSlot(ctx) {
      ctx.addCharge(6);
      ctx.addNote('Volt +6 CHG');
    },
  },
  {
    id: 'twin_pulse',
    name: 'Doble Lectura',
    shortLabel: 'x2 ACT',
    cost: 10,
    rarity: 4,
    accent: '#ff7cc8',
    unlockCondition: { id: 'mod_twin_pulse', text: 'Vence a 2 Jefes en total' },
    glyph: `<polygon points="3.5,6 11.5,12 3.5,18" fill="currentColor" fill-opacity="0.24"/><polygon points="12.5,6 20.5,12 12.5,18" fill="currentColor" fill-opacity="0.24"/>`,
    desc: 'Esta cinta se activa <strong>+1 vez adicional</strong> por combate.',
    getExtraExecutions() {
      return 1;
    },
  },
  {
    id: 'overclock_etch',
    name: 'Nucleo Overdrive',
    shortLabel: 'OVD',
    cost: 8,
    rarity: 3,
    accent: '#c084fc',
    unlockCondition: { id: 'mod_overclock', text: 'Emite 15,000+ LM en un combate' },
    glyph: `<polygon points="12,2.5 20,7 20,17 12,21.5 4,17 4,7" fill="currentColor" fill-opacity="0.12"/><polygon points="12,6.5 14,10.2 18,12 14,13.8 12,17.5 10,13.8 6,12 10,10.2" fill="currentColor" fill-opacity="0.45"/>`,
    desc: 'Otorga <strong>+45 dano base</strong> y <strong>+45% mult</strong> a esta cinta.',
    onBeforeFire(ctx) {
      ctx.shot.base += 45;
      ctx.shot.mult += 0.45;
      ctx.addNote('Overdrive');
    },
  },
];

export const CARD_MOD_MAP = Object.fromEntries(CARD_MODS.map((m) => [m.id, m]));
export function getCardModDef(id) { return CARD_MOD_MAP[id] || null; }

export function renderModIconSvg(modId, className = 'mod-svg') {
  const def = getCardModDef(modId);
  const glyph = def?.glyph || `<circle cx="12" cy="12" r="7"/>`;
  return `<svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${glyph}</svg>`;
}
```

### `src/data/cards.js` (66 líneas | 2.9 KB)

```javascript
import { RARITY_META, SET_META, SET_GUIDES, ALL_PLAYABLE_SETS } from './sets.js';
import { GENERAL_CARDS } from './cards/general.js';
import { RELAY_CARDS } from './cards/relay.js';
import { GAIN_CARDS } from './cards/gain.js';
import { LOOP_CARDS } from './cards/loop.js';
import { SYNC_CARDS } from './cards/sync.js';
import { SCRAP_CARDS } from './cards/scrap.js';
import { DUB_CARDS } from './cards/dub.js';
import { HYBRID_CARDS, findHybridBySets } from './cards/hybrids.js';

export { RARITY_META, SET_META, SET_GUIDES, ALL_PLAYABLE_SETS, HYBRID_CARDS, findHybridBySets };

// Condiciones de desbloqueo gradual (estilo Balatro) para cartas avanzadas 3* / 4*.
// Las cartas base de cada set siempre estan disponibles desde la primera partida.
export const CARD_UNLOCK_RULES = {
  overclock_relay:   { text: 'Gana 3 combates en total' },
  optical_cascade:   { text: 'Emite 5,000+ LM en un solo combate' },
  prism_finale:      { text: 'Vence a 2 Jefes en total' },
  strobe_splitter:   { text: 'Alcanza 65 GAIN en un combate' },
  auto_rewind:       { text: 'Logra 8 activaciones en un solo combate' },
  supernova_head:    { text: 'Genera 22 CHARGE en un combate' },
  master_out:        { text: 'Alcanza 10 cargas SYNC en un combate' },
  bitrate_converter: { text: 'Recicla 3 cintas [SCRAP] en EJECT' },
  infinite_tape:     { text: 'Acumula 25 BANDWIDTH en una partida' },
  chromatic_burn:    { text: 'Realiza 6 fusiones en una partida' },
  gold_master_patch: { text: 'Asciende una cinta a rango MK.III' },
  mirror_dub:        { text: 'Completa tu primera Cinta (Pista 09)' },
};

export const BASE_CARDS = [
  ...GENERAL_CARDS, ...RELAY_CARDS, ...GAIN_CARDS,
  ...LOOP_CARDS, ...SYNC_CARDS, ...SCRAP_CARDS, ...DUB_CARDS,
];

export const CARDS = [...BASE_CARDS, ...HYBRID_CARDS];

export const CARD_MAP = Object.fromEntries(CARDS.map((c) => [c.id, c]));
export function getCardDef(id) { return CARD_MAP[id] || null; }
export function rankIdx(rank) { return Math.min(Math.max((rank || 1) - 1, 0), 2); }
export function rankLabel(rank) { return ['MK.I', 'MK.II', 'MK.III', 'MK.IV'][Math.min(Math.max((rank || 1) - 1, 0), 3)]; }

export function getCardSets(def) {
  if (!def) return ['general'];
  if (Array.isArray(def.sets) && def.sets.length > 0) return def.sets;
  return def.set ? [def.set] : ['general'];
}

export function isHybridCard(def) {
  return Boolean(def && (def.isHybrid || getCardSets(def).length > 1));
}

export function cardMatchesSet(def, setKey) {
  return getCardSets(def).includes(setKey);
}

export function getCardUnlockRule(cardId) {
  return CARD_UNLOCK_RULES[cardId] || null;
}

export function getCardFilterBadge(def, r = 0, isIntro = false) {
  if (!def) return 'BUFF';
  if (typeof def.filterBadge === 'function') return def.filterBadge(r, isIntro);
  if (typeof def.filterBadge === 'string') return def.filterBadge;
  if (def.tags?.includes('PATCH')) return def.params?.targetRank === 1 ? 'MK.I->II' : 'MK.II->III';
  return 'BUFF';
}
```

### `src/data/hardware.js` (203 líneas | 8.5 KB)

```javascript
// ============================================================================
// PRISM TAPE // Modificadores Globales de Deck (Hardware / Reliquias)
// 3 ranuras pasivas en el reproductor que rompen reglas globales de la run.
// Agregar una nueva reliquia solo requiere anadir su objeto declarativo aqui.
// ============================================================================

export const HARDWARE_DEFS = [
  {
    id: 'hw_filter_pulse',
    code: 'HW-01',
    name: 'Bus Activo',
    shortName: 'Filter Dano',
    slotBadge: 'BUS',
    cost: 11,
    rarity: 3,
    accent: '#5be2ff',
    glyph: `<line x1="3" y1="8" x2="21" y2="8"/><line x1="3" y1="16" x2="21" y2="16"/><polygon points="12,4 16.5,12 12,20 7.5,12" fill="currentColor" fill-opacity="0.26"/>`,
    affectsSlot({ def }) { return def?.type === 'FILTER'; },
    desc: 'Cada carta <strong>FILTER</strong> tambien emite un pulso de <strong>55 + GAIN</strong> Lumens multiplicado por tu mult global.',
    onAfterFilter(ctx) {
      const base = 55 + ctx.state.gain;
      const mult = Math.max(0.5, 1 + ctx.state.globalMult);
      const dmg = Math.round(base * mult);
      ctx.state.totalLumens += dmg;
      ctx.curSlotStats[ctx.slot].totalDamage += dmg;
      ctx.addNote(`Bus +${dmg} LM`);
    },
  },
  {
    id: 'hw_eject_amp',
    code: 'HW-02',
    name: 'Reciclador Gain',
    shortName: 'Eject +3 GN',
    slotBadge: 'EJECT',
    cost: 9,
    rarity: 2,
    accent: '#45ebd0',
    glyph: `<polygon points="12,4 19,12 5,12" fill="currentColor" fill-opacity="0.22"/><rect x="5" y="15" width="14" height="3" rx="1"/><line x1="7" y1="21" x2="17" y2="21"/>`,
    desc: 'Vender cualquier carta en <strong>EJECT</strong> otorga ademas <strong>+3 GAIN permanente</strong>.',
    onEjectAny(run, { log }) {
      run.permGain = Math.min(9999, (run.permGain || 0) + 3);
      log('[HARDWARE] Reciclador Gain -> +3 GAIN perm');
    },
  },
  {
    id: 'hw_gold_interest',
    code: 'HW-03',
    name: 'Interes Optico',
    shortName: '+CR Ahorro',
    slotBadge: '+CR',
    cost: 10,
    rarity: 2,
    accent: '#fde047',
    glyph: `<ellipse cx="12" cy="7" rx="7" ry="3" fill="currentColor" fill-opacity="0.2"/><path d="M5 7 V12 C5 13.7 8.1 15 12 15 C15.9 15 19 13.7 19 12 V7"/><path d="M5 12 V17 C5 18.7 8.1 20 12 20 C15.9 20 19 18.7 19 17 V12"/>`,
    desc: 'Al ganar un combate recibes <strong>+1 CR</strong> por cada <strong>5 CR</strong> ahorrados (maximo +5 CR).',
    onCombatVictory(run) {
      return Math.min(5, Math.floor((run.credits || 0) / 5));
    },
  },
  {
    id: 'hw_double_intro',
    code: 'HW-04',
    name: 'Pre-Cabezal Dual',
    shortName: '01+02 INTRO',
    slotBadge: 'INTRO',
    cost: 10,
    rarity: 2,
    accent: '#5be2ff',
    glyph: `<line x1="4" y1="5" x2="4" y2="19" stroke-width="2.2"/><polygon points="8,6.5 14,12 8,17.5" fill="currentColor" fill-opacity="0.25"/><polygon points="14.5,6.5 20.5,12 14.5,17.5" fill="currentColor" fill-opacity="0.25"/>`,
    affectsSlot({ slot }) { return slot === 0 || slot === 1; },
    desc: 'Tanto el <strong>Slot 01</strong> como el <strong>Slot 02</strong> cuentan como <strong>[INTRO]</strong> en combate.',
    isSlotIntro(ctx) {
      return ctx.orderIdx === 0 || ctx.orderIdx === 1;
    },
  },
  {
    id: 'hw_bw_density',
    code: 'HW-05',
    name: 'Alta Densidad',
    shortName: 'BW c/7',
    slotBadge: 'BW/7',
    cost: 12,
    rarity: 3,
    accent: '#ff8e52',
    glyph: `<rect x="3" y="5" width="18" height="14" rx="2.5" fill="currentColor" fill-opacity="0.12"/><line x1="7" y1="8.5" x2="7" y2="15.5"/><line x1="10.3" y1="7" x2="10.3" y2="17"/><line x1="13.7" y1="7" x2="13.7" y2="17"/><line x1="17" y1="8.5" x2="17" y2="15.5"/>`,
    desc: 'Reduce el umbral de <strong>BANDWIDTH</strong> de 10 a <strong>7</strong> (+1 Pulso global cada 7 BW).',
    getBandwidthDivisor() { return 7; },
  },
  {
    id: 'hw_charge_bank',
    code: 'HW-06',
    name: 'Supercondensador',
    shortName: '+6 CHG/+12 GN',
    slotBadge: 'CHG',
    cost: 10,
    rarity: 2,
    accent: '#a77dff',
    glyph: `<line x1="3" y1="12" x2="9" y2="12"/><line x1="15" y1="12" x2="21" y2="12"/><line x1="9" y1="5" x2="9" y2="19" stroke-width="2.4"/><line x1="15" y1="5" x2="15" y2="19" stroke-width="2.4"/><polygon points="12.5,8 10.2,12 12.2,12 11.5,16 13.8,12 11.8,12" fill="currentColor"/>`,
    desc: 'Inicias cada combate con <strong>+6 CHARGE</strong> y <strong>+12 GAIN</strong> instantaneos.',
    onCombatStart(ctx) {
      ctx.state.charge = Math.min(9999, ctx.state.charge + 6);
      ctx.state.gain = Math.min(9999, ctx.state.gain + 12);
    },
  },
  {
    id: 'hw_merge_forge',
    code: 'HW-07',
    name: 'Forja de Fusion',
    shortName: 'Merge +Base',
    slotBadge: 'FORJA',
    cost: 11,
    rarity: 3,
    accent: '#ffd269',
    glyph: `<polygon points="12,3 20,17 4,17" fill="currentColor" fill-opacity="0.14"/><polygon points="12,21 20,7 4,7" fill="currentColor" fill-opacity="0.14"/><circle cx="12" cy="12" r="2.2" fill="currentColor"/>`,
    desc: 'Al fusionar cualquier cinta, ganas <strong>+2 CR</strong> y esa cinta recibe <strong>+18 dano base permanente</strong>.',
    onAnyCardMerge(run, card, { log }) {
      run.credits += 2;
      if (!card.bonusStats) card.bonusStats = { base: 0, hits: 0, mult: 0 };
      card.bonusStats.base += 18;
      log('[HARDWARE] Forja -> +2 CR y +18 Base perm');
    },
  },
  {
    id: 'hw_hybrid_catalyst',
    code: 'HW-08',
    name: 'Catalizador Hibrido',
    shortName: 'Hib +75%/+1H',
    slotBadge: 'HIB+',
    cost: 13,
    rarity: 4,
    accent: '#ff7cc8',
    unlockCondition: { id: 'hw_hybrid_catalyst', text: 'Forja tu primera Carta Hibrida' },
    glyph: `<circle cx="9.2" cy="12" r="5.5" fill="currentColor" fill-opacity="0.16"/><circle cx="14.8" cy="12" r="5.5" fill="currentColor" fill-opacity="0.16"/><circle cx="12" cy="12" r="1.8" fill="currentColor"/>`,
    affectsSlot({ isHybrid }) { return !!isHybrid; },
    desc: 'Todas tus <strong>Cartas Hibridas</strong> ganan <strong>+75% mult</strong> y <strong>+1 Pulso</strong> adicional.',
    onBeforeFire(ctx) {
      if (ctx.isHybridCard(ctx.def)) {
        ctx.shot.mult += 0.75;
        ctx.shot.hits += 1;
        ctx.addNote('Catalizador +75%');
      }
    },
  },
  {
    id: 'hw_head_overclock',
    code: 'HW-09',
    name: 'Chasis Overclock',
    shortName: 'Cabezal +35%',
    slotBadge: '+35%',
    cost: 12,
    rarity: 3,
    accent: '#c084fc',
    glyph: `<rect x="4" y="6" width="16" height="12" rx="3" fill="currentColor" fill-opacity="0.14"/><circle cx="12" cy="12" r="3.5"/><path d="M9 3 H15 M9 21 H15"/>`,
    affectsSlot({ headInst }) { return !!headInst; },
    desc: 'Cualquier slot con un <strong>Cabezal Optico</strong> instalado gana <strong>+35% mult</strong> adicional.',
    onBeforeFire(ctx) {
      if (ctx.headDef) {
        ctx.shot.mult += 0.35;
        ctx.addNote('Chasis +35%');
      }
    },
  },
  {
    id: 'hw_ring_loop',
    code: 'HW-10',
    name: 'Bucle Circular',
    shortName: '06 -> 01 SYNC',
    slotBadge: 'LOOP',
    cost: 14,
    rarity: 4,
    accent: '#ff9c52',
    unlockCondition: { id: 'hw_ring_loop', text: 'Completa una Cinta (Pista 09)' },
    glyph: `<path d="M18.5 9 A7 7 0 1 0 19 13.5"/><polyline points="16 5.5 19 9 15 10.5"/><circle cx="12" cy="12" r="2.2" fill="currentColor"/>`,
    affectsSlot({ slot }) { return slot === 5; },
    desc: 'El <strong>Slot 06</strong> conserva <strong>SYNC</strong> sin cortarse por huecos y otorga <strong>+50% mult</strong> al <strong>[OUTRO]</strong>.',
    onCombatStart(ctx) {
      ctx.state.syncBridgeFilters = true;
      ctx.state.outroBonusMult += 0.50;
    },
  },
];

export const HARDWARE_MAP = Object.fromEntries(HARDWARE_DEFS.map((h) => [h.id, h]));
export function getHardwareDef(id) { return HARDWARE_MAP[id] || null; }

export function renderHardwareIconSvg(hwId, className = 'hw-svg') {
  const def = getHardwareDef(hwId);
  const glyph = def?.glyph || `<rect x="4" y="4" width="16" height="16" rx="3"/>`;
  return `<svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${glyph}</svg>`;
}

export function getSlotHardwareEnhancements(run, slotIdx, { def = null, headInst = null, isHybrid = false } = {}) {
  const active = [];
  const hwIds = Array.isArray(run?.hardware) ? run.hardware : [];
  for (const hwId of hwIds) {
    const hw = getHardwareDef(hwId);
    if (!hw || typeof hw.affectsSlot !== 'function') continue;
    if (hw.affectsSlot({ slot: slotIdx, card: run?.deck?.[slotIdx] || null, def, headInst, isHybrid, run })) {
      active.push(hw);
    }
  }
  return active;
}
```

### `src/data/heads.js` (359 líneas | 19.9 KB)

```javascript
export function getMaxHeadRank() { return 3; }
export function headRankIdx(rank = 1) { return Math.min(Math.max((rank || 1) - 1, 0), 2); }
export function headRankLabel(rank = 1) { return ['MK.I', 'MK.II', 'MK.III'][headRankIdx(rank)]; }

export const OPTICAL_HEADS = [
  {
    id: 'dual_head', code: 'HD-01', name: 'Cabezal Dual', cost: 17, rarity: 4,
    accent: '#5be2ff', accent2: '#ff7cc8',
    params: { extraExec: [1, 1, 2], baseMult: [0, 0.45, 0.65], introMult: [0.25, 0.65, 1.10] },
    shortName: (r = 0) => (r >= 2 ? 'Triple x3' : r === 1 ? 'Dual +45%' : 'Dual x2'),
    desc: (r = 0) => {
      const exec = 1 + [1, 1, 2][r];
      const bm = Math.round([0, 0.45, 0.65][r] * 100);
      const im = Math.round([0.25, 0.65, 1.10][r] * 100);
      return `La cinta en este slot se activa <strong>${exec} veces</strong>${bm ? ` con <strong>+${bm}% mult</strong>` : ''}. Si esta en <strong>[INTRO]</strong>, gana ademas <strong>+${im}% mult</strong>.`;
    },
    mkSummary: (r = 0) => `${1 + [1, 1, 2][r]}x act${r > 0 ? ` · +${Math.round([0, 0.45, 0.65][r] * 100)}%` : ''}`,
    glyph: `<polygon points="18,22 30,32 18,42" class="hd-core"/><polygon points="32,22 44,32 32,42" class="hd-acc"/>`,
    getExtraExecutions(ctx) {
      return this.params.extraExec[ctx.hr] ?? 1;
    },
    onBeforeFire(ctx) {
      const bm = this.params.baseMult[ctx.hr];
      if (bm > 0) { ctx.shot.mult += bm; ctx.addNote(`Dual +${Math.round(bm * 100)}%`); }
      if (ctx.isIntro) { const im = this.params.introMult[ctx.hr]; ctx.shot.mult += im; ctx.addNote(`Intro +${Math.round(im * 100)}%`); }
    },
  },
  {
    id: 'rewind_head', code: 'HD-02', name: 'Rebobinador', cost: 13, rarity: 3,
    accent: '#a77dff', accent2: '#4ceeff',
    params: { rewindCount: [1, 1, 2], rewindMult: [0, 0.45, 0.80] },
    shortName: (r = 0) => (r >= 2 ? 'Rewind 2x' : r === 1 ? 'Rewind +45%' : 'Regresa 1x'),
    desc: (r = 0) => {
      const cnt = [1, 1, 2][r];
      const bm = Math.round([0, 0.45, 0.80][r] * 100);
      return `Tras activar este slot, <strong>regresa y reactiva la cinta anterior ${cnt}x</strong>${bm ? ` otorgandole <strong>+${bm}% mult</strong>` : ''} (sin bucles infinitos).`;
    },
    mkSummary: (r = 0) => `${[1, 1, 2][r]}x eco${r > 0 ? ` · +${Math.round([0, 0.45, 0.80][r] * 100)}%` : ''}`,
    glyph: `<path d="M44 34 A13 13 0 1 1 32 19" class="hd-core"/><polyline points="26,14 32,19 26,24" class="hd-acc"/>`,
    onAfterSlotExecutions(ctx) {
      const flagKey = `rewind_used_${ctx.slot}`;
      if (ctx.state.usedFlags[flagKey] || ctx.lastFiredOrderIdx === -1) return;
      ctx.state.usedFlags[flagKey] = true;
      const rewindCount = this.params.rewindCount[ctx.hr] || 1;
      const rewindMult = this.params.rewindMult[ctx.hr] || 0;
      ctx.retriggerPreviousSlot({ count: rewindCount, bonusMult: rewindMult });
    },
  },
  {
    id: 'outro_amp_head', code: 'HD-03', name: 'Cierre Escalar', cost: 16, rarity: 4,
    accent: '#facc15', accent2: '#ff7cc8',
    params: { tiers: [[1.5, 2, 3, 4], [2, 3, 4.2, 5.5], [2.5, 4, 5.5, 7.5]] },
    shortName: (r = 0) => `Final x${[4, 5.5, 7.5][r]}`,
    desc: (r = 0) => {
      const t = [[1.5, 2, 3, 4], [2, 3, 4.2, 5.5], [2.5, 4, 5.5, 7.5]][r];
      return `Si la cinta <strong>termina en este slot</strong> (ultima carta), multiplica su output <strong>x${t[0]} / x${t[1]} / x${t[2]} / x${t[3]}</strong> segun slots previos activos.`;
    },
    mkSummary: (r = 0) => `hasta x${[4, 5.5, 7.5][r]}`,
    glyph: `<polyline points="17,41 25,33 32,37 45,21" class="hd-core"/><polyline points="37,21 45,21 45,29" class="hd-acc"/>`,
    onModifyDamage(ctx) {
      if (!ctx.isOutro) return;
      const p = ctx.state.prevSlotsFired;
      const tierTable = this.params.tiers[ctx.hr];
      const factor = p >= 4 ? tierTable[3] : p === 3 ? tierTable[2] : p === 2 ? tierTable[1] : tierTable[0];
      ctx.shot.output *= factor;
      ctx.shot.displayMult *= factor;
      ctx.addNote(`Cierre x${factor}`);
    },
  },
  {
    id: 'prism_pass_head', code: 'HD-04', name: 'Lente Relevo', cost: 12, rarity: 3,
    accent: '#5be2ff', accent2: '#a77dff',
    params: { passRatio: [1.0, 1.35, 1.75], minPass: [0.5, 0.85, 1.25] },
    shortName: (r = 0) => `Pasa ${Math.round([100, 135, 175][r])}%`,
    desc: (r = 0) => `La carta de este slot hace dano <strong>x1</strong>, pero <strong>transfiere el ${Math.round([100, 135, 175][r])}% de su multiplicador</strong> a la siguiente carta <strong>SIGNAL</strong>.`,
    mkSummary: (r = 0) => `${Math.round([100, 135, 175][r])}% mult`,
    glyph: `<polygon points="24,20 38,32 24,44" class="hd-core"/><line x1="38" y1="32" x2="48" y2="32" class="hd-acc"/><polyline points="43,27 48,32 43,37" class="hd-acc"/>`,
    onTransformMult(ctx) {
      const passed = Math.max(this.params.minPass[ctx.hr], ctx.shot.effectiveMult * this.params.passRatio[ctx.hr]);
      ctx.state.nextSignalMult += passed;
      ctx.addNote(`Pasa +${Math.round(passed * 100)}%`);
      ctx.shot.effectiveMult = 0;
    },
  },
  {
    id: 'gold_read_head', code: 'HD-05', name: 'Lector Dorado', cost: 9, rarity: 2,
    accent: '#ffd269', accent2: '#45ebd0',
    params: { credits: [3, 5, 8] },
    shortName: (r = 0) => `+${[3, 5, 8][r]} CR`,
    desc: (r = 0) => `Otorga <strong>+${[3, 5, 8][r]} CR</strong> cada vez que este slot se activa en combate (maximo 2 veces por pista).`,
    mkSummary: (r = 0) => `+${[3, 5, 8][r]} CR/act`,
    glyph: `<circle cx="32" cy="32" r="11" class="hd-core"/><path d="M32 24 V40 M28 28 H36 M28 36 H36" class="hd-acc"/>`,
    onBeforeSlot(ctx) {
      const key = `gold_head_${ctx.slot}`;
      const used = ctx.state.slotProcs[key] || 0;
      if (used < 2) {
        const cr = this.params.credits[ctx.hr];
        ctx.state.slotProcs[key] = used + 1;
        ctx.state.creditsEarned += cr;
        ctx.addNote(`Lector +${cr} CR`);
      }
    },
  },
  {
    id: 'gain_coil_head', code: 'HD-06', name: 'Bobina Gain', cost: 9, rarity: 2,
    accent: '#45ebd0', accent2: '#6eb2ff',
    params: { gain: [20, 38, 64], permGain: [2, 4, 7] },
    shortName: (r = 0) => `+${[20, 38, 64][r]} GAIN`,
    desc: (r = 0) => `Antes de activar este slot otorga <strong>+${[20, 38, 64][r]} GAIN</strong>. Si el slot emite 500+ LM, ganas ademas <strong>+${[2, 4, 7][r]} GAIN permanente</strong>.`,
    mkSummary: (r = 0) => `+${[20, 38, 64][r]} GN (+${[2, 4, 7][r]} perm)`,
    glyph: `<path d="M18 38 V30 M25 38 V24 M32 38 V19 M39 38 V26 M46 38 V32" class="hd-core"/>`,
    onBeforeSlot(ctx) {
      const g = ctx.addGain(this.params.gain[ctx.hr]);
      ctx.addNote(`Bobina +${g} GAIN`);
    },
    onAfterFire(ctx) {
      if (ctx.shot.output >= 500) {
        const pg = this.params.permGain[ctx.hr];
        ctx.state.permGainEarned += pg;
        ctx.addNote(`+${pg} GAIN perm`);
      }
    },
  },
  {
    id: 'charge_cap_head', code: 'HD-07', name: 'Condensador', cost: 9, rarity: 2,
    accent: '#a77dff', accent2: '#5be2ff',
    params: { charge: [8, 15, 25] },
    shortName: (r = 0) => `+${[8, 15, 25][r]} CHG`,
    desc: (r = 0) => `Inyecta <strong>+${[8, 15, 25][r]} CHARGE</strong> (+${[80, 150, 250][r]}% mult base al proximo SIGNAL) justo antes de disparar este slot.`,
    mkSummary: (r = 0) => `+${[8, 15, 25][r]} CHARGE`,
    glyph: `<polygon points="34,16 23,33 32,33 29,48 41,30 32,30" class="hd-core"/>`,
    onBeforeSlot(ctx) {
      const c = this.params.charge[ctx.hr];
      ctx.addCharge(c);
      ctx.addNote(`Condensador +${c} CHG`);
    },
  },
  {
    id: 'pulse_split_head', code: 'HD-08', name: 'Divisor Pulsos', cost: 12, rarity: 3,
    accent: '#38bdf8', accent2: '#45ebd0',
    params: { extraHits: [2, 3, 5] },
    shortName: (r = 0) => `+${[2, 3, 5][r]} Hits`,
    desc: (r = 0) => `Cualquier carta <strong>SIGNAL</strong> colocada en este slot dispara <strong>+${[2, 3, 5][r]} Pulsos (Hits)</strong> adicionales.`,
    mkSummary: (r = 0) => `+${[2, 3, 5][r]} Hits`,
    glyph: `<circle cx="24" cy="32" r="4" class="hd-core"/><line x1="28" y1="32" x2="44" y2="22" class="hd-acc"/><line x1="28" y1="32" x2="45" y2="32" class="hd-core"/><line x1="28" y1="32" x2="44" y2="42" class="hd-acc"/>`,
    onBeforeFire(ctx) {
      const eh = this.params.extraHits[ctx.hr];
      ctx.shot.hits += eh;
      ctx.addNote(`+${eh} Hits`);
    },
  },
  {
    id: 'sync_anchor_head', code: 'HD-09', name: 'Ancla SYNC', cost: 8, rarity: 2,
    accent: '#ff9c52', accent2: '#ff62b0',
    params: { syncAdd: [2, 4, 7] },
    preserveSync: true,
    shortName: (r = 0) => `SYNC +${[2, 4, 7][r]}`,
    desc: (r = 0) => `Inicia o mantiene activa la cadena <strong>SYNC</strong> (<strong>+${[2, 4, 7][r]} cargas</strong>) incluso si hubo un FILTER o hueco antes.`,
    mkSummary: (r = 0) => `+${[2, 4, 7][r]} SYNC`,
    glyph: `<rect x="17" y="26" width="14" height="12" rx="6" class="hd-core"/><rect x="33" y="26" width="14" height="12" rx="6" class="hd-acc"/>`,
    onBeforeSlot(ctx) {
      const sa = this.params.syncAdd[ctx.hr];
      ctx.state.syncActive = true;
      ctx.addSync(sa * ctx.state.syncGainMult);
      ctx.addNote(`Ancla SYNC +${sa}`);
    },
  },
  {
    id: 'echo_mirror_head', code: 'HD-10', name: 'Resonador Eco', cost: 11, rarity: 3,
    accent: '#ffd269', accent2: '#c484ff',
    params: { echoMult: [0.65, 1.15, 1.85] },
    shortName: (r = 0) => `Eco +${Math.round([65, 115, 185][r])}%`,
    desc: (r = 0) => `Al disparar este slot, otorga <strong>+${Math.round([65, 115, 185][r])}% mult [ECHO]</strong> a todas las cartas del <strong>mismo Set</strong> a su derecha.`,
    mkSummary: (r = 0) => `+${Math.round([65, 115, 185][r])}% ECHO`,
    glyph: `<circle cx="28" cy="32" r="7" class="hd-core"/><path d="M38 22 A14 14 0 0 1 38 42 M43 18 A20 20 0 0 1 43 46" class="hd-acc"/>`,
    onAfterFilter(ctx) {
      const em = this.params.echoMult[ctx.hr];
      ctx.getCardSets(ctx.def).forEach((s) => { ctx.state.setEchoBonus[s] = (ctx.state.setEchoBonus[s] || 0) + em; });
      ctx.addNote(`Eco +${Math.round(em * 100)}%`);
    },
    onAfterFire(ctx) {
      const em = this.params.echoMult[ctx.hr];
      ctx.getCardSets(ctx.def).forEach((s) => { ctx.state.setEchoBonus[s] = (ctx.state.setEchoBonus[s] || 0) + em; });
    },
  },
  {
    id: 'intro_override_head', code: 'HD-11', name: 'Cabezal Intro', cost: 8, rarity: 2,
    accent: '#5be2ff', accent2: '#ffffff',
    params: { bonusMult: [0, 0.40, 0.85] },
    overrideIntro: true,
    shortName: (r = 0) => (r > 0 ? `INTRO +${Math.round([0, 40, 85][r])}%` : 'Es INTRO'),
    desc: (r = 0) => `Este slot cuenta siempre como <strong>[INTRO]</strong> sin importar su posicion${r > 0 ? ` y gana <strong>+${Math.round([0, 40, 85][r])}% mult</strong>` : ''}.`,
    mkSummary: (r = 0) => (r > 0 ? `INTRO · +${Math.round([0, 40, 85][r])}%` : 'Fuerza INTRO'),
    glyph: `<line x1="20" y1="20" x2="20" y2="44" class="hd-acc"/><polygon points="26,21 46,32 26,43" class="hd-core"/>`,
    onBeforeFire(ctx) {
      const bm = this.params.bonusMult[ctx.hr];
      if (bm > 0) { ctx.shot.mult += bm; ctx.addNote(`Intro +${Math.round(bm * 100)}%`); }
    },
  },
  {
    id: 'outro_override_head', code: 'HD-12', name: 'Cabezal Outro', cost: 8, rarity: 2,
    accent: '#ff7cc8', accent2: '#ffd269',
    params: { bonusMult: [0, 0.40, 0.85] },
    overrideOutro: true,
    shortName: (r = 0) => (r > 0 ? `OUTRO +${Math.round([0, 40, 85][r])}%` : 'Es OUTRO'),
    desc: (r = 0) => `Este slot cuenta siempre como <strong>[OUTRO]</strong> sin importar su posicion${r > 0 ? ` y gana <strong>+${Math.round([0, 40, 85][r])}% mult</strong>` : ''}.`,
    mkSummary: (r = 0) => (r > 0 ? `OUTRO · +${Math.round([0, 40, 85][r])}%` : 'Fuerza OUTRO'),
    glyph: `<polygon points="18,21 38,32 18,43" class="hd-core"/><line x1="44" y1="20" x2="44" y2="44" class="hd-acc"/>`,
    onBeforeFire(ctx) {
      const bm = this.params.bonusMult[ctx.hr];
      if (bm > 0) { ctx.shot.mult += bm; ctx.addNote(`Outro +${Math.round(bm * 100)}%`); }
    },
  },
  {
    id: 'overclock_burn_head', code: 'HD-13', name: 'Laser Overclock', cost: 12, rarity: 3,
    accent: '#c084fc', accent2: '#ff7cc8',
    params: { mult: [1.30, 2.10, 3.20] },
    shortName: (r = 0) => `+${Math.round([130, 210, 320][r])}% 2*+`,
    desc: (r = 0) => `Otorga <strong>+${Math.round([130, 210, 320][r])}% multiplicador</strong> a este slot si la carta es de rareza <strong>2* o superior</strong>.`,
    mkSummary: (r = 0) => `+${Math.round([130, 210, 320][r])}% (2*+)`,
    glyph: `<path d="M32 16 L36 28 L48 32 L36 36 L32 48 L28 36 L16 32 L28 28 Z" class="hd-core"/>`,
    onBeforeFire(ctx) {
      if (ctx.isHybridCard(ctx.def) || (ctx.inst.rarity || ctx.def.rarity || 1) >= 2) {
        const om = this.params.mult[ctx.hr];
        ctx.shot.mult += om;
        ctx.addNote(`Overclock +${Math.round(om * 100)}%`);
      }
    },
  },
  {
    id: 'cascade_lens_head', code: 'HD-14', name: 'Lente Cascada', cost: 15, rarity: 4,
    accent: '#4be2f2', accent2: '#ffd269',
    params: { ratio: [0.55, 0.80, 1.15] },
    shortName: (r = 0) => `${Math.round([55, 80, 115][r])}% Relevo`,
    desc: (r = 0) => `Transfiere el <strong>${Math.round([55, 80, 115][r])}% del dano final</strong> de este slot como dano plano a la siguiente carta <strong>SIGNAL</strong>.`,
    mkSummary: (r = 0) => `${Math.round([55, 80, 115][r])}% relevo`,
    glyph: `<polyline points="17,24 27,32 17,40" class="hd-core"/><polyline points="28,24 38,32 28,40" class="hd-acc"/><polyline points="39,24 49,32 39,40" class="hd-core"/>`,
    onAfterFire(ctx) {
      const c = Math.floor(ctx.shot.output * this.params.ratio[ctx.hr]);
      ctx.state.nextSignalFlat += c;
      ctx.addNote(`Cascada +${c}`);
    },
  },
  {
    id: 'bandwidth_amp_head', code: 'HD-15', name: 'Amplificador BW', cost: 10, rarity: 2,
    accent: '#ff8e52', accent2: '#4be2f2',
    params: { tempBw: [6, 11, 18] },
    shortName: (r = 0) => `+${[6, 11, 18][r]} BW`,
    desc: (r = 0) => `Anade <strong>+${[6, 11, 18][r]} BANDWIDTH</strong> temporal antes de activar este slot (cada 10 BW otorga +1 Hit global).`,
    mkSummary: (r = 0) => `+${[6, 11, 18][r]} BW temp`,
    glyph: `<rect x="17" y="34" width="6" height="10" rx="1.5" class="hd-core"/><rect x="29" y="26" width="6" height="18" rx="1.5" class="hd-acc"/><rect x="41" y="18" width="6" height="26" rx="1.5" class="hd-core"/>`,
    onBeforeSlot(ctx) {
      const bw = this.params.tempBw[ctx.hr];
      ctx.addBandwidth(bw);
      ctx.addNote(`Amp +${bw} BW`);
    },
  },
  {
    id: 'prism_battery_head', code: 'HD-16', name: 'Bateria Prisma', cost: 13, rarity: 3,
    accent: '#a77dff', accent2: '#ffd269',
    params: { retainRatio: [0.40, 0.60, 0.80] },
    shortName: (r = 0) => `Retiene ${Math.round([40, 60, 80][r])}%`,
    desc: (r = 0) => `Tras disparar esta cinta, conserva el <strong>${Math.round([40, 60, 80][r])}% del CHARGE</strong> acumulado en lugar de descargarlo a cero.`,
    mkSummary: (r = 0) => `Retiene ${Math.round([40, 60, 80][r])}% CHG`,
    glyph: `<rect x="20" y="20" width="24" height="28" rx="4" class="hd-core"/><rect x="27" y="15" width="10" height="5" rx="1.5" class="hd-acc"/><polyline points="34,26 27,35 33,35 30,43 37,33 31,33" class="hd-acc"/>`,
    onBeforeFire(ctx) {
      ctx.shot.retainChargeRatio = Math.max(ctx.shot.retainChargeRatio, this.params.retainRatio[ctx.hr]);
    },
  },
  {
    id: 'filter_overdrive_head', code: 'HD-17', name: 'Acelerador Filtro', cost: 12, rarity: 3,
    accent: '#45ebd0', accent2: '#c084fc',
    params: { globalMult: [0.30, 0.55, 0.90], gain: [8, 16, 28] },
    shortName: (r = 0) => `FLT +${Math.round([30, 55, 90][r])}%`,
    desc: (r = 0) => `Si la cinta en este slot es <strong>FILTER</strong>, suma ademas <strong>+${Math.round([30, 55, 90][r])}% mult global</strong> y <strong>+${[8, 16, 28][r]} GAIN</strong>.`,
    mkSummary: (r = 0) => `+${Math.round([30, 55, 90][r])}% · +${[8, 16, 28][r]} GN`,
    glyph: `<polygon points="18,20 46,20 35,33 35,45 29,42 29,33" class="hd-core"/><line x1="22" y1="15" x2="42" y2="15" class="hd-acc"/>`,
    onAfterFilter(ctx) {
      const gm = this.params.globalMult[ctx.hr];
      const gn = ctx.addGain(this.params.gain[ctx.hr]);
      ctx.state.globalMult += gm;
      ctx.addNote(`Acel. +${Math.round(gm * 100)}% / +${gn} GN`);
    },
  },
  {
    id: 'spectrum_prism_head', code: 'HD-18', name: 'Prisma Espectral', cost: 16, rarity: 4,
    accent: '#5be2ff', accent2: '#facc15',
    params: { perSetMult: [0.35, 0.60, 0.95] },
    shortName: (r = 0) => `+${Math.round([35, 60, 95][r])}%/Set`,
    desc: (r = 0) => `Otorga <strong>+${Math.round([35, 60, 95][r])}% multiplicador</strong> a este slot por cada <strong>Set distinto</strong> presente en tu Deck activo.`,
    mkSummary: (r = 0) => `+${Math.round([35, 60, 95][r])}% x Set`,
    glyph: `<polygon points="32,15 48,44 16,44" class="hd-core"/><line x1="15" y1="30" x2="25" y2="30" class="hd-acc"/><line x1="39" y1="27" x2="50" y2="22" class="hd-acc"/><line x1="41" y1="34" x2="50" y2="38" class="hd-acc"/>`,
    onBeforeFire(ctx) {
      const sm = ctx.state.distinctSetCount * this.params.perSetMult[ctx.hr];
      ctx.shot.mult += sm;
      ctx.addNote(`Espectro x${ctx.state.distinctSetCount} (+${Math.round(sm * 100)}%)`);
    },
  },
  {
    id: 'scrap_recycler_head', code: 'HD-19', name: 'Reciclador Mag.', cost: 9, rarity: 2,
    accent: '#ff8e52', accent2: '#ffd269',
    params: { bwFlatRatio: [0.30, 0.55, 0.90], permBw: [1, 2, 4] },
    shortName: (r = 0) => `BW -> +${Math.round([30, 55, 90][r])}%`,
    desc: (r = 0) => `Anade el <strong>${Math.round([30, 55, 90][r])}% de tu BANDWIDTH</strong> como dano plano aqui. Si emite 400+ LM, ganas <strong>+${[1, 2, 4][r]} BW permanente</strong>.`,
    mkSummary: (r = 0) => `${Math.round([30, 55, 90][r])}% BW · +${[1, 2, 4][r]} perm`,
    glyph: `<path d="M22 25 L32 17 L42 25 M43 37 L32 47 L21 37" class="hd-core"/><circle cx="32" cy="32" r="5" class="hd-acc"/>`,
    onBeforeFire(ctx) {
      if (ctx.state.bandwidth > 0) {
        const bf = Math.floor(ctx.state.bandwidth * this.params.bwFlatRatio[ctx.hr]);
        ctx.shot.flat += bf;
        ctx.addNote(`Reciclador +${bf}`);
      }
    },
    onAfterFire(ctx) {
      if (ctx.shot.output >= 400) {
        const pbw = this.params.permBw[ctx.hr];
        ctx.state.permBwEarned += pbw;
        ctx.addNote(`+${pbw} BW perm`);
      }
    },
  },
  {
    id: 'chronos_loop_head', code: 'HD-20', name: 'Nucleo Cronos', cost: 18, rarity: 4,
    accent: '#facc15', accent2: '#5be2ff',
    params: { perPrevMult: [0.14, 0.24, 0.38], bonusHits: [1, 1, 2] },
    shortName: (r = 0) => `+${Math.round([14, 24, 38][r])}%/Act`,
    desc: (r = 0) => `Gana <strong>+${Math.round([14, 24, 38][r])}% mult</strong> por cada activacion previa en el combate. Si hubo 4+ activaciones previas, suma <strong>+${[1, 1, 2][r]} Hits</strong>.`,
    mkSummary: (r = 0) => `+${Math.round([14, 24, 38][r])}%/act · +${[1, 1, 2][r]}H`,
    glyph: `<circle cx="32" cy="32" r="14" class="hd-core"/><polyline points="32,22 32,32 40,36" class="hd-acc"/><circle cx="32" cy="18" r="2" class="hd-acc"/><circle cx="46" cy="32" r="2" class="hd-acc"/>`,
    onBeforeFire(ctx) {
      const cm = ctx.state.prevActivations * this.params.perPrevMult[ctx.hr];
      if (cm > 0) { ctx.shot.mult += cm; ctx.addNote(`Cronos +${Math.round(cm * 100)}%`); }
      if (ctx.state.prevActivations >= 4) { const bh = this.params.bonusHits[ctx.hr]; ctx.shot.hits += bh; ctx.addNote(`+${bh}H`); }
    },
  },
];

export const HEAD_MAP = Object.fromEntries(OPTICAL_HEADS.map((h) => [h.id, h]));
export function getHeadDef(id) { return HEAD_MAP[id] || null; }

export function getHeadShortName(headId, rank = 1) {
  const def = getHeadDef(headId);
  if (!def) return '';
  const r = headRankIdx(rank);
  return typeof def.shortName === 'function' ? def.shortName(r) : def.shortName;
}

export function getHeadDesc(headId, rank = 1) {
  const def = getHeadDef(headId);
  if (!def) return '';
  const r = headRankIdx(rank);
  return typeof def.desc === 'function' ? def.desc(r) : def.desc;
}

export function renderHeadIconSvg(headId) {
  const def = getHeadDef(headId);
  if (!def) return '';
  return `<svg class="head-icon-svg" viewBox="0 0 64 64" fill="none" stroke-linecap="round" stroke-linejoin="round" style="--hd-c1:${def.accent}; --hd-c2:${def.accent2};"><circle cx="32" cy="32" r="28" class="hd-ring-outer"/><circle cx="32" cy="32" r="22" class="hd-ring-inner" stroke-dasharray="5 3"/>${def.glyph}</svg>`;
}
```

### `src/data/headsAndBosses.js` (2 líneas | 156 B)

```javascript
export { OPTICAL_HEADS, HEAD_MAP, getHeadDef, renderHeadIconSvg } from './heads.js';
export { BOSS_DEFS, NORMAL_ANOMALIES, isBossRound } from './bosses.js';
```

### `src/data/sets.js` (27 líneas | 2.7 KB)

```javascript
export const RARITY_META = {
  1: { label: 'Comun',      stars: 1, key: 'green',  color: '#4ade80' },
  2: { label: 'Poco Comun', stars: 2, key: 'blue',   color: '#38bdf8' },
  3: { label: 'Epica',      stars: 3, key: 'purple', color: '#c084fc' },
  4: { label: 'Legendaria', stars: 4, key: 'yellow', color: '#facc15' },
};

export const SET_META = {
  general: { label: 'General / Deck', code: 'GEN', desc: 'Economia, parches de rango y clonacion optica' },
  relay:   { label: 'Prism Relay',    code: 'RLY', desc: 'Transferencia de senal y multiplicadores en cadena' },
  gain:    { label: 'Amp Gain',       code: 'AMP', desc: 'Dano plano GAIN por cada pulso y multi-hit' },
  loop:    { label: 'Tape Loop',      code: 'LOP', desc: 'Cargas CHARGE y re-disparos exponenciales' },
  sync:    { label: 'Sync Chain',     code: 'SNC', desc: 'Sincronizacion contigua hacia el rematador OUTRO' },
  scrap:   { label: 'Magnetic Scrap', code: 'SCR', desc: 'Vender cintas para ganar BANDWIDTH (+Pulsos globales)' },
  dub:     { label: 'Master Dub',     code: 'DUB', desc: 'Sinergia al fusionar copias y eco por mismo nombre' },
};

export const SET_GUIDES = {
  relay: { how: 'Transfiere dano plano y multiplicadores a la siguiente SIGNAL. Coloca Lumen Bias o Spectral Wash al inicio, encadena Lead-In Beam / Overclock Relay / Optical Cascade y remata con Prism Finale.', tip: 'Combina muy bien con Amp Gain y el Cabezal Lente Relevo.' },
  gain:  { how: 'Acumula GAIN (+1 Lumen plano por cada pulso). Usa Analog Amp, Deep Calibration (permanente) y Feedback Doubler para disparar ataques multi-hit como Five-Track Array y Strobe Splitter.', tip: 'Busca Deep Calibration en pistas tempranas para construir un piso permanente.' },
  loop:  { how: 'Acumula CHARGE (+10% mult c/u al proximo SIGNAL) con cartas FILTER y multiplica sus activaciones en cascada usando Auto-Rewind (tope 99).', tip: 'Con fusion manual puedes dejar dos Auto-Rewind MK.I separados para multiplicar disparos.' },
  sync:  { how: 'Sync Clock inicia la cadena SYNC; las SIGNAL adyacentes a su derecha suman cargas sin romperse para detonar en Master Out en el slot OUTRO.', tip: 'El Cabezal Ancla SYNC mantiene viva tu cadena incluso si colocas un FILTER en medio.' },
  scrap: { how: 'Vende cintas [SCRAP] en EJECT para ganar BANDWIDTH permanente (+1 golpe global a todos tus ataques cada 10 BW).', tip: 'Bitrate Converter transforma tu BANDWIDTH acumulado en GAIN durante la ronda.' },
  dub:   { how: 'Arrastra copias iguales para fusionar y evolucionar Raw Master en Prism Master, o manten copias separadas para escalar [ECHO].', tip: 'Mirror Dub clona a su izquierda y tambien dispara sinergia [ECHO].' },
};

export const ALL_PLAYABLE_SETS = ['relay', 'gain', 'loop', 'sync', 'scrap', 'dub'];
```

### `src/data/tapes.js` (74 líneas | 5.1 KB)

```javascript
export const QUOTAS_NORMAL = [90, 165, 290, 560, 1200, 3000, 9500, 36000, 150000];

// Orden progresivo de desbloqueo de Sets (relay + gain disponibles desde el inicio)
export const SET_UNLOCK_CHAIN = ['relay', 'gain', 'loop', 'sync', 'scrap', 'dub'];

export const TAPE_MODES = [
  {
    id: 'tape_standard', code: 'TAPE-01', name: 'CINTA ESTANDAR', genreLabel: 'Mix Optico',
    subtitle: 'Reglas Clasicas · 2 Sets Libres', requires: null, selectableSets: true,
    ruleBadge: 'ESTANDAR // 6 SLOTS · 4 VIDAS',
    desc: 'Experiencia equilibrada estilo Balatro. Combina libremente 2 sets desbloqueados para dominar sinergias y fusiones hibridas.',
    defaultSets: ['relay', 'gain'], minSets: 1, maxSets: 2, maxRounds: 9, lives: 4, shopEvery: 3,
    runMods: { startCredits: 8, quotaMult: 1.0, combatPasses: 1, maxDeckSlots: 6, maxHardwareSlots: 3 },
    accent1: '#5be2ff', accent2: '#ff7cc8',
  },
  {
    id: 'tape_gold', code: 'TAPE-02', name: 'CINTA DORADA', genreLabel: 'Electro-Jazz Funk',
    subtitle: 'Economia Agresiva · 3 Vidas', requires: 'tape_standard', selectableSets: true,
    ruleBadge: '+14 CR INICIAL · 1er REROLL GRATIS · 3 VIDAS',
    desc: 'Empiezas con 14 CR, ganas +2 CR extra por victoria y el primer reroll de cada tienda cuesta 0 CR, pero solo tienes 3 vidas.',
    defaultSets: ['relay', 'gain'], minSets: 1, maxSets: 2, maxRounds: 9, lives: 3, shopEvery: 3,
    runMods: { startCredits: 14, victoryBonusCr: 2, freeFirstReroll: true, quotaMult: 1.05, combatPasses: 1, maxDeckSlots: 6, maxHardwareSlots: 3 },
    accent1: '#ffd269', accent2: '#45ebd0',
  },
  {
    id: 'tape_optical', code: 'TAPE-03', name: 'CINTA OPTICA // TALLER', genreLabel: 'Neon Synthwave',
    subtitle: '2 Cabezales Iniciales · +1 Hardware', requires: 'tape_standard', selectableSets: true,
    ruleBadge: '2 CABEZALES 2* · 4 SLOTS HARDWARE · +15% CUOTA',
    desc: 'Inicias con 2 Cabezales Opticos 2* y 4 ranuras pasivas de Hardware para romper las reglas, pero las cuotas son +15% mayores.',
    defaultSets: ['relay', 'gain'], minSets: 1, maxSets: 2, maxRounds: 9, lives: 4, shopEvery: 3,
    runMods: { startCredits: 6, startRandomHeads: 2, quotaMult: 1.15, combatPasses: 1, maxDeckSlots: 6, maxHardwareSlots: 4 },
    accent1: '#a77dff', accent2: '#4ceeff',
  },
  {
    id: 'tape_dual_side', code: 'TAPE-04', name: 'DOBLE CARA // LADO A-B', genreLabel: 'Glitch Hyper-Electro',
    subtitle: '2 Vueltas Automaticas · Tienda c/2 Vict.', requires: 'tape_gold', selectableSets: true,
    ruleBadge: 'LADO A -> LADO B (x2 VUELTAS) · TIENDA c/2',
    desc: 'Cada combate reproduce 2 vueltas seguidas (Lado A y Lado B) acumulando GAIN, SYNC y CHARGE entre ambas caras. Cuotas x1.85.',
    defaultSets: ['relay', 'gain'], minSets: 1, maxSets: 2, maxRounds: 9, lives: 4, shopEvery: 2,
    runMods: { startCredits: 8, quotaMult: 1.85, combatPasses: 2, maxDeckSlots: 6, maxHardwareSlots: 3 },
    accent1: '#ff9c52', accent2: '#ff62b0',
  },
  {
    id: 'tape_hybrid', code: 'TAPE-05', name: 'CINTA HIBRIDA // 3 SETS', genreLabel: 'Cyberpunk Retrowave',
    subtitle: 'Mezcla 3 Sets · Parche + Grabado Inicial', requires: 'tape_optical', selectableSets: true,
    ruleBadge: 'HASTA 3 SETS · SPLICE PATCH + MOD INICIAL',
    desc: 'Disenada para Fusiones Cruzadas: combina hasta 3 sets simultaneos y arranca con 1 Splice Patch y 1 Modificador de Carta.',
    defaultSets: ['relay', 'gain'], minSets: 2, maxSets: 3, maxRounds: 9, lives: 3, shopEvery: 3,
    runMods: { startCredits: 8, startPatch: 'splice_patch', startRandomMod: true, quotaMult: 1.10, combatPasses: 1, maxDeckSlots: 6, maxHardwareSlots: 3 },
    accent1: '#ff8e52', accent2: '#4be2f2',
  },
  {
    id: 'tape_overclock', code: 'TAPE-06', name: 'CINTA OVERCLOCK', genreLabel: 'Industrial Bitcrush',
    subtitle: '5 Slots · +35% Mult Global · Tienda VIP', requires: 'tape_dual_side', selectableSets: true,
    ruleBadge: '5 SLOTS DECK · +35% MULT BASE · SIEMPRE VIP',
    desc: 'El Slot 06 esta sellado, pero todas tus cartas ganan +35% multiplicador global y cada visita a Tienda tiene probabilidades VIP.',
    defaultSets: ['relay', 'gain'], minSets: 1, maxSets: 2, maxRounds: 9, lives: 3, shopEvery: 3,
    runMods: { startCredits: 9, bonusGlobalMult: 0.35, alwaysVip: true, quotaMult: 1.15, combatPasses: 1, maxDeckSlots: 5, maxHardwareSlots: 3 },
    accent1: '#c084fc', accent2: '#ff7cc8',
  },
  {
    id: 'tape_prisma', code: 'TAPE-07', name: 'MAESTRA PRISMA', genreLabel: 'Space Dub Jazz',
    subtitle: 'Desafio Final · Reliquia + Cabezal 3* Inicial', requires: 'tape_hybrid', selectableSets: true,
    ruleBadge: '1 HARDWARE + CABEZAL 3* · +25% CUOTA',
    desc: 'El reto definitivo: elige hasta 3 sets, empieza con 1 Reliquia de Hardware, 1 Cabezal 3* y 1 Modificador, ante cuotas +25%.',
    defaultSets: ['relay', 'gain'], minSets: 2, maxSets: 3, maxRounds: 9, lives: 4, shopEvery: 3,
    runMods: { startCredits: 10, startRandomHardware: 1, startRandomHeads: 1, startHeadRarity: 3, startRandomMod: true, quotaMult: 1.25, combatPasses: 1, maxDeckSlots: 6, maxHardwareSlots: 3 },
    accent1: '#5be2ff', accent2: '#facc15',
  },
];

export function getTapeMode(id) {
  return TAPE_MODES.find((m) => m.id === id) || TAPE_MODES[0];
}
```

### `src/data/cards/dub.js` (79 líneas | 3.9 KB)

```javascript
export const DUB_CARDS = [
  {
    id: 'smelt_deck', code: 'DUB-01', name: 'Smelt Deck', set: 'dub', type: 'FILTER', rarity: 1, tier: 1, cost: 2,
    base: [0, 0, 0], hits: [0, 0, 0], tags: ['INTRO', 'ECHO'],
    params: { dupMult: [0.45, 0.90, 1.80] },
    vfx: 'molten_gold_wash', sfx: 'dub_wash',
    filterBadge: (r) => `+${Math.round([0.45, 0.90, 1.80][r] * 100)}% ECO`,
    desc: (r) => `<strong>[INTRO]</strong>: Cintas con copias duplicadas en mesa (o MK.II+) ganan <strong>+${[45, 90, 180][r]}%</strong> mult.`,
    onFilter(ctx) {
      const v = ctx.def.params.dupMult[ctx.r];
      ctx.state.dupMult += v;
      return `+${Math.round(v * 100)}% copias`;
    },
  },
  {
    id: 'raw_master', code: 'DUB-02', name: 'Raw Master', set: 'dub', type: 'SIGNAL', rarity: 1, tier: 1, cost: 2,
    base: [32, 64, 128], hits: [1, 1, 1], tags: ['MERGE', 'ECHO'],
    vfx: 'resonant_orb_shot', sfx: 'dub_orb',
    desc: () => `Al <strong>fusionarse</strong> (MK.II+), evoluciona automaticamente en una copia de <strong>Prism Master</strong> (3*).`,
    onMerge(run, card, { getCardDef, log }) {
      if (card.rank >= 2) {
        const evolved = getCardDef('prism_master');
        card.cardId = 'prism_master';
        card.rarity = evolved ? evolved.rarity : 3;
        log(`[EVOLUCION] Raw Master evoluciono a Prism Master MK.${card.rank}`);
      }
    },
  },
  {
    id: 'duplicate_seed', code: 'DUB-03', name: 'Duplicate Seed', set: 'dub', type: 'SIGNAL', rarity: 2, tier: 2, cost: 3,
    base: [44, 88, 176], hits: [1, 1, 1], tags: ['MERGE', 'ECHO'],
    vfx: 'splitting_squares', sfx: 'dub_seed',
    desc: () => `Al <strong>fusionarse</strong>, genera una copia MK.I de <strong>Prism Master</strong> (3*) directamente en tu bandeja.`,
    onMerge(run, card, { spawnOnBench, log }) {
      if (spawnOnBench('prism_master', 1)) {
        log('[DUB] Duplicate Seed genero Prism Master MK.I');
      } else {
        run.credits += 4;
        log('[DUB] Bandeja llena: +4 CR');
      }
    },
  },
  {
    id: 'prism_master', code: 'DUB-04', name: 'Prism Master', set: 'dub', type: 'SIGNAL', rarity: 3, tier: 3, cost: 5,
    base: [110, 220, 440], hits: [1, 1, 1], tags: ['ECHO'],
    params: { echoBoost: [0.45, 0.90, 1.80] },
    vfx: 'echo_rings_strike', sfx: 'dub_master',
    desc: (r) => `<strong>[ECHO]</strong>: Al emitir suma <strong>+${[45, 90, 180][r]}%</strong> mult a todas las cintas con su mismo nombre esta ronda.`,
    onAfterFire(ctx) {
      ctx.state.echoBonusByName[ctx.echoKey] = (ctx.state.echoBonusByName[ctx.echoKey] || 0) + ctx.def.params.echoBoost[ctx.r];
    },
  },
  {
    id: 're_dub_bridge', code: 'DUB-05', name: 'Re-Dub Bridge', set: 'dub', type: 'SIGNAL', rarity: 3, tier: 3, cost: 4,
    base: [68, 136, 272], hits: [1, 1, 1], tags: ['ECHO', 'MERGE'],
    params: { perMerge: [0.25, 0.45, 0.80] },
    vfx: 'twin_echo_waves', sfx: 'dub_bridge',
    desc: (r) => `Comparte nombre <strong>[ECHO]</strong> con la cinta a su izquierda y gana <strong>+${[25, 45, 80][r]}%</strong> por fusion total.`,
    getEchoKey(ctx) {
      const prevSlot = ctx.getPrevSlot();
      const prev = prevSlot !== -1 ? ctx.getSlotCard(prevSlot) : null;
      return prev ? prev.cardId : ctx.inst.cardId;
    },
    onBeforeFire(ctx) {
      ctx.shot.mult += (ctx.run.totalMerges || 0) * ctx.def.params.perMerge[ctx.r];
    },
  },
  {
    id: 'chromatic_burn', code: 'DUB-06', name: 'Chromatic Burn', set: 'dub', type: 'SIGNAL', rarity: 4, tier: 4, cost: 7,
    base: [100, 200, 400], hits: [1, 1, 1], tags: ['ECHO', 'FINISHER'],
    params: { absorbRatio: [0.60, 1.15, 1.80] },
    vfx: 'echo_vortex_pillar', sfx: 'dub_finale',
    excludeFromEchoPool: true,
    desc: (r) => `Absorbe el <strong>${[60, 115, 180][r]}%</strong> de los Lumens generados por activaciones <strong>[ECHO]</strong> previas esta ronda.`,
    onBeforeFire(ctx) {
      ctx.shot.flat += Math.floor(ctx.state.totalEchoDamage * ctx.def.params.absorbRatio[ctx.r]);
    },
  },
];
```

### `src/data/cards/gain.js` (84 líneas | 4.1 KB)

```javascript
export const GAIN_CARDS = [
  {
    id: 'analog_amp', code: 'AMP-01', name: 'Analog Amp', set: 'gain', type: 'SIGNAL', rarity: 1, tier: 1, cost: 2,
    base: [38, 76, 152], hits: [1, 1, 1], tags: ['GAIN'],
    params: { gain: [12, 24, 48] },
    vfx: 'eq_bars_sonic', sfx: 'amp_punch',
    desc: (r) => `Antes de emitir gana <strong>+${[12, 24, 48][r]} GAIN</strong> (+1 Lumen por cada pulso esta ronda).`,
    onBeforeFire(ctx) {
      const g = ctx.addGain(ctx.def.params.gain[ctx.r]);
      ctx.addNote(`+${g} GAIN`);
    },
  },
  {
    id: 'deep_calibration', code: 'AMP-02', name: 'Deep Calibration', set: 'gain', type: 'SIGNAL', rarity: 2, tier: 2, cost: 3,
    base: [28, 56, 112], hits: [1, 1, 1], tags: ['GAIN', 'PERM'],
    params: { permGain: [5, 10, 18] },
    vfx: 'reticle_lock_strike', sfx: 'deep_sub',
    desc: (r) => `Antes de emitir gana <strong>+${[5, 10, 18][r]} GAIN permanente</strong> para toda la partida.`,
    onBeforeFire(ctx) {
      const pg = ctx.def.params.permGain[ctx.r];
      ctx.state.permGainEarned += pg;
      ctx.addGain(pg);
      ctx.addNote(`+${pg} perm`);
    },
  },
  {
    id: 'pre_amp_bus', code: 'AMP-03', name: 'Pre-Amp Bus', set: 'gain', type: 'FILTER', rarity: 2, tier: 2, cost: 3,
    base: [0, 0, 0], hits: [0, 0, 0], tags: ['GAIN'],
    params: { onSignalGain: [12, 24, 48] },
    vfx: 'rail_bus_surge', sfx: 'amp_bus',
    filterBadge: (r) => `+${[12, 24, 48][r]} GN`,
    desc: (r) => `Todas las cartas <strong>SIGNAL</strong> ganan <strong>+${[12, 24, 48][r]} GAIN</strong> antes de disparar esta ronda.`,
    onFilter(ctx) {
      const v = ctx.def.params.onSignalGain[ctx.r];
      ctx.state.preAmpGain += v;
      return `+${v} GAIN por SIGNAL`;
    },
  },
  {
    id: 'harmonic_boost', code: 'AMP-04', name: 'Harmonic Boost', set: 'gain', type: 'FILTER', rarity: 3, tier: 3, cost: 4,
    base: [0, 0, 0], hits: [0, 0, 0], tags: ['INTRO', 'GAIN'],
    params: { amp: [0.30, 0.60, 1.20], introAmp: [0.45, 0.90, 1.80] },
    vfx: 'sine_wave_ribbon', sfx: 'harmonic_swell',
    filterBadge: (r, isIntro) => `+${Math.round((isIntro ? [0.45, 0.90, 1.80][r] : [0.30, 0.60, 1.20][r]) * 100)}% GN`,
    desc: (r) => `Amplifica toda obtencion de GAIN en <strong>+${[30, 60, 120][r]}%</strong>. <strong>[INTRO]</strong>: <strong>+${[45, 90, 180][r]}%</strong>.`,
    onFilter(ctx) {
      const v = ctx.isIntro ? ctx.def.params.introAmp[ctx.r] : ctx.def.params.amp[ctx.r];
      ctx.state.gainAmp += v;
      return `+${Math.round(v * 100)}% GAIN amp`;
    },
  },
  {
    id: 'feedback_doubler', code: 'AMP-05', name: 'Feedback Doubler', set: 'gain', type: 'FILTER', rarity: 3, tier: 3, cost: 5,
    base: [0, 0, 0], hits: [0, 0, 0], tags: ['GAIN'],
    params: { multGain: [0.35, 0.70, 1.30] },
    vfx: 'double_chevron_pulse', sfx: 'amp_doubler',
    filterBadge: (r) => `x${(1 + [0.35, 0.70, 1.30][r]).toFixed(2)} GN`,
    desc: (r) => `Multiplica tu <strong>GAIN</strong> actual en <strong>+${[35, 70, 130][r]}%</strong>.`,
    onFilter(ctx) {
      const a = ctx.addGain(Math.floor(ctx.state.gain * ctx.def.params.multGain[ctx.r]));
      return `GAIN +${a}`;
    },
  },
  {
    id: 'five_track_array', code: 'AMP-06', name: 'Five-Track Array', set: 'gain', type: 'SIGNAL', rarity: 3, tier: 3, cost: 5,
    base: [16, 32, 64], hits: [5, 5, 5], tags: ['GAIN', 'MULTI'],
    params: { per10Gain: [10, 20, 40] },
    vfx: 'five_laser_tracks', sfx: 'rapid_burst',
    desc: (r) => `5 pulsos. Gana <strong>+${[10, 20, 40][r]}</strong> Lumens planos por cada 10 de <strong>GAIN</strong> actual.`,
    onBeforeFire(ctx) {
      ctx.shot.flat += Math.floor(ctx.state.gain / 10) * ctx.def.params.per10Gain[ctx.r];
    },
  },
  {
    id: 'strobe_splitter', code: 'AMP-07', name: 'Strobe Splitter', set: 'gain', type: 'SIGNAL', rarity: 4, tier: 4, cost: 7,
    base: [34, 68, 136], hits: [2, 2, 2], tags: ['GAIN', 'FINISHER'],
    params: { gainPerHit: 14 },
    vfx: 'radial_strobe_shards', sfx: 'strobe_blast',
    desc: () => `2 pulsos base. Gana <strong>+1 Pulso (Hit)</strong> adicional por cada <strong>14 de GAIN</strong> actual.`,
    onBeforeFire(ctx) {
      ctx.shot.hits += Math.floor(ctx.state.gain / ctx.def.params.gainPerHit);
    },
  },
];
```

### `src/data/cards/general.js` (230 líneas | 10.5 KB)

```javascript
export const GENERAL_CARDS = [
  {
    id: 'raw_signal', code: 'GEN-01', name: 'Raw Signal', set: 'general', type: 'SIGNAL', rarity: 1, tier: 1, cost: 2,
    base: [32, 64, 128], hits: [1, 1, 1], tags: [],
    vfx: 'pulse_beam', sfx: 'clean_pulse',
    desc: (r) => `Emite <strong>${[32, 64, 128][r]}</strong> Lumens limpios. Base fiable de primeros turnos.`,
  },
  {
    id: 'cold_open', code: 'GEN-02', name: 'Cold Open', set: 'general', type: 'SIGNAL', rarity: 1, tier: 1, cost: 2,
    base: [30, 60, 120], hits: [1, 1, 1], tags: ['INTRO'],
    params: { introFlat: [34, 68, 136] },
    vfx: 'frost_slash', sfx: 'bright_chime',
    desc: (r) => `<strong>[INTRO]</strong>: +<strong>${[34, 68, 136][r]}</strong> Lumens planos en Slot 01. Fuerte al inicio, facil de reemplazar luego.`,
    onBeforeFire(ctx) {
      if (ctx.isIntro) {
        ctx.shot.flat += ctx.def.params.introFlat[ctx.r];
        ctx.addNote('[INTRO]');
      }
    },
  },
  {
    id: 'coin_op_tape', code: 'GEN-03', name: 'Coin-Op Tape', set: 'general', type: 'SIGNAL', rarity: 2, tier: 2, cost: 3,
    base: [58, 116, 232], hits: [1, 1, 1], tags: ['ECON'],
    params: { credits: [2, 4, 7] },
    vfx: 'coin_shower_beam', sfx: 'coin_jingle',
    desc: (r) => `Antes de emitir otorga <strong>+${[2, 4, 7][r]} CR</strong> (Creditos) para la tienda.`,
    onBeforeFire(ctx) {
      const cr = ctx.def.params.credits[ctx.r];
      ctx.state.creditsEarned += cr;
      ctx.addNote(`+${cr} CR`);
    },
  },
  {
    id: 'royalty_bonus', code: 'GEN-04', name: 'Royalty Bonus', set: 'general', type: 'SIGNAL', rarity: 2, tier: 2, cost: 3,
    base: [105, 210, 420], hits: [1, 1, 1], tags: ['MERGE', 'ECON'],
    params: { mergeCredits: [3, 6, 10] },
    vfx: 'star_crest_wave', sfx: 'coin_chord',
    desc: (r) => `Al <strong>fusionarse</strong> desde este rango otorga <strong>+${[3, 6, 10][r]} CR</strong> inmediatos.`,
    onMerge(run, card, { def, log }) {
      const prevIdx = Math.min(Math.max(card.rank - 2, 0), 2);
      const cr = def.params.mergeCredits[prevIdx];
      run.credits += cr;
      log(`[MERGE] Royalty Bonus -> +${cr} CR`);
    },
  },
  {
    id: 'splice_patch', code: 'GEN-05', name: 'Splice Patch', set: 'general', type: 'MOD', rarity: 2, tier: 2, cost: 4,
    base: [0, 0, 0], hits: [0, 0, 0], tags: ['PATCH'],
    params: { targetRank: 1 },
    vfx: 'rail_light_sweep', sfx: 'patch_sweep',
    filterBadge: () => 'MK.I->II',
    desc: () => `<strong>[PARCHE]</strong>: Arrastra sobre cualquier cinta <strong>MK.I</strong> para subirla a <strong>MK.II</strong> al instante.`,
  },
  {
    id: 'gold_master_patch', code: 'GEN-06', name: 'Gold Master Patch', set: 'general', type: 'MOD', rarity: 4, tier: 4, cost: 7,
    base: [0, 0, 0], hits: [0, 0, 0], tags: ['PATCH'],
    params: { targetRank: 2 },
    vfx: 'rail_light_sweep', sfx: 'patch_gold',
    filterBadge: () => 'MK.II->III',
    desc: () => `<strong>[PARCHE]</strong>: Arrastra sobre cualquier cinta <strong>MK.II</strong> para ascenderla a <strong>MK.III</strong> al instante.`,
  },
  {
    id: 'mirror_dub', code: 'GEN-07', name: 'Mirror Dub', set: 'general', type: 'FILTER', rarity: 4, tier: 4, cost: 6,
    base: [0, 0, 0], hits: [0, 0, 0], tags: ['CLONE'],
    vfx: 'mirror_ghost', sfx: 'mirror_clone',
    filterBadge: () => 'CLONE',
    desc: () => `Al iniciar combate, se transforma en una <strong>copia exacta de la cinta a su izquierda</strong> (con su rango).`,
    onCombatStart(ctx) {
      const prevSlot = ctx.getPrevSlot();
      if (prevSlot === -1) return;
      const prev = ctx.getSlotCard(prevSlot);
      if (!prev) return;
      const prevDef = ctx.getCardDef(prev.cardId);
      if (!prevDef) return;
      ctx.inst.cardId = prev.cardId;
      ctx.inst.rarity = prev.rarity || prevDef.rarity || 1;
      ctx.inst.clonedFrom = prev.cardId;
      ctx.emitPreCombatEvent({
        slot: ctx.slot,
        kind: 'clone',
        cardId: 'mirror_dub',
        effectiveCardId: prev.cardId,
        set: prevDef.set || 'general',
        text: `Mirror Dub copio a ${prevDef.name}`,
      });
    },
  },
  {
    id: 'coupon_reel', code: 'GEN-08', name: 'Carrete Cupon', set: 'general', type: 'FILTER', rarity: 1, tier: 1, cost: 3,
    base: [0, 0, 0], hits: [0, 0, 0], tags: ['ECON'],
    params: { rerolls: [1, 1, 2], gMult: [0.15, 0.30, 0.55] },
    vfx: 'coin_shower_beam', sfx: 'coin_jingle',
    filterBadge: (r) => `+${[1, 1, 2][r]} RR`,
    desc: (r) => `Otorga <strong>+${[1, 1, 2][r]} Reroll gratis</strong> para la tienda (1 vez/pista) y <strong>+${[15, 30, 55][r]}% mult global</strong>.`,
    onFilter(ctx) {
      const key = `coupon_${ctx.slot}`;
      if (!ctx.state.usedFlags[key]) {
        ctx.state.usedFlags[key] = true;
        const rr = ctx.def.params.rerolls[ctx.r];
        ctx.state.freeRerollsEarned += rr;
        ctx.addNote(`+${rr} RR`);
      }
      const gm = ctx.def.params.gMult[ctx.r];
      ctx.state.globalMult += gm;
      ctx.addNote(`+${Math.round(gm * 100)}% Glb`);
    },
  },
  {
    id: 'dividend_pulse', code: 'GEN-09', name: 'Pulso Dividendo', set: 'general', type: 'SIGNAL', rarity: 2, tier: 2, cost: 4,
    base: [42, 84, 168], hits: [1, 1, 1], tags: ['ECON'],
    params: { multPerCr: [0.12, 0.22, 0.36] },
    vfx: 'star_crest_wave', sfx: 'coin_chord',
    desc: (r) => `Emite <strong>${[42, 84, 168][r]}</strong> base y gana <strong>+${[12, 22, 36][r]}% mult</strong> por cada <strong>1 CR</strong> que tengas ahorrado.`,
    onBeforeFire(ctx) {
      const cr = Math.max(0, (ctx.run?.credits || 0) + (ctx.state.creditsEarned || 0));
      const bonus = cr * ctx.def.params.multPerCr[ctx.r];
      if (bonus > 0) {
        ctx.shot.mult += bonus;
        ctx.addNote(`Dividendo +${Math.round(bonus * 100)}%`);
      }
    },
  },
  {
    id: 'voucher_tape', code: 'GEN-10', name: 'Cinta VIP', set: 'general', type: 'FILTER', rarity: 2, tier: 2, cost: 4,
    base: [0, 0, 0], hits: [0, 0, 0], tags: ['ECON'],
    params: { credits: [2, 4, 7] },
    vfx: 'molten_gold_wash', sfx: 'patch_gold',
    filterBadge: (r) => `VIP +${[2, 4, 7][r]}CR`,
    desc: (r) => `Activa <strong>Tienda VIP</strong> garantizada (3*/4*) para tu proxima visita y genera <strong>+${[2, 4, 7][r]} CR</strong> (1 vez/pista).`,
    onFilter(ctx) {
      const key = `vip_${ctx.slot}`;
      if (!ctx.state.usedFlags[key]) {
        ctx.state.usedFlags[key] = true;
        const cr = ctx.def.params.credits[ctx.r];
        ctx.state.creditsEarned += cr;
        ctx.state.grantVipShop = true;
        ctx.addNote(`VIP +${cr} CR`);
      }
    },
  },
  {
    id: 'phantom_dub', code: 'GEN-11', name: 'Copia Fantasma', set: 'general', type: 'FILTER', rarity: 2, tier: 2, cost: 4,
    base: [0, 0, 0], hits: [0, 0, 0], tags: ['CLONE'],
    params: { bonusMult: [0.0, 0.25, 0.60] },
    vfx: 'mirror_ghost', sfx: 'mirror_clone',
    filterBadge: () => 'COPIA ->',
    desc: (r) => `Al iniciar combate, crea una <strong>copia temporal de la cinta a su derecha</strong> (con +<strong>${[0, 25, 60][r]}% mult</strong> bonus en este combate).`,
    onCombatStart(ctx) {
      const nextSlot = ctx.getNextSlot();
      if (nextSlot === -1) return;
      const next = ctx.getSlotCard(nextSlot);
      if (!next) return;
      const nextDef = ctx.getCardDef(next.cardId);
      if (!nextDef || nextDef.tags?.includes('PATCH')) return;
      const rIdx = Math.min(Math.max((ctx.inst.rank || 1) - 1, 0), 2);
      const bm = ctx.def.params.bonusMult[rIdx] || 0;
      ctx.inst.cardId = next.cardId;
      ctx.inst.rarity = next.rarity ?? nextDef.rarity ?? 1;
      ctx.inst.clonedFrom = next.cardId;
      if (!ctx.inst.bonusStats) ctx.inst.bonusStats = { base: 0, hits: 0, mult: 0 };
      ctx.inst.bonusStats.mult += bm;
      ctx.emitPreCombatEvent({
        slot: ctx.slot,
        kind: 'clone',
        cardId: 'phantom_dub',
        effectiveCardId: next.cardId,
        set: nextDef.set || 'general',
        text: `Copia Fantasma replico a ${nextDef.name}`,
      });
    },
  },
  {
    id: 'prism_broker', code: 'GEN-12', name: 'Corredor Prisma', set: 'general', type: 'FILTER', rarity: 3, tier: 3, cost: 5,
    base: [0, 0, 0], hits: [0, 0, 0], tags: ['ECON', 'SCRAP'],
    params: { credits: [3, 5, 8], ejectCr: [6, 10, 16] },
    vfx: 'coin_shower_beam', sfx: 'coin_chord',
    filterBadge: (r) => `+${[3, 5, 8][r]}CR +RR`,
    desc: (r) => `Genera <strong>+${[3, 5, 8][r]} CR</strong> y <strong>+1 Reroll gratis</strong> (1 vez/pista). Al venderla en <strong>EJECT</strong> paga <strong>+${[6, 10, 16][r]} CR</strong>.`,
    onFilter(ctx) {
      const key = `broker_${ctx.slot}`;
      if (!ctx.state.usedFlags[key]) {
        ctx.state.usedFlags[key] = true;
        const cr = ctx.def.params.credits[ctx.r];
        ctx.state.creditsEarned += cr;
        ctx.state.freeRerollsEarned += 1;
        ctx.addNote(`+${cr} CR +1 RR`);
      }
    },
    onEject(run, card, { def, log }) {
      const rIdx = Math.min(Math.max((card.rank || 1) - 1, 0), 2);
      const payout = def.params.ejectCr[rIdx];
      run.credits += payout;
      log(`[BROKER EJECT] Corredor Prisma liquidado -> +${payout} CR`);
      return true;
    },
  },
  {
    id: 'echo_stencil', code: 'GEN-13', name: 'Molde Espectral', set: 'general', type: 'FILTER', rarity: 3, tier: 3, cost: 5,
    base: [0, 0, 0], hits: [0, 0, 0], tags: ['CLONE'],
    params: { extraActs: [1, 1, 2], gMult: [0.20, 0.40, 0.70] },
    vfx: 'rail_light_sweep', sfx: 'mirror_clone',
    filterBadge: (r) => `+${[1, 1, 2][r]} ACT <-`,
    desc: (r) => `Al iniciar combate, duplica los <strong>Grabados</strong> de la carta a su izquierda y otorga a ese slot <strong>+${[1, 1, 2][r]} activacion(es) extra</strong> y <strong>+${[20, 40, 70][r]}% mult global</strong>.`,
    onCombatStart(ctx) {
      const prevSlot = ctx.getPrevSlot();
      if (prevSlot === -1) return;
      const prev = ctx.getSlotCard(prevSlot);
      if (!prev) return;
      const rIdx = Math.min(Math.max((ctx.inst.rank || 1) - 1, 0), 2);
      const extra = ctx.def.params.extraActs[rIdx];
      ctx.state.extraTriggers[prevSlot] = Math.min(99, (ctx.state.extraTriggers[prevSlot] || 0) + extra);
      if (Array.isArray(prev.mods) && prev.mods.length) {
        ctx.inst.mods = [...new Set([...(ctx.inst.mods || []), ...prev.mods])];
      }
      ctx.emitPreCombatEvent({
        slot: ctx.slot,
        kind: 'clone',
        cardId: 'echo_stencil',
        effectiveCardId: ctx.inst.cardId,
        set: 'general',
        text: `Molde Espectral potencio Slot 0${prevSlot + 1} (+${extra} ACT)`,
      });
    },
    onFilter(ctx) {
      const gm = ctx.def.params.gMult[ctx.r];
      ctx.state.globalMult += gm;
      ctx.addNote(`Molde +${Math.round(gm * 100)}%`);
    },
  },
];
```

### `src/data/cards/hybrids.js` (259 líneas | 13.7 KB)

```javascript
// ============================================================================
// PRISM TAPE // 15 Cartas Hibridas (Fusion Cruzada entre los 6 Sets)
// Nacen en MK.I al fusionar dos cintas de sets distintos compatibles.
// Solo evolucionan fusionandose con otra copia exacta de la misma Hibrida
// (o mediante Parches).
// ============================================================================

export const HYBRID_CARDS = [
  {
    id: 'hybrid_relay_gain', code: 'HYB-01', name: 'Prism Amp',
    set: 'relay', sets: ['relay', 'gain'], isHybrid: true, craftOnly: true,
    type: 'SIGNAL', category: 'hybrid', rarity: 0, tier: 3, cost: 5,
    base: [66, 132, 264], hits: [2, 2, 2], tags: ['RELAY', 'GAIN', 'HYBRID'],
    params: { gain: [16, 32, 64], relayRatio: [0.55, 0.85, 1.25] },
    vfx: 'cascade_orb_transfer', sfx: 'cascade_rise',
    desc: (r) => `<strong>[HIBRIDA]</strong> Gana <strong>+${[16, 32, 64][r]} GAIN</strong> antes de disparar (2 pulsos) y transfiere el <strong>${[55, 85, 125][r]}%</strong> de su dano final a la siguiente <strong>SIGNAL</strong>.`,
    onBeforeFire(ctx) {
      const g = ctx.addGain(ctx.def.params.gain[ctx.r]);
      ctx.addNote(`+${g} GAIN`);
    },
    onAfterFire(ctx) {
      const c = Math.floor(ctx.shot.output * ctx.def.params.relayRatio[ctx.r]);
      ctx.state.nextSignalFlat += c;
      ctx.addNote(`Relevo +${c}`);
    },
  },
  {
    id: 'hybrid_relay_loop', code: 'HYB-02', name: 'Phase Capacitor',
    set: 'relay', sets: ['relay', 'loop'], isHybrid: true, craftOnly: true,
    type: 'SIGNAL', category: 'hybrid', rarity: 0, tier: 3, cost: 5,
    base: [68, 136, 272], hits: [1, 1, 1], tags: ['RELAY', 'CHARGE', 'HYBRID'],
    params: { charge: [8, 16, 30], nextMult: [0.75, 1.45, 2.50] },
    vfx: 'overclock_arc_beam', sfx: 'voltage_rise',
    desc: (r) => `<strong>[HIBRIDA]</strong> Genera <strong>+${[8, 16, 30][r]} CHARGE</strong> al disparar y otorga <strong>+${[75, 145, 250][r]}% mult</strong> a la siguiente <strong>SIGNAL</strong>.`,
    onAfterFire(ctx) {
      const c = ctx.def.params.charge[ctx.r];
      ctx.addCharge(c);
      ctx.state.nextSignalMult += ctx.def.params.nextMult[ctx.r];
      ctx.addNote(`+${c} CHG / Relevo`);
    },
  },
  {
    id: 'hybrid_relay_sync', code: 'HYB-03', name: 'Prism Link',
    set: 'relay', sets: ['relay', 'sync'], isHybrid: true, craftOnly: true,
    type: 'SIGNAL', category: 'hybrid', rarity: 0, tier: 3, cost: 5,
    base: [62, 124, 248], hits: [2, 2, 2], tags: ['RELAY', 'SYNC', 'HYBRID'],
    params: { syncAdd: [2, 4, 7], relayBonus: 0.45 },
    vfx: 'chain_bridge_outro', sfx: 'sync_link_high',
    desc: (r) => `<strong>[HIBRIDA]</strong> Inicia/continua <strong>SYNC (+${[2, 4, 7][r]})</strong>, amplifica <strong>+45%</strong> el relevo recibido y suma <strong>+${[40, 80, 140][r]}%</strong> al <strong>[OUTRO]</strong>.`,
    onReceiveRelayFlat(flat, ctx) {
      return Math.floor(flat * (1 + ctx.def.params.relayBonus));
    },
    onBeforeFire(ctx) {
      ctx.state.syncActive = true;
      const a = ctx.def.params.syncAdd[ctx.r] * ctx.state.syncGainMult;
      ctx.addSync(a);
      ctx.state.outroBonusMult += [0.40, 0.80, 1.40][ctx.r];
      ctx.addNote(`SYNC +${a}`);
    },
  },
  {
    id: 'hybrid_relay_scrap', code: 'HYB-04', name: 'Scrap Prism',
    set: 'relay', sets: ['relay', 'scrap'], isHybrid: true, craftOnly: true,
    type: 'SIGNAL', category: 'hybrid', rarity: 0, tier: 3, cost: 5,
    base: [52, 104, 208], hits: [2, 2, 2], tags: ['RELAY', 'BW', 'HYBRID'],
    params: { bwScale: [1.6, 3.0, 4.8], relayRatio: [0.50, 0.75, 1.10] },
    vfx: 'diamond_lance', sfx: 'scrap_fire',
    desc: (r) => `<strong>[HIBRIDA]</strong> 2 pulsos. Suma <strong>${[160, 300, 480][r]}%</strong> de tu <strong>BANDWIDTH</strong> como plano y releva el <strong>${[50, 75, 110][r]}%</strong> de su dano final.`,
    onBeforeFire(ctx) {
      ctx.shot.flat += Math.floor(ctx.state.bandwidth * ctx.def.params.bwScale[ctx.r]);
    },
    onAfterFire(ctx) {
      const c = Math.floor(ctx.shot.output * ctx.def.params.relayRatio[ctx.r]);
      ctx.state.nextSignalFlat += c;
      ctx.addNote(`Relevo +${c}`);
    },
  },
  {
    id: 'hybrid_relay_dub', code: 'HYB-05', name: 'Hologram Relay',
    set: 'relay', sets: ['relay', 'dub'], isHybrid: true, craftOnly: true,
    type: 'SIGNAL', category: 'hybrid', rarity: 0, tier: 3, cost: 5,
    base: [74, 148, 296], hits: [1, 1, 1], tags: ['RELAY', 'ECHO', 'HYBRID'],
    params: { perMerge: [0.30, 0.55, 0.95], nextMult: [0.65, 1.25, 2.20] },
    vfx: 'echo_rings_strike', sfx: 'dub_master',
    desc: (r) => `<strong>[HIBRIDA] [ECHO]</strong> Gana <strong>+${[30, 55, 95][r]}% mult</strong> por fusion total y transfiere <strong>+${[65, 125, 220][r]}% mult</strong> a la siguiente <strong>SIGNAL</strong>.`,
    onBeforeFire(ctx) {
      ctx.shot.mult += (ctx.run.totalMerges || 0) * ctx.def.params.perMerge[ctx.r];
    },
    onAfterFire(ctx) {
      ctx.state.nextSignalMult += ctx.def.params.nextMult[ctx.r];
    },
  },
  {
    id: 'hybrid_gain_loop', code: 'HYB-06', name: 'Volt Overdrive',
    set: 'gain', sets: ['gain', 'loop'], isHybrid: true, craftOnly: true,
    type: 'SIGNAL', category: 'hybrid', rarity: 0, tier: 3, cost: 5,
    base: [54, 108, 216], hits: [2, 2, 2], tags: ['GAIN', 'CHARGE', 'HYBRID'],
    params: { gain: [16, 32, 60], retainRatio: [0.55, 0.70, 0.85] },
    vfx: 'electric_star_lance', sfx: 'electric_snap',
    desc: (r) => `<strong>[HIBRIDA]</strong> 2 pulsos. Gana <strong>+${[16, 32, 60][r]} GAIN</strong> y conserva el <strong>${[55, 70, 85][r]}% del CHARGE</strong> al disparar.`,
    onBeforeFire(ctx) {
      const g = ctx.addGain(ctx.def.params.gain[ctx.r]);
      ctx.shot.retainChargeRatio = Math.max(ctx.shot.retainChargeRatio, ctx.def.params.retainRatio[ctx.r]);
      ctx.addNote(`+${g} GAIN`);
    },
  },
  {
    id: 'hybrid_gain_sync', code: 'HYB-07', name: 'Sync Amplifier',
    set: 'gain', sets: ['gain', 'sync'], isHybrid: true, craftOnly: true,
    type: 'SIGNAL', category: 'hybrid', rarity: 0, tier: 3, cost: 5,
    base: [50, 100, 200], hits: [2, 2, 2], tags: ['GAIN', 'SYNC', 'HYBRID'],
    params: { gain: [18, 36, 72], syncAdd: [2, 4, 6] },
    vfx: 'energy_arch_strike', sfx: 'sync_bridge',
    desc: (r) => `<strong>[HIBRIDA]</strong> 2 pulsos. Inicia/mantiene <strong>SYNC (+${[2, 4, 6][r]})</strong> y suma <strong>+${[18, 36, 72][r]} GAIN</strong> (+5 GAIN extra por cada SYNC).`,
    onBeforeFire(ctx) {
      ctx.state.syncActive = true;
      const a = ctx.def.params.syncAdd[ctx.r] * ctx.state.syncGainMult;
      ctx.addSync(a);
      const g = ctx.addGain(ctx.def.params.gain[ctx.r] + ctx.state.syncStacks * 5);
      ctx.addNote(`SYNC +${a} / +${g} GN`);
    },
  },
  {
    id: 'hybrid_gain_scrap', code: 'HYB-08', name: 'Bitcrush Amp',
    set: 'gain', sets: ['gain', 'scrap'], isHybrid: true, craftOnly: true,
    type: 'SIGNAL', category: 'hybrid', rarity: 0, tier: 3, cost: 5,
    base: [40, 80, 160], hits: [3, 3, 3], tags: ['GAIN', 'BW', 'MULTI', 'HYBRID'],
    params: { bwToGain: [1.0, 1.75, 2.8] },
    vfx: 'five_laser_tracks', sfx: 'rapid_burst',
    desc: (r) => `<strong>[HIBRIDA]</strong> 3 pulsos. Convierte el <strong>${[100, 175, 280][r]}%</strong> de tu <strong>BANDWIDTH</strong> en <strong>GAIN</strong> antes de disparar.`,
    onBeforeFire(ctx) {
      const g = ctx.addGain(Math.floor(ctx.state.bandwidth * ctx.def.params.bwToGain[ctx.r]));
      if (g > 0) ctx.addNote(`BW -> +${g} GN`);
    },
  },
  {
    id: 'hybrid_gain_dub', code: 'HYB-09', name: 'Master Preamp',
    set: 'gain', sets: ['gain', 'dub'], isHybrid: true, craftOnly: true,
    type: 'SIGNAL', category: 'hybrid', rarity: 0, tier: 3, cost: 5,
    base: [58, 116, 232], hits: [2, 2, 2], tags: ['GAIN', 'ECHO', 'HYBRID'],
    params: { gain: [20, 40, 76], echoBoost: [0.45, 0.85, 1.50] },
    vfx: 'eq_bars_sonic', sfx: 'amp_doubler',
    desc: (r) => `<strong>[HIBRIDA] [ECHO]</strong> 2 pulsos. Gana <strong>+${[20, 40, 76][r]} GAIN</strong> y otorga <strong>+${[45, 85, 150][r]}% mult ECHO</strong> a las cartas GAIN/DUB a su derecha.`,
    onBeforeFire(ctx) {
      const g = ctx.addGain(ctx.def.params.gain[ctx.r]);
      ctx.addNote(`+${g} GAIN`);
    },
    onAfterFire(ctx) {
      const eb = ctx.def.params.echoBoost[ctx.r];
      ctx.state.setEchoBonus.gain = (ctx.state.setEchoBonus.gain || 0) + eb;
      ctx.state.setEchoBonus.dub = (ctx.state.setEchoBonus.dub || 0) + eb;
    },
  },
  {
    id: 'hybrid_loop_sync', code: 'HYB-10', name: 'Chrono Sync',
    set: 'loop', sets: ['loop', 'sync'], isHybrid: true, craftOnly: true,
    type: 'SIGNAL', category: 'hybrid', rarity: 0, tier: 3, cost: 5,
    base: [60, 120, 240], hits: [2, 2, 2], tags: ['CHARGE', 'SYNC', 'HYBRID'],
    params: { syncAdd: [2, 4, 7], charge: [10, 18, 32] },
    vfx: 'clock_ring_link', sfx: 'sync_daisy',
    desc: (r) => `<strong>[HIBRIDA]</strong> Inicia/mantiene <strong>SYNC (+${[2, 4, 7][r]})</strong> e inyecta <strong>+${[10, 18, 32][r]} CHARGE</strong> al finalizar el disparo.`,
    onBeforeFire(ctx) {
      ctx.state.syncActive = true;
      const a = ctx.def.params.syncAdd[ctx.r] * ctx.state.syncGainMult;
      ctx.addSync(a);
      ctx.addNote(`SYNC +${a}`);
    },
    onAfterFire(ctx) {
      const c = ctx.def.params.charge[ctx.r];
      ctx.addCharge(c);
      ctx.addNote(`+${c} CHG`);
    },
  },
  {
    id: 'hybrid_loop_scrap', code: 'HYB-11', name: 'Arc Shredder',
    set: 'loop', sets: ['loop', 'scrap'], isHybrid: true, craftOnly: true,
    type: 'SIGNAL', category: 'hybrid', rarity: 0, tier: 3, cost: 5,
    base: [46, 92, 184], hits: [3, 3, 3], tags: ['CHARGE', 'BW', 'HYBRID'],
    params: { tempBw: [5, 10, 18], chargeMult: 1.5 },
    vfx: 'tesla_double_helix', sfx: 'scrap_convert',
    desc: (r) => `<strong>[HIBRIDA]</strong> 3 pulsos. Suma <strong>+${[5, 10, 18][r]} BANDWIDTH</strong> temporal y potencia en <strong>x1.5</strong> el multiplicador obtenido de <strong>CHARGE</strong>.`,
    onBeforeFire(ctx) {
      const bw = ctx.def.params.tempBw[ctx.r];
      ctx.addBandwidth(bw);
      ctx.shot.chargeMultFactor *= ctx.def.params.chargeMult;
      ctx.addNote(`+${bw} BW`);
    },
  },
  {
    id: 'hybrid_loop_dub', code: 'HYB-12', name: 'Echo Capacitor',
    set: 'loop', sets: ['loop', 'dub'], isHybrid: true, craftOnly: true,
    type: 'SIGNAL', category: 'hybrid', rarity: 0, tier: 3, cost: 5,
    base: [66, 132, 264], hits: [1, 1, 1], tags: ['CHARGE', 'ECHO', 'HYBRID'],
    params: { charge: [10, 20, 36], absorbRatio: [0.35, 0.65, 1.05] },
    vfx: 'supernova_implosion', sfx: 'dub_bridge',
    desc: (r) => `<strong>[HIBRIDA] [ECHO]</strong> Absorbe el <strong>${[35, 65, 105][r]}%</strong> del dano ECHO previo y libera <strong>+${[10, 20, 36][r]} CHARGE</strong> tras disparar.`,
    onBeforeFire(ctx) {
      const ab = Math.floor(ctx.state.totalEchoDamage * ctx.def.params.absorbRatio[ctx.r]);
      if (ab > 0) ctx.shot.flat += ab;
    },
    onAfterFire(ctx) {
      const c = ctx.def.params.charge[ctx.r];
      ctx.addCharge(c);
      ctx.addNote(`+${c} CHG`);
    },
  },
  {
    id: 'hybrid_sync_scrap', code: 'HYB-13', name: 'Pulse Chain',
    set: 'sync', sets: ['sync', 'scrap'], isHybrid: true, craftOnly: true,
    type: 'SIGNAL', category: 'hybrid', rarity: 0, tier: 3, cost: 5,
    base: [44, 88, 176], hits: [2, 2, 2], tags: ['SYNC', 'BW', 'HYBRID'],
    params: { syncAdd: [2, 4, 6], bwScale: [1.5, 2.8, 4.5] },
    vfx: 'chain_snap_dual', sfx: 'sync_finale',
    desc: (r) => `<strong>[HIBRIDA]</strong> 2 pulsos. Continua <strong>SYNC (+${[2, 4, 6][r]})</strong>, suma <strong>${[150, 280, 450][r]}%</strong> de <strong>BANDWIDTH</strong> y +1 Pulso si SYNC >= 4.`,
    onBeforeFire(ctx) {
      ctx.state.syncActive = true;
      const a = ctx.def.params.syncAdd[ctx.r] * ctx.state.syncGainMult;
      ctx.addSync(a);
      ctx.shot.flat += Math.floor(ctx.state.bandwidth * ctx.def.params.bwScale[ctx.r]);
      if (ctx.state.syncStacks >= 4) ctx.shot.hits += 1;
      ctx.addNote(`SYNC +${a}`);
    },
  },
  {
    id: 'hybrid_sync_dub', code: 'HYB-14', name: 'Chorus Bus',
    set: 'sync', sets: ['sync', 'dub'], isHybrid: true, craftOnly: true,
    type: 'SIGNAL', category: 'hybrid', rarity: 0, tier: 3, cost: 5,
    base: [64, 128, 256], hits: [1, 1, 1], tags: ['SYNC', 'ECHO', 'HYBRID'],
    params: { syncAdd: [2, 4, 6], multPerSync: [0.35, 0.70, 1.25] },
    vfx: 'twin_echo_waves', sfx: 'dub_finale',
    desc: (r) => `<strong>[HIBRIDA] [ECHO]</strong> Continua <strong>SYNC (+${[2, 4, 6][r]})</strong> y gana <strong>+${[35, 70, 125][r]}% mult</strong> por cada carga SYNC acumulada.`,
    onBeforeFire(ctx) {
      ctx.state.syncActive = true;
      const a = ctx.def.params.syncAdd[ctx.r] * ctx.state.syncGainMult;
      ctx.addSync(a);
      ctx.shot.mult += ctx.state.syncStacks * ctx.def.params.multPerSync[ctx.r];
      ctx.addNote(`SYNC x${ctx.state.syncStacks}`);
    },
  },
  {
    id: 'hybrid_scrap_dub', code: 'HYB-15', name: 'Magnetic Echo',
    set: 'scrap', sets: ['scrap', 'dub'], isHybrid: true, craftOnly: true,
    type: 'SIGNAL', category: 'hybrid', rarity: 0, tier: 3, cost: 5,
    base: [52, 104, 208], hits: [2, 2, 2], tags: ['BW', 'ECHO', 'HYBRID'],
    params: { bwScale: [1.5, 2.8, 4.4], absorbRatio: [0.40, 0.70, 1.10] },
    vfx: 'echo_vortex_pillar', sfx: 'scrap_finale',
    excludeFromEchoPool: true,
    desc: (r) => `<strong>[HIBRIDA] [ECHO]</strong> 2 pulsos. Suma <strong>${[150, 280, 440][r]}%</strong> de <strong>BANDWIDTH</strong> y absorbe <strong>${[40, 70, 110][r]}%</strong> del dano ECHO previo.`,
    onBeforeFire(ctx) {
      ctx.shot.flat += Math.floor(ctx.state.bandwidth * ctx.def.params.bwScale[ctx.r]);
      ctx.shot.flat += Math.floor(ctx.state.totalEchoDamage * ctx.def.params.absorbRatio[ctx.r]);
    },
  },
];

export function findHybridBySets(setA, setB) {
  if (!setA || !setB || setA === setB || setA === 'general' || setB === 'general') return null;
  return HYBRID_CARDS.find((c) => c.sets.includes(setA) && c.sets.includes(setB)) || null;
}
```

### `src/data/cards/loop.js` (94 líneas | 4.3 KB)

```javascript
export const LOOP_CARDS = [
  {
    id: 'static_charge', code: 'LOP-01', name: 'Static Charge', set: 'loop', type: 'FILTER', rarity: 1, tier: 1, cost: 2,
    base: [0, 0, 0], hits: [0, 0, 0], tags: ['CHARGE'],
    params: { charge: [6, 12, 24] },
    vfx: 'lightning_arc_up', sfx: 'electric_zap',
    filterBadge: (r) => `+${[6, 12, 24][r]} CHG`,
    desc: (r) => `Otorga <strong>+${[6, 12, 24][r]} CHARGE</strong> (+10% mult c/u a la siguiente carta SIGNAL).`,
    onFilter(ctx) {
      const c = ctx.def.params.charge[ctx.r];
      ctx.addCharge(c);
      return `+${c} CHARGE`;
    },
  },
  {
    id: 'capacitor_bank', code: 'LOP-02', name: 'Capacitor Bank', set: 'loop', type: 'FILTER', rarity: 2, tier: 2, cost: 3,
    base: [0, 0, 0], hits: [0, 0, 0], tags: ['CHARGE'],
    params: { charge: [14, 28, 56] },
    vfx: 'capacitor_discharge', sfx: 'capacitor_hum',
    filterBadge: (r) => `+${[14, 28, 56][r]} CHG`,
    desc: (r) => `Almacena <strong>+${[14, 28, 56][r]} CHARGE</strong> en el condensador de linea.`,
    onFilter(ctx) {
      const c = ctx.def.params.charge[ctx.r];
      ctx.addCharge(c);
      return `+${c} CHARGE`;
    },
  },
  {
    id: 'signal_bus', code: 'LOP-03', name: 'Signal Bus', set: 'loop', type: 'FILTER', rarity: 2, tier: 2, cost: 3,
    base: [0, 0, 0], hits: [0, 0, 0], tags: ['CHARGE'],
    params: { onFilterCharge: [4, 8, 16] },
    vfx: 'circuit_rail_grid', sfx: 'circuit_tick',
    skipOnFilterCharge: true,
    filterBadge: (r) => `+${[4, 8, 16][r]} BUS`,
    desc: (r) => `Cada vez que se activa una carta <strong>FILTER</strong> esta ronda, genera <strong>+${[4, 8, 16][r]} CHARGE</strong>.`,
    onFilter(ctx) {
      const c = ctx.def.params.onFilterCharge[ctx.r];
      ctx.state.onFilterCharge += c;
      return `Bus +${c} CHG`;
    },
  },
  {
    id: 'flash_discharge', code: 'LOP-06', name: 'Flash Discharge', set: 'loop', type: 'SIGNAL', rarity: 2, tier: 2, cost: 3,
    base: [50, 100, 200], hits: [1, 1, 1], tags: ['CHARGE'],
    params: { retainRatio: [0.35, 0.50, 0.65] },
    vfx: 'electric_star_lance', sfx: 'electric_snap',
    desc: (r) => `Al consumir <strong>CHARGE</strong>, conserva el <strong>${[35, 50, 65][r]}%</strong> para la siguiente senal.`,
    onBeforeFire(ctx) {
      ctx.shot.retainChargeRatio = Math.max(ctx.shot.retainChargeRatio, ctx.def.params.retainRatio[ctx.r]);
    },
  },
  {
    id: 'voltage_multiplier', code: 'LOP-05', name: 'Voltage Multiplier', set: 'loop', type: 'FILTER', rarity: 3, tier: 3, cost: 5,
    base: [0, 0, 0], hits: [0, 0, 0], tags: ['CHARGE'],
    params: { chargeStepBonus: [0.06, 0.12, 0.24] },
    vfx: 'tesla_double_helix', sfx: 'voltage_rise',
    filterBadge: (r) => `+${Math.round([0.06, 0.12, 0.24][r] * 100)}% CHG`,
    desc: (r) => `Cada carga de <strong>CHARGE</strong> vale <strong>+${[6, 12, 24][r]}%</strong> extra esta ronda (base 10%).`,
    onFilter(ctx) {
      ctx.state.chargeValue += ctx.def.params.chargeStepBonus[ctx.r];
      return `CHG ${Math.round(ctx.state.chargeValue * 100)}%`;
    },
  },
  {
    id: 'auto_rewind', code: 'LOP-04', name: 'Auto-Rewind', set: 'loop', type: 'FILTER', rarity: 4, tier: 4, cost: 6,
    base: [0, 0, 0], hits: [0, 0, 0], tags: ['RETRIGGER'],
    params: { extraTriggers: [1, 2, 3] },
    vfx: 'rewind_vortex_next', sfx: 'rewind_warp',
    filterBadge: (r) => `+${[1, 2, 3][r]} REW`,
    desc: (r) => `<strong>Re-dispara</strong> la cinta inmediatamente a su derecha <strong>+${[1, 2, 3][r]} veces</strong> (cascada hasta 99).`,
    onFilter(ctx) {
      const extra = ctx.def.params.extraTriggers[ctx.r];
      const nextSlot = ctx.getNextSlot();
      if (nextSlot !== -1) {
        ctx.addExtraTriggers(nextSlot, extra);
        return `Rewind -> 0${nextSlot + 1}`;
      }
      return 'Sin cinta sig.';
    },
  },
  {
    id: 'supernova_head', code: 'LOP-07', name: 'Supernova Head', set: 'loop', type: 'SIGNAL', rarity: 4, tier: 4, cost: 7,
    base: [110, 220, 440], hits: [2, 2, 2], tags: ['OUTRO', 'FINISHER'],
    vfx: 'supernova_implosion', sfx: 'supernova_boom',
    desc: () => `<strong>Duplica</strong> el multiplicador obtenido de <strong>CHARGE</strong>. <strong>[OUTRO]</strong>: +1 Pulso adicional.`,
    onBeforeFire(ctx) {
      ctx.shot.chargeMultFactor *= 2;
      if (ctx.isOutro) {
        ctx.shot.hits += 1;
        ctx.addNote('[OUTRO]');
      }
    },
  },
];
```

### `src/data/cards/relay.js` (103 líneas | 5.1 KB)

```javascript
export const RELAY_CARDS = [
  {
    id: 'crystal_pulse', code: 'RLY-01', name: 'Crystal Pulse', set: 'relay', type: 'SIGNAL', rarity: 1, tier: 1, cost: 2,
    base: [38, 76, 152], hits: [1, 1, 1], tags: ['RELAY'],
    params: { relayBonus: 0.25 },
    vfx: 'diamond_lance', sfx: 'crystal_chime',
    desc: () => `Pulso prismatico estable. Amplifica en <strong>+25%</strong> cualquier dano plano transferido hacia ella.`,
    onReceiveRelayFlat(flat, ctx) {
      return Math.floor(flat * (1 + ctx.def.params.relayBonus));
    },
  },
  {
    id: 'refraction_burst', code: 'RLY-02', name: 'Refraction Burst', set: 'relay', type: 'SIGNAL', rarity: 1, tier: 1, cost: 2,
    base: [16, 32, 64], hits: [2, 2, 2], tags: ['OUTRO'],
    params: { outroFlat: [28, 56, 112] },
    vfx: 'dual_refract_beams', sfx: 'laser_beam',
    desc: (r) => `Dispara 2 pulsos. <strong>[OUTRO]</strong>: +<strong>${[28, 56, 112][r]}</strong> Lumens planos por pulso.`,
    onBeforeFire(ctx) {
      if (ctx.isOutro) {
        ctx.shot.flat += ctx.def.params.outroFlat[ctx.r];
        ctx.addNote('[OUTRO]');
      }
    },
  },
  {
    id: 'lead_in_beam', code: 'RLY-03', name: 'Lead-In Beam', set: 'relay', type: 'SIGNAL', rarity: 1, tier: 1, cost: 2,
    base: [34, 68, 136], hits: [1, 1, 1], tags: ['RELAY'],
    params: { nextFlat: [34, 68, 136] },
    vfx: 'relay_arc_and_beam', sfx: 'laser_beam',
    desc: (r) => `Transfiere <strong>+${[34, 68, 136][r]}</strong> Lumens planos a la siguiente carta <strong>SIGNAL</strong>.`,
    onAfterFire(ctx) {
      ctx.state.nextSignalFlat += ctx.def.params.nextFlat[ctx.r];
    },
  },
  {
    id: 'white_flare', code: 'RLY-04', name: 'White Flare', set: 'relay', type: 'SIGNAL', rarity: 2, tier: 2, cost: 3,
    base: [52, 74, 110], hits: [1, 1, 1], tags: ['RELAY'],
    params: { selfMult: [1.0, 2.0, 3.0] },
    vfx: 'starburst_flare', sfx: 'flare_bloom',
    desc: (r) => `Antes de emitir, multiplica su propio output en <strong>+${[100, 200, 300][r]}%</strong>.`,
    onBeforeFire(ctx) {
      ctx.shot.mult += ctx.def.params.selfMult[ctx.r];
      ctx.addNote('Flare');
    },
  },
  {
    id: 'lumen_bias', code: 'RLY-05', name: 'Lumen Bias', set: 'relay', type: 'FILTER', rarity: 2, tier: 2, cost: 3,
    base: [0, 0, 0], hits: [0, 0, 0], tags: ['BUFF'],
    params: { globalFlat: [40, 80, 160] },
    vfx: 'rail_light_sweep', sfx: 'prism_sweep',
    filterBadge: (r) => `+${[40, 80, 160][r]} LM`,
    desc: (r) => `Otorga <strong>+${[40, 80, 160][r]}</strong> Lumens planos a todas las cartas <strong>SIGNAL</strong> esta ronda.`,
    onFilter(ctx) {
      const v = ctx.def.params.globalFlat[ctx.r];
      ctx.state.globalFlat += v;
      return `+${v} planos`;
    },
  },
  {
    id: 'spectral_wash', code: 'RLY-06', name: 'Spectral Wash', set: 'relay', type: 'FILTER', rarity: 3, tier: 3, cost: 4,
    base: [0, 0, 0], hits: [0, 0, 0], tags: ['INTRO', 'BUFF'],
    params: { globalMult: [0.6, 1.2, 2.4], introMult: [0.85, 1.7, 3.4] },
    vfx: 'rainbow_curtain', sfx: 'prism_wash',
    filterBadge: (r, isIntro) => `+${Math.round((isIntro ? [0.85, 1.7, 3.4][r] : [0.6, 1.2, 2.4][r]) * 100)}%`,
    desc: (r) => `<strong>+${[60, 120, 240][r]}%</strong> mult global a <strong>SIGNAL</strong>. <strong>[INTRO]</strong>: sube a <strong>+${[85, 170, 340][r]}%</strong>.`,
    onFilter(ctx) {
      const v = ctx.isIntro ? ctx.def.params.introMult[ctx.r] : ctx.def.params.globalMult[ctx.r];
      ctx.state.globalMult += v;
      return `+${Math.round(v * 100)}% mult`;
    },
  },
  {
    id: 'overclock_relay', code: 'RLY-07', name: 'Overclock Relay', set: 'relay', type: 'SIGNAL', rarity: 3, tier: 3, cost: 5,
    base: [85, 170, 340], hits: [1, 1, 1], tags: ['RELAY'],
    params: { nextMult: [0.85, 1.7, 3.4] },
    vfx: 'overclock_arc_beam', sfx: 'relay_surge',
    desc: (r) => `Otorga <strong>+${[85, 170, 340][r]}%</strong> multiplicador a la siguiente carta <strong>SIGNAL</strong>.`,
    onAfterFire(ctx) {
      ctx.state.nextSignalMult += ctx.def.params.nextMult[ctx.r];
    },
  },
  {
    id: 'optical_cascade', code: 'RLY-08', name: 'Optical Cascade', set: 'relay', type: 'SIGNAL', rarity: 4, tier: 4, cost: 6,
    base: [100, 200, 400], hits: [1, 1, 1], tags: ['RELAY'],
    vfx: 'cascade_orb_transfer', sfx: 'cascade_rise',
    desc: () => `<strong>Relevo total</strong>: transfiere el <strong>100% de su output final</strong> como dano plano a la siguiente <strong>SIGNAL</strong>.`,
    onAfterFire(ctx) {
      ctx.state.nextSignalFlat += ctx.shot.output;
      ctx.addNote(`Relevo ${ctx.shot.output.toLocaleString()}`);
    },
  },
  {
    id: 'prism_finale', code: 'RLY-09', name: 'Prism Finale', set: 'relay', type: 'SIGNAL', rarity: 4, tier: 4, cost: 7,
    base: [72, 105, 160], hits: [1, 1, 1], tags: ['FINISHER'],
    params: { perPrev: [0.45, 0.90, 1.40] },
    vfx: 'converge_prism_pillar', sfx: 'prism_finale',
    desc: (r) => `Gana <strong>+${[45, 90, 140][r]}%</strong> multiplicador por cada activacion de carta previa en esta ronda.`,
    onBeforeFire(ctx) {
      ctx.shot.mult += ctx.state.prevActivations * ctx.def.params.perPrev[ctx.r];
      ctx.addNote(`${ctx.state.prevActivations} prev`);
    },
  },
];
```

### `src/data/cards/scrap.js` (80 líneas | 4.0 KB)

```javascript
function scrapEjectHandler(run, card, { def, log }) {
  const r = Math.min(Math.max((card.rank || 1) - 1, 0), 2);
  const bw = def.params.scrapBw[r];
  const cr = def.params.scrapCredits || 0;
  run.permBandwidth = Math.min(9999, (run.permBandwidth || 0) + bw);
  run.credits += cr;
  log(`[SCRAP] ${def.name} -> +${bw} BW perm${cr ? ` y +${cr} CR` : ''}`);
  return true;
}

export const SCRAP_CARDS = [
  {
    id: 'blank_reel', code: 'SCR-01', name: 'Blank Reel', set: 'scrap', type: 'MOD', rarity: 1, tier: 1, cost: 2,
    base: [18, 36, 72], hits: [1, 1, 1], tags: ['SCRAP'],
    params: { scrapBw: [4, 10, 24], scrapCredits: 0 },
    vfx: 'tape_ribbon_whip', sfx: 'scrap_crush',
    desc: (r) => `<strong>[SCRAP]</strong>: Al vender en EJECT da 0 CR, pero otorga <strong>+${[4, 10, 24][r]} BANDWIDTH</strong> permanente (+1 Pulso global c/10).`,
    onEject: scrapEjectHandler,
  },
  {
    id: 'chrome_cassette', code: 'SCR-02', name: 'Chrome Cassette', set: 'scrap', type: 'MOD', rarity: 2, tier: 2, cost: 3,
    base: [32, 64, 128], hits: [1, 1, 1], tags: ['SCRAP'],
    params: { scrapBw: [8, 20, 45], scrapCredits: 1 },
    vfx: 'chrome_crescent_cut', sfx: 'scrap_cut',
    desc: (r) => `<strong>[SCRAP]</strong>: Al vender otorga <strong>+${[8, 20, 45][r]} BANDWIDTH</strong> permanente y +1 CR.`,
    onEject: scrapEjectHandler,
  },
  {
    id: 'clock_directive', code: 'SCR-03', name: 'Clock Directive', set: 'scrap', type: 'FILTER', rarity: 2, tier: 2, cost: 3,
    base: [0, 0, 0], hits: [0, 0, 0], tags: ['INTRO', 'BW'],
    params: { tempBw: [6, 12, 24], multiHitMult: [0.40, 0.80, 1.60] },
    vfx: 'scanner_grid_sweep', sfx: 'scrap_scan',
    filterBadge: (r) => `+${[6, 12, 24][r]} BW`,
    desc: (r) => `<strong>+${[6, 12, 24][r]} BANDWIDTH</strong> temporal y <strong>+${[40, 80, 160][r]}%</strong> mult a ataques multi-pulso.`,
    onFilter(ctx) {
      const bw = ctx.def.params.tempBw[ctx.r];
      ctx.addBandwidth(bw);
      ctx.state.multiHitMult += ctx.def.params.multiHitMult[ctx.r];
      return `+${bw} BW`;
    },
  },
  {
    id: 'echo_fire', code: 'SCR-04', name: 'Echo Fire', set: 'scrap', type: 'SIGNAL', rarity: 2, tier: 2, cost: 3,
    base: [26, 52, 104], hits: [2, 2, 2], tags: ['BW', 'MULTI'],
    params: { bwScale: [1.8, 3.4, 5.5] },
    vfx: 'sawtooth_fire_spikes', sfx: 'scrap_fire',
    desc: (r) => `2 pulsos. Suma <strong>${[180, 340, 550][r]}%</strong> de tu <strong>BANDWIDTH</strong> actual como dano plano extra.`,
    onBeforeFire(ctx) {
      ctx.shot.flat += Math.floor(ctx.state.bandwidth * ctx.def.params.bwScale[ctx.r]);
    },
  },
  {
    id: 'bitrate_converter', code: 'SCR-05', name: 'Bitrate Converter', set: 'scrap', type: 'FILTER', rarity: 3, tier: 3, cost: 5,
    base: [0, 0, 0], hits: [0, 0, 0], tags: ['BW', 'GAIN'],
    params: { convRatio: [1.2, 2.0, 3.2] },
    vfx: 'pixel_cube_transmute', sfx: 'scrap_convert',
    filterBadge: (r) => `${Math.round([1.2, 2.0, 3.2][r] * 100)}% BW`,
    desc: (r) => `Convierte el <strong>${[120, 200, 320][r]}%</strong> de tu <strong>BANDWIDTH</strong> actual en <strong>GAIN</strong> esta ronda.`,
    onFilter(ctx) {
      const a = ctx.addGain(Math.floor(ctx.state.bandwidth * ctx.def.params.convRatio[ctx.r]));
      return `BW -> +${a} GAIN`;
    },
  },
  {
    id: 'infinite_tape', code: 'SCR-06', name: 'Infinite Tape', set: 'scrap', type: 'SIGNAL', rarity: 4, tier: 4, cost: 7,
    base: [42, 84, 168], hits: [3, 3, 3], tags: ['BW', 'FINISHER'],
    params: { rampPerHit: [0.20, 0.40, 0.70] },
    vfx: 'infinity_loop_barrage', sfx: 'scrap_finale',
    desc: (r) => `3 pulsos. Cada pulso sucesivo aumenta su propio mult en <strong>+${[20, 40, 70][r]}%</strong> acumulable.`,
    onModifyDamage(ctx) {
      const ramp = ctx.def.params.rampPerHit[ctx.r];
      let out = 0;
      for (let h = 0; h < ctx.shot.hits; h++) {
        out += ctx.shot.perHitBase * (1 + ctx.shot.effectiveMult + h * ramp);
      }
      ctx.shot.output = out;
      ctx.shot.displayMult = 1 + ctx.shot.effectiveMult + ((ctx.shot.hits - 1) * ramp) * 0.5;
    },
  },
];
```

### `src/data/cards/sync.js` (81 líneas | 3.8 KB)

```javascript
export const SYNC_CARDS = [
  {
    id: 'sync_clock', code: 'SNC-01', name: 'Sync Clock', set: 'sync', type: 'SIGNAL', rarity: 1, tier: 1, cost: 2,
    base: [34, 68, 136], hits: [1, 1, 1], tags: ['SYNC'],
    params: { syncAdd: [1, 2, 3] },
    vfx: 'clock_ring_link', sfx: 'sync_tick',
    desc: (r) => `<strong>Inicia cadena SYNC</strong> (+${[1, 2, 3][r]}). Las <strong>SIGNAL</strong> adyacentes a su derecha continuan la cadena.`,
    onBeforeFire(ctx) {
      ctx.state.syncActive = true;
      const a = ctx.def.params.syncAdd[ctx.r] * ctx.state.syncGainMult;
      ctx.addSync(a);
      ctx.addNote(`SYNC +${a}`);
    },
  },
  {
    id: 'link_relay_a', code: 'SNC-02', name: 'Link Relay A', set: 'sync', type: 'SIGNAL', rarity: 1, tier: 1, cost: 2,
    base: [36, 72, 144], hits: [1, 1, 1], tags: ['SYNC'],
    params: { syncAdd: [1, 2, 3] },
    vfx: 'chain_snap_dual', sfx: 'sync_link',
    desc: (r) => `En cadena <strong>SYNC</strong>: +${[1, 2, 3][r]} cargas SYNC y <strong>+1 Pulso</strong> en este disparo.`,
    onBeforeFire(ctx) {
      if (ctx.state.syncActive) {
        ctx.addSync(ctx.def.params.syncAdd[ctx.r] * ctx.state.syncGainMult);
        ctx.shot.hits += 1;
      }
    },
  },
  {
    id: 'link_relay_b', code: 'SNC-03', name: 'Link Relay B', set: 'sync', type: 'SIGNAL', rarity: 2, tier: 2, cost: 3,
    base: [52, 104, 208], hits: [1, 1, 1], tags: ['SYNC'],
    params: { syncAdd: [2, 3, 5], outroMult: [0.30, 0.60, 1.20] },
    vfx: 'chain_bridge_outro', sfx: 'sync_link_high',
    desc: (r) => `En cadena <strong>SYNC</strong>: +${[2, 3, 5][r]} SYNC y otorga <strong>+${[30, 60, 120][r]}%</strong> mult al slot <strong>OUTRO</strong>.`,
    onBeforeFire(ctx) {
      if (ctx.state.syncActive) {
        ctx.addSync(ctx.def.params.syncAdd[ctx.r] * ctx.state.syncGainMult);
        ctx.state.outroBonusMult += ctx.def.params.outroMult[ctx.r];
      }
    },
  },
  {
    id: 'bridge_deck', code: 'SNC-04', name: 'Bridge Deck', set: 'sync', type: 'SIGNAL', rarity: 2, tier: 2, cost: 3,
    base: [48, 96, 192], hits: [1, 1, 1], tags: ['SYNC', 'GAIN'],
    params: { syncAdd: [2, 3, 4], gain: [14, 28, 56] },
    vfx: 'energy_arch_strike', sfx: 'sync_bridge',
    desc: (r) => `En cadena <strong>SYNC</strong>: +${[2, 3, 4][r]} SYNC y <strong>+${[14, 28, 56][r]} GAIN</strong>.`,
    onBeforeFire(ctx) {
      if (ctx.state.syncActive) {
        ctx.addSync(ctx.def.params.syncAdd[ctx.r] * ctx.state.syncGainMult);
        ctx.addGain(ctx.def.params.gain[ctx.r]);
      }
    },
  },
  {
    id: 'daisy_booster', code: 'SNC-05', name: 'Daisy Booster', set: 'sync', type: 'FILTER', rarity: 3, tier: 3, cost: 5,
    base: [0, 0, 0], hits: [0, 0, 0], tags: ['SYNC'],
    params: { syncMult: [2, 3, 4] },
    vfx: 'daisy_rail_nodes', sfx: 'sync_daisy',
    preserveSync: true,
    filterBadge: (r) => `x${[2, 3, 4][r]} SNC`,
    desc: (r) => `Multiplica x<strong>${[2, 3, 4][r]}</strong> las cargas <strong>SYNC</strong> generadas y evita que cartas <strong>FILTER</strong> corten la cadena.`,
    onFilter(ctx) {
      ctx.state.syncGainMult = Math.max(ctx.state.syncGainMult, ctx.def.params.syncMult[ctx.r]);
      ctx.state.syncBridgeFilters = true;
      return `SYNC x${ctx.state.syncGainMult}`;
    },
  },
  {
    id: 'master_out', code: 'SNC-06', name: 'Master Out', set: 'sync', type: 'SIGNAL', rarity: 4, tier: 4, cost: 7,
    base: [85, 170, 340], hits: [1, 1, 1], tags: ['OUTRO', 'SYNC', 'FINISHER'],
    params: { multPerSync: [0.50, 1.0, 1.75] },
    vfx: 'sync_converge_cannon', sfx: 'sync_finale',
    desc: (r) => `Por cada carga <strong>SYNC</strong>: +<strong>${[50, 100, 175][r]}%</strong> mult y <strong>+1 Pulso</strong> cada 3 SYNC.`,
    onBeforeFire(ctx) {
      if (ctx.state.syncStacks > 0) {
        ctx.shot.mult += ctx.state.syncStacks * ctx.def.params.multPerSync[ctx.r];
        ctx.shot.hits += Math.floor(ctx.state.syncStacks / 3);
      }
    },
  },
];
```

### `src/engine/combat.js` (667 líneas | 26.5 KB)

```javascript
import { getCardDef, getCardSets, isHybridCard, getCardFilterBadge, rankIdx } from '../data/cards.js';
import { getCardModDef } from '../data/cardMods.js';
import { getHardwareDef } from '../data/hardware.js';
import { getHeadDef, getHeadShortName, headRankIdx } from '../data/heads.js';
import { resolveEncounterDef } from '../data/bosses.js';
import { QUOTAS_NORMAL } from '../data/tapes.js';

const MAX_TRIGGERS_PER_SLOT = 99;
const MAX_RESOURCE = 999999;

export function formatCompactNum(n) {
  const num = Math.round(n || 0);
  if (!Number.isFinite(num)) return 'INF';
  if (num >= 1e15) return num.toExponential(2).replace('+', '');
  if (num >= 1e12) return `${(num / 1e12).toFixed(num >= 1e13 ? 1 : 2)}T`;
  if (num >= 1e9)  return `${(num / 1e9).toFixed(num >= 1e10 ? 1 : 2)}B`;
  if (num >= 1e6)  return `${(num / 1e6).toFixed(num >= 1e7 ? 1 : 2)}M`;
  if (num >= 1e4)  return `${(num / 1e3).toFixed(1)}K`;
  return num.toLocaleString();
}

function computeRunQuota(run) {
  let base;
  if (run.round <= QUOTAS_NORMAL.length) base = QUOTAS_NORMAL[Math.max(0, run.round - 1)];
  else base = Math.round(QUOTAS_NORMAL[QUOTAS_NORMAL.length - 1] * Math.pow(2.25, run.round - QUOTAS_NORMAL.length));
  return Math.round(base * (run.runMods?.quotaMult || 1));
}

function cloneCombatState(s) {
  return {
    ...s,
    echoBonusByName: { ...s.echoBonusByName },
    setEchoBonus: { ...s.setEchoBonus },
    extraTriggers: [...s.extraTriggers],
    slotProcs: { ...s.slotProcs },
    usedFlags: { ...s.usedFlags },
    nameCounts: { ...s.nameCounts },
  };
}

function cloneSlotStats(list) {
  return list.map((st) => ({ ...st }));
}

function resolveCardMods(inst) {
  if (!inst || !Array.isArray(inst.mods) || inst.mods.length === 0) return [];
  return inst.mods.map((id) => getCardModDef(id)).filter(Boolean);
}

function resolveHardwareList(run) {
  return (run.hardware || []).map((id) => getHardwareDef(id)).filter(Boolean);
}

function isSlotBlocked(encounter, run, slot) {
  const maxSlots = run.runMods?.maxDeckSlots || 6;
  if (slot >= maxSlots) return true;
  if (!encounter) return false;
  if (typeof encounter.isSlotBlocked === 'function') return !!encounter.isSlotBlocked(slot);
  return typeof encounter.disabledSlot === 'number' && encounter.disabledSlot === slot;
}

function getExecutionOrder(encounter) {
  if (encounter && typeof encounter.getExecutionOrder === 'function') return encounter.getExecutionOrder();
  return [0, 1, 2, 3, 4, 5];
}

function getMaxTriggers(encounter) {
  if (encounter && typeof encounter.getMaxTriggers === 'function') return encounter.getMaxTriggers();
  return MAX_TRIGGERS_PER_SLOT;
}

export function simulatePlayback(run) {
  const encounter = resolveEncounterDef(run.roundEncounter);
  const hardware = resolveHardwareList(run);
  const order = getExecutionOrder(encounter);
  const isReversed = Boolean(encounter?.isReversed || order[0] === 5);
  const quota = computeRunQuota(run);
  const totalPasses = Math.max(1, run.runMods?.combatPasses || 1);

  const line = run.deck.map((inst) => (inst ? {
    ...inst,
    mods: Array.isArray(inst.mods) ? [...inst.mods] : [],
    bonusStats: { base: 0, hits: 0, mult: 0, ...(inst.bonusStats || {}) },
  } : null));
  const heads = (run.deckHeads || Array(6).fill(null)).map((h) => (h ? { ...h, rank: h.rank || 1 } : null));

  let bwDivisor = 10;
  for (const hw of hardware) {
    if (typeof hw.getBandwidthDivisor === 'function') {
      bwDivisor = Math.min(bwDivisor, hw.getBandwidthDivisor());
    }
  }

  const state = {
    totalLumens: 0, creditsEarned: 0, freeRerollsEarned: 0, grantVipShop: false,
    permGainEarned: 0, permBwEarned: 0,
    gain: run.permGain || 0, gainAmp: 0, preAmpGain: 0,
    charge: 0, chargeValue: 0.10, onFilterCharge: 0,
    bandwidth: run.permBandwidth || 0, multiHitMult: 0,
    globalFlat: 0, globalMult: run.runMods?.bonusGlobalMult || 0, dupMult: 0,
    nextSignalFlat: 0, nextSignalMult: 0,
    syncActive: false, syncStacks: 0, syncGainMult: 1, syncBridgeFilters: false, outroBonusMult: 0,
    echoBonusByName: {}, setEchoBonus: {}, totalEchoDamage: 0,
    prevActivations: 0, prevSlotsFired: 0, totalHitsLanded: 0,
    shieldBroken: true,
    extraTriggers: Array(6).fill(0),
    slotProcs: {},
    usedFlags: {},
    peakGain: run.permGain || 0, peakCharge: 0, totalChargeGenerated: 0, peakSync: 0,
    distinctSetCount: 1,
    nameCounts: {},
    bwDivisor,
  };

  // Pre-combat hooks: Encounter (Normal Affix or Boss) & Hardware Relics
  const preCombatEvents = [];
  if (encounter && typeof encounter.onCombatStart === 'function') {
    encounter.onCombatStart({ run, state, encounter, boss: encounter, order, line, heads, quota });
  }
  for (const hw of hardware) {
    if (typeof hw.onCombatStart === 'function') {
      hw.onCombatStart({ run, state, encounter, order, line, heads, quota });
    }
  }

  // Pre-combat hooks: Cards (e.g. Mirror Dub)
  for (let orderIdx = 0; orderIdx < order.length; orderIdx++) {
    const slot = order[orderIdx];
    const inst = line[slot];
    if (!inst) continue;
    const def = getCardDef(inst.cardId);
    if (def && typeof def.onCombatStart === 'function') {
      def.onCombatStart({
        run, state, encounter, boss: encounter, order, orderIdx, slot, inst, def, quota,
        getPrevSlot: () => (orderIdx > 0 ? order[orderIdx - 1] : -1),
        getNextSlot: () => (orderIdx + 1 < order.length ? order[orderIdx + 1] : -1),
        getSlotCard: (s) => line[s] || null,
        getCardDef,
        emitPreCombatEvent: (ev) => preCombatEvents.push(ev),
      });
    }
  }

  // Deck composition metadata after pre-combat transformations
  const nameCounts = {};
  const distinctSets = new Set();
  line.forEach((c, idx) => {
    if (!c) return;
    nameCounts[c.cardId] = (nameCounts[c.cardId] || 0) + 1;
    if (!isSlotBlocked(encounter, run, idx)) {
      const d = getCardDef(c.cardId);
      if (d) getCardSets(d).forEach((s) => distinctSets.add(s));
    }
  });
  state.nameCounts = nameCounts;
  state.distinctSetCount = Math.max(1, distinctSets.size);

  let lastOccupiedOrderIdx = -1;
  for (let idx = order.length - 1; idx >= 0; idx--) {
    const s = order[idx];
    if (line[s] && !isSlotBlocked(encounter, run, s)) {
      lastOccupiedOrderIdx = idx;
      break;
    }
  }
  const lastOccupiedSlot = lastOccupiedOrderIdx >= 0 ? order[lastOccupiedOrderIdx] : order[order.length - 1];

  const slotStats = Array.from({ length: 6 }, (_, s) => {
    const inst = line[s];
    const def = inst ? getCardDef(inst.cardId) : null;
    const r = inst ? rankIdx(inst.rank) : 0;
    const bStats = inst?.bonusStats || { base: 0, hits: 0, mult: 0 };
    const isAttack = def && (def.type === 'SIGNAL' || (def.base[r] + (bStats.base || 0)) > 0);
    const baseHits = def ? Math.max(0, def.hits[r] + (isAttack ? (bStats.hits || 0) : 0)) : 0;
    const baseDmg = isAttack ? Math.max(0, (def.base[r] + (bStats.base || 0)) * baseHits) : 0;
    return {
      slot: s,
      cardId: run.deck[s]?.cardId || null,
      effectiveCardId: inst?.cardId || null,
      clonedFrom: inst?.clonedFrom || null,
      type: def?.type || null,
      baseDamage: baseDmg,
      baseHits,
      totalDamage: 0,
      lastDamage: baseDmg,
      hits: baseHits,
      mult: 1,
      triggers: 0,
      isBlocked: isSlotBlocked(encounter, run, s),
      filterBadge: def && !isAttack ? getCardFilterBadge(def, r, order.indexOf(s) === 0) : null,
      fired: false,
    };
  });

  function makeStateHelpers(curState, notes) {
    return {
      addGain(raw) {
        const gained = Math.floor(raw * (1 + curState.gainAmp));
        curState.gain = Math.min(MAX_RESOURCE, curState.gain + gained);
        if (curState.gain > curState.peakGain) curState.peakGain = curState.gain;
        return gained;
      },
      addCharge(raw) {
        curState.charge = Math.min(MAX_RESOURCE, curState.charge + raw);
        curState.totalChargeGenerated += raw;
        if (curState.charge > curState.peakCharge) curState.peakCharge = curState.charge;
      },
      addSync(raw) {
        curState.syncStacks += raw;
        if (curState.syncStacks > curState.peakSync) curState.peakSync = curState.syncStacks;
      },
      addBandwidth(raw) {
        curState.bandwidth = Math.min(MAX_RESOURCE, curState.bandwidth + raw);
      },
      addExtraTriggers(targetSlot, amount) {
        if (targetSlot >= 0 && targetSlot < 6) {
          curState.extraTriggers[targetSlot] = Math.min(MAX_TRIGGERS_PER_SLOT, curState.extraTriggers[targetSlot] + amount);
        }
      },
      addNote(txt) {
        if (txt && notes) notes.push(txt);
      },
    };
  }

  function makeSnap(curState, passIdx = 0) {
    return {
      totalLumens: curState.totalLumens,
      gain: curState.gain,
      charge: curState.charge,
      sync: curState.syncStacks,
      bandwidth: curState.bandwidth,
      bwDivisor: curState.bwDivisor,
      hitsLanded: curState.totalHitsLanded,
      shieldBroken: curState.shieldBroken,
      pass: passIdx + 1,
      totalPasses,
    };
  }

  function runSimulationEngine({
    curState, curSlotStats, startPass = 0, startOrderIdx = 0,
    initialLastFiredOrderIdx = -1, dryRun = false, stepsOut = null,
  }) {
    const maxCap = getMaxTriggers(encounter);

    const projectForecast = (nextPass, nextOrderIdx, curLastFired) => {
      const dryState = cloneCombatState(curState);
      const dryStats = cloneSlotStats(curSlotStats);
      if (nextPass < totalPasses) {
        runSimulationEngine({
          curState: dryState,
          curSlotStats: dryStats,
          startPass: nextPass,
          startOrderIdx: nextOrderIdx,
          initialLastFiredOrderIdx: curLastFired,
          dryRun: true,
          stepsOut: null,
        });
      }
      return Array.from({ length: 6 }, (_, s) => {
        const inst = line[s];
        if (!inst) return null;
        const def = getCardDef(inst.cardId);
        if (!def) return null;
        const useReal = nextPass >= totalPasses || (nextPass === totalPasses - 1 && curSlotStats[s].fired);
        const src = useReal ? curSlotStats[s] : dryStats[s];
        return {
          effectiveCardId: inst.cardId,
          damage: src.isBlocked ? 0 : src.totalDamage,
          mult: src.mult,
          hits: src.hits,
          triggers: src.triggers,
          baseDamage: src.baseDamage,
          type: def.type,
          filterBadge: src.filterBadge,
          isBlocked: src.isBlocked,
          fired: curSlotStats[s].fired,
        };
      });
    };

    const executeSingleActivation = (slot, orderIdx, passIdx, execNum, execTotal, isRewindEcho = false, rewindBonusMult = 0, curLastFired = -1) => {
      const inst = line[slot];
      if (!inst) return;
      const def = getCardDef(inst.cardId);
      if (!def || def.tags?.includes('PATCH')) return;

      const headInst = heads[slot] || null;
      const headId = headInst ? headInst.headId : null;
      const headDef = headId ? getHeadDef(headId) : null;
      const hr = headRankIdx(headInst?.rank || 1);
      const r = rankIdx(inst.rank);
      const mods = resolveCardMods(inst);

      const hwIntro = hardware.some((hw) => typeof hw.isSlotIntro === 'function' && hw.isSlotIntro({ orderIdx, slot }));
      const modIntro = mods.some((m) => m.overrideIntro);
      const modOutro = mods.some((m) => m.overrideOutro);
      const rawIntro = (orderIdx === 0) || Boolean(headDef?.overrideIntro) || hwIntro || modIntro;
      const isIntro = encounter?.blockIntro ? false : rawIntro;
      const isOutro = (slot === lastOccupiedSlot) || Boolean(headDef?.overrideOutro) || modOutro;

      const notes = [];
      if (isRewindEcho) notes.push(rewindBonusMult > 0 ? `REBOBINADO +${Math.round(rewindBonusMult * 100)}%` : 'REBOBINADO');

      const helpers = makeStateHelpers(curState, notes);
      const baseCtx = {
        run, state: curState, encounter, boss: encounter, hardware, order, orderIdx, passIdx, slot,
        inst, def, r, headInst, headId, headDef, hr, mods, quota, curSlotStats,
        isIntro, isOutro, isRewindEcho, dryRun,
        getPrevSlot: () => (orderIdx > 0 ? order[orderIdx - 1] : -1),
        getNextSlot: () => (orderIdx + 1 < order.length ? order[orderIdx + 1] : -1),
        getSlotCard: (s) => line[s] || null,
        getCardDef, getCardSets, isHybridCard,
        ...helpers,
      };

      // 1. Pre-slot hooks (Heads + Card Mods)
      if (headDef && typeof headDef.onBeforeSlot === 'function') headDef.onBeforeSlot(baseCtx);
      for (const m of mods) {
        if (typeof m.onBeforeSlot === 'function') m.onBeforeSlot(baseCtx);
      }

      // 2. FILTER branch
      if (def.type === 'FILTER') {
        if (!curState.syncBridgeFilters && !def.preserveSync && !headDef?.preserveSync) {
          curState.syncActive = false;
        }
        let filterNote = typeof def.onFilter === 'function' ? (def.onFilter(baseCtx) || '') : 'Filtro aplicado';

        if (curState.onFilterCharge > 0 && !def.skipOnFilterCharge) {
          helpers.addCharge(curState.onFilterCharge);
          filterNote += ` (+${curState.onFilterCharge} CHG)`;
        }
        if (headDef && typeof headDef.onAfterFilter === 'function') headDef.onAfterFilter(baseCtx);
        for (const m of mods) {
          if (typeof m.onAfterFilter === 'function') m.onAfterFilter(baseCtx);
        }
        for (const hw of hardware) {
          if (typeof hw.onAfterFilter === 'function') hw.onAfterFilter(baseCtx);
        }
        if (encounter && typeof encounter.onAfterFilter === 'function') encounter.onAfterFilter(baseCtx);

        curState.prevActivations += 1;
        curSlotStats[slot].triggers += 1;
        curSlotStats[slot].mult = curSlotStats[slot].triggers;
        curSlotStats[slot].filterBadge = getCardFilterBadge(def, r, isIntro);
        curSlotStats[slot].fired = true;

        if (!dryRun && stepsOut) {
          const nextIdx = orderIdx + 1;
          stepsOut.push({
            slot, cardId: def.id, cardName: def.name, set: def.set, headId, rank: inst.rank, kind: 'filter', lumens: 0,
            pass: passIdx + 1, totalPasses,
            execIndex: execNum, execTotal, note: [filterNote, ...notes].filter(Boolean).join(' | '),
            snapshot: makeSnap(curState, passIdx),
            liveForecast: projectForecast(nextIdx < order.length ? passIdx : passIdx + 1, nextIdx < order.length ? nextIdx : 0, orderIdx),
          });
        }
        return;
      }

      // 3. SIGNAL / MOD-attack branch
      const bStats = inst.bonusStats || { base: 0, hits: 0, mult: 0 };
      const cardSets = getCardSets(def);
      const echoKey = typeof def.getEchoKey === 'function' ? def.getEchoKey(baseCtx) : inst.cardId;

      const shot = {
        base: def.base[r] + (bStats.base || 0),
        hits: Math.max(1, def.hits[r] + (bStats.hits || 0) + Math.floor(curState.bandwidth / curState.bwDivisor)),
        flat: curState.globalFlat,
        mult: curState.globalMult + (bStats.mult || 0) + (rewindBonusMult || 0),
        retainChargeRatio: 0,
        chargeMultFactor: 1,
        effectiveMult: 0,
        perHitBase: 1,
        output: 0,
        displayMult: 1,
        shieldJustBroke: false,
      };
      const ctx = { ...baseCtx, shot, echoKey };

      // 3a. Head, Mod, Hardware & Encounter onBeforeFire hooks
      if (headDef && typeof headDef.onBeforeFire === 'function') headDef.onBeforeFire(ctx);
      for (const m of mods) {
        if (typeof m.onBeforeFire === 'function') m.onBeforeFire(ctx);
      }
      for (const hw of hardware) {
        if (typeof hw.onBeforeFire === 'function') hw.onBeforeFire(ctx);
      }
      if (encounter && typeof encounter.onBeforeFire === 'function') encounter.onBeforeFire(ctx);

      // 3b. Global passive buffs
      if (curState.preAmpGain > 0) helpers.addGain(curState.preAmpGain);

      if (curState.nextSignalFlat > 0) {
        const inc = typeof def.onReceiveRelayFlat === 'function'
          ? def.onReceiveRelayFlat(curState.nextSignalFlat, ctx)
          : curState.nextSignalFlat;
        shot.flat += inc;
        helpers.addNote(`Relevo +${inc}`);
        curState.nextSignalFlat = 0;
      }
      if (curState.nextSignalMult > 0) {
        shot.mult += curState.nextSignalMult;
        helpers.addNote(`Relevo +${Math.round(curState.nextSignalMult * 100)}%`);
        curState.nextSignalMult = 0;
      }
      if (curState.dupMult > 0 && ((curState.nameCounts[inst.cardId] || 0) >= 2 || inst.rank >= 2)) {
        shot.mult += curState.dupMult;
      }
      if (curState.echoBonusByName[echoKey]) shot.mult += curState.echoBonusByName[echoKey];
      for (const sKey of cardSets) {
        if (curState.setEchoBonus[sKey]) shot.mult += curState.setEchoBonus[sKey];
      }

      // 3c. Card onBeforeFire hook
      if (typeof def.onBeforeFire === 'function') def.onBeforeFire(ctx);

      // 3d. Positional / multi-hit / CHARGE resolution
      if (isOutro && curState.outroBonusMult > 0) shot.mult += curState.outroBonusMult;
      if (shot.hits >= 2 && curState.multiHitMult > 0) shot.mult += curState.multiHitMult;

      if (curState.charge > 0) {
        shot.mult += curState.charge * curState.chargeValue * shot.chargeMultFactor;
        helpers.addNote(`CHG x${curState.charge}`);
        curState.charge = shot.retainChargeRatio > 0 ? Math.floor(curState.charge * shot.retainChargeRatio) : 0;
        if (shot.retainChargeRatio > 0 && curState.charge > 0) helpers.addNote(`Retuvo ${curState.charge} CHG`);
      }

      shot.effectiveMult = Math.max(-0.6, shot.mult);

      // 3e. Head multiplier transform hook
      if (headDef && typeof headDef.onTransformMult === 'function') headDef.onTransformMult(ctx);

      // 3f. Base output calculation
      shot.perHitBase = Math.max(1, shot.base + shot.flat + curState.gain);
      shot.output = shot.perHitBase * shot.hits * (1 + shot.effectiveMult);
      shot.displayMult = 1 + shot.effectiveMult;

      // 3g. onModifyDamage hooks (Card -> Head -> Mods -> Hardware -> Encounter)
      if (typeof def.onModifyDamage === 'function') def.onModifyDamage(ctx);
      if (headDef && typeof headDef.onModifyDamage === 'function') headDef.onModifyDamage(ctx);
      for (const m of mods) {
        if (typeof m.onModifyDamage === 'function') m.onModifyDamage(ctx);
      }
      for (const hw of hardware) {
        if (typeof hw.onModifyDamage === 'function') hw.onModifyDamage(ctx);
      }
      if (encounter && typeof encounter.onModifyDamage === 'function') encounter.onModifyDamage(ctx);

      curState.totalHitsLanded += shot.hits;
      shot.output = Number.isFinite(shot.output) ? Math.max(0, Math.round(shot.output)) : Number.MAX_SAFE_INTEGER;
      curState.totalLumens += shot.output;

      // 3h. onAfterFire hooks (Head -> Card -> Mods -> Hardware -> Encounter)
      if (headDef && typeof headDef.onAfterFire === 'function') headDef.onAfterFire(ctx);
      if (typeof def.onAfterFire === 'function') def.onAfterFire(ctx);
      for (const m of mods) {
        if (typeof m.onAfterFire === 'function') m.onAfterFire(ctx);
      }
      for (const hw of hardware) {
        if (typeof hw.onAfterFire === 'function') hw.onAfterFire(ctx);
      }
      if (encounter && typeof encounter.onAfterFire === 'function') encounter.onAfterFire(ctx);

      const hasEchoTag = def.tags?.includes('ECHO') || mods.some((m) => m.grantEchoTag);
      if (hasEchoTag && !def.excludeFromEchoPool) {
        curState.totalEchoDamage += shot.output;
      }

      curState.prevActivations += 1;
      curSlotStats[slot].totalDamage += shot.output;
      curSlotStats[slot].lastDamage = shot.output;
      curSlotStats[slot].hits = shot.hits;
      curSlotStats[slot].mult = Number(Math.max(0.1, shot.displayMult).toFixed(2));
      curSlotStats[slot].triggers += 1;
      curSlotStats[slot].fired = true;

      if (!dryRun && stepsOut) {
        const nextIdx = orderIdx + 1;
        stepsOut.push({
          slot, cardId: def.id, cardName: def.name, set: def.set, headId,
          headName: headDef ? getHeadShortName(headId, headInst?.rank || 1) : null,
          rank: inst.rank, kind: 'signal', lumens: shot.output, effectiveMult: curSlotStats[slot].mult,
          hits: shot.hits, shieldJustBroke: shot.shieldJustBroke,
          pass: passIdx + 1, totalPasses,
          execIndex: execNum, execTotal, note: notes.join(' | ') || `${shot.hits}x golpe`,
          snapshot: makeSnap(curState, passIdx),
          liveForecast: projectForecast(nextIdx < order.length ? passIdx : passIdx + 1, nextIdx < order.length ? nextIdx : 0, curLastFired),
        });
      }
    };

    let lastFiredOrderIdx = initialLastFiredOrderIdx;
    for (let passIdx = startPass; passIdx < totalPasses; passIdx++) {
      const fromIdx = passIdx === startPass ? startOrderIdx : 0;
      if (passIdx > startPass) {
        // Transicion automatica LADO A -> LADO B: conserva recursos escalados, reinicia usos de rebobinador
        for (const k of Object.keys(curState.usedFlags)) {
          if (k.startsWith('rewind_used_')) delete curState.usedFlags[k];
        }
        curState.extraTriggers = Array(6).fill(0);
        if (!dryRun && stepsOut) {
          stepsOut.push({
            slot: 0, cardId: null, kind: 'pass_flip', set: 'relay', pass: passIdx + 1, totalPasses,
            note: `LADO B // VUELTA ${passIdx + 1}`,
            snapshot: makeSnap(curState, passIdx),
            liveForecast: projectForecast(passIdx, 0, -1),
          });
        }
        lastFiredOrderIdx = -1;
      }

      for (let orderIdx = fromIdx; orderIdx < order.length; orderIdx++) {
        const slot = order[orderIdx], inst = line[slot];

        if (isSlotBlocked(encounter, run, slot)) {
          if (inst) {
            curSlotStats[slot].fired = true;
            if (!dryRun && stepsOut) {
              const bDef = getCardDef(inst.cardId);
              const nextIdx = orderIdx + 1;
              stepsOut.push({
                slot, cardId: inst.cardId, cardName: bDef?.name || 'Cinta', set: bDef?.set || 'general',
                kind: 'blocked', lumens: 0, pass: passIdx + 1, totalPasses,
                note: slot >= (run.runMods?.maxDeckSlots || 6) ? 'SLOT SELLADO' : 'BLOQUEADO POR JEFE',
                snapshot: makeSnap(curState, passIdx),
                liveForecast: projectForecast(nextIdx < order.length ? passIdx : passIdx + 1, nextIdx < order.length ? nextIdx : 0, lastFiredOrderIdx),
              });
            }
          }
          if (!curState.syncBridgeFilters) curState.syncActive = false;
          continue;
        }

        if (!inst) {
          if (!curState.syncBridgeFilters) curState.syncActive = false;
          continue;
        }
        const def = getCardDef(inst.cardId);
        if (!def || def.tags?.includes('PATCH')) continue;

        const headInst = heads[slot] || null;
        const headDef = headInst ? getHeadDef(headInst.headId) : null;
        const hr = headRankIdx(headInst?.rank || 1);
        const mods = resolveCardMods(inst);

        let bonusExec = 0;
        if (headDef && typeof headDef.getExtraExecutions === 'function') {
          bonusExec += headDef.getExtraExecutions({ run, state: curState, slot, inst, def, headInst, hr });
        }
        for (const m of mods) {
          if (typeof m.getExtraExecutions === 'function') {
            bonusExec += m.getExtraExecutions({ run, state: curState, slot, inst, def });
          }
        }

        const baseExec = (inst.rank >= 4 ? 2 : 1) + bonusExec;
        let totalExecutions = Math.min(maxCap, baseExec + curState.extraTriggers[slot]);

        for (let exec = 0; exec < totalExecutions; exec++) {
          totalExecutions = Math.min(maxCap, baseExec + curState.extraTriggers[slot]);
          executeSingleActivation(slot, orderIdx, passIdx, exec + 1, totalExecutions, false, 0, orderIdx);
        }

        if (headDef && typeof headDef.onAfterSlotExecutions === 'function') {
          headDef.onAfterSlotExecutions({
            run, state: curState, encounter, boss: encounter, order, orderIdx, slot, inst, def, headInst, hr, lastFiredOrderIdx,
            retriggerPreviousSlot({ count = 1, bonusMult = 0 } = {}) {
              if (lastFiredOrderIdx === -1) return;
              const prevSlot = order[lastFiredOrderIdx];
              for (let rw = 0; rw < count; rw++) {
                if (curSlotStats[prevSlot].triggers >= maxCap) break;
                if (!dryRun && stepsOut) {
                  const nextIdx = orderIdx + 1;
                  stepsOut.push({
                    slot, targetSlot: prevSlot, cardId: null, kind: 'rewind', set: 'loop',
                    pass: passIdx + 1, totalPasses,
                    note: `REBOBINADOR -> Slot 0${prevSlot + 1}`,
                    snapshot: makeSnap(curState, passIdx),
                    liveForecast: projectForecast(nextIdx < order.length ? passIdx : passIdx + 1, nextIdx < order.length ? nextIdx : 0, orderIdx),
                  });
                }
                executeSingleActivation(prevSlot, lastFiredOrderIdx, passIdx, rw + 1, count, true, bonusMult, orderIdx);
              }
            },
          });
        }

        curState.prevSlotsFired += 1;
        lastFiredOrderIdx = orderIdx;
      }
    }
  }

  // Initial dry-run forecast across all passes
  const dryInitState = cloneCombatState(state);
  const dryInitStats = cloneSlotStats(slotStats);
  runSimulationEngine({
    curState: dryInitState,
    curSlotStats: dryInitStats,
    startPass: 0,
    startOrderIdx: 0,
    initialLastFiredOrderIdx: -1,
    dryRun: true,
    stepsOut: null,
  });

  const initialForecast = Array.from({ length: 6 }, (_, s) => {
    const inst = line[s];
    if (!inst) return null;
    const def = getCardDef(inst.cardId);
    if (!def) return null;
    const src = dryInitStats[s];
    return {
      effectiveCardId: inst.cardId,
      damage: src.isBlocked ? 0 : src.totalDamage,
      mult: src.mult,
      hits: src.hits,
      triggers: src.triggers,
      baseDamage: src.baseDamage,
      type: def.type,
      filterBadge: src.filterBadge,
      isBlocked: src.isBlocked,
      fired: false,
    };
  });

  const steps = preCombatEvents.map((ev) => ({ ...ev, liveForecast: initialForecast }));

  // Live combat execution
  runSimulationEngine({
    curState: state,
    curSlotStats: slotStats,
    startPass: 0,
    startOrderIdx: 0,
    initialLastFiredOrderIdx: -1,
    dryRun: false,
    stepsOut: steps,
  });

  return {
    isReversed,
    totalPasses,
    bwDivisor,
    totalLumens: state.totalLumens,
    creditsEarned: state.creditsEarned,
    freeRerollsEarned: state.freeRerollsEarned,
    grantVipShop: state.grantVipShop,
    permGainEarned: state.permGainEarned,
    permBwEarned: state.permBwEarned,
    slotStats,
    initialForecast,
    totals: {
      peakGain: state.peakGain,
      finalGain: state.gain,
      peakCharge: state.peakCharge,
      totalCharge: state.totalChargeGenerated,
      peakSync: state.peakSync,
      finalSync: state.syncStacks,
      finalBandwidth: state.bandwidth,
      totalHits: state.totalHitsLanded,
    },
    steps,
  };
}
```

### `src/engine/shop.js` (788 líneas | 39.3 KB)

```javascript
import {
  CARDS, BASE_CARDS, SET_META, RARITY_META, SET_GUIDES,
  getCardDef, getCardSets, isHybridCard, cardMatchesSet, findHybridBySets,
} from '../data/cards.js';
import { CARD_MODS, getCardModDef } from '../data/cardMods.js';
import { HARDWARE_DEFS, getHardwareDef } from '../data/hardware.js';
import { OPTICAL_HEADS, getHeadDef, getMaxHeadRank, headRankLabel } from '../data/heads.js';
import { BOSS_DEFS, NORMAL_ANOMALIES, isBossRound, resolveEncounterDef } from '../data/bosses.js';
import { TAPE_MODES, QUOTAS_NORMAL, getTapeMode } from '../data/tapes.js';
import {
  loadProfile, saveProfile, discoverCard, discoverHead, discoverMod, discoverHardware,
  recordMergeInProfile, recordScrapEjectInProfile, recordTapeVictory,
  recordModAppliedInProfile, recordHardwareInstalledInProfile,
  isCardUnlocked, isModUnlocked, isHardwareUnlocked, isFeatureUnlocked,
} from '../state/profileStore.js';

export { TAPE_MODES, QUOTAS_NORMAL, SET_GUIDES };

const SAVE_KEY = 'prism_tape_save_v2';
const SETTINGS_KEY = 'prism_tape_settings_v2';

let _uidCounter = 1;
export function nextUid() { return `tape_${Date.now().toString(36)}_${_uidCounter++}`; }

export function loadProgress() {
  const p = loadProfile();
  return { completedModes: p.completedModes };
}
export function saveProgress(prog) {
  const p = loadProfile();
  p.completedModes = Array.isArray(prog?.completedModes) ? [...new Set(prog.completedModes)] : p.completedModes;
  saveProfile(p);
}
export function isTapeCompleted(modeId) { return loadProfile().completedModes.includes(modeId); }
export function isTapeUnlocked(mode, settings = {}) {
  if (!mode) return false;
  if (settings?.testerMode) return true;
  if (!mode.requires) return true;
  return loadProfile().completedModes.includes(mode.requires);
}
export function markModeCompleted(modeId, run = null) {
  if (run) return recordTapeVictory(run);
  const p = loadProfile();
  const wasNew = !p.completedModes.includes(modeId);
  if (wasNew) { p.completedModes.push(modeId); saveProfile(p); }
  const unlockedNext = TAPE_MODES.find((m) => m.requires === modeId) || null;
  return { wasNew, unlockedNext, newUnlocks: [] };
}

export function assignRoundEncounter(run) {
  if (isBossRound(run.round)) {
    const used = run.usedBossIds || [];
    let avail = BOSS_DEFS.filter((b) => !used.includes(b.id));
    if (!avail.length) {
      avail = [...BOSS_DEFS];
      run.usedBossIds = [];
    }
    const picked = avail[Math.floor(Math.random() * avail.length)];
    run.usedBossIds = [...(run.usedBossIds || []), picked.id];
    run.roundEncounter = { ...picked, isBoss: true };
  } else {
    const usedAnom = run.usedAnomIds || [];
    let avail = NORMAL_ANOMALIES.filter((a) => !usedAnom.includes(a.id));
    if (!avail.length) {
      avail = [...NORMAL_ANOMALIES];
      run.usedAnomIds = [];
    }
    const picked = avail[Math.floor(Math.random() * avail.length)];
    run.usedAnomIds = [...(run.usedAnomIds || []), picked.id];
    run.roundEncounter = { ...picked, isBoss: false };
  }
  return run.roundEncounter;
}

export function createInitialRun({ modeId = 'tape_standard', enabledSets = null, settings = {} } = {}) {
  const mode = getTapeMode(modeId);
  const rm = mode.runMods || {};
  const rawSets = Array.isArray(enabledSets) && enabledSets.length > 0 ? enabledSets : mode.defaultSets;
  const validSets = rawSets.filter((s) => s !== 'general' && SET_META[s]).slice(0, mode.maxSets || 2);
  const finalSets = validSets.length > 0 ? validSets : [...mode.defaultSets];
  const run = {
    version: 2, modeId: mode.id, modeName: mode.name, enabledSets: finalSets, scene: 'planning',
    runMods: { ...rm },
    round: 1, maxRounds: mode.maxRounds, endlessMode: false, victoryClaimed: false,
    lives: mode.lives, maxLives: mode.lives, enemiesDefeated: 0,
    shopEvery: mode.shopEvery, credits: rm.startCredits ?? 8, freeRerolls: 0,
    baseRerollCost: 2, shopRerollsUsed: 0, rerollCost: rm.freeFirstReroll ? 0 : 2, vipShop: Boolean(rm.alwaysVip),
    permGain: 0, permBandwidth: 0, totalMerges: 0,
    peakCombatLumens: 0, totalRunLumens: 0,
    deck: Array(6).fill(null), bench: Array(8).fill(null),
    deckHeads: Array(6).fill(null), headBench: Array(6).fill(null),
    hardware: [], maxHardwareSlots: rm.maxHardwareSlots || 3,
    modBench: Array(4).fill(null),
    shop: [], headShop: [], modShop: null, hardwareShop: null,
    usedBossIds: [], usedAnomIds: [], roundEncounter: null,
    status: 'playing', lastCombat: null, pendingRewards: [], rewardPicked: false, pendingShopAfterReward: false,
    unlockedNextTape: null, newUnlocks: [],
  };

  // Aplicar bonos iniciales de la Cinta seleccionada (respetando desbloqueos progresivos)
  if (rm.startRandomHeads > 0 && isFeatureUnlocked('heads', settings)) {
    const targetRarity = rm.startHeadRarity || 2;
    const pool = OPTICAL_HEADS.filter((h) => h.rarity === targetRarity);
    for (let i = 0; i < rm.startRandomHeads && i < run.headBench.length; i++) {
      const picked = pool[Math.floor(Math.random() * pool.length)] || OPTICAL_HEADS[0];
      run.headBench[i] = createHeadInstance(picked.id, 1);
      discoverHead(picked.id, 1);
    }
  }
  if (rm.startRandomHardware > 0 && isFeatureUnlocked('hardware', settings)) {
    const pool = HARDWARE_DEFS.filter((h) => isHardwareUnlocked(h.id, settings));
    if (pool.length) {
      const hw = pool[Math.floor(Math.random() * pool.length)];
      run.hardware.push(hw.id);
      discoverHardware(hw.id);
    }
  }
  if (rm.startRandomMod && isFeatureUnlocked('mods', settings)) {
    const pool = CARD_MODS.filter((m) => isModUnlocked(m.id, settings));
    if (pool.length) {
      const mod = pool[Math.floor(Math.random() * pool.length)];
      run.modBench[0] = { uid: nextUid(), modId: mod.id };
      discoverMod(mod.id);
    }
  }

  assignRoundEncounter(run);
  return run;
}

export function getRarityWeights(round, vip = false, singleSetMode = false) {
  let w;
  if (round <= 2) w = singleSetMode ? { 1: 72, 2: 28, 3: 0, 4: 0 } : { 1: 86, 2: 14, 3: 0, 4: 0 };
  else if (round <= 4) w = { 1: 62, 2: 32, 3: 6, 4: 0 };
  else if (round <= 6) w = { 1: 42, 2: 38, 3: 17, 4: 3 };
  else if (round <= 8) w = { 1: 24, 2: 38, 3: 29, 4: 9 };
  else w = { 1: 16, 2: 30, 3: 38, 4: 16 };

  if (vip) {
    w = {
      1: Math.max(8, Math.floor(w[1] * 0.55)),
      2: w[2],
      3: Math.max(16, Math.round(w[3] * 1.6)),
      4: Math.max(8, Math.round(w[4] * 1.75)),
    };
  }
  return w;
}

export function getAllowedPool(run, { includeGeneral = true, setOverride = null, rarity = null, minRarity = 1, maxRarity = 4, includeCraftOnly = false, settings = {} } = {}) {
  return CARDS.filter((c) => {
    if (c.craftOnly && !includeCraftOnly) return false;
    if (!isCardUnlocked(c.id, settings)) return false;
    const cr = c.rarity || c.tier || 1;
    if (rarity !== null && cr !== rarity) return false;
    if (cr < minRarity || cr > maxRarity) return false;
    if (setOverride) return cardMatchesSet(c, setOverride);
    const sets = getCardSets(c);
    if (sets.length === 1 && sets[0] === 'general') return includeGeneral;
    const nonGen = sets.filter((s) => s !== 'general');
    if (isHybridCard(c) && !c.allowPartialSet) {
      return nonGen.every((s) => run.enabledSets.includes(s));
    }
    return nonGen.some((s) => run.enabledSets.includes(s));
  });
}

export function pickCardByRarityOdds(run, { includeGeneral = true, setOverride = null, vip = false, settings = {} } = {}) {
  const weights = getRarityWeights(run.round, vip || Boolean(run.runMods?.alwaysVip), (run.enabledSets?.length || 1) === 1);
  const pool = getAllowedPool(run, { includeGeneral, setOverride, settings });
  if (!pool.length) return BASE_CARDS[0];
  const availRarities = [1, 2, 3, 4].filter((r) => weights[r] > 0 && pool.some((c) => c.rarity === r));
  if (!availRarities.length) return pool[Math.floor(Math.random() * pool.length)];
  const totalW = availRarities.reduce((acc, r) => acc + weights[r], 0);
  let roll = Math.random() * totalW, chosen = availRarities[availRarities.length - 1];
  for (const r of availRarities) { roll -= weights[r]; if (roll <= 0) { chosen = r; break; } }
  const bucket = pool.filter((c) => c.rarity === chosen);
  return bucket[Math.floor(Math.random() * bucket.length)];
}

export function pickCardOfExactRarity(run, rarity, { includeGeneral = true, setOverride = null, settings = {} } = {}) {
  let pool = getAllowedPool(run, { includeGeneral, setOverride, rarity, settings });
  if (!pool.length) pool = getAllowedPool(run, { includeGeneral: true, rarity, settings });
  if (!pool.length) pool = getAllowedPool(run, { includeGeneral: true, maxRarity: rarity, settings });
  if (!pool.length) pool = getAllowedPool(run, { includeGeneral: true, settings });
  return pool[Math.floor(Math.random() * pool.length)] || BASE_CARDS[0];
}

export function getRoundMilestones(run) {
  let base;
  if (run.round <= QUOTAS_NORMAL.length) {
    base = QUOTAS_NORMAL[Math.max(0, run.round - 1)];
  } else {
    const lastBase = QUOTAS_NORMAL[QUOTAS_NORMAL.length - 1];
    const extraRounds = run.round - QUOTAS_NORMAL.length;
    base = Math.round(lastBase * Math.pow(2.25, extraRounds));
  }
  const scaled = Math.round(base * (run.runMods?.quotaMult || 1));
  return [
    { tier: 1, value: scaled, bonusCr: 0, bonusReroll: 0 },
    { tier: 2, value: Math.round(scaled * 1.5), bonusCr: 2, bonusReroll: 0 },
    { tier: 3, value: Math.round(scaled * 2.2), bonusCr: 5, bonusReroll: 1 },
  ];
}
export function getRoundQuota(run) { return getRoundMilestones(run)[0].value; }
export function getMaxRank() { return 4; }

export function rollHeadShop(run, settings = {}) {
  if (!isFeatureUnlocked('heads', settings)) {
    run.headShop = [];
    return;
  }
  const pool = [...OPTICAL_HEADS];
  const picks = [];
  while (picks.length < 2 && pool.length > 0) {
    const weights = pool.map((h) => {
      if (run.round <= 3) return h.rarity === 2 ? 7 : h.rarity === 3 ? 2.5 : 0.7;
      if (run.round <= 6) return h.rarity === 2 ? 5 : h.rarity === 3 ? 3.5 : 1.5;
      return h.rarity === 2 ? 3 : h.rarity === 3 ? 4 : 3.2;
    });
    const total = weights.reduce((a, b) => a + b, 0);
    let r = Math.random() * total, chosenIdx = pool.length - 1;
    for (let i = 0; i < pool.length; i++) { r -= weights[i]; if (r <= 0) { chosenIdx = i; break; } }
    const h = pool.splice(chosenIdx, 1)[0];
    picks.push({ headId: h.id, cost: h.cost, sold: false });
  }
  run.headShop = picks;
}

export function rollWorkshopExtras(run, settings = {}) {
  if (isFeatureUnlocked('mods', settings)) {
    const availMods = CARD_MODS.filter((m) => isModUnlocked(m.id, settings));
    if (availMods.length) {
      const m = availMods[Math.floor(Math.random() * availMods.length)];
      run.modShop = { modId: m.id, cost: m.cost, sold: false };
    } else {
      run.modShop = null;
    }
  } else {
    run.modShop = null;
  }

  if (isFeatureUnlocked('hardware', settings)) {
    const ownedHw = new Set(run.hardware || []);
    const availHw = HARDWARE_DEFS.filter((h) => !ownedHw.has(h.id) && isHardwareUnlocked(h.id, settings));
    if (availHw.length) {
      const hw = availHw[Math.floor(Math.random() * availHw.length)];
      run.hardwareShop = { hwId: hw.id, cost: hw.cost, sold: false };
    } else {
      run.hardwareShop = null;
    }
  } else {
    run.hardwareShop = null;
  }
}

export function resetShopVisitPricing(run) {
  if (!run) return;
  run.baseRerollCost = 2;
  run.shopRerollsUsed = 0;
  run.rerollCost = run.runMods?.freeFirstReroll ? 0 : run.baseRerollCost;
}

export function rollShop(run, free = false, settings = {}) {
  if (free) {
    resetShopVisitPricing(run);
  } else {
    if (run.rerollCost === 0) {
      run.rerollCost = run.baseRerollCost || 2;
    } else if (run.freeRerolls > 0) {
      run.freeRerolls -= 1;
    } else if (run.credits >= run.rerollCost) {
      run.credits -= run.rerollCost;
      run.shopRerollsUsed = (run.shopRerollsUsed || 0) + 1;
      run.rerollCost = (run.baseRerollCost || 2) + run.shopRerollsUsed;
    } else {
      return false;
    }
  }
  const vip = Boolean(run.vipShop || run.runMods?.alwaysVip);
  run.shop = Array.from({ length: 3 }, () => {
    const def = pickCardByRarityOdds(run, { includeGeneral: true, vip, settings });
    return { cardId: def.id, cost: def.cost, sold: false };
  });
  rollHeadShop(run, settings);
  rollWorkshopExtras(run, settings);
  return true;
}

export function normalizeCardInstance(raw) {
  if (!raw || !raw.cardId) return null;
  const def = getCardDef(raw.cardId);
  if (!def) return null;
  const bs = raw.bonusStats || {};
  return {
    ...raw,
    uid: raw.uid || nextUid(),
    cardId: raw.cardId,
    rarity: isHybridCard(def) ? 0 : (raw.rarity || def.rarity || 1),
    rank: raw.rank || 1,
    justMerged: Boolean(raw.justMerged),
    mods: Array.isArray(raw.mods) ? [...new Set(raw.mods.filter((id) => !!getCardModDef(id)))] : [],
    bonusStats: {
      base: Number(bs.base || 0),
      hits: Number(bs.hits || 0),
      mult: Number(bs.mult || 0),
    },
  };
}

export function createCardInstance(cardId, rank = 1, { mods = [], bonusStats = null } = {}) {
  const def = getCardDef(cardId);
  return {
    uid: nextUid(),
    cardId,
    rarity: def ? (isHybridCard(def) ? 0 : (def.rarity || 1)) : 1,
    rank,
    justMerged: false,
    mods: Array.isArray(mods) ? [...new Set(mods.filter((id) => !!getCardModDef(id)))] : [],
    bonusStats: {
      base: Number(bonusStats?.base || 0),
      hits: Number(bonusStats?.hits || 0),
      mult: Number(bonusStats?.mult || 0),
    },
  };
}

export function applyModToCard(card, modId) {
  if (!card || !getCardModDef(modId)) return false;
  if (!Array.isArray(card.mods)) card.mods = [];
  if (card.mods.includes(modId)) return false;
  card.mods.push(modId);
  return true;
}

export function addCardBonusStats(card, { base = 0, hits = 0, mult = 0 } = {}) {
  if (!card) return false;
  if (!card.bonusStats) card.bonusStats = { base: 0, hits: 0, mult: 0 };
  card.bonusStats.base += base;
  card.bonusStats.hits += hits;
  card.bonusStats.mult += mult;
  return true;
}

export function createHeadInstance(headId, rank = 1) {
  return { uid: nextUid(), headId, rank, justMerged: false };
}
function findEmptyBenchIndex(run) { return run.bench.findIndex((s) => s === null); }
function findEmptyHeadBenchIndex(run) { return (run.headBench || []).findIndex((s) => s === null); }
function findEmptyModBenchIndex(run) { return (run.modBench || []).findIndex((s) => s === null); }

function queueUnlocks(run, unlocks) {
  if (!run || !Array.isArray(unlocks) || !unlocks.length) return;
  if (!Array.isArray(run.newUnlocks)) run.newUnlocks = [];
  for (const u of unlocks) {
    if (!run.newUnlocks.some((x) => x.kind === u.kind && x.id === u.id)) run.newUnlocks.push(u);
  }
}

export function canMergeHeads(srcHead, dstHead) {
  if (!srcHead || !dstHead || srcHead.uid === dstHead.uid) return false;
  const r1 = srcHead.rank || 1, r2 = dstHead.rank || 1;
  return srcHead.headId === dstHead.headId && r1 === r2 && r1 < getMaxHeadRank();
}

export function mergeDraggedHeads(run, srcLoc, dstLoc, logs = []) {
  const srcHead = run[srcLoc.zone]?.[srcLoc.index];
  const dstHead = run[dstLoc.zone]?.[dstLoc.index];
  if (!canMergeHeads(srcHead, dstHead)) return false;
  const def = getHeadDef(dstHead.headId);
  run[srcLoc.zone][srcLoc.index] = null;
  dstHead.rank = (dstHead.rank || 1) + 1;
  dstHead.justMerged = true;
  run.totalMerges += 1;
  discoverHead(dstHead.headId, dstHead.rank);
  queueUnlocks(run, recordMergeInProfile('head', run));
  logs.push(`[FUSION CABEZAL] ${def?.name || 'Cabezal'} ascendio a ${headRankLabel(dstHead.rank)}`);
  return true;
}

export function buyHeadItem(run, shopIndex, logs = []) {
  const offer = (run.headShop || [])[shopIndex];
  if (!offer || offer.sold) return { ok: false, reason: 'Cabezal agotado' };
  if (run.credits < offer.cost) return { ok: false, reason: 'Creditos insuficientes' };
  const emptyIdx = findEmptyHeadBenchIndex(run);
  if (emptyIdx === -1) return { ok: false, reason: 'Almacen de cabezales lleno (fusiona, instala o vende uno)' };
  const def = getHeadDef(offer.headId);
  run.credits -= offer.cost;
  offer.sold = true;
  run.headBench[emptyIdx] = createHeadInstance(offer.headId, 1);
  discoverHead(offer.headId, 1);
  logs.push(`[CABEZAL] ${def.name} MK.I comprado por ${offer.cost} CR`);
  return { ok: true };
}

export function buyModItem(run, logs = []) {
  const offer = run.modShop;
  if (!offer || offer.sold) return { ok: false, reason: 'Grabado agotado' };
  if (run.credits < offer.cost) return { ok: false, reason: 'Creditos insuficientes' };
  if (!Array.isArray(run.modBench)) run.modBench = Array(4).fill(null);
  const emptyIdx = findEmptyModBenchIndex(run);
  if (emptyIdx === -1) return { ok: false, reason: 'Bandeja de Grabados llena (arrastra uno sobre una cinta)' };
  const def = getCardModDef(offer.modId);
  run.credits -= offer.cost;
  offer.sold = true;
  run.modBench[emptyIdx] = { uid: nextUid(), modId: offer.modId };
  discoverMod(offer.modId);
  logs.push(`[GRABADO] ${def.name} comprado por ${offer.cost} CR (arrastra sobre una cinta)`);
  return { ok: true };
}

export function applyModConsumableToCard(run, modBenchIdx, targetLoc, logs = []) {
  const item = run.modBench?.[modBenchIdx];
  const targetCard = run[targetLoc.zone]?.[targetLoc.index];
  if (!item || !targetCard) return false;
  const targetDef = getCardDef(targetCard.cardId);
  if (!targetDef || targetDef.tags?.includes('PATCH')) return false;
  const modDef = getCardModDef(item.modId);
  if (!modDef) return false;
  if (!applyModToCard(targetCard, item.modId)) {
    logs.push(`[GRABADO] ${targetDef.name} ya tiene ${modDef.name}.`);
    return false;
  }
  run.modBench[modBenchIdx] = null;
  targetCard.justMerged = true;
  recordModAppliedInProfile(item.modId);
  logs.push(`[GRABADO] ${modDef.name} aplicado a ${targetDef.name}!`);
  return true;
}

export function buyHardwareItem(run, logs = []) {
  const offer = run.hardwareShop;
  if (!offer || offer.sold) return { ok: false, reason: 'Hardware agotado' };
  if (run.credits < offer.cost) return { ok: false, reason: 'Creditos insuficientes' };
  if (!Array.isArray(run.hardware)) run.hardware = [];
  const maxHw = run.maxHardwareSlots || 3;
  if (run.hardware.length >= maxHw) return { ok: false, reason: `Slots de Hardware llenos (${maxHw}/${maxHw}) — haz clic en uno para venderlo` };
  if (run.hardware.includes(offer.hwId)) return { ok: false, reason: 'Ya tienes este Hardware instalado' };
  const def = getHardwareDef(offer.hwId);
  run.credits -= offer.cost;
  offer.sold = true;
  run.hardware.push(offer.hwId);
  discoverHardware(offer.hwId);
  recordHardwareInstalledInProfile(offer.hwId);
  logs.push(`[HARDWARE] ${def.name} instalado por ${offer.cost} CR`);
  return { ok: true };
}

export function ejectHardware(run, hwIdx, logs = []) {
  if (!Array.isArray(run.hardware) || !run.hardware[hwIdx]) return false;
  const hwId = run.hardware.splice(hwIdx, 1)[0];
  const def = getHardwareDef(hwId);
  const refund = Math.max(3, Math.floor((def?.cost || 10) * 0.4));
  run.credits += refund;
  logs.push(`[EJECT HARDWARE] ${def?.name || 'Hardware'} vendido -> +${refund} CR`);
  return true;
}

export function ejectHead(run, zone, index, logs = []) {
  const arr = run[zone];
  if (!arr || !arr[index]) return false;
  const inst = arr[index];
  const def = getHeadDef(inst.headId);
  const rank = inst.rank || 1;
  arr[index] = null;
  const refund = Math.max(3, Math.floor((def?.cost || 8) * rank * 0.4));
  run.credits += refund;
  logs.push(`[EJECT CABEZAL] ${def?.name || 'Cabezal'} ${headRankLabel(rank)} vendido -> +${refund} CR`);
  return true;
}

export function canMergeCards(srcCard, dstCard) {
  if (!srcCard || !dstCard || srcCard.uid === dstCard.uid) return false;
  const def = getCardDef(srcCard.cardId);
  if (!def || def.tags.includes('PATCH')) return false;
  if (srcCard.cardId !== dstCard.cardId) return false;
  if (srcCard.rank !== dstCard.rank || srcCard.rank >= getMaxRank()) return false;
  if (isHybridCard(def)) return true;
  return (srcCard.rarity || def.rarity) === (dstCard.rarity || getCardDef(dstCard.cardId)?.rarity);
}

// Regla estricta de Fusion Cruzada Hibrida:
// Solo dos cartas base en rango MK.I (NO hibridas, NO parche) de sets distintos compatibles crean una Hibrida MK.I.
// Una Hibrida YA creada nunca puede fusionarse con cartas base (solo con otra copia exacta de si misma o con Parches).
export function getHybridRecipeTarget(srcCard, dstCard, settings = {}) {
  if (!isFeatureUnlocked('hybrids', settings)) return null;
  if (!srcCard || !dstCard || srcCard.uid === dstCard.uid) return null;
  if ((srcCard.rank || 1) !== 1 || (dstCard.rank || 1) !== 1) return null;
  const srcDef = getCardDef(srcCard.cardId), dstDef = getCardDef(dstCard.cardId);
  if (!srcDef || !dstDef) return null;
  if (srcDef.tags?.includes('PATCH') || dstDef.tags?.includes('PATCH')) return null;
  if (isHybridCard(srcDef) || isHybridCard(dstDef)) return null;
  return findHybridBySets(srcDef.set, dstDef.set);
}

export function canCrossFuseCards(srcCard, dstCard, settings = {}) {
  return getHybridRecipeTarget(srcCard, dstCard, settings) !== null;
}

export function canApplyPatch(patchCard, targetCard) {
  if (!patchCard || !targetCard || patchCard.uid === targetCard.uid) return false;
  const patchDef = getCardDef(patchCard.cardId), targetDef = getCardDef(targetCard.cardId);
  if (!patchDef?.tags.includes('PATCH') || targetDef?.tags.includes('PATCH') || targetCard.rank >= getMaxRank()) return false;
  return typeof patchDef.params?.targetRank === 'number' ? targetCard.rank === patchDef.params.targetRank : false;
}

export function applyMergeEffects(run, card, logs = []) {
  run.totalMerges += 1; card.justMerged = true;
  queueUnlocks(run, recordMergeInProfile('card', run));
  const def = getCardDef(card.cardId);
  if (!def) return;
  if (typeof def.onMerge === 'function') {
    def.onMerge(run, card, {
      def,
      getCardDef,
      log: (m) => logs.push(m),
      spawnOnBench: (spawnId, spawnRank = 1) => {
        const emptyIdx = findEmptyBenchIndex(run);
        if (emptyIdx === -1) return false;
        run.bench[emptyIdx] = createCardInstance(spawnId, spawnRank);
        queueUnlocks(run, discoverCard(spawnId, spawnRank));
        return true;
      },
    });
  }
  for (const hwId of (run.hardware || [])) {
    const hw = getHardwareDef(hwId);
    if (hw && typeof hw.onAnyCardMerge === 'function') hw.onAnyCardMerge(run, card, { log: (m) => logs.push(m) });
  }
  queueUnlocks(run, discoverCard(card.cardId, card.rank));
}

export function mergeDraggedCards(run, srcLoc, dstLoc, logs = []) {
  const srcCard = run[srcLoc.zone][srcLoc.index], dstCard = run[dstLoc.zone][dstLoc.index];
  if (!canMergeCards(srcCard, dstCard)) return false;
  const def = getCardDef(dstCard.cardId);
  const mergedMods = [...new Set([...(dstCard.mods || []), ...(srcCard.mods || [])])];
  const srcB = srcCard.bonusStats || { base: 0, hits: 0, mult: 0 };
  const dstB = dstCard.bonusStats || { base: 0, hits: 0, mult: 0 };
  dstCard.mods = mergedMods;
  dstCard.bonusStats = {
    base: (dstB.base || 0) + (srcB.base || 0),
    hits: (dstB.hits || 0) + (srcB.hits || 0),
    mult: (dstB.mult || 0) + (srcB.mult || 0),
  };
  run[srcLoc.zone][srcLoc.index] = null; dstCard.rank += 1;
  const rarLabel = isHybridCard(def) ? 'HIBRIDA' : `${RARITY_META[dstCard.rarity]?.stars || 1}*`;
  logs.push(`[FUSION] ${def.name} (${rarLabel}) ascendio a MK.${dstCard.rank}`);
  applyMergeEffects(run, dstCard, logs);
  return true;
}

export function crossFuseDraggedCards(run, srcLoc, dstLoc, logs = [], settings = {}) {
  const srcCard = run[srcLoc.zone][srcLoc.index], dstCard = run[dstLoc.zone][dstLoc.index];
  const hybridDef = getHybridRecipeTarget(srcCard, dstCard, settings);
  if (!hybridDef) return false;

  const mergedMods = [...new Set([...(dstCard.mods || []), ...(srcCard.mods || [])])];
  const srcB = srcCard.bonusStats || { base: 0, hits: 0, mult: 0 };
  const dstB = dstCard.bonusStats || { base: 0, hits: 0, mult: 0 };
  const hybridInst = createCardInstance(hybridDef.id, 1, {
    mods: mergedMods,
    bonusStats: {
      base: (dstB.base || 0) + (srcB.base || 0),
      hits: (dstB.hits || 0) + (srcB.hits || 0),
      mult: (dstB.mult || 0) + (srcB.mult || 0),
    },
  });
  hybridInst.justMerged = true;

  run[srcLoc.zone][srcLoc.index] = null;
  run[dstLoc.zone][dstLoc.index] = hybridInst;
  run.totalMerges += 1;
  queueUnlocks(run, recordMergeInProfile('hybrid', run));
  queueUnlocks(run, discoverCard(hybridDef.id, 1));
  for (const hwId of (run.hardware || [])) {
    const hw = getHardwareDef(hwId);
    if (hw && typeof hw.onAnyCardMerge === 'function') hw.onAnyCardMerge(run, hybridInst, { log: (m) => logs.push(m) });
  }
  logs.push(`[FUSION HIBRIDA] Forjaste ${hybridDef.name} (${hybridDef.sets.map((s) => SET_META[s]?.code).join('+')}) MK.I!`);
  return true;
}

export function applyPatchCard(run, patchLoc, targetLoc, logs = []) {
  const patchCard = run[patchLoc.zone][patchLoc.index], targetCard = run[targetLoc.zone][targetLoc.index];
  const patchDef = getCardDef(patchCard?.cardId), targetDef = getCardDef(targetCard?.cardId);
  if (!canApplyPatch(patchCard, targetCard)) {
    if (patchDef?.tags.includes('PATCH') && targetDef) logs.push(`[PARCHE] ${patchDef.name} solo aplica sobre MK.${patchDef.params?.targetRank === 1 ? 'I' : 'II'}.`);
    return false;
  }
  run[patchLoc.zone][patchLoc.index] = null; targetCard.rank += 1;
  logs.push(`[PARCHE] ${targetDef.name} subio a MK.${targetCard.rank} con ${patchDef.name}`);
  applyMergeEffects(run, targetCard, logs);
  return true;
}

export function grantCardToPlayer(run, cardId, logs = [], rank = 1, { trackDiscovery = true, mods = [], bonusStats = null } = {}) {
  const def = getCardDef(cardId);
  if (!def) return false;
  if (trackDiscovery) queueUnlocks(run, discoverCard(cardId, rank));
  const emptyBench = findEmptyBenchIndex(run);
  if (emptyBench !== -1) { run.bench[emptyBench] = createCardInstance(cardId, rank, { mods, bonusStats }); logs.push(`[CARTA] ${def.name} (${isHybridCard(def) ? 'HIBRIDA' : `${def.rarity}*`}) MK.${rank}`); return true; }
  const fallbackCr = Math.max(2, def.cost * rank);
  run.credits += fallbackCr; logs.push(`[BANDEJA LLENA] ${def.name} -> +${fallbackCr} CR`);
  return true;
}

export function grantStarterCard(run, cardId) {
  return grantCardToPlayer(run, cardId, [], 1, { trackDiscovery: true });
}

export function buyShopItem(run, shopIndex, logs = []) {
  const offer = run.shop[shopIndex];
  if (!offer || offer.sold) return { ok: false, reason: 'Oferta agotada' };
  if (run.credits < offer.cost) return { ok: false, reason: 'Creditos insuficientes' };
  if (findEmptyBenchIndex(run) === -1) return { ok: false, reason: 'Bandeja llena (fusiona o vende en EJECT)' };
  run.credits -= offer.cost; offer.sold = true; grantCardToPlayer(run, offer.cardId, logs, 1, { trackDiscovery: true });
  return { ok: true };
}

export function ejectCard(run, zone, index, logs = []) {
  const card = run[zone][index];
  if (!card) return false;
  const def = getCardDef(card.cardId);
  run[zone][index] = null;
  let handled = false;
  if (def && typeof def.onEject === 'function') {
    handled = Boolean(def.onEject(run, card, { def, log: (m) => logs.push(m) }));
    if (def.tags?.includes('SCRAP')) queueUnlocks(run, recordScrapEjectInProfile(run));
  }
  for (const modId of (card.mods || [])) {
    const mDef = getCardModDef(modId);
    if (mDef && typeof mDef.onEject === 'function') mDef.onEject(run, card, { def, log: (m) => logs.push(m) });
  }
  for (const hwId of (run.hardware || [])) {
    const hw = getHardwareDef(hwId);
    if (hw && typeof hw.onEjectAny === 'function') hw.onEjectAny(run, { log: (m) => logs.push(m) });
  }
  if (!handled) {
    const refund = Math.max(1, Math.floor(((def?.cost || 2) * (card.rank || 1)) / 2));
    run.credits += refund;
    logs.push(`[EJECT] ${def?.name || 'Cinta'} vendida -> +${refund} CR`);
  }
  return true;
}

export function spawnSandboxCard(run, cardId, logs = []) {
  return grantCardToPlayer(run, cardId, logs, 1, { trackDiscovery: false });
}

export function generateRewardOptions(run, { excludeShop = false } = {}) {
  const r = run.round, act = r <= 3 ? 1 : r <= 6 ? 2 : 3;
  const ownedCards = [...run.deck.filter(Boolean), ...run.bench.filter(Boolean)].filter((c) => !getCardDef(c.cardId)?.tags.includes('PATCH'));
  const sets = run.enabledSets || ['relay'];
  const focusSet = sets[Math.floor(Math.random() * sets.length)] || 'relay';
  const focusLabel = SET_META[focusSet]?.label || focusSet;

  let cardCandidates = [], shopCandidates = [];
  if (act === 1) {
    const crShop = Math.max(4, Math.round((6 + r * 2) / 2));
    const rrShop = Math.max(1, Math.floor((2 + Math.floor(r / 2)) / 2));
    cardCandidates = [
      { id: 'act1_r2_plus_rand', kind: 'cards', icon: 'reward', badge: '2*', rarityHint: 2, title: 'Carta 2* MK.I + Aleatoria', desc: 'Obtienes 1 carta 2* MK.I de tu set activo y 1 carta aleatoria MK.I.' },
      { id: 'act1_three_rand', kind: 'cards', icon: 'dub', badge: 'LOTE x3', rarityHint: 1, title: 'Lote Inicial x3', desc: 'Obtienes 3 cartas aleatorias MK.I exclusivamente de los sets habilitados.' },
      { id: 'act1_set_focus', kind: 'cards', icon: focusSet, badge: SET_META[focusSet].code, rarityHint: 2, title: `Foco ${focusLabel}`, focusSet, desc: `Obtienes 1 carta MK.I garantizada de ${focusLabel} y 1 carta aleatoria.` },
      { id: 'act1_splice_patch', kind: 'cards', icon: 'patch', badge: '2* PARCHE', rarityHint: 2, title: 'Splice Patch + 2 CR', credits: 2, desc: 'Recibes 1 Splice Patch (2*, sube MK.I a MK.II, incluso Hibridas) y +2 CR.' },
    ];
    shopCandidates = [
      { id: 'shop_credits', kind: 'shop', icon: 'shop', badge: 'TIENDA', credits: crShop, vip: false, title: `Tienda + ${crShop} CR`, desc: `Abre la Tienda y Taller (cintas, Cabezales, Grabados y Hardware) con +${crShop} CR.` },
      { id: 'shop_rerolls', kind: 'shop', icon: 'reroll', badge: 'TIENDA', rerolls: rrShop, credits: 1, vip: false, title: `Tienda + ${rrShop} Reroll`, desc: `Abre la Tienda y Taller con +${rrShop} Reroll gratis y +1 CR.` },
    ];
  } else if (act === 2) {
    const crShop = Math.round((10 + r * 2) / 2);
    const rrShop = Math.max(2, Math.floor((3 + Math.floor(r / 2)) / 2));
    cardCandidates = [
      { id: 'act2_r3_plus_rand', kind: 'cards', icon: focusSet, badge: '3*', rarityHint: 3, focusSet, title: `Epica 3* (${focusLabel}) + Aleatoria`, desc: `Obtienes 1 carta 3* MK.I de ${focusLabel} y 1 carta aleatoria.` },
      { id: 'act2_dup_plus_r2', kind: 'cards', icon: 'dub', badge: 'COPIA + 2*', rarityHint: 2, title: 'Copia de Arsenal + 2* MK.I', desc: ownedCards.length > 0 ? 'Obtienes 1 copia MK.I de una carta que ya posees y 1 carta 2* MK.I.' : 'Obtienes 2 cartas 2* MK.I.' },
      { id: 'act2_r2_mk2', kind: 'cards', icon: 'reward', badge: '2* MK.II', rarityHint: 2, title: 'Cinta 2* Directa MK.II', desc: 'Obtienes 1 carta 2* ya mejorada directamente a MK.II.' },
      { id: 'act2_perm_gain_r2', kind: 'cards', icon: 'gain', badge: 'PERMANENTE', rarityHint: 3, permGain: 8 + r * 2, title: `+${8 + r * 2} GAIN Perm + 2* MK.I`, desc: `Ganas +${8 + r * 2} GAIN permanente y 1 carta 2* MK.I.` },
    ];
    shopCandidates = [
      { id: 'shop_credits', kind: 'shop', icon: 'shop', badge: 'TIENDA', credits: crShop, vip: false, title: `Tienda + ${crShop} CR`, desc: `Abre la Tienda y Taller (cintas, Cabezales, Grabados y Hardware) con +${crShop} CR.` },
      { id: 'shop_rerolls', kind: 'shop', icon: 'reroll', badge: 'TIENDA', rerolls: rrShop, credits: 2, vip: false, title: `Tienda + ${rrShop} Rerolls + 2 CR`, desc: `Abre la Tienda y Taller con +${rrShop} Rerolls gratis y +2 CR.` },
    ];
  } else {
    const cappedR = Math.min(r, 12);
    const crShop = Math.round((18 + cappedR * 2) / 2);
    const rrShop = 2;
    cardCandidates = [
      { id: 'act3_r4_legend', kind: 'cards', icon: focusSet, badge: '4*', rarityHint: 4, title: 'Legendaria 4* MK.I', desc: 'Obtienes 1 carta 4* MK.I garantizada de los sets habilitados.' },
      { id: 'act3_gold_patch', kind: 'cards', icon: 'patch', badge: '4* PARCHE', rarityHint: 4, credits: 2, title: 'Mejorador MK.II -> MK.III (4*)', desc: 'Obtienes 1 Gold Master Patch (4*, sube cualquier MK.II a MK.III) y +2 CR.' },
      { id: 'act3_top_copy', kind: 'cards', icon: 'dub', badge: 'COPIA TOP', rarityHint: 4, title: 'Copia de tu Carta Mayor + 3*', desc: ownedCards.length > 0 ? 'Obtienes 1 copia MK.I de tu carta de mayor rareza y 1 carta 3* MK.I.' : 'Obtienes 2 cartas 3* MK.I.' },
      { id: 'act3_r3_mk2', kind: 'cards', icon: 'reward', badge: '3* MK.II', rarityHint: 3, title: 'Epica 3* Directa MK.II', desc: 'Obtienes 1 carta 3* ya mejorada directamente a MK.II.' },
    ];
    shopCandidates = [
      { id: 'shop_vip_credits', kind: 'shop', icon: 'shop', badge: 'TIENDA VIP', credits: crShop, vip: true, title: `Tienda VIP + ${crShop} CR`, desc: `Abre Tienda VIP (probabilidad mejorada de 3* y 4*) con +${crShop} CR.` },
      { id: 'shop_vip_rerolls', kind: 'shop', icon: 'reroll', badge: 'TIENDA VIP', rerolls: rrShop, credits: 4, vip: true, title: `Tienda VIP + ${rrShop} Rerolls + 4 CR`, desc: `Abre Tienda VIP con +${rrShop} Rerolls gratis y +4 CR.` },
    ];
  }

  const cPick = cardCandidates.sort(() => Math.random() - 0.5);
  const sPick = shopCandidates.sort(() => Math.random() - 0.5);
  if (excludeShop) return [cPick[0], cPick[1]];
  return [cPick[0], sPick[0]].sort(() => Math.random() - 0.5);
}

export function applyRewardChoice(run, reward, logs = [], settings = {}) {
  let openShopNow = false; run.vipShop = Boolean(run.runMods?.alwaysVip);
  switch (reward.id) {
    case 'act1_r2_plus_rand': grantCardToPlayer(run, pickCardOfExactRarity(run, 2, { includeGeneral: false, settings }).id, logs, 1); grantCardToPlayer(run, pickCardByRarityOdds(run, { includeGeneral: true, settings }).id, logs, 1); break;
    case 'act1_three_rand': for (let i = 0; i < 3; i++) grantCardToPlayer(run, pickCardByRarityOdds(run, { includeGeneral: i === 2, settings }).id, logs, 1); break;
    case 'act1_set_focus': grantCardToPlayer(run, pickCardByRarityOdds(run, { includeGeneral: false, setOverride: reward.focusSet, settings }).id, logs, 1); grantCardToPlayer(run, pickCardByRarityOdds(run, { includeGeneral: true, settings }).id, logs, 1); break;
    case 'act1_splice_patch': grantCardToPlayer(run, 'splice_patch', logs, 1); run.credits += reward.credits || 2; break;
    case 'act2_r3_plus_rand': grantCardToPlayer(run, pickCardOfExactRarity(run, 3, { includeGeneral: false, setOverride: reward.focusSet, settings }).id, logs, 1); grantCardToPlayer(run, pickCardByRarityOdds(run, { includeGeneral: true, settings }).id, logs, 1); break;
    case 'act2_dup_plus_r2': {
      const owned = [...run.deck.filter(Boolean), ...run.bench.filter(Boolean)].filter((c) => !getCardDef(c.cardId)?.tags.includes('PATCH'));
      if (owned.length > 0) grantCardToPlayer(run, owned[Math.floor(Math.random() * owned.length)].cardId, logs, 1);
      else grantCardToPlayer(run, pickCardOfExactRarity(run, 2, { includeGeneral: false, settings }).id, logs, 1);
      grantCardToPlayer(run, pickCardOfExactRarity(run, 2, { includeGeneral: false, settings }).id, logs, 1); break;
    }
    case 'act2_r2_mk2': grantCardToPlayer(run, pickCardOfExactRarity(run, 2, { includeGeneral: false, settings }).id, logs, 2); break;
    case 'act2_perm_gain_r2': run.permGain = Math.min(9999, run.permGain + reward.permGain); grantCardToPlayer(run, pickCardOfExactRarity(run, 2, { includeGeneral: false, settings }).id, logs, 1); break;
    case 'act3_r4_legend': grantCardToPlayer(run, pickCardOfExactRarity(run, 4, { includeGeneral: false, settings }).id, logs, 1); break;
    case 'act3_gold_patch': grantCardToPlayer(run, 'gold_master_patch', logs, 1); run.credits += reward.credits || 2; break;
    case 'act3_top_copy': {
      const owned = [...run.deck.filter(Boolean), ...run.bench.filter(Boolean)].filter((c) => !getCardDef(c.cardId)?.tags.includes('PATCH')).sort((a, b) => (b.rarity || 1) - (a.rarity || 1));
      if (owned.length > 0) grantCardToPlayer(run, owned[0].cardId, logs, 1);
      else grantCardToPlayer(run, pickCardOfExactRarity(run, 3, { includeGeneral: false, settings }).id, logs, 1);
      grantCardToPlayer(run, pickCardOfExactRarity(run, 3, { includeGeneral: false, settings }).id, logs, 1); break;
    }
    case 'act3_r3_mk2': grantCardToPlayer(run, pickCardOfExactRarity(run, 3, { includeGeneral: false, settings }).id, logs, 2); break;
    case 'shop_credits': case 'shop_vip_credits': run.credits += reward.credits || 5; run.vipShop = Boolean(reward.vip || run.runMods?.alwaysVip); openShopNow = true; break;
    case 'shop_rerolls': case 'shop_vip_rerolls': run.freeRerolls += reward.rerolls || 1; run.credits += reward.credits || 1; run.vipShop = Boolean(reward.vip || run.runMods?.alwaysVip); openShopNow = true; break;
  }
  return { openShopNow };
}

export function saveRun(run) { if (!run || run.status !== 'playing') return; try { localStorage.setItem(SAVE_KEY, JSON.stringify({ ...run, savedAt: Date.now() })); } catch {} }
export function loadRun() {
  try {
    const raw = localStorage.getItem(SAVE_KEY); if (!raw) return null;
    const p = JSON.parse(raw); if (!p || p.version !== 2 || p.status !== 'playing') return null;
    const patchList = (arr, len) => {
      const base = Array.isArray(arr) ? arr.slice(0, len) : Array(len).fill(null);
      while (base.length < len) base.push(null);
      return base.map((c) => normalizeCardInstance(c));
    };
    const patchHeads = (arr, len) => {
      const base = Array.isArray(arr) ? arr.slice(0, len) : Array(len).fill(null);
      while (base.length < len) base.push(null);
      return base.map((h) => (h && getHeadDef(h.headId) ? { ...h, rank: h.rank || 1 } : null));
    };
    p.deck = patchList(p.deck, 6); p.bench = patchList(p.bench, 8);
    p.deckHeads = patchHeads(p.deckHeads, 6);
    p.headBench = patchHeads(p.headBench, 6);
    if (!p.runMods || typeof p.runMods !== 'object') p.runMods = { ...(getTapeMode(p.modeId)?.runMods || {}) };
    if (!Array.isArray(p.hardware)) p.hardware = [];
    if (typeof p.maxHardwareSlots !== 'number') p.maxHardwareSlots = p.runMods.maxHardwareSlots || 3;
    if (!Array.isArray(p.modBench)) p.modBench = Array(4).fill(null);
    if (Array.isArray(p.shop) && p.shop.length > 3) p.shop = p.shop.slice(0, 3);
    if (!Array.isArray(p.headShop) || p.headShop.length === 0) rollHeadShop(p);
    else if (p.headShop.length > 2) p.headShop = p.headShop.slice(0, 2);
    if (!Array.isArray(p.usedBossIds)) p.usedBossIds = [];
    if (!Array.isArray(p.usedAnomIds)) p.usedAnomIds = [];
    if (!p.roundEncounter) assignRoundEncounter(p);
    else p.roundEncounter = resolveEncounterDef(p.roundEncounter);
    if (typeof p.baseRerollCost !== 'number') p.baseRerollCost = 2;
    if (typeof p.shopRerollsUsed !== 'number') p.shopRerollsUsed = 0;
    if (typeof p.rerollCost !== 'number') p.rerollCost = p.baseRerollCost + p.shopRerollsUsed;
    if (typeof p.endlessMode !== 'boolean') p.endlessMode = false;
    if (typeof p.victoryClaimed !== 'boolean') p.victoryClaimed = false;
    if (typeof p.peakCombatLumens !== 'number') p.peakCombatLumens = 0;
    if (typeof p.totalRunLumens !== 'number') p.totalRunLumens = 0;
    if (!Array.isArray(p.newUnlocks)) p.newUnlocks = [];
    return p;
  } catch { return null; }
}
export function hasSavedRun() { return loadRun() !== null; }
export function clearSavedRun() { try { localStorage.removeItem(SAVE_KEY); } catch {} }
export function loadSettings() {
  try {
    const r = localStorage.getItem(SETTINGS_KEY);
    return { speed: 1, shaderEnabled: true, sandboxEnabled: false, testerMode: false, muted: false, musicVol: 0.48, sfxVol: 0.72, ...(r ? JSON.parse(r) : {}) };
  } catch {
    return { speed: 1, shaderEnabled: true, sandboxEnabled: false, testerMode: false, muted: false, musicVol: 0.48, sfxVol: 0.72 };
  }
}
export function saveSettings(s) { try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(s)); } catch {} }
```

### `src/renderer/cardCombatFX.js` (337 líneas | 22.5 KB)

```javascript
import { getCardDef } from '../data/cards.js';

const SET_PALETTES = {
  general: { c1: '#93b4ff', c2: '#e2e8f0' },
  relay:   { c1: '#5be2ff', c2: '#ff7cc8' },
  gain:    { c1: '#45ebd0', c2: '#6eb2ff' },
  loop:    { c1: '#a77dff', c2: '#4ceeff' },
  sync:    { c1: '#ff9c52', c2: '#ff62b0' },
  scrap:   { c1: '#ff8e52', c2: '#4be2f2' },
  dub:     { c1: '#ffd269', c2: '#c484ff' },
};

// Fallback automatico de VFX por (set, type) para que cualquier carta nueva
// sin propiedad `vfx` explicita reciba efectos coherentes con su arquetipo.
export const SET_TYPE_VFX_FALLBACK = {
  general: { SIGNAL: 'pulse_beam',          FILTER: 'rail_light_sweep',   MOD: 'rail_light_sweep' },
  relay:   { SIGNAL: 'diamond_lance',       FILTER: 'rainbow_curtain',    MOD: 'relay_arc_and_beam' },
  gain:    { SIGNAL: 'eq_bars_sonic',       FILTER: 'rail_bus_surge',     MOD: 'double_chevron_pulse' },
  loop:    { SIGNAL: 'electric_star_lance', FILTER: 'lightning_arc_up',   MOD: 'capacitor_discharge' },
  sync:    { SIGNAL: 'chain_snap_dual',     FILTER: 'daisy_rail_nodes',   MOD: 'clock_ring_link' },
  scrap:   { SIGNAL: 'sawtooth_fire_spikes',FILTER: 'scanner_grid_sweep', MOD: 'tape_ribbon_whip' },
  dub:     { SIGNAL: 'echo_rings_strike',   FILTER: 'molten_gold_wash',   MOD: 'resonant_orb_shot' },
};

const TYPE_VFX_FALLBACK = {
  SIGNAL: 'pulse_beam',
  FILTER: 'rail_light_sweep',
  MOD: 'rail_light_sweep',
};

export function resolveCardVfxConfig({ cardId = null, cardDef = null, vfx = null, set = 'general', type = 'SIGNAL', kind = 'signal' } = {}) {
  if (kind === 'clone') return { style: 'mirror_ghost' };
  if (kind === 'rewind') return { style: 'rewind_back_arc' };

  const def = cardDef || (cardId ? getCardDef(cardId) : null);
  const effSet = def?.set || set || 'general';
  const effType = def?.type || type || (kind === 'filter' ? 'FILTER' : 'SIGNAL');
  const spec = vfx ?? def?.vfx ?? null;

  if (typeof spec === 'string' && spec.length > 0) return { style: spec };
  if (spec && typeof spec === 'object') {
    const fallbackStyle = SET_TYPE_VFX_FALLBACK[effSet]?.[effType] || TYPE_VFX_FALLBACK[effType] || 'pulse_beam';
    return {
      style: spec.preset || spec.style || fallbackStyle,
      c1: spec.c1 || null,
      c2: spec.c2 || null,
      dur: typeof spec.dur === 'number' ? spec.dur : null,
    };
  }
  const fallbackStyle = SET_TYPE_VFX_FALLBACK[effSet]?.[effType] || TYPE_VFX_FALLBACK[effType] || 'pulse_beam';
  return { style: fallbackStyle };
}

export class CardCombatFX {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.effects = [];
    this.active = false;
    this.rafId = null;
    this.lastTs = 0;
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = window.innerWidth; this.h = window.innerHeight;
    this.canvas.width = Math.floor(this.w * dpr); this.canvas.height = Math.floor(this.h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  start() {
    this.resize();
    if (this.active) return;
    this.active = true; this.lastTs = performance.now();
    const tick = (ts) => {
      if (!this.active) return;
      const dt = Math.min(0.05, (ts - this.lastTs) * 0.001);
      this.lastTs = ts; this._render(dt);
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  stop() {
    this.active = false;
    if (this.rafId) cancelAnimationFrame(this.rafId);
    this.rafId = null; this.effects = [];
    if (this.ctx) this.ctx.clearRect(0, 0, this.w || 1, this.h || 1);
  }

  _centerOf(el) {
    if (!el) return { x: this.w * 0.5, y: this.h * 0.78 };
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width * 0.5, y: r.top + r.height * 0.35 };
  }

  spawnCardFX({ cardId, cardDef = null, vfx = null, set, type = null, slot, kind, hits = 1, railEl, arenaEl, targetSlot = null, isReversed = false }) {
    if (!this.active) this.start();
    const basePal = SET_PALETTES[set] || SET_PALETTES.general;
    const src = this._centerOf(railEl?.children[slot]);
    let dst = { x: this.w * 0.55, y: this.h * 0.36 };
    if (arenaEl) { const ar = arenaEl.getBoundingClientRect(); dst = { x: ar.left + ar.width * 0.5, y: ar.top + ar.height * 0.5 }; }
    const railRect = railEl ? railEl.getBoundingClientRect() : { left: this.w * 0.15, right: this.w * 0.85, top: this.h * 0.72, height: 140 };
    const cfg = resolveCardVfxConfig({ cardId, cardDef, vfx, set, type, kind });
    const pal = { c1: cfg.c1 || basePal.c1, c2: cfg.c2 || basePal.c2 };

    const nextIdx = isReversed ? Math.max(0, slot - 1) : Math.min(5, slot + 1);
    const prevIdx = isReversed ? Math.min(5, slot + 1) : Math.max(0, slot - 1);
    const outroIdx = isReversed ? 0 : 5;
    this.effects.push({
      style: cfg.style, pal, src, dst,
      next: this._centerOf(railEl?.children[nextIdx]),
      prev: this._centerOf(railEl?.children[prevIdx]),
      outro: this._centerOf(railEl?.children[outroIdx]),
      customTgt: targetSlot !== null ? this._centerOf(railEl?.children[targetSlot]) : null,
      railRect, hits: Math.min(8, Math.max(1, hits)), t: 0, dur: cfg.dur || 0.98,
    });
  }

  _drawBeam(ctx, x1, y1, x2, y2, w, col, alpha) {
    ctx.save(); ctx.globalAlpha = Math.max(0, alpha); ctx.lineCap = 'round';
    ctx.strokeStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 16; ctx.lineWidth = w;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore();
  }

  _drawArcJump(ctx, p1, p2, height, col1, col2, prog, alpha) {
    const cx = (p1.x + p2.x) * 0.5, cy = Math.min(p1.y, p2.y) - height;
    ctx.save(); ctx.globalAlpha = alpha;
    const g = ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y); g.addColorStop(0, col1); g.addColorStop(1, col2);
    ctx.strokeStyle = g; ctx.shadowColor = col1; ctx.shadowBlur = 14; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.quadraticCurveTo(cx, cy, p2.x, p2.y); ctx.stroke();
    const t = Math.min(1, prog * 1.4), mt = 1 - t;
    ctx.fillStyle = '#ffffff'; ctx.beginPath();
    ctx.arc(mt * mt * p1.x + 2 * mt * t * cx + t * t * p2.x, mt * mt * p1.y + 2 * mt * t * cy + t * t * p2.y, 7, 0, Math.PI * 2);
    ctx.fill(); ctx.restore();
  }

  _drawLightning(ctx, x1, y1, x2, y2, segs, jitter, col, alpha) {
    ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 14; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(x1, y1);
    for (let i = 1; i < segs; i++) {
      const f = i / segs;
      ctx.lineTo(x1 + (x2 - x1) * f + (Math.random() - 0.5) * jitter, y1 + (y2 - y1) * f + (Math.random() - 0.5) * jitter);
    }
    ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore();
  }

  _drawStarburst(ctx, x, y, r, col, alpha) {
    ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 22;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const rad = i % 2 === 0 ? r : r * 0.22, a = (i * Math.PI) / 4;
      if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad); else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
    }
    ctx.closePath(); ctx.fill(); ctx.restore();
  }

  _render(dt) {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.w, this.h);
    for (let i = this.effects.length - 1; i >= 0; i--) {
      const e = this.effects[i];
      e.t += dt;
      const p = e.t / e.dur;
      if (p >= 1) { this.effects.splice(i, 1); continue; }
      const alpha = p < 0.2 ? p / 0.2 : Math.max(0, 1 - (p - 0.2) / 0.8);
      const travel = Math.min(1, p * 2.2);
      const mx = e.src.x + (e.dst.x - e.src.x) * travel, my = e.src.y + (e.dst.y - e.src.y) * travel;
      const { c1, c2 } = e.pal;

      switch (e.style) {
        case 'pulse_beam':
          this._drawBeam(ctx, e.src.x, e.src.y, mx, my, 5, c1, alpha);
          this._drawBeam(ctx, e.src.x, e.src.y, mx, my, 2, '#ffffff', alpha); break;
        case 'frost_slash':
          this._drawBeam(ctx, e.src.x, e.src.y, mx, my, 4, c1, alpha * 0.7);
          if (p > 0.25) { ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = '#ffffff'; ctx.shadowColor = c1; ctx.shadowBlur = 16; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(e.dst.x - 58, e.dst.y + 42); ctx.lineTo(e.dst.x + 58, e.dst.y - 42); ctx.stroke(); ctx.restore(); } break;
        case 'coin_shower_beam':
          this._drawBeam(ctx, e.src.x, e.src.y, mx, my, 4, c1, alpha * 0.8);
          for (let k = 0; k < 5; k++) { ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = '#facc15'; ctx.fillStyle = 'rgba(250,204,21,0.35)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(e.src.x + (k - 2) * 18, e.src.y - p * 120 - (k % 2) * 20, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore(); } break;
        case 'star_crest_wave':
          this._drawBeam(ctx, e.src.x, e.src.y, mx, my, 6, '#facc15', alpha * 0.85);
          this._drawStarburst(ctx, mx, my, 28 * (1 - p * 0.3), '#facc15', alpha); break;
        case 'mirror_ghost':
          this._drawArcJump(ctx, e.prev, e.src, 52, '#5be2ff', '#ff7cc8', p, alpha); break;
        case 'rewind_back_arc':
          this._drawArcJump(ctx, e.src, e.customTgt || e.prev, 72, '#a77dff', '#4ceeff', p, alpha); break;
        case 'diamond_lance':
          this._drawBeam(ctx, e.src.x, e.src.y, mx, my, 7, c1, alpha * 0.65);
          this._drawBeam(ctx, e.src.x + 3, e.src.y, mx + 3, my, 2.5, c2, alpha);
          ctx.save(); ctx.globalAlpha = alpha; ctx.translate(mx, my); ctx.fillStyle = '#ffffff'; ctx.shadowColor = c1; ctx.shadowBlur = 16; ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(10, 0); ctx.lineTo(0, 14); ctx.lineTo(-10, 0); ctx.closePath(); ctx.fill(); ctx.restore(); break;
        case 'dual_refract_beams':
          for (const side of [-1, 1]) { ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = side < 0 ? c1 : c2; ctx.shadowColor = side < 0 ? c1 : c2; ctx.shadowBlur = 14; ctx.lineWidth = 3.6; ctx.beginPath(); ctx.moveTo(e.src.x, e.src.y); ctx.quadraticCurveTo((e.src.x + e.dst.x) * 0.5 + side * 95, (e.src.y + e.dst.y) * 0.5, mx, my); ctx.stroke(); ctx.restore(); } break;
        case 'relay_arc_and_beam':
          this._drawBeam(ctx, e.src.x, e.src.y, mx, my, 4.5, c1, alpha * 0.8);
          this._drawArcJump(ctx, e.src, e.next, 52, c1, c2, p, alpha); break;
        case 'starburst_flare':
          this._drawBeam(ctx, e.src.x, e.src.y, mx, my, 8, '#ffffff', alpha);
          this._drawStarburst(ctx, e.dst.x, e.dst.y, 68 * Math.sin(Math.min(1, p * 1.4) * Math.PI), '#ffffff', alpha);
          this._drawStarburst(ctx, e.dst.x, e.dst.y, 44 * Math.sin(Math.min(1, p * 1.4) * Math.PI), c1, alpha); break;
        case 'rail_light_sweep': {
          const sx = e.railRect.left + (e.railRect.right - e.railRect.left) * p;
          ctx.save(); ctx.globalAlpha = alpha * 0.85;
          const g = ctx.createLinearGradient(sx - 60, 0, sx + 60, 0); g.addColorStop(0, 'transparent'); g.addColorStop(0.5, c1); g.addColorStop(1, 'transparent');
          ctx.fillStyle = g; ctx.fillRect(sx - 60, e.railRect.top - 10, 120, e.railRect.height + 20); ctx.restore(); break;
        }
        case 'rainbow_curtain': {
          const sx = e.railRect.left + (e.railRect.right - e.railRect.left) * p;
          ctx.save(); ctx.globalAlpha = alpha * 0.78;
          const g = ctx.createLinearGradient(sx - 90, 0, sx + 90, 0); g.addColorStop(0, 'transparent'); g.addColorStop(0.25, '#5be2ff'); g.addColorStop(0.5, '#c084fc'); g.addColorStop(0.75, '#ff7cc8'); g.addColorStop(1, 'transparent');
          ctx.fillStyle = g; ctx.fillRect(sx - 90, e.railRect.top - 30, 180, e.railRect.height + 40); ctx.restore(); break;
        }
        case 'overclock_arc_beam':
          this._drawBeam(ctx, e.src.x, e.src.y, mx, my, 6, c2, alpha * 0.85);
          this._drawArcJump(ctx, e.src, e.next, 70, c2, '#facc15', p, alpha); break;
        case 'cascade_orb_transfer':
          this._drawBeam(ctx, e.src.x, e.src.y, mx, my, 8, c1, alpha * 0.75);
          this._drawArcJump(ctx, e.src, e.next, 82, c1, c2, p, alpha);
          this._drawStarburst(ctx, e.next.x, e.next.y, 26 * (1 - p), c2, alpha); break;
        case 'converge_prism_pillar':
          this._drawBeam(ctx, e.src.x, e.src.y, e.dst.x, e.dst.y, 16 * alpha, c1, alpha * 0.6);
          this._drawBeam(ctx, e.src.x - 7, e.src.y, e.dst.x - 7, e.dst.y, 5, '#5be2ff', alpha);
          this._drawBeam(ctx, e.src.x + 7, e.src.y, e.dst.x + 7, e.dst.y, 5, '#ff7cc8', alpha);
          this._drawStarburst(ctx, e.dst.x, e.dst.y, 85 * (1 - p * 0.4), '#ffffff', alpha); break;
        case 'eq_bars_sonic':
          for (let b = -2; b <= 2; b++) this._drawBeam(ctx, e.src.x + b * 10, e.src.y + 10, e.src.x + b * 10, e.src.y - (26 + Math.abs(Math.sin(p * 12 + b)) * 38) * alpha, 4, c1, alpha);
          this._drawBeam(ctx, e.src.x, e.src.y, mx, my, 6, c1, alpha * 0.8); break;
        case 'reticle_lock_strike':
          this._drawBeam(ctx, e.src.x, e.src.y, mx, my, 4, c1, alpha);
          ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = c1; ctx.lineWidth = 2.4;
          ctx.beginPath(); ctx.arc(e.dst.x, e.dst.y, 54 * (1.2 - p * 0.5), 0, Math.PI * 2); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(e.dst.x - 62, e.dst.y); ctx.lineTo(e.dst.x + 62, e.dst.y); ctx.moveTo(e.dst.x, e.dst.y - 62); ctx.lineTo(e.dst.x, e.dst.y + 62); ctx.stroke(); ctx.restore(); break;
        case 'rail_bus_surge':
          this._drawBeam(ctx, e.railRect.left, e.src.y, e.railRect.right, e.src.y, 8 * alpha, c1, alpha * 0.75);
          this._drawBeam(ctx, e.railRect.left, e.src.y, e.railRect.right, e.src.y, 2.5, '#ffffff', alpha); break;
        case 'sine_wave_ribbon':
          ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = c1; ctx.shadowColor = c1; ctx.shadowBlur = 14; ctx.lineWidth = 3.5; ctx.beginPath();
          for (let x = e.railRect.left; x <= e.railRect.right; x += 14) { const y = e.src.y - 26 + Math.sin(x * 0.045 - p * 14) * 20; if (x === e.railRect.left) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
          ctx.stroke(); ctx.restore(); break;
        case 'double_chevron_pulse':
          for (let k = 0; k < 2; k++) { const yy = e.src.y - (p * 110 + k * 28); ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = k === 0 ? c1 : c2; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(e.src.x - 28, yy + 16); ctx.lineTo(e.src.x, yy); ctx.lineTo(e.src.x + 28, yy + 16); ctx.stroke(); ctx.restore(); } break;
        case 'five_laser_tracks':
          for (let k = -2; k <= 2; k++) { const lp = Math.max(0, Math.min(1, p * 2.5 - (k + 2) * 0.12)); const sx = e.src.x + k * 14; this._drawBeam(ctx, sx, e.src.y, sx + (e.dst.x - sx) * lp, e.src.y + (e.dst.y - e.src.y) * lp, 3.2, k % 2 === 0 ? c1 : c2, alpha); } break;
        case 'radial_strobe_shards':
          for (let k = 0; k < Math.max(4, e.hits); k++) { const off = (k - (e.hits - 1) / 2) * 18; this._drawBeam(ctx, e.src.x + off * 0.4, e.src.y, mx + off * 0.25, my, 3, k % 2 === 0 ? c1 : '#ffffff', alpha); }
          this._drawStarburst(ctx, e.dst.x, e.dst.y, 52 * alpha, c1, alpha); break;
        case 'lightning_arc_up':
          this._drawLightning(ctx, e.src.x, e.src.y, e.src.x, e.src.y - 160, 7, 26, c1, alpha);
          this._drawLightning(ctx, e.src.x, e.src.y, e.next.x, e.next.y, 6, 18, c2, alpha * 0.85); break;
        case 'capacitor_discharge':
          this._drawBeam(ctx, e.src.x - 16, e.src.y - 34, e.src.x - 16, e.src.y + 10, 4, c2, alpha);
          this._drawBeam(ctx, e.src.x + 16, e.src.y - 34, e.src.x + 16, e.src.y + 10, 4, c2, alpha);
          this._drawLightning(ctx, e.src.x - 16, e.src.y - 12, e.src.x + 16, e.src.y - 12, 5, 16, c1, alpha);
          this._drawArcJump(ctx, e.src, e.next, 64, c1, c2, p, alpha); break;
        case 'circuit_rail_grid':
          this._drawLightning(ctx, e.railRect.left, e.src.y - 16, e.railRect.right, e.src.y - 16, 12, 14, c1, alpha); break;
        case 'rewind_vortex_next':
          this._drawArcJump(ctx, e.src, e.next, 76, c1, c2, p, alpha);
          ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = c2; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(e.next.x, e.next.y, 38 * (1 - p * 0.4), p * 8, p * 8 + Math.PI * 1.4); ctx.stroke(); ctx.restore(); break;
        case 'tesla_double_helix':
          for (const side of [-1, 1]) { ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = side < 0 ? c1 : c2; ctx.lineWidth = 3; ctx.beginPath(); for (let s = 0; s <= 12; s++) { const xx = e.src.x + Math.sin(s * 0.8 + p * 12) * 22 * side, yy = e.src.y - s * 13; if (s === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); } ctx.stroke(); ctx.restore(); } break;
        case 'electric_star_lance':
          this._drawLightning(ctx, e.src.x, e.src.y, mx, my, 9, 24, c1, alpha);
          this._drawLightning(ctx, e.src.x, e.src.y, mx, my, 9, 14, '#ffffff', alpha); break;
        case 'supernova_implosion':
          this._drawBeam(ctx, e.src.x, e.src.y, e.dst.x, e.dst.y, 14 * alpha, c1, alpha * 0.8);
          this._drawLightning(ctx, e.src.x, e.src.y, e.dst.x, e.dst.y, 10, 32, c2, alpha);
          this._drawStarburst(ctx, e.dst.x, e.dst.y, 92 * Math.sin(Math.min(1, p * 1.3) * Math.PI), c1, alpha);
          this._drawStarburst(ctx, e.dst.x, e.dst.y, 55 * Math.sin(Math.min(1, p * 1.3) * Math.PI), '#ffffff', alpha); break;
        case 'clock_ring_link':
          ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = c1; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(e.src.x, e.src.y, 32 + p * 22, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
          this._drawBeam(ctx, e.src.x, e.src.y, mx, my, 5, c1, alpha);
          this._drawArcJump(ctx, e.src, e.next, 48, c1, c2, p, alpha); break;
        case 'chain_snap_dual':
          this._drawArcJump(ctx, e.prev, e.src, 36, c1, c2, p, alpha);
          this._drawBeam(ctx, e.src.x - 6, e.src.y, mx - 6, my, 3.5, c1, alpha);
          this._drawBeam(ctx, e.src.x + 6, e.src.y, mx + 6, my, 3.5, c2, alpha); break;
        case 'chain_bridge_outro':
          this._drawBeam(ctx, e.src.x, e.src.y, mx, my, 4.5, c1, alpha);
          this._drawArcJump(ctx, e.src, e.outro, 86, c1, c2, p, alpha); break;
        case 'energy_arch_strike':
          this._drawArcJump(ctx, e.prev, e.next, 58, c1, '#45ebd0', p, alpha);
          this._drawBeam(ctx, e.src.x, e.src.y, mx, my, 5, c2, alpha); break;
        case 'daisy_rail_nodes':
          this._drawBeam(ctx, e.railRect.left, e.src.y, e.railRect.right, e.src.y, 4, c2, alpha);
          for (let k = 0; k < 6; k++) { ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = c1; ctx.beginPath(); ctx.arc(e.railRect.left + ((e.railRect.right - e.railRect.left) * (k + 0.5)) / 6, e.src.y, 7 * alpha, 0, Math.PI * 2); ctx.fill(); ctx.restore(); } break;
        case 'sync_converge_cannon':
          this._drawArcJump(ctx, { x: e.railRect.left + 40, y: e.src.y }, e.src, 74, c1, c2, p, alpha);
          this._drawBeam(ctx, e.src.x, e.src.y, e.dst.x, e.dst.y, 15 * alpha, c2, alpha * 0.85);
          this._drawBeam(ctx, e.src.x, e.src.y, e.dst.x, e.dst.y, 5, '#ffffff', alpha);
          this._drawStarburst(ctx, e.dst.x, e.dst.y, 76 * alpha, c1, alpha); break;
        case 'tape_ribbon_whip':
          ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = c1; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(e.src.x, e.src.y); ctx.bezierCurveTo(e.src.x - 80, e.src.y - 120, e.dst.x + 80, e.dst.y + 80, mx, my); ctx.stroke(); ctx.restore(); break;
        case 'chrome_crescent_cut':
          this._drawBeam(ctx, e.src.x, e.src.y, mx, my, 4, c2, alpha * 0.7);
          ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = '#ffffff'; ctx.shadowColor = c2; ctx.shadowBlur = 16; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(e.dst.x, e.dst.y, 52, -0.8 + p * 2, 1.2 + p * 2); ctx.stroke(); ctx.restore(); break;
        case 'scanner_grid_sweep':
          this._drawBeam(ctx, e.railRect.left, e.railRect.top + e.railRect.height * p, e.railRect.right, e.railRect.top + e.railRect.height * p, 3.5, c2, alpha); break;
        case 'sawtooth_fire_spikes':
          this._drawLightning(ctx, e.src.x - 10, e.src.y, mx, my, 8, 28, c1, alpha);
          this._drawLightning(ctx, e.src.x + 10, e.src.y, mx, my, 8, 22, c2, alpha); break;
        case 'pixel_cube_transmute':
          for (let k = 0; k < 6; k++) { ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = p < 0.5 ? c1 : '#45ebd0'; ctx.fillRect(e.src.x + (k - 2.5) * 18 - 5, e.src.y - p * 110 - (k % 3) * 18 - 5, 10, 10); ctx.restore(); } break;
        case 'infinity_loop_barrage':
          for (let k = 0; k < 3; k++) this._drawBeam(ctx, e.src.x + (k - 1) * 16, e.src.y, mx, my, 4 + k, k === 1 ? '#ffffff' : c1, alpha);
          this._drawStarburst(ctx, e.dst.x, e.dst.y, 64 * alpha, c2, alpha); break;
        case 'molten_gold_wash': {
          const sx = e.railRect.left + (e.railRect.right - e.railRect.left) * p;
          ctx.save(); ctx.globalAlpha = alpha * 0.75;
          const g = ctx.createLinearGradient(sx - 75, 0, sx + 75, 0); g.addColorStop(0, 'transparent'); g.addColorStop(0.5, c1); g.addColorStop(1, 'transparent');
          ctx.fillStyle = g; ctx.fillRect(sx - 75, e.railRect.top - 10, 150, e.railRect.height + 20); ctx.restore(); break;
        }
        case 'resonant_orb_shot':
          this._drawBeam(ctx, e.src.x, e.src.y, mx, my, 4, c1, alpha * 0.65);
          ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = c1; ctx.shadowColor = c2; ctx.shadowBlur = 18; ctx.beginPath(); ctx.arc(mx, my, 12, 0, Math.PI * 2); ctx.fill(); ctx.restore(); break;
        case 'splitting_squares':
          this._drawBeam(ctx, e.src.x, e.src.y, mx, my, 4, c1, alpha * 0.6);
          for (const s of [-1, 1]) { ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = s < 0 ? c1 : c2; ctx.lineWidth = 2.5; ctx.strokeRect(mx + s * p * 28 - 9, my - 9, 18, 18); ctx.restore(); } break;
        case 'echo_rings_strike':
          this._drawBeam(ctx, e.src.x, e.src.y, mx, my, 7, c1, alpha * 0.85);
          for (let r = 0; r < 2; r++) { ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = r === 0 ? c1 : c2; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(e.src.x, e.src.y, 20 + p * 90 + r * 24, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); } break;
        case 'twin_echo_waves':
          this._drawArcJump(ctx, e.prev, e.src, 44, c1, c2, p, alpha);
          this._drawBeam(ctx, e.src.x - 5, e.src.y, mx - 5, my, 4, c1, alpha);
          this._drawBeam(ctx, e.src.x + 5, e.src.y, mx + 5, my, 4, c2, alpha); break;
        case 'echo_vortex_pillar':
          this._drawArcJump(ctx, { x: e.railRect.left + 40, y: e.src.y }, e.src, 80, c1, c2, p, alpha);
          this._drawBeam(ctx, e.src.x, e.src.y, e.dst.x, e.dst.y, 16 * alpha, c1, alpha * 0.85);
          this._drawBeam(ctx, e.src.x, e.src.y, e.dst.x, e.dst.y, 6, c2, alpha);
          this._drawStarburst(ctx, e.dst.x, e.dst.y, 88 * alpha, c1, alpha); break;
        default:
          this._drawBeam(ctx, e.src.x, e.src.y, mx, my, 5, c1, alpha);
      }
    }
  }
}
```

### `src/renderer/crystalEnemy3D.js` (486 líneas | 22.3 KB)

```javascript
function vecSub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
function vecCross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
function vecDot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
function vecNorm(v) { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }

function rotPt(p, rx, ry, rz) {
  let [x, y, z] = p;
  let c = Math.cos(rx), s = Math.sin(rx);
  let y1 = y * c - z * s, z1 = y * s + z * c; y = y1; z = z1;
  c = Math.cos(ry); s = Math.sin(ry);
  let x1 = x * c + z * s; z1 = -x * s + z * c; x = x1; z = z1;
  c = Math.cos(rz); s = Math.sin(rz);
  x1 = x * c - y * s; y1 = x * s + y * c;
  return [x1, y1, z];
}

function makeIcosahedron(scale = 1) {
  const t = (1 + Math.sqrt(5)) / 2;
  const verts = [
    [-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1],
  ].map((v) => { const n = vecNorm(v); return [n[0] * scale, n[1] * scale, n[2] * scale]; });
  const faces = [
    [0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],
    [3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1],
  ];
  return { verts, faces };
}

function makeOctahedron(sx = 1, sy = 1.45, sz = 1, offset = [0, 0, 0]) {
  const [ox, oy, oz] = offset;
  const verts = [[ox,oy+sy,oz],[ox,oy-sy,oz],[ox+sx,oy,oz],[ox-sx,oy,oz],[ox,oy,oz+sz],[ox,oy,oz-sz]];
  const faces = [[0,4,2],[0,2,5],[0,5,3],[0,3,4],[1,2,4],[1,5,2],[1,3,5],[1,4,3]];
  return { verts, faces };
}

function makeHexPrism(rad = 0.85, height = 1.45, offset = [0, 0, 0]) {
  const [ox, oy, oz] = offset;
  const verts = [[ox, oy + height * 0.85, oz], [ox, oy - height * 0.85, oz]];
  for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3; verts.push([ox + Math.cos(a) * rad, oy + height * 0.42, oz + Math.sin(a) * rad]); }
  for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3; verts.push([ox + Math.cos(a) * rad, oy - height * 0.42, oz + Math.sin(a) * rad]); }
  const faces = [];
  for (let i = 0; i < 6; i++) {
    const n = (i + 1) % 6, t0 = 2 + i, t1 = 2 + n, b0 = 8 + i, b1 = 8 + n;
    faces.push([0, t1, t0], [1, b0, b1], [t0, t1, b1], [t0, b1, b0]);
  }
  return { verts, faces };
}

function makePrismRing(majorR = 1.15, minorR = 0.24, segs = 10, tubeSegs = 4) {
  const verts = [];
  const faces = [];
  for (let i = 0; i < segs; i++) {
    const u = (i * Math.PI * 2) / segs;
    const cu = Math.cos(u), su = Math.sin(u);
    for (let j = 0; j < tubeSegs; j++) {
      const v = (j * Math.PI * 2) / tubeSegs;
      const r = majorR + Math.cos(v) * minorR;
      verts.push([cu * r, Math.sin(v) * minorR, su * r]);
    }
  }
  for (let i = 0; i < segs; i++) {
    const ni = (i + 1) % segs;
    for (let j = 0; j < tubeSegs; j++) {
      const nj = (j + 1) % tubeSegs;
      const a = i * tubeSegs + j, b = ni * tubeSegs + j, c = ni * tubeSegs + nj, d = i * tubeSegs + nj;
      faces.push([a, b, c], [a, c, d]);
    }
  }
  return { verts, faces };
}

function makeHourglass(rad = 0.92, height = 1.65) {
  const verts = [[0, 0, 0], [0, height * 0.92, 0], [0, -height * 0.92, 0]];
  const sides = 6;
  for (let i = 0; i < sides; i++) {
    const a = (i * Math.PI * 2) / sides;
    verts.push([Math.cos(a) * rad, height * 0.62, Math.sin(a) * rad]);
  }
  for (let i = 0; i < sides; i++) {
    const a = (i * Math.PI * 2) / sides + Math.PI / sides;
    verts.push([Math.cos(a) * rad, -height * 0.62, Math.sin(a) * rad]);
  }
  const faces = [];
  for (let i = 0; i < sides; i++) {
    const n = (i + 1) % sides;
    const t0 = 3 + i, t1 = 3 + n, b0 = 3 + sides + i, b1 = 3 + sides + n;
    faces.push([1, t1, t0], [0, t0, t1], [2, b0, b1], [0, b1, b0]);
  }
  return { verts, faces };
}

function makeStarCrystal(innerR = 0.56, outerR = 1.38) {
  const base = makeOctahedron(innerR, innerR, innerR);
  const verts = [...base.verts];
  const faces = [];
  for (const f of base.faces) {
    const va = verts[f[0]], vb = verts[f[1]], vc = verts[f[2]];
    const cx = (va[0] + vb[0] + vc[0]) / 3, cy = (va[1] + vb[1] + vc[1]) / 3, cz = (va[2] + vb[2] + vc[2]) / 3;
    const n = vecNorm([cx, cy, cz]);
    const tipIdx = verts.length;
    verts.push([n[0] * outerR, n[1] * outerR, n[2] * outerR]);
    faces.push([f[0], f[1], tipIdx], [f[1], f[2], tipIdx], [f[2], f[0], tipIdx]);
  }
  return { verts, faces };
}

function makeFacetCube(s = 0.92) {
  const verts = [
    [-s,-s,-s],[s,-s,-s],[s,s,-s],[-s,s,-s],
    [-s,-s,s],[s,-s,s],[s,s,s],[-s,s,s],
  ];
  const faces = [
    [0,2,1],[0,3,2],[4,5,6],[4,6,7],
    [0,1,5],[0,5,4],[2,3,7],[2,7,6],
    [0,4,7],[0,7,3],[1,2,6],[1,6,5],
  ];
  return { verts, faces };
}

function buildEnemyParts(shape) {
  switch (shape) {
    case 'bipyramid':
      return [
        { mesh: makeOctahedron(0.88, 1.55, 0.88), orbit: null, spin: [0.22, 0.75, 0.1] },
        { mesh: makeOctahedron(0.32, 0.55, 0.32), orbit: { r: 1.55, spd: 1.1, phase: 0, tilt: 0.4 }, spin: [0.8, 1.2, 0.3] },
        { mesh: makeOctahedron(0.28, 0.48, 0.28), orbit: { r: 1.55, spd: 1.1, phase: Math.PI, tilt: 0.4 }, spin: [0.8, -1.2, 0.3] },
      ];
    case 'hex_prism':
      return [
        { mesh: makeHexPrism(0.85, 1.4), orbit: null, spin: [0.25, 0.65, 0.18] },
        { mesh: makeOctahedron(0.26, 0.42, 0.26), orbit: { r: 1.45, spd: -0.9, phase: 0.6, tilt: -0.35 }, spin: [1.1, 0.9, 0.2] },
      ];
    case 'twin_octa':
      return [
        { mesh: makeOctahedron(0.82, 1.15, 0.82, [0, 0.28, 0]), orbit: null, spin: [0.3, 0.8, 0.15] },
        { mesh: makeOctahedron(0.75, 0.95, 0.75, [0, -0.35, 0]), orbit: null, spin: [-0.25, -0.9, 0.2] },
      ];
    case 'torus_lens':
      return [
        { mesh: makePrismRing(1.18, 0.24, 12, 4), orbit: null, spin: [0.65, 0.55, 0.22] },
        { mesh: makeOctahedron(0.42, 0.62, 0.42), orbit: null, spin: [-0.4, -1.1, 0.3] },
      ];
    case 'star_crystal':
      return [
        { mesh: makeStarCrystal(0.55, 1.38), orbit: null, spin: [0.32, 0.72, 0.22] },
        { mesh: makeOctahedron(0.22, 0.4, 0.22), orbit: { r: 1.65, spd: 1.2, phase: 0.4, tilt: 0.5 }, spin: [1.1, 0.8, 0.4] },
        { mesh: makeOctahedron(0.22, 0.4, 0.22), orbit: { r: 1.65, spd: 1.2, phase: 3.54, tilt: -0.5 }, spin: [-1.1, 0.8, 0.4] },
      ];
    case 'boss_monolith':
      return [
        { mesh: makeHexPrism(0.72, 1.85), orbit: null, spin: [0.14, 0.55, 0.08] },
        { mesh: makeOctahedron(0.42, 1.15, 0.42), orbit: { r: 1.55, spd: 0.85, phase: 0, tilt: 0.25 }, spin: [0.3, 1.3, 0.2] },
        { mesh: makeOctahedron(0.42, 1.15, 0.42), orbit: { r: 1.55, spd: 0.85, phase: 2.09, tilt: 0.25 }, spin: [0.3, 1.3, 0.2] },
        { mesh: makeOctahedron(0.42, 1.15, 0.42), orbit: { r: 1.55, spd: 0.85, phase: 4.18, tilt: 0.25 }, spin: [0.3, 1.3, 0.2] },
        { mesh: makeIcosahedron(0.45), orbit: { r: 2.15, spd: -0.65, phase: 1.0, tilt: -0.5 }, spin: [0.9, 0.7, 0.4] },
      ];
    case 'boss_orbital':
      return [
        { mesh: makeIcosahedron(1.12), orbit: null, spin: [0.28, 0.68, 0.18] },
        ...Array.from({ length: 6 }, (_, i) => ({ mesh: makeOctahedron(0.24, 0.52, 0.24), orbit: { r: 1.88, spd: 1.05, phase: (i * Math.PI) / 3, tilt: 0.52 }, spin: [0.9, 1.4, 0.4] })),
        ...Array.from({ length: 4 }, (_, i) => ({ mesh: makeOctahedron(0.2, 0.38, 0.2), orbit: { r: 1.52, spd: -1.35, phase: (i * Math.PI) / 2, tilt: -0.65 }, spin: [-1.1, 0.8, 0.5] })),
      ];
    case 'boss_tesseract':
      return [
        { mesh: makeFacetCube(0.95), orbit: null, spin: [0.32, 0.58, 0.24] },
        { mesh: makeOctahedron(0.68, 1.08, 0.68), orbit: null, spin: [-0.45, -0.92, 0.18] },
        ...Array.from({ length: 4 }, (_, i) => ({ mesh: makeOctahedron(0.26, 0.48, 0.26), orbit: { r: 1.75, spd: 0.9, phase: (i * Math.PI) / 2, tilt: 0.4 }, spin: [0.8, 1.2, 0.3] })),
      ];
    case 'boss_hourglass':
      return [
        { mesh: makeHourglass(0.96, 1.72), orbit: null, spin: [0.16, 0.68, 0.08] },
        { mesh: makePrismRing(1.38, 0.16, 12, 4), orbit: null, spin: [0.55, -0.85, 0.35] },
        ...Array.from({ length: 4 }, (_, i) => ({ mesh: makeOctahedron(0.22, 0.45, 0.22), orbit: { r: 1.85, spd: -1.1, phase: (i * Math.PI) / 2, tilt: 0.3 }, spin: [0.9, 1.1, 0.4] })),
      ];
    case 'boss_crown':
      return [
        { mesh: makeHexPrism(0.68, 1.65), orbit: null, spin: [0.12, 0.58, 0.06] },
        { mesh: makePrismRing(1.32, 0.2, 12, 4), orbit: null, spin: [0.88, 0.42, 0.15] },
        ...Array.from({ length: 5 }, (_, i) => ({ mesh: makeOctahedron(0.24, 0.72, 0.24), orbit: { r: 1.72, spd: 0.78, phase: (i * Math.PI * 2) / 5, tilt: 0.22 }, spin: [0.3, 1.2, 0.2] })),
      ];
    case 'boss_nexus':
      return [
        { mesh: makeStarCrystal(0.62, 1.48), orbit: null, spin: [0.24, 0.74, 0.16] },
        { mesh: makePrismRing(1.52, 0.16, 12, 4), orbit: null, spin: [0.68, 0.45, 0.35] },
        { mesh: makePrismRing(1.52, 0.14, 12, 4), orbit: null, spin: [-0.48, -0.78, -0.25] },
      ];
    case 'boss_cathedral':
      return [
        { mesh: makeOctahedron(1.05, 1.65, 1.05), orbit: null, spin: [0.18, 0.6, 0.08] },
        { mesh: makeIcosahedron(0.68), orbit: null, spin: [-0.45, -0.85, 0.25] },
        ...Array.from({ length: 5 }, (_, i) => ({ mesh: makeHexPrism(0.26, 0.95), orbit: { r: 1.82, spd: 0.75, phase: (i * Math.PI * 2) / 5, tilt: 0.35 }, spin: [0.4, 1.1, 0.3] })),
      ];
    default:
      return [{ mesh: makeIcosahedron(1.18), orbit: null, spin: [0.3, 0.72, 0.15] }];
  }
}

export class CrystalEnemy3D {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.active = false;
    this.rafId = null;
    this.lastTs = 0;
    this.time = 0;
    this.baseTheme = 'white';
    this.isBoss = false;
    this.parts = [];
    this.damageRatio = 0;
    this.targetDamage = 0;
    this.hitFlash = 0;
    this.recoil = 0;
    this.shieldActive = false;
    this.shattered = false;
    this.shards = [];
    this.rings = [];
    this.sparks = [];
    this.w = 320;
    this.h = 200;
    this.dpr = 1;
    window.addEventListener('resize', () => this.resize());
    if (typeof ResizeObserver !== 'undefined' && this.canvas.parentElement) {
      this._ro = new ResizeObserver(() => this.resize());
      this._ro.observe(this.canvas.parentElement);
    }
  }

  resize() {
    const parent = this.canvas.parentElement;
    if (!parent) return;
    const rect = parent.getBoundingClientRect();
    const cw = Math.max(1, Math.round(rect.width));
    const ch = Math.max(1, Math.round(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (this.w === cw && this.h === ch && this.dpr === dpr && this.canvas.width === Math.round(cw * dpr) && this.canvas.height === Math.round(ch * dpr)) {
      return;
    }
    this.w = cw;
    this.h = ch;
    this.dpr = dpr;
    this.canvas.width = Math.round(cw * dpr);
    this.canvas.height = Math.round(ch * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  spawn(encounter) {
    this.baseTheme = encounter?.baseTheme || 'white';
    this.isBoss = !!encounter?.isBoss;
    this.shieldActive = encounter?.id === 'hit_shield';
    this.parts = buildEnemyParts(encounter?.shape || 'icosahedron');
    this.damageRatio = 0; this.targetDamage = 0; this.hitFlash = 0; this.recoil = 0;
    this.shattered = false; this.shards = []; this.rings = []; this.sparks = [];
    this.resize();
    this.start();
  }

  setDamageRatio(ratio) { this.targetDamage = Math.max(0, Math.min(1.2, ratio)); }

  breakShield() {
    this.shieldActive = false;
    this.rings.push({ r: 42, maxR: 220, alpha: 1, hue: 195, width: 4 });
    this.hitFlash = 1.0;
  }

  _getLayout() {
    const isCombat = !!this.canvas.closest?.('.is-combat-mode');
    const topPad = isCombat ? Math.min(82, this.h * 0.28) : Math.min(24, this.h * 0.16);
    const availH = Math.max(48, this.h - topPad);
    const cx = this.w * 0.5;
    const cy = topPad + availH * 0.52;
    const baseDim = Math.min(this.w, availH);
    const scale = baseDim * (this.isBoss ? 0.245 : 0.275);
    return { cx, cy, scale };
  }

  hit(intensity = 0.6, setKey = 'relay') {
    if (this.shattered) return;
    this.hitFlash = Math.min(1.2, this.hitFlash + 0.55 + intensity * 0.45);
    this.recoil = Math.min(26, this.recoil + 7 + intensity * 12);
    const setHue = { relay: 195, gain: 165, loop: 270, sync: 330, scrap: 28, dub: 46, general: 215 }[setKey] || 195;
    this.rings.push({ r: 22, maxR: 130 + intensity * 85, alpha: 0.9, hue: setHue, width: 2.2 + intensity * 1.5 });
    const { cx, cy } = this._getLayout();
    const count = Math.floor(7 + intensity * 11);
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2, spd = 90 + Math.random() * 240;
      this.sparks.push({ x: cx + (Math.random() - 0.5) * 40, y: cy + (Math.random() - 0.5) * 40, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 35, size: 3 + Math.random() * 5, hue: (setHue + (Math.random() - 0.5) * 90 + 360) % 360, life: 1.0 });
    }
  }

  shatter() {
    if (this.shattered) return;
    this.shattered = true;
    this.hitFlash = 1.4;
    const { cx, cy, scale } = this._getLayout();
    this.rings.push({ r: 16, maxR: Math.max(this.w, this.h) * 0.55, alpha: 1, hue: 195, width: 5 });
    this.rings.push({ r: 8, maxR: Math.max(this.w, this.h) * 0.42, alpha: 0.95, hue: 315, width: 3.5 });

    this.shards = [];
    for (const part of this.parts) {
      const wv = this._transformPartVerts(part, this.time);
      for (const face of part.mesh.faces) {
        const a = wv[face[0]], b = wv[face[1]], c = wv[face[2]];
        const center = [(a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3, (a[2] + b[2] + c[2]) / 3];
        const local = [vecSub(a, center), vecSub(b, center), vecSub(c, center)];
        const dir = vecNorm([center[0] + (Math.random() - 0.5) * 0.5, center[1] + (Math.random() - 0.5) * 0.5, center[2] + 0.3]);
        const spd = 160 + Math.random() * 340;
        this.shards.push({
          x: cx + center[0] * scale, y: cy - center[1] * scale, vx: dir[0] * spd, vy: -dir[1] * spd - 65,
          local, scale: scale * (0.85 + Math.random() * 0.3),
          rx: Math.random() * 6, ry: Math.random() * 6, rz: Math.random() * 6,
          vrx: (Math.random() - 0.5) * 9, vry: (Math.random() - 0.5) * 9, vrz: (Math.random() - 0.5) * 9,
          hue: Math.random() * 360, life: 1.0,
        });
      }
    }
  }

  start() {
    if (this.active) return;
    this.active = true;
    this.lastTs = performance.now();
    const tick = (ts) => {
      if (!this.active) return;
      const dt = Math.min(0.05, (ts - this.lastTs) * 0.001);
      this.lastTs = ts;
      this.time += dt;
      this._render(dt);
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  stop() { this.active = false; if (this.rafId) cancelAnimationFrame(this.rafId); this.rafId = null; }

  _transformPartVerts(part, t) {
    let ox = 0, oy = 0, oz = 0;
    if (part.orbit) {
      const ang = t * part.orbit.spd + part.orbit.phase;
      ox = Math.cos(ang) * part.orbit.r;
      oz = Math.sin(ang) * part.orbit.r;
      oy = Math.sin(ang * 1.2) * part.orbit.r * part.orbit.tilt;
    }
    const rx = t * part.spin[0], ry = t * part.spin[1], rz = t * part.spin[2];
    const floatY = Math.sin(t * 1.7) * 0.08;
    return part.mesh.verts.map((v) => { const rv = rotPt(v, rx, ry, rz); return [rv[0] + ox, rv[1] + oy + floatY, rv[2] + oz]; });
  }

  _render(dt) {
    this.resize();
    const ctx = this.ctx, w = this.w, h = this.h;
    ctx.clearRect(0, 0, w, h);

    this.damageRatio += (this.targetDamage - this.damageRatio) * Math.min(1, dt * 6);
    this.hitFlash = Math.max(0, this.hitFlash - dt * 2.8);
    this.recoil *= Math.pow(0.02, dt);

    const layout = this._getLayout();
    const cx = layout.cx + (Math.random() - 0.5) * this.recoil * 0.45;
    const cy = layout.cy + (Math.random() - 0.5) * this.recoil * 0.35;
    const scale = layout.scale;

    const auraHue = (this.time * 36 + this.damageRatio * 120) % 360;
    const grad = ctx.createRadialGradient(cx, cy, 8, cx, cy, scale * 2.25);
    grad.addColorStop(0, this.baseTheme === 'white'
      ? `hsla(${auraHue}, 90%, 88%, ${0.24 + this.hitFlash * 0.32})`
      : `hsla(${auraHue}, 95%, 64%, ${0.22 + this.hitFlash * 0.35})`);
    grad.addColorStop(0.55, `hsla(${(auraHue + 90) % 360}, 90%, 62%, 0.09)`);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    for (let i = this.rings.length - 1; i >= 0; i--) {
      const rg = this.rings[i];
      rg.r += (rg.maxR - rg.r) * Math.min(1, dt * 6.5);
      rg.alpha -= dt * 1.45;
      if (rg.alpha <= 0) { this.rings.splice(i, 1); continue; }
      ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, rg.r, 0, Math.PI * 2);
      ctx.strokeStyle = `hsla(${rg.hue}, 100%, 74%, ${rg.alpha})`; ctx.lineWidth = rg.width; ctx.stroke(); ctx.restore();
    }

    if (!this.shattered) {
      if (this.isBoss) {
        ctx.save(); ctx.translate(cx, cy);
        for (let r = 0; r < 2; r++) {
          ctx.save(); ctx.rotate(this.time * (r === 0 ? 0.35 : -0.5) + r * 1.1); ctx.scale(1, 0.36 + r * 0.12);
          ctx.beginPath(); ctx.arc(0, 0, scale * (1.85 + r * 0.32), 0, Math.PI * 2);
          ctx.strokeStyle = `hsla(${(this.time * 55 + r * 140) % 360}, 95%, 75%, 0.38)`; ctx.lineWidth = 1.6; ctx.setLineDash([12, 8]); ctx.stroke(); ctx.restore();
        }
        ctx.restore();
      }

      if (this.shieldActive) {
        ctx.save(); ctx.translate(cx, cy); ctx.beginPath();
        for (let k = 0; k < 6; k++) {
          const a = (k * Math.PI) / 3 + this.time * 0.25;
          const sx = Math.cos(a) * scale * 1.65, sy = Math.sin(a) * scale * 1.65;
          if (k === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
        }
        ctx.closePath(); ctx.strokeStyle = 'rgba(112,232,255,0.72)'; ctx.fillStyle = 'rgba(112,232,255,0.08)'; ctx.lineWidth = 2.2; ctx.fill(); ctx.stroke(); ctx.restore();
      }

      const lightDir = vecNorm([Math.cos(this.time * 0.9) * 0.9, 0.55 + Math.sin(this.time * 0.6) * 0.35, 0.85]);
      const viewDir = [0, 0, 1], camZ = 5.4;
      const drawFaces = [];
      let fId = 0;

      for (const part of this.parts) {
        const wv = this._transformPartVerts(part, this.time);
        const proj = wv.map((v) => { const p = camZ / (camZ - v[2]); return [cx + v[0] * scale * p, cy - v[1] * scale * p, v[2]]; });
        for (const f of part.mesh.faces) {
          const va = wv[f[0]], vb = wv[f[1]], vc = wv[f[2]];
          const normal = vecNorm(vecCross(vecSub(vb, va), vecSub(vc, va)));
          drawFaces.push({ pa: proj[f[0]], pb: proj[f[1]], pc: proj[f[2]], normal, avgZ: (va[2] + vb[2] + vc[2]) / 3, faceId: fId++ });
        }
      }

      drawFaces.sort((a, b) => a.avgZ - b.avgZ);

      for (const f of drawFaces) {
        const ndv = Math.abs(vecDot(f.normal, viewDir));
        const ndl = Math.max(0, vecDot(f.normal, lightDir));
        const fresnel = Math.pow(1 - ndv, 2.0);
        const halfV = vecNorm([lightDir[0], lightDir[1], lightDir[2] + 1]);
        const spec = Math.pow(Math.max(0, Math.abs(vecDot(f.normal, halfV))), 14);
        const hue = (f.normal[0] * 140 + f.normal[1] * 110 + this.time * 48 + this.damageRatio * 70 + 720) % 360;
        const isFront = f.normal[2] >= 0;

        let fillStyle;
        if (this.baseTheme === 'white') {
          const lit = Math.min(98, 72 + ndl * 20 + spec * 24 + this.hitFlash * 25);
          const alpha = isFront ? (0.34 + fresnel * 0.42 + spec * 0.22) : 0.14;
          fillStyle = `hsla(${hue}, ${45 + fresnel * 55}%, ${lit}%, ${alpha.toFixed(3)})`;
        } else {
          const lit = Math.min(92, 9 + ndl * 18 + fresnel * 44 + spec * 55 + this.hitFlash * 38);
          const sat = 30 + fresnel * 70 + ndl * 25;
          const alpha = isFront ? (0.52 + fresnel * 0.36) : 0.22;
          fillStyle = `hsla(${hue}, ${sat}%, ${lit}%, ${alpha.toFixed(3)})`;
        }

        ctx.beginPath(); ctx.moveTo(f.pa[0], f.pa[1]); ctx.lineTo(f.pb[0], f.pb[1]); ctx.lineTo(f.pc[0], f.pc[1]); ctx.closePath();
        ctx.fillStyle = fillStyle; ctx.fill();

        const edgeAlpha = isFront ? (0.35 + fresnel * 0.58 + this.hitFlash * 0.35) : 0.12;
        ctx.strokeStyle = `hsla(${(hue + 35) % 360}, 100%, ${this.baseTheme === 'white' ? 84 : 74}%, ${edgeAlpha.toFixed(3)})`;
        ctx.lineWidth = isFront ? (1.1 + fresnel * 1.4) : 0.7;
        ctx.stroke();

        if (isFront && this.damageRatio > 0.15) {
          const crackThresh = ((f.faceId * 37) % 100) / 100;
          if (crackThresh < this.damageRatio * 1.05) {
            const mx = (f.pa[0] + f.pb[0] + f.pc[0]) / 3, my = (f.pa[1] + f.pb[1] + f.pc[1]) / 3;
            const e1x = (f.pa[0] + f.pb[0]) * 0.5, e1y = (f.pa[1] + f.pb[1]) * 0.5;
            const e2x = (f.pb[0] + f.pc[0]) * 0.5, e2y = (f.pb[1] + f.pc[1]) * 0.5;
            ctx.beginPath(); ctx.moveTo(e1x, e1y); ctx.lineTo(mx + (f.pa[0] - mx) * 0.18, my + (f.pa[1] - my) * 0.18); ctx.lineTo(mx, my);
            if (this.damageRatio > 0.52) ctx.lineTo(e2x, e2y);
            ctx.strokeStyle = `hsla(${(hue + 180) % 360}, 100%, 90%, ${(0.5 + this.damageRatio * 0.5).toFixed(2)})`;
            ctx.lineWidth = 1.2 + this.damageRatio * 1.1; ctx.stroke();
          }
        }
      }
    }

    for (let i = this.shards.length - 1; i >= 0; i--) {
      const sh = this.shards[i];
      sh.x += sh.vx * dt; sh.y += sh.vy * dt; sh.vy += 320 * dt;
      sh.rx += sh.vrx * dt; sh.ry += sh.vry * dt; sh.rz += sh.vrz * dt;
      sh.life -= dt * 0.85;
      if (sh.life <= 0) { this.shards.splice(i, 1); continue; }
      const pts = sh.local.map((p) => { const r = rotPt(p, sh.rx, sh.ry, sh.rz); return [sh.x + r[0] * sh.scale, sh.y - r[1] * sh.scale]; });
      ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); ctx.lineTo(pts[1][0], pts[1][1]); ctx.lineTo(pts[2][0], pts[2][1]); ctx.closePath();
      const lit = this.baseTheme === 'white' ? 84 : 58;
      ctx.fillStyle = `hsla(${(sh.hue + this.time * 120) % 360}, 95%, ${lit}%, ${(sh.life * 0.78).toFixed(2)})`;
      ctx.strokeStyle = `hsla(${(sh.hue + 60) % 360}, 100%, 88%, ${sh.life.toFixed(2)})`;
      ctx.lineWidth = 1.3; ctx.fill(); ctx.stroke();
    }

    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const sp = this.sparks[i];
      sp.x += sp.vx * dt; sp.y += sp.vy * dt; sp.vy += 260 * dt; sp.life -= dt * 1.9;
      if (sp.life <= 0) { this.sparks.splice(i, 1); continue; }
      ctx.save(); ctx.translate(sp.x, sp.y); ctx.rotate(sp.life * 4);
      ctx.fillStyle = `hsla(${sp.hue}, 100%, 82%, ${sp.life.toFixed(2)})`;
      ctx.beginPath(); ctx.moveTo(0, -sp.size); ctx.lineTo(sp.size * 0.6, 0); ctx.lineTo(0, sp.size); ctx.lineTo(-sp.size * 0.6, 0); ctx.closePath(); ctx.fill(); ctx.restore();
    }
  }
}
```

### `src/renderer/glslBackdrop.js` (257 líneas | 8.3 KB)

```javascript
const FALLBACK_VERT = `#version 300 es
precision highp float;
const vec2 POS[3] = vec2[3](vec2(-1.0,-1.0), vec2(3.0,-1.0), vec2(-1.0,3.0));
out vec2 vUv;
void main() { vec2 p = POS[gl_VertexID]; vUv = p*0.5+0.5; gl_Position = vec4(p,0.0,1.0); }`;

const FALLBACK_FRAG = `#version 300 es
precision highp float;
in vec2 vUv; out vec4 fragColor;
uniform vec2 uResolution; uniform float uTime; uniform vec2 uMouse; uniform float uBurst; uniform float uLightMode;
void main() {
  vec2 uv = (vUv - 0.5) * vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
  float w = sin(uv.x * 3.5 + uTime) * cos(uv.y * 3.0 - uTime * 0.7);
  vec3 prism = vec3(0.5 + 0.5*sin(w*3.0), 0.5 + 0.5*sin(w*3.0+2.0), 0.5 + 0.5*sin(w*3.0+4.0));
  vec3 bg = vec3(0.055, 0.065, 0.095);
  fragColor = vec4(mix(bg, prism, 0.16 + uBurst * 0.22), 1.0);
}`;

const SET_TINTS = {
  general: [0.76, 0.88, 1.00],
  relay:   [0.42, 0.88, 1.00],
  gain:    [0.34, 0.94, 0.80],
  loop:    [0.72, 0.56, 1.00],
  sync:    [1.00, 0.62, 0.44],
  scrap:   [1.00, 0.64, 0.38],
  dub:     [1.00, 0.84, 0.48],
};

export class PrismBackdrop {
  constructor(canvas) {
    this.canvas = canvas;
    this.gl = null;
    this.gpu = null; // { device, context, pipeline, uniformBuffer, bindGroup, uniformData, format }
    this.backend = 'none';
    this.backendName = 'Inicializando...';
    this.mouse = [0.5, 0.5];
    this.burst = 0;
    this.tint = [0.76, 0.88, 1.0];
    this.targetTint = [0.76, 0.88, 1.0];
    this.enabled = true;
    this.startTime = performance.now();
    this.program = null;
    this.uniforms = {};
    this._loopRunning = false;
    this._bindEvents();
  }

  _bindEvents() {
    window.addEventListener('resize', () => this.resize());
    window.addEventListener('pointermove', (e) => {
      this.mouse[0] = e.clientX / Math.max(window.innerWidth, 1);
      this.mouse[1] = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
    });
  }

  async init() {
    const okWebGPU = await this._initWebGPU();
    if (!okWebGPU) {
      await this._initWebGL2();
    }
    this.resize();
    if (!this._loopRunning && this.backend !== 'none') {
      this._loopRunning = true;
      this._loop();
    }
  }

  async _initWebGPU() {
    try {
      if (typeof navigator === 'undefined' || !navigator.gpu) return false;

      const adapter = await navigator.gpu.requestAdapter({ powerPreference: 'high-performance' });
      if (!adapter) return false;

      const device = await adapter.requestDevice();
      if (!device) return false;

      const res = await fetch('./shaders/prism_fx.wgsl');
      if (!res.ok) return false;
      const wgslCode = await res.text();

      const shaderModule = device.createShaderModule({ label: 'prism_fx.wgsl', code: wgslCode });
      if (typeof shaderModule.getCompilationInfo === 'function') {
        const info = await shaderModule.getCompilationInfo();
        if (info.messages.some((m) => m.type === 'error')) return false;
      }

      const context = this.canvas.getContext('webgpu');
      if (!context) return false;

      const format = navigator.gpu.getPreferredCanvasFormat();
      context.configure({ device, format, alphaMode: 'opaque' });

      const pipeline = device.createRenderPipeline({
        label: 'prism_fx_pipeline',
        layout: 'auto',
        vertex: { module: shaderModule, entryPoint: 'vs_main' },
        fragment: { module: shaderModule, entryPoint: 'fs_main', targets: [{ format }] },
        primitive: { topology: 'triangle-list' },
      });

      const uniformData = new Float32Array(12); // 48 bytes aligned
      const uniformBuffer = device.createBuffer({
        size: uniformData.byteLength,
        usage: window.GPUBufferUsage.UNIFORM | window.GPUBufferUsage.COPY_DST,
      });

      const bindGroup = device.createBindGroup({
        layout: pipeline.getBindGroupLayout(0),
        entries: [{ binding: 0, resource: { buffer: uniformBuffer } }],
      });

      device.lost.then(() => {
        if (this.backend === 'webgpu') {
          this.gpu = null;
          this.backend = 'none';
          this.backendName = 'WebGPU perdido';
        }
      });

      this.gpu = { device, context, pipeline, uniformBuffer, bindGroup, uniformData, format };
      this.backend = 'webgpu';
      this.backendName = 'WebGPU (prism_fx.wgsl)';
      return true;
    } catch {
      return false;
    }
  }

  async _initWebGL2() {
    this.gl = this.canvas.getContext('webgl2', { antialias: true, alpha: false });
    if (!this.gl) {
      this.backend = 'none';
      this.backendName = 'Sin soporte GPU';
      return false;
    }
    let vertSrc = FALLBACK_VERT;
    let fragSrc = FALLBACK_FRAG;
    try {
      const [vRes, fRes] = await Promise.all([
        fetch('./shaders/prism_caustics.vert.glsl'),
        fetch('./shaders/prism_caustics.frag.glsl'),
      ]);
      if (vRes.ok && fRes.ok) { vertSrc = await vRes.text(); fragSrc = await fRes.text(); }
    } catch { /* fallback */ }

    const gl = this.gl;
    const vs = this._compile(gl.VERTEX_SHADER, vertSrc);
    const fs = this._compile(gl.FRAGMENT_SHADER, fragSrc);
    if (!vs || !fs) return false;

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;

    this.program = prog;
    this.uniforms = {
      uResolution: gl.getUniformLocation(prog, 'uResolution'),
      uTime: gl.getUniformLocation(prog, 'uTime'),
      uMouse: gl.getUniformLocation(prog, 'uMouse'),
      uBurst: gl.getUniformLocation(prog, 'uBurst'),
      uLightMode: gl.getUniformLocation(prog, 'uLightMode'),
    };
    this.backend = 'webgl2';
    this.backendName = 'WebGL2 (prism_caustics.glsl)';
    return true;
  }

  _compile(type, source) {
    const gl = this.gl;
    const s = gl.createShader(type);
    gl.shaderSource(s, source);
    gl.compileShader(s);
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    const w = Math.max(1, Math.floor(window.innerWidth * dpr));
    const h = Math.max(1, Math.floor(window.innerHeight * dpr));
    this.canvas.width = w;
    this.canvas.height = h;
    if (this.backend === 'webgl2' && this.gl) {
      this.gl.viewport(0, 0, w, h);
    }
  }

  setTheme(setKey = 'general') {
    const col = SET_TINTS[setKey] || SET_TINTS.general;
    this.targetTint = [col[0], col[1], col[2]];
  }

  pulse(strength = 0.7) { this.burst = Math.min(1.6, this.burst + strength); }
  setEnabled(on) { this.enabled = !!on; document.body.classList.toggle('no-shader', !this.enabled); }

  _renderWebGPU(elapsed) {
    const g = this.gpu;
    if (!g) return;
    const u = g.uniformData;
    u[0] = this.canvas.width;
    u[1] = this.canvas.height;
    u[2] = this.mouse[0];
    u[3] = this.mouse[1];
    u[4] = elapsed;
    u[5] = this.burst;
    u[6] = 0.0;
    u[7] = 0.0;
    u[8] = this.tint[0];
    u[9] = this.tint[1];
    u[10] = this.tint[2];
    u[11] = 0.0;

    g.device.queue.writeBuffer(g.uniformBuffer, 0, u);

    const encoder = g.device.createCommandEncoder();
    const view = g.context.getCurrentTexture().createView();
    const pass = encoder.beginRenderPass({
      colorAttachments: [{
        view,
        clearValue: { r: 0.05, g: 0.06, b: 0.08, a: 1 },
        loadOp: 'clear',
        storeOp: 'store',
      }],
    });
    pass.setPipeline(g.pipeline);
    pass.setBindGroup(0, g.bindGroup);
    pass.draw(3, 1, 0, 0);
    pass.end();
    g.device.queue.submit([encoder.finish()]);
  }

  _renderWebGL2(elapsed) {
    const gl = this.gl;
    if (!this.program || !gl) return;
    gl.useProgram(this.program);
    gl.uniform2f(this.uniforms.uResolution, this.canvas.width, this.canvas.height);
    gl.uniform1f(this.uniforms.uTime, elapsed);
    gl.uniform2f(this.uniforms.uMouse, this.mouse[0], this.mouse[1]);
    gl.uniform1f(this.uniforms.uBurst, this.burst);
    gl.uniform1f(this.uniforms.uLightMode, 0.0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  _loop() {
    if (this.enabled) {
      const elapsed = (performance.now() - this.startTime) * 0.001;
      this.burst *= 0.92;
      for (let i = 0; i < 3; i++) this.tint[i] += (this.targetTint[i] - this.tint[i]) * 0.04;

      if (this.backend === 'webgpu') this._renderWebGPU(elapsed);
      else if (this.backend === 'webgl2') this._renderWebGL2(elapsed);
    }
    requestAnimationFrame(() => this._loop());
  }
}
```

### `src/renderer/menuPrismArt.js` (422 líneas | 15.5 KB)

```javascript
function vecSub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
function vecCross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
function vecDot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
function vecNorm(v) { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }

function rot3(p, rx, ry, rz) {
  let [x, y, z] = p;
  let c = Math.cos(rx), s = Math.sin(rx);
  let y1 = y * c - z * s, z1 = y * s + z * c; y = y1; z = z1;
  c = Math.cos(ry); s = Math.sin(ry);
  let x1 = x * c + z * s; z1 = -x * s + z * c; x = x1; z = z1;
  c = Math.cos(rz); s = Math.sin(rz);
  x1 = x * c - y * s; y1 = x * s + y * c;
  return [x1, y1, z];
}

function makeShardMesh(sx = 0.42, sy = 1.15, sz = 0.34, skew = 0.08) {
  const verts = [
    [skew, sy, 0],
    [-skew * 0.7, -sy, 0],
    [sx, sy * 0.08, sz * 0.12],
    [-sx * 0.92, -sy * 0.06, -sz * 0.1],
    [sx * 0.14, sy * 0.04, sz],
    [-sx * 0.16, -sy * 0.05, -sz],
  ];
  const faces = [
    [0, 4, 2], [0, 2, 5], [0, 5, 3], [0, 3, 4],
    [1, 2, 4], [1, 5, 2], [1, 3, 5], [1, 4, 3],
  ];
  return { verts, faces };
}

const SHARD_LAYOUT = [
  // Cristales principales (cluster derecho asimetrico)
  { x: 0.705, y: 0.54, s: 122, sx: 0.38, sy: 1.32, sz: 0.32, tilt: -0.05, phase: 0.2, spd: 0.34, depth: 1.0 },
  { x: 0.895, y: 0.50, s: 118, sx: 0.34, sy: 1.38, sz: 0.28, tilt: 0.82,  phase: 1.4, spd: 0.28, depth: 0.95 },
  { x: 0.815, y: 0.39, s: 94,  sx: 0.42, sy: 1.24, sz: 0.34, tilt: 0.18,  phase: 2.3, spd: 0.38, depth: 0.85 },
  { x: 0.625, y: 0.61, s: 90,  sx: 0.44, sy: 1.15, sz: 0.32, tilt: -0.58, phase: 3.1, spd: 0.32, depth: 0.82 },
  // Cristales medianos satelites
  { x: 0.755, y: 0.29, s: 64,  sx: 0.38, sy: 1.22, sz: 0.30, tilt: 0.42,  phase: 0.9, spd: 0.46, depth: 0.72 },
  { x: 0.840, y: 0.08, s: 62,  sx: 0.36, sy: 1.26, sz: 0.30, tilt: -0.08, phase: 4.1, spd: 0.41, depth: 0.65 },
  { x: 0.715, y: 0.06, s: 44,  sx: 0.40, sy: 1.12, sz: 0.28, tilt: -0.22, phase: 5.0, spd: 0.50, depth: 0.55 },
  { x: 0.585, y: 0.75, s: 62,  sx: 0.34, sy: 1.25, sz: 0.28, tilt: -1.10, phase: 2.7, spd: 0.44, depth: 0.70 },
  { x: 0.845, y: 0.66, s: 56,  sx: 0.36, sy: 1.18, sz: 0.28, tilt: 0.95,  phase: 1.9, spd: 0.48, depth: 0.78 },
  { x: 0.915, y: 0.30, s: 44,  sx: 0.32, sy: 1.28, sz: 0.26, tilt: 0.48,  phase: 3.8, spd: 0.55, depth: 0.60 },
  { x: 0.780, y: 0.69, s: 42,  sx: 0.52, sy: 0.94, sz: 0.36, tilt: 0.25,  phase: 0.6, spd: 0.52, depth: 0.75 },
  // Esquirlas pequenas dispersas
  { x: 0.625, y: 0.36, s: 32,  sx: 0.36, sy: 1.15, sz: 0.26, tilt: -0.45, phase: 4.6, spd: 0.64, depth: 0.52 },
  { x: 0.630, y: 0.84, s: 38,  sx: 0.30, sy: 1.32, sz: 0.24, tilt: -1.35, phase: 1.2, spd: 0.58, depth: 0.62 },
  { x: 0.755, y: 0.59, s: 26,  sx: 0.42, sy: 1.05, sz: 0.28, tilt: 0.14,  phase: 2.9, spd: 0.72, depth: 0.66 },
  { x: 0.970, y: 0.58, s: 28,  sx: 0.38, sy: 1.10, sz: 0.26, tilt: 0.72,  phase: 5.5, spd: 0.66, depth: 0.54 },
  { x: 0.965, y: 0.29, s: 20,  sx: 0.45, sy: 1.00, sz: 0.28, tilt: 1.05,  phase: 0.4, spd: 0.78, depth: 0.46 },
  { x: 0.705, y: 0.76, s: 22,  sx: 0.42, sy: 1.02, sz: 0.28, tilt: -0.32, phase: 3.4, spd: 0.70, depth: 0.58 },
];

export class MenuPrismArt {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas ? canvas.getContext('2d') : null;
    this.active = false;
    this.rafId = null;
    this.lastTs = 0;
    this.time = 0;
    this.w = 1280;
    this.h = 720;
    this.mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    this.shards = SHARD_LAYOUT.map((cfg, i) => ({
      ...cfg,
      mesh: makeShardMesh(cfg.sx, cfg.sy, cfg.sz, (i % 2 === 0 ? 0.08 : -0.07)),
      spinX: (i % 2 === 0 ? 0.22 : -0.18) * cfg.spd,
      spinY: (i % 3 === 0 ? 0.65 : -0.52) * cfg.spd,
    }));

    this.motes = Array.from({ length: 34 }, (_, i) => ({
      x: 0.42 + ((i * 73) % 58) / 100,
      y: ((i * 41) % 96) / 100,
      r: 1 + (i % 3) * 0.7,
      phase: i * 0.7,
      spd: 0.4 + (i % 5) * 0.14,
    }));

    this._onResize = () => this.resize();
    this._onPointer = (e) => {
      this.mouse.tx = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      this.mouse.ty = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    };
    window.addEventListener('resize', this._onResize);
    window.addEventListener('pointermove', this._onPointer, { passive: true });
  }

  resize() {
    if (!this.canvas || !this.ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = Math.max(320, window.innerWidth);
    this.h = Math.max(240, window.innerHeight);
    this.canvas.width = Math.floor(this.w * dpr);
    this.canvas.height = Math.floor(this.h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  start() {
    if (!this.canvas || !this.ctx) return;
    this.resize();
    if (this.active) return;
    this.active = true;
    this.lastTs = performance.now();
    const tick = (ts) => {
      if (!this.active) return;
      const dt = Math.min(0.05, (ts - this.lastTs) * 0.001);
      this.lastTs = ts;
      this.time += dt;
      this._render(dt);
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  stop() {
    this.active = false;
    if (this.rafId) cancelAnimationFrame(this.rafId);
    this.rafId = null;
  }

  _drawRainbowWave(ctx, pts, width, alpha, hueShift) {
    const bands = [
      { off: -width * 0.52, col: `hsla(${(198 + hueShift) % 360}, 100%, 66%, ${alpha * 0.55})`, lw: width * 0.55 },
      { off: -width * 0.16, col: `hsla(${(152 + hueShift) % 360}, 92%, 68%, ${alpha * 0.45})`,  lw: width * 0.48 },
      { off: width * 0.16,  col: `hsla(${(42 + hueShift) % 360}, 100%, 68%, ${alpha * 0.50})`,  lw: width * 0.48 },
      { off: width * 0.50,  col: `hsla(${(328 + hueShift) % 360}, 100%, 64%, ${alpha * 0.55})`, lw: width * 0.52 },
      { off: 0,             col: `rgba(255, 255, 255, ${alpha * 0.36})`, lw: width * 0.22 },
    ];

    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ctx.lineCap = 'round';
    ctx.filter = 'blur(12px)';
    for (const b of bands) {
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1] + b.off);
      ctx.bezierCurveTo(
        pts[1][0], pts[1][1] + b.off,
        pts[2][0], pts[2][1] + b.off,
        pts[3][0], pts[3][1] + b.off
      );
      ctx.strokeStyle = b.col;
      ctx.lineWidth = b.lw;
      ctx.stroke();
    }
    ctx.restore();
  }

  _drawSubduedVHS(ctx, w, h, px, py) {
    const cx = w * 0.855 - px * 10;
    const cy = h * 0.835 - py * 8;
    const sc = Math.min(w, h) / 760;

    // Cintas magneticas sueltas serpenteando detras de los cristales
    ctx.save();
    ctx.strokeStyle = 'rgba(26, 30, 42, 0.92)';
    ctx.lineWidth = 7 * sc;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - 115 * sc, cy - 34 * sc);
    ctx.bezierCurveTo(w * 0.54, h * 0.72, w * 0.42, h * 0.48, w * 0.54, h * 0.36);
    ctx.bezierCurveTo(w * 0.62, h * 0.28, w * 0.59, h * 0.54, w * 0.49, h * 0.51);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(130, 155, 195, 0.14)';
    ctx.lineWidth = 1.4 * sc;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(cx + 84 * sc, cy + 44 * sc);
    ctx.bezierCurveTo(cx + 145 * sc, cy + 88 * sc, cx + 195 * sc, cy + 12 * sc, w * 1.03, h * 0.78);
    ctx.strokeStyle = 'rgba(22, 26, 36, 0.9)';
    ctx.lineWidth = 6 * sc;
    ctx.stroke();
    ctx.restore();

    // Cuerpo del casete VHS oscuro e inclinado
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.48 + Math.sin(this.time * 0.55) * 0.02);
    ctx.scale(sc, sc);

    // Sombra suave
    ctx.fillStyle = 'rgba(0, 0, 0, 0.68)';
    ctx.beginPath();
    ctx.roundRect(-132, -62, 264, 134, 10);
    ctx.fill();

    // Carcasa obsidiana mate
    const bodyGrad = ctx.createLinearGradient(-128, -68, 128, 68);
    bodyGrad.addColorStop(0, '#191d27');
    bodyGrad.addColorStop(0.5, '#0c0f16');
    bodyGrad.addColorStop(1, '#141822');
    ctx.fillStyle = bodyGrad;
    ctx.strokeStyle = 'rgba(155, 175, 210, 0.22)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(-128, -66, 256, 132, 9);
    ctx.fill();
    ctx.stroke();

    // Tapa superior VHS
    ctx.fillStyle = 'rgba(255, 255, 255, 0.035)';
    ctx.fillRect(-124, -62, 248, 22);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.09)';
    ctx.beginPath();
    ctx.moveTo(-124, -40); ctx.lineTo(124, -40);
    ctx.stroke();

    // Ventana central y carretes
    ctx.fillStyle = '#07090f';
    ctx.strokeStyle = 'rgba(150, 170, 205, 0.16)';
    ctx.beginPath();
    ctx.roundRect(-84, -22, 168, 66, 8);
    ctx.fill();
    ctx.stroke();

    const drawReel = (rx) => {
      ctx.save();
      ctx.translate(rx, 11);
      ctx.rotate(this.time * 0.45);
      ctx.beginPath();
      ctx.arc(0, 0, 25, 0, Math.PI * 2);
      ctx.fillStyle = '#111520';
      ctx.strokeStyle = 'rgba(175, 195, 225, 0.22)';
      ctx.lineWidth = 1.4;
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, 11, 0, Math.PI * 2);
      ctx.fillStyle = '#252b3b';
      ctx.fill();
      ctx.strokeStyle = 'rgba(220, 232, 255, 0.28)';
      for (let k = 0; k < 4; k++) {
        const a = (k * Math.PI) / 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 11, Math.sin(a) * 11);
        ctx.lineTo(Math.cos(a) * 21, Math.sin(a) * 21);
        ctx.stroke();
      }
      ctx.restore();
    };
    drawReel(-44);
    drawReel(44);

    // Etiqueta oscura sutil en medio
    ctx.fillStyle = 'rgba(22, 27, 40, 0.9)';
    ctx.fillRect(-20, -14, 40, 50);
    ctx.strokeStyle = 'rgba(120, 225, 255, 0.14)';
    ctx.strokeRect(-20, -14, 40, 50);

    ctx.restore();
  }

  _drawStarGlint(ctx, x, y, r, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.globalCompositeOperation = 'screen';
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 1.15);
    g.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
    g.addColorStop(0.35, `rgba(175, 236, 255, ${alpha * 0.45})`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.15, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.9})`;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-r, 0); ctx.lineTo(r, 0);
    ctx.moveTo(0, -r); ctx.lineTo(0, r);
    ctx.stroke();
    ctx.restore();
  }

  _drawShard3D(ctx, sh, w, h, px, py) {
    const scaleBase = Math.min(w, h) / 760;
    const floatY = Math.sin(this.time * 0.9 * sh.spd + sh.phase) * 7 * sh.depth;
    const floatX = Math.cos(this.time * 0.65 * sh.spd + sh.phase) * 4 * sh.depth;
    const cx = sh.x * w + floatX - px * 22 * sh.depth;
    const cy = sh.y * h + floatY - py * 14 * sh.depth;
    const sc = sh.s * scaleBase;

    const rx = Math.sin(this.time * 0.6 + sh.phase) * 0.24 + this.time * sh.spinX;
    const ry = this.time * sh.spinY + sh.phase;
    const rz = sh.tilt + Math.sin(this.time * 0.5 + sh.phase) * 0.04;

    const camZ = 5.5;
    const lightDir = vecNorm([0.55 + Math.cos(this.time * 0.5) * 0.35, -0.45, 0.85]);
    const viewDir = [0, 0, 1];

    const worldVerts = sh.mesh.verts.map((v) => rot3(v, rx, ry, rz));
    const proj = worldVerts.map((v) => {
      const p = camZ / (camZ - v[2]);
      return [cx + v[0] * sc * p, cy - v[1] * sc * p, v[2]];
    });

    const faces = sh.mesh.faces.map((f) => {
      const va = worldVerts[f[0]], vb = worldVerts[f[1]], vc = worldVerts[f[2]];
      const normal = vecNorm(vecCross(vecSub(vb, va), vecSub(vc, va)));
      return {
        pa: proj[f[0]], pb: proj[f[1]], pc: proj[f[2]],
        normal, avgZ: (va[2] + vb[2] + vc[2]) / 3,
      };
    });
    faces.sort((a, b) => a.avgZ - b.avgZ);

    let brightestPt = null;
    let brightestSpec = 0;

    for (const f of faces) {
      const ndv = Math.abs(vecDot(f.normal, viewDir));
      const ndl = Math.max(0, vecDot(f.normal, lightDir));
      const fresnel = Math.pow(1 - ndv, 1.85);
      const halfV = vecNorm([lightDir[0], lightDir[1], lightDir[2] + 1]);
      const spec = Math.pow(Math.max(0, Math.abs(vecDot(f.normal, halfV))), 12);
      const isFront = f.normal[2] >= 0;
      const hue = (f.normal[0] * 170 + f.normal[1] * 140 + this.time * 32 + sh.phase * 50 + 720) % 360;

      ctx.beginPath();
      ctx.moveTo(f.pa[0], f.pa[1]);
      ctx.lineTo(f.pb[0], f.pb[1]);
      ctx.lineTo(f.pc[0], f.pc[1]);
      ctx.closePath();

      // Cristal transparente oscuro con reflejos cromáticos y especulares nitidos
      const lit = Math.min(98, 22 + ndl * 34 + fresnel * 38 + spec * 46);
      const sat = Math.min(100, 18 + fresnel * 82 + (spec > 0.35 ? 25 : 0));
      const alpha = isFront ? (0.20 + fresnel * 0.44 + spec * 0.32) : 0.11;
      ctx.fillStyle = `hsla(${hue}, ${sat}%, ${lit}%, ${alpha.toFixed(3)})`;
      ctx.fill();

      // Borde refractado RGB ligero + filo blanco cristalino
      if (isFront) {
        ctx.strokeStyle = `hsla(${(hue + 28) % 360}, 100%, 82%, ${(0.34 + fresnel * 0.56).toFixed(3)})`;
        ctx.lineWidth = 1.0 + fresnel * 1.15;
        ctx.stroke();

        if (spec > brightestSpec) {
          brightestSpec = spec;
          brightestPt = f.pa;
        }
      } else {
        ctx.strokeStyle = 'rgba(210, 232, 255, 0.12)';
        ctx.lineWidth = 0.7;
        ctx.stroke();
      }
    }

    if (brightestPt && brightestSpec > 0.42 && sh.s >= 54) {
      this._drawStarGlint(ctx, brightestPt[0], brightestPt[1], 10 + brightestSpec * 12, Math.min(0.92, brightestSpec));
    }
  }

  _render(dt) {
    const ctx = this.ctx, w = this.w, h = this.h;
    this.mouse.x += (this.mouse.tx - this.mouse.x) * Math.min(1, dt * 4.5);
    this.mouse.y += (this.mouse.ty - this.mouse.y) * Math.min(1, dt * 4.5);

    ctx.clearRect(0, 0, w, h);

    // Fondo negro profundo con ligera transparencia para dejar respirar el shader de causticas
    const bg = ctx.createRadialGradient(w * 0.76, h * 0.52, 20, w * 0.65, h * 0.5, Math.max(w, h) * 0.92);
    bg.addColorStop(0, 'rgba(6, 9, 16, 0.62)');
    bg.addColorStop(0.55, 'rgba(3, 4, 8, 0.88)');
    bg.addColorStop(1, 'rgba(2, 3, 6, 0.95)');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    const waveDrift = Math.sin(this.time * 0.55) * 24;
    const waveDrift2 = Math.cos(this.time * 0.42) * 18;

    // Ondas luminosas arcoiris detras del cluster derecho
    this._drawRainbowWave(ctx, [
      [w * 0.45, h * 0.76 + waveDrift],
      [w * 0.64, h * 0.60 - waveDrift2],
      [w * 0.80, h * 0.36 + waveDrift],
      [w * 1.04, h * 0.02],
    ], Math.min(w, h) * 0.075, 0.42, this.time * 12);

    this._drawRainbowWave(ctx, [
      [w * 0.49, h * 1.05],
      [w * 0.68, h * 0.82 + waveDrift2],
      [w * 0.86, h * 0.54 - waveDrift],
      [w * 1.06, h * 0.24],
    ], Math.min(w, h) * 0.068, 0.36, this.time * 10 + 90);

    // Arco espectral suave rodeando los botones inferiores izquierdos
    this._drawRainbowWave(ctx, [
      [-w * 0.04, h * 0.74 + waveDrift2 * 0.5],
      [w * 0.08, h * 0.93 - waveDrift * 0.35],
      [w * 0.24, h * 0.91 + waveDrift2 * 0.4],
      [w * 0.37, h * 0.68],
    ], Math.min(w, h) * 0.052, 0.34, this.time * 8 + 180);

    // Casete VHS tenue y cinta suelta detras de los cristales
    this._drawSubduedVHS(ctx, w, h, this.mouse.x, this.mouse.y);

    // Polvo prismatico flotante
    ctx.save();
    for (const m of this.motes) {
      const mx = m.x * w + Math.sin(this.time * m.spd + m.phase) * 10;
      const my = m.y * h + Math.cos(this.time * m.spd * 0.8 + m.phase) * 8;
      const a = 0.22 + 0.45 * (0.5 + 0.5 * Math.sin(this.time * 2.2 + m.phase));
      ctx.fillStyle = `rgba(225, 244, 255, ${a.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(mx, my, m.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Cristales romboides 3D fragmentados
    for (const sh of this.shards) {
      this._drawShard3D(ctx, sh, w, h, this.mouse.x, this.mouse.y);
    }
  }
}
```

### `src/renderer/sceneTransition.js` (224 líneas | 7.4 KB)

```javascript
function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function buildDiagonalClipPolygon(u) {
  if (u <= 0.0001) return 'polygon(0% 0%, 0% 0%, 0% 0%)';
  if (u >= 1.9999) return 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)';
  if (u <= 1) {
    const p = (u * 100).toFixed(3);
    return `polygon(0% 0%, ${p}% 0%, 0% ${p}%)`;
  }
  const v = ((u - 1) * 100).toFixed(3);
  return `polygon(0% 0%, 100% 0%, 100% ${v}%, ${v}% 100%, 0% 100%)`;
}

export class SceneTransitionEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas ? canvas.getContext('2d') : null;
    this.rafId = null;
    this.activeState = null;
    this.w = window.innerWidth;
    this.h = window.innerHeight;
    window.addEventListener('resize', () => this.resize());
    this.resize();
  }

  resize() {
    if (!this.canvas || !this.ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = Math.max(320, window.innerWidth);
    this.h = Math.max(240, window.innerHeight);
    this.canvas.width = Math.floor(this.w * dpr);
    this.canvas.height = Math.floor(this.h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  cancelActive() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.activeState) {
      const { fromEl, toEl } = this.activeState;
      if (fromEl) {
        fromEl.classList.remove('scene-leaving', 'scene-entering', 'active');
        fromEl.style.clipPath = '';
      }
      if (toEl) {
        toEl.classList.remove('scene-leaving', 'scene-entering');
        toEl.style.clipPath = '';
        toEl.classList.add('active');
      }
      this.activeState = null;
    }
    if (this.ctx) this.ctx.clearRect(0, 0, this.w, this.h);
  }

  run(fromEl, toEl, { duration = 640, onBeforeReveal = null, onComplete = null } = {}) {
    this.cancelActive();

    if (!fromEl || !toEl || fromEl === toEl || !this.ctx) {
      document.querySelectorAll('.scene').forEach((s) => {
        s.classList.remove('active', 'scene-leaving', 'scene-entering');
        s.style.clipPath = '';
      });
      if (toEl) toEl.classList.add('active');
      if (onBeforeReveal) onBeforeReveal();
      if (onComplete) onComplete();
      return;
    }

    this.resize();
    document.querySelectorAll('.scene').forEach((s) => {
      if (s !== fromEl && s !== toEl) {
        s.classList.remove('active', 'scene-leaving', 'scene-entering');
        s.style.clipPath = '';
      }
    });

    fromEl.classList.remove('scene-entering');
    fromEl.classList.add('active', 'scene-leaving');
    toEl.classList.remove('scene-leaving');
    toEl.classList.add('active', 'scene-entering');
    toEl.style.clipPath = buildDiagonalClipPolygon(0);

    // Permite renderizar la nueva escena ya con dimensiones reales antes del primer frame
    if (onBeforeReveal) onBeforeReveal();

    // Fragmentos cristalinos distribuidos a lo largo del frente diagonal
    const shards = Array.from({ length: 18 }, (_, i) => ({
      tLine: (i + 0.5) / 18 + (Math.random() - 0.5) * 0.04,
      offset: (Math.random() - 0.5) * 44,
      len: 26 + Math.random() * 54,
      wid: 9 + Math.random() * 18,
      rot: (Math.random() - 0.5) * 0.55,
      spin: (Math.random() - 0.5) * 2.2,
      hue: (185 + i * 24) % 360,
    }));

    const startTs = performance.now();
    this.activeState = { fromEl, toEl, onComplete };

    const tick = (now) => {
      const raw = Math.min(1, (now - startTs) / duration);
      const eased = easeInOutCubic(raw);
      const u = eased * 2;

      toEl.style.clipPath = buildDiagonalClipPolygon(u);
      this._drawCrystalWavefront(u, raw, shards);

      if (raw < 1) {
        this.rafId = requestAnimationFrame(tick);
      } else {
        this.rafId = null;
        fromEl.classList.remove('active', 'scene-leaving');
        toEl.classList.remove('scene-entering');
        toEl.style.clipPath = '';
        this.ctx.clearRect(0, 0, this.w, this.h);
        this.activeState = null;
        if (onComplete) onComplete();
      }
    };

    this.rafId = requestAnimationFrame(tick);
  }

  _drawCrystalWavefront(u, raw, shards) {
    const ctx = this.ctx, w = this.w, h = this.h;
    ctx.clearRect(0, 0, w, h);

    // Extremos exactos de la recta diagonal x/W + y/H = u
    let x1, y1, x2, y2;
    if (u <= 1) {
      x1 = u * w; y1 = 0;
      x2 = 0;     y2 = u * h;
    } else {
      const v = u - 1;
      x1 = w;     y1 = v * h;
      x2 = v * w; y2 = h;
    }

    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 6) return;

    // Normal apuntando de esquina superior izquierda -> inferior derecha
    const nx = h / Math.hypot(w, h);
    const ny = w / Math.hypot(w, h);
    const lineAngle = Math.atan2(dy, dx);
    const envelope = Math.sin(raw * Math.PI);
    const alpha = Math.min(1, 0.25 + envelope * 0.95);

    ctx.save();
    ctx.globalCompositeOperation = 'screen';

    // Banda de refraccion prismatica RGB desplazada a lo largo del filo
    const drawStrip = (shift, lw, col, blur = 0) => {
      ctx.save();
      ctx.strokeStyle = col;
      ctx.lineWidth = lw;
      ctx.lineCap = 'round';
      if (blur > 0) { ctx.shadowColor = col; ctx.shadowBlur = blur; }
      ctx.beginPath();
      ctx.moveTo(x1 + nx * shift, y1 + ny * shift);
      ctx.lineTo(x2 + nx * shift, y2 + ny * shift);
      ctx.stroke();
      ctx.restore();
    };

    // Halo vitreo ancho
    drawStrip(0,   58, `rgba(120, 226, 255, ${(alpha * 0.16).toFixed(3)})`, 26);
    drawStrip(-22, 16, `rgba(91, 226, 255, ${(alpha * 0.55).toFixed(3)})`, 14);
    drawStrip(-9,  10, `rgba(176, 132, 252, ${(alpha * 0.58).toFixed(3)})`, 12);
    drawStrip(9,   10, `rgba(255, 120, 200, ${(alpha * 0.58).toFixed(3)})`, 12);
    drawStrip(21,  12, `rgba(250, 212, 108, ${(alpha * 0.45).toFixed(3)})`, 12);
    // Filo central blanco de cristal cortado
    drawStrip(0,   4.5, `rgba(255, 255, 255, ${(alpha * 0.96).toFixed(3)})`, 14);

    // Fragmentos romboides de cristal refractando sobre el barrido
    for (const s of shards) {
      const px = x1 + dx * s.tLine + nx * (s.offset * (0.4 + envelope * 0.8));
      const py = y1 + dy * s.tLine + ny * (s.offset * (0.4 + envelope * 0.8));
      const a = lineAngle + s.rot + raw * s.spin;
      const sl = s.len * (0.65 + envelope * 0.55);
      const sw = s.wid * (0.65 + envelope * 0.45);

      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(a);

      // Rombo principal de cristal
      ctx.beginPath();
      ctx.moveTo(0, -sl * 0.5);
      ctx.lineTo(sw * 0.52, -sl * 0.08);
      ctx.lineTo(0, sl * 0.5);
      ctx.lineTo(-sw * 0.52, sl * 0.08);
      ctx.closePath();

      const g = ctx.createLinearGradient(-sw * 0.5, -sl * 0.5, sw * 0.5, sl * 0.5);
      g.addColorStop(0, `hsla(${s.hue}, 100%, 84%, ${(alpha * 0.62).toFixed(3)})`);
      g.addColorStop(0.5, `rgba(255, 255, 255, ${(alpha * 0.52).toFixed(3)})`);
      g.addColorStop(1, `hsla(${(s.hue + 95) % 360}, 100%, 76%, ${(alpha * 0.55).toFixed(3)})`);
      ctx.fillStyle = g;
      ctx.fill();

      ctx.strokeStyle = `rgba(255, 255, 255, ${(alpha * 0.88).toFixed(3)})`;
      ctx.lineWidth = 1.25;
      ctx.stroke();

      // Faceta interna
      ctx.beginPath();
      ctx.moveTo(0, -sl * 0.5);
      ctx.lineTo(0, sl * 0.5);
      ctx.strokeStyle = `hsla(${(s.hue + 45) % 360}, 100%, 88%, ${(alpha * 0.55).toFixed(3)})`;
      ctx.lineWidth = 0.9;
      ctx.stroke();

      ctx.restore();
    }

    ctx.restore();
  }
}
```

### `src/scenes/combatScene.js` (595 líneas | 29.4 KB)

```javascript
import { store, $, addLog, getDominantDeckSet, getStepDelay } from '../state/gameStore.js';
import {
  assignRoundEncounter, getRoundMilestones, markModeCompleted,
  generateRewardOptions, applyRewardChoice, rollShop, saveRun, clearSavedRun, saveSettings,
} from '../engine/shop.js';
import { simulatePlayback, formatCompactNum } from '../engine/combat.js';
import {
  buildCardElement, updateCardPowerArc, formatPrismDescription, formatRarityTokens, spawnFloatingPop,
} from '../ui/boardUI.js';
import { renderTraitSidebar } from '../ui/traitSidebar.js';
import { showCardTooltip, showHardwareTooltip, hideCardTooltip } from '../ui/tooltipUI.js';
import { setGlossaryCombatSnapshot, bindGlossaryBadges } from '../ui/glossaryUI.js';
import { getCardIconSvg, getSetEmblemSvg, UI_ICONS } from '../ui/cardIcons.js';
import { SET_META, getCardDef, isHybridCard, rankLabel } from '../data/cards.js';
import { getCardModDef, renderModIconSvg } from '../data/cardMods.js';
import { getHardwareDef, getSlotHardwareEnhancements, renderHardwareIconSvg } from '../data/hardware.js';
import { getHeadDef, getHeadShortName, headRankLabel, renderHeadIconSvg } from '../data/heads.js';
import { resolveEncounterDef } from '../data/bosses.js';
import { recordCombatProgress, recordRunFinished } from '../state/profileStore.js';
import {
  renderHearts, renderBossBanner, renderHardwareStrip, formatRoundPad, formatRoundLabel,
} from './planningScene.js';

function fmtBigNum(n) {
  const num = Math.round(n || 0);
  return num >= 1000000 ? formatCompactNum(num) : num.toLocaleString();
}

export function syncSpeedUI() {
  if ($('combat-speed-label')) $('combat-speed-label').textContent = `x${store.settings.speed}`;
  document.querySelectorAll('#pause-speed-selector button').forEach((btn) => { btn.classList.toggle('btn-active', Number(btn.dataset.speed) === store.settings.speed); });
}

export function setSpeed(val) {
  store.settings.speed = Math.min(4, Math.max(1, val));
  saveSettings(store.settings);
  syncSpeedUI();
}

function applyCombatForecastToRail(forecast) {
  const run = store.run;
  if (!forecast || !run) return;
  store.activeCombatForecast = forecast;
  const rail = $('combat-rail');
  if (!rail) return;
  for (let s = 0; s < 6; s++) {
    const cardEl = rail.children[s]?.querySelector('.tape-card');
    if (cardEl && run.deck[s] && forecast[s]) updateCardPowerArc(cardEl, run.deck[s], forecast[s]);
  }
}

export function renderCombatSceneShell() {
  const run = store.run;
  if (!run) return;
  const enc = resolveEncounterDef(run.roundEncounter || assignRoundEncounter(run));
  store.activeCombatForecast = Array(6).fill(null);

  if ($('tabletop-scene-title')) $('tabletop-scene-title').textContent = 'BATALLA';
  if ($('tabletop-deck-title')) $('tabletop-deck-title').textContent = 'REPRODUCCION AUTOMATICA EN VIVO';

  renderHearts($('plan-hearts'), run.lives, run.maxLives);
  if ($('plan-round')) $('plan-round').textContent = formatRoundLabel(run);
  const ms = getRoundMilestones(run);
  if ($('plan-quota')) $('plan-quota').textContent = `${ms[0].value.toLocaleString()} LM`;
  if ($('plan-credits')) $('plan-credits').textContent = `${run.credits} CR`;
  if ($('plan-rerolls')) $('plan-rerolls').textContent = `${run.freeRerolls}`;
  if ($('plan-next-shop')) $('plan-next-shop').textContent = `${run.shopEvery - (run.enemiesDefeated % run.shopEvery)} vict.`;
  if ($('plan-sets-label')) $('plan-sets-label').textContent = `SETS: ${run.enabledSets.map((s) => SET_META[s]?.label.toUpperCase() || s).join(' + ')}`;

  renderHardwareStrip($('plan-hardware-row'), $('plan-hw-count'), run, { interactive: false });
  renderBossBanner($('plan-boss-banner'));
  renderTraitSidebar($('plan-traits'), run);
  syncSpeedUI();

  const passBadge = $('combat-pass-badge');
  if (passBadge) {
    const passes = run.runMods?.combatPasses || 1;
    passBadge.classList.toggle('hidden', passes <= 1);
    passBadge.classList.remove('is-side-b');
    passBadge.textContent = 'LADO A // 1/2';
  }

  $('ms-val-1').textContent = fmtBigNum(ms[0].value);
  $('ms-val-2').textContent = fmtBigNum(ms[1].value);
  $('ms-val-3').textContent = fmtBigNum(ms[2].value);
  ['ms-node-1', 'ms-node-2', 'ms-node-3'].forEach((id) => $(id).classList.remove('reached'));
  $('combat-milestone-fill').style.width = '0%';
  $('combat-cur-lumens').textContent = '0';
  if ($('combat-quota-target')) $('combat-quota-target').textContent = fmtBigNum(ms[0].value);
  if ($('combat-quota-pct')) $('combat-quota-pct').textContent = '0%';
  if ($('combat-lumens-box')) $('combat-lumens-box').classList.remove('quota-met');
  $('live-gain').textContent = `${run.permGain} (perm +${run.permGain})`;
  $('live-charge').textContent = '0';
  $('live-sync').textContent = '0';
  $('live-bw').textContent = `${run.permBandwidth} (+${Math.floor(run.permBandwidth / 10)} hits)`;
  $('arena-hit-layer').innerHTML = '';
  setGlossaryCombatSnapshot({ gain: run.permGain, charge: 0, sync: 0, bandwidth: run.permBandwidth, bwDivisor: 10 });
  bindGlossaryBadges($('scene-planning'));

  const rail = $('combat-rail');
  rail.innerHTML = '';
  for (let i = 0; i < 6; i++) {
    const slotWrap = document.createElement('div');
    slotWrap.className = 'rail-slot';
    slotWrap.innerHTML = `<div class="rail-dmg-badge" id="rail-dmg-${i}">0</div>`;
    const card = run.deck[i];
    const cardDef = card ? getCardDef(card.cardId) : null;
    const headInst = (run.deckHeads || [])[i];
    const slotHws = getSlotHardwareEnhancements(run, i, {
      def: cardDef,
      headInst,
      isHybrid: cardDef ? isHybridCard(cardDef) : false,
    });
    if (slotHws.length > 0) {
      slotWrap.classList.add('slot-has-hw');
      const hwRow = document.createElement('div');
      hwRow.className = 'rail-hw-badges';
      slotHws.forEach((hw) => {
        const pip = document.createElement('span');
        pip.className = 'slot-hw-pip';
        pip.style.setProperty('--hw-c', hw.accent);
        pip.innerHTML = renderHardwareIconSvg(hw.id, 'slot-hw-svg');
        pip.addEventListener('mouseenter', () => showHardwareTooltip(pip, hw.id, i, 6));
        pip.addEventListener('mouseleave', hideCardTooltip);
        hwRow.appendChild(pip);
      });
      slotWrap.appendChild(hwRow);
    }
    if (card) {
      const cardEl = buildCardElement(card, { mode: 'combat', liveStats: null });
      cardEl.addEventListener('mouseenter', () => showCardTooltip(cardEl, card, i, 6, store.activeCombatForecast[i], { deckSlot: i }));
      cardEl.addEventListener('mouseleave', hideCardTooltip);
      slotWrap.appendChild(cardEl);
    } else {
      const empty = document.createElement('div');
      empty.className = 'slot'; empty.style.minHeight = '118px';
      empty.innerHTML = `<div class="slot-empty-hint">--</div>`;
      slotWrap.appendChild(empty);
    }
    if (headInst) {
      const hDef = getHeadDef(headInst.headId);
      if (hDef) {
        const hRank = headInst.rank || 1;
        const chip = document.createElement('div');
        chip.className = 'rail-head-chip';
        chip.style.setProperty('--hd-border', hDef.accent);
        chip.innerHTML = `${renderHeadIconSvg(hDef.id)}<span>${formatRarityTokens(getHeadShortName(hDef.id, hRank))}${hRank > 1 ? ` ${headRankLabel(hRank)}` : ''}</span>`;
        slotWrap.appendChild(chip);
      }
    }
    const num = document.createElement('div');
    num.className = 'rail-slot-num';
    num.textContent = `${i + 1}`;
    slotWrap.appendChild(num);
    rail.appendChild(slotWrap);
  }
  store.crystal3D.spawn(enc);
  store.cardFX.start();
}

function updateCombatMilestones(lumens, snap, prevTierRef) {
  const run = store.run, ms = getRoundMilestones(run);
  const bwDiv = snap.bwDivisor || 10;
  setGlossaryCombatSnapshot(snap);
  $('combat-cur-lumens').textContent = fmtBigNum(lumens);
  const minQuota = Math.max(1, ms[0].value);
  const quotaPct = Math.round((lumens / minQuota) * 100);
  if ($('combat-quota-target')) $('combat-quota-target').textContent = fmtBigNum(ms[0].value);
  if ($('combat-quota-pct')) $('combat-quota-pct').textContent = `${quotaPct}%`;
  if ($('combat-lumens-box')) $('combat-lumens-box').classList.toggle('quota-met', lumens >= ms[0].value);
  $('live-gain').textContent = `${snap.gain} (perm +${run.permGain})`;
  $('live-charge').textContent = snap.charge;
  $('live-sync').textContent = snap.sync;
  $('live-bw').textContent = `${snap.bandwidth} (+${Math.floor(snap.bandwidth / bwDiv)} hits)`;

  let pct = lumens <= ms[0].value ? (lumens / Math.max(ms[0].value, 1)) * 45 : lumens <= ms[1].value ? 45 + ((lumens - ms[0].value) / Math.max(ms[1].value - ms[0].value, 1)) * 27 : 72 + Math.min(1, (lumens - ms[1].value) / Math.max(ms[2].value - ms[1].value, 1)) * 28;
  $('combat-milestone-fill').style.width = `${Math.min(100, pct)}%`;

  const reachedNow = ms.filter((m) => lumens >= m.value).length;
  $('ms-node-1').classList.toggle('reached', reachedNow >= 1);
  $('ms-node-2').classList.toggle('reached', reachedNow >= 2);
  $('ms-node-3').classList.toggle('reached', reachedNow >= 3);
  store.crystal3D.setDamageRatio(lumens / Math.max(ms[0].value, 1));

  if (reachedNow > prevTierRef.tier) { prevTierRef.tier = reachedNow; store.audio.playUI('milestone', reachedNow); }
  return { reachedNow, ratio: lumens / Math.max(ms[0].value, 1) };
}

function spawnArenaDamage(text, isHighlight = false) {
  const layer = $('arena-hit-layer'), pop = document.createElement('div');
  pop.className = 'arena-big-pop';
  pop.style.left = `${50 + (Math.random() * 24 - 12)}%`;
  pop.style.top = `${36 + (Math.random() * 18 - 9)}%`;
  if (isHighlight) pop.style.color = '#facc15';
  pop.textContent = text;
  layer.appendChild(pop);
  setTimeout(() => pop.remove(), 960);
}

async function waitPausable(ms, token) {
  let elapsed = 0;
  while (elapsed < ms) { if (token !== store.combatToken) return false; await new Promise((r) => setTimeout(r, 24)); if (!store.isPaused) elapsed += 24; }
  return token === store.combatToken;
}

function buildCombatBreakdown(sim) {
  const run = store.run, total = Math.max(1, sim.totalLumens || 0), rows = [];
  for (let i = 0; i < 6; i++) {
    const inst = run.deck[i]; if (!inst) continue;
    const st = sim.slotStats?.[i]; if (!st) continue;
    const origDef = getCardDef(inst.cardId), effDef = getCardDef(st.effectiveCardId || inst.cardId);
    if (!origDef || !effDef) continue;
    const dmg = st.totalDamage || 0;
    const headInst = (run.deckHeads || [])[i] || null;
    rows.push({
      slot: i, cardId: effDef.id, name: st.clonedFrom ? `${origDef.name} (${effDef.name})` : origDef.name,
      set: effDef.set, rarity: isHybridCard(effDef) ? 0 : (inst.rarity || origDef.rarity || 1), isHybrid: isHybridCard(effDef), rank: inst.rank, type: effDef.type,
      mods: Array.isArray(inst.mods) ? [...inst.mods] : [],
      headId: headInst?.headId || null,
      headRank: headInst?.rank || 1,
      totalDamage: dmg, mult: st.mult || 1, hits: st.hits || 0, triggers: st.triggers || 0,
      filterBadge: st.filterBadge || null, isBlocked: !!st.isBlocked,
      pct: sim.totalLumens > 0 ? Math.round((dmg / total) * 100) : 0,
    });
  }
  return rows;
}

export async function runCombatSequence() {
  const run = store.run;
  if (!run || store.isPlayingCombat) return;
  store.isPlayingCombat = true;
  const myToken = ++store.combatToken;

  const sim = simulatePlayback(run), rail = $('combat-rail'), arena = $('combat-arena'), slotTotals = Array(6).fill(0);
  const tierRef = { tier: 0 };
  let lastSlot = -1, stepCounter = 0;

  store.lastCombatGenre = getDominantDeckSet();
  store.audio.setCombatState({ setKey: store.lastCombatGenre, milestoneTier: 0, scoreRatio: 0 });
  applyCombatForecastToRail(sim.initialForecast);

  if (!(await waitPausable(650, myToken))) { store.isPlayingCombat = false; return; }

  for (const step of sim.steps) {
    if (myToken !== store.combatToken) { store.isPlayingCombat = false; return; }

    if (step.kind === 'pass_flip') {
      if (lastSlot !== -1) rail.children[lastSlot]?.classList.remove('active-slot');
      for (let s = 0; s < 6; s++) rail.children[s]?.classList.remove('spent');
      lastSlot = -1;
      const passBadge = $('combat-pass-badge');
      if (passBadge) {
        passBadge.classList.remove('hidden');
        passBadge.classList.add('is-side-b');
        passBadge.textContent = `LADO B // ${step.pass}/${step.totalPasses}`;
      }
      spawnArenaDamage('LADO B // SEGUNDA VUELTA!', true);
      store.audio.playUI('milestone', 1);
      store.backdrop.pulse(0.85);
      if (step.liveForecast) applyCombatForecastToRail(step.liveForecast);
      if (!(await waitPausable(getStepDelay(), myToken))) { store.isPlayingCombat = false; return; }
      continue;
    }

    const slotWrap = rail.children[step.slot], cardEl = slotWrap?.querySelector('.tape-card');
    const setKey = step.set || 'general', cardId = step.cardId || run.deck[step.slot]?.cardId;

    if (lastSlot !== -1 && lastSlot !== step.slot) { rail.children[lastSlot]?.classList.remove('active-slot'); rail.children[lastSlot]?.classList.add('spent'); }
    lastSlot = step.slot; slotWrap?.classList.remove('spent'); slotWrap?.classList.add('active-slot');

    if (step.kind === 'clone' || step.kind === 'blocked' || step.kind === 'rewind') {
      spawnFloatingPop(slotWrap, step.kind === 'clone' ? 'MIRROR DUB' : step.kind === 'blocked' ? (step.note || 'BLOQUEADO') : 'REBOBINAR', step.kind === 'blocked' ? 'sync' : 'loop');
      if (step.kind !== 'blocked') {
        store.cardFX.spawnCardFX({ cardId, set: setKey, slot: step.slot, kind: step.kind, railEl: rail, arenaEl: arena, targetSlot: step.targetSlot ?? null, isReversed: sim.isReversed });
        store.audio.playCardSFX(step.kind === 'clone' ? 'mirror_clone' : 'rewind_warp', setKey, stepCounter);
      } else { store.audio.playUI('lose_life'); }
      if (step.liveForecast) applyCombatForecastToRail(step.liveForecast);
      store.backdrop.pulse(0.42);
      if (!(await waitPausable(getStepDelay(), myToken))) { store.isPlayingCombat = false; return; }
      continue;
    }

    if (cardEl) { cardEl.classList.remove('firing','fx-general','fx-relay','fx-gain','fx-loop','fx-sync','fx-scrap','fx-dub'); void cardEl.offsetWidth; cardEl.classList.add('firing', `fx-${setKey}`); }
    if (setKey === 'sync' && slotWrap) { slotWrap.classList.remove('slot-sync-pulse'); void slotWrap.offsetWidth; slotWrap.classList.add('slot-sync-pulse'); }

    store.audio.playCardSFX(cardId, setKey, stepCounter++);
    store.cardFX.spawnCardFX({ cardId, set: setKey, slot: step.slot, kind: step.kind, hits: step.hits || 1, railEl: rail, arenaEl: arena, isReversed: sim.isReversed });

    if (step.kind === 'signal') {
      slotTotals[step.slot] += step.lumens;
      const badge = $(`rail-dmg-${step.slot}`); if (badge) badge.textContent = `${fmtBigNum(slotTotals[step.slot])} LM`;
      slotWrap?.classList.add('has-output');
      const intensity = Math.min(1.0, 0.25 + Math.log10(step.lumens + 10) * 0.17);
      store.backdrop.pulse(intensity); store.crystal3D.hit(intensity, setKey);
      if (step.shieldJustBroke) { store.crystal3D.breakShield(); store.audio.playUI('shield_break'); spawnArenaDamage('ESCUDO ROTO!!', true); }
      spawnArenaDamage(`${fmtBigNum(step.lumens)}!!`);
    } else {
      store.backdrop.pulse(0.24); spawnFloatingPop(slotWrap, step.note.slice(0, 24), setKey);
    }

    if (step.liveForecast) applyCombatForecastToRail(step.liveForecast);

    const { reachedNow, ratio } = updateCombatMilestones(step.snapshot.totalLumens, step.snapshot, tierRef);
    if (setKey !== 'general') store.lastCombatGenre = setKey;
    store.audio.setCombatState({ setKey, milestoneTier: reachedNow, scoreRatio: ratio });

    if (!(await waitPausable(getStepDelay(), myToken))) { store.isPlayingCombat = false; return; }
  }

  if (lastSlot !== -1) { rail.children[lastSlot]?.classList.remove('active-slot'); rail.children[lastSlot]?.classList.add('spent'); }

  const ms = getRoundMilestones(run), reachedTiers = ms.filter((m) => sim.totalLumens >= m.value).length, passed = reachedTiers >= 1;
  if (passed) { store.crystal3D.shatter(); store.audio.playUI('shatter'); store.backdrop.pulse(1.3); if (!(await waitPausable(1350, myToken))) { store.isPlayingCombat = false; return; } }
  else { store.audio.playUI('lose_life'); if (!(await waitPausable(850, myToken))) { store.isPlayingCombat = false; return; } }

  run.credits += sim.creditsEarned;
  if (sim.freeRerollsEarned > 0) run.freeRerolls += sim.freeRerollsEarned;
  if (sim.grantVipShop) run.vipShop = true;
  run.permGain = Math.min(999999, run.permGain + sim.permGainEarned);
  run.permBandwidth = Math.min(999999, run.permBandwidth + (sim.permBwEarned || 0));
  run.peakCombatLumens = Math.max(run.peakCombatLumens || 0, sim.totalLumens);
  run.totalRunLumens = (run.totalRunLumens || 0) + sim.totalLumens;

  const breakdown = buildCombatBreakdown(sim);
  let bonusCr = sim.creditsEarned, bonusReroll = sim.freeRerollsEarned || 0, earnedSurvivalReward = false;

  if (passed) {
    let hwInterest = 0;
    for (const hwId of (run.hardware || [])) {
      const hw = getHardwareDef(hwId);
      if (hw && typeof hw.onCombatVictory === 'function') hwInterest += hw.onCombatVictory(run) || 0;
    }
    bonusCr += 4 + Math.min(4, run.round) + (run.runMods?.victoryBonusCr || 0) + hwInterest;
    if (reachedTiers >= 2) bonusCr += ms[1].bonusCr;
    if (reachedTiers >= 3) { bonusCr += ms[2].bonusCr; bonusReroll += ms[2].bonusReroll; }
    run.credits += bonusCr - sim.creditsEarned;
    run.freeRerolls += bonusReroll - (sim.freeRerollsEarned || 0);
    run.enemiesDefeated += 1;

    if (run.round >= run.maxRounds && !run.endlessMode && !run.victoryClaimed) {
      run.status = 'victory_choice';
      run.victoryClaimed = true;
      const { unlockedNext, newUnlocks } = markModeCompleted(run.modeId, run);
      run.unlockedNextTape = unlockedNext;
      if (newUnlocks?.length) run.newUnlocks = [...(run.newUnlocks || []), ...newUnlocks];
    } else {
      run.pendingShopAfterReward = (run.enemiesDefeated % run.shopEvery) === 0;
      run.pendingRewards = generateRewardOptions(run, { excludeShop: run.pendingShopAfterReward });
      run.rewardPicked = false;
    }
  } else {
    run.lives = Math.max(0, run.lives - 1);
    if (run.lives <= 0) {
      run.status = 'defeat';
      clearSavedRun();
    } else {
      const cardsPlayed = run.deck.filter(Boolean).length;
      earnedSurvivalReward = sim.totalLumens >= ms[0].value * 0.25 || cardsPlayed >= 2;
      if (earnedSurvivalReward) {
        const pityCr = 2;
        bonusCr += pityCr; run.credits += pityCr;
        run.pendingRewards = generateRewardOptions(run, { excludeShop: false });
        run.rewardPicked = false;
      } else {
        run.pendingRewards = [];
        run.rewardPicked = true;
      }
      run.pendingShopAfterReward = false;
    }
  }

  run.lastCombat = {
    passed, lumens: sim.totalLumens, quota: ms[0].value, reachedTiers, bonusCr, bonusReroll,
    earnedSurvivalReward, breakdown, totals: sim.totals,
  };

  const combatUnlocks = recordCombatProgress(run, {
    passed, lumens: sim.totalLumens, reachedTiers,
    isBoss: !!run.roundEncounter?.isBoss, breakdown, totals: sim.totals,
  });
  if (combatUnlocks?.length) {
    if (!Array.isArray(run.newUnlocks)) run.newUnlocks = [];
    for (const u of combatUnlocks) {
      if (!run.newUnlocks.some((x) => x.kind === u.kind && x.id === u.id)) run.newUnlocks.push(u);
    }
  }

  if (run.status === 'defeat') {
    recordRunFinished(run, run.endlessMode ? 'endless_finish' : 'defeat');
  }

  store.isPlayingCombat = false;
  store.setScene('results');
}

function getRewardIconHtml(k) { return k === 'shop' ? UI_ICONS.shop : k === 'reroll' ? UI_ICONS.reroll : k === 'patch' ? UI_ICONS.patch : SET_META[k] ? getSetEmblemSvg(k) : UI_ICONS.reward; }

function renderResultsBreakdown(lc) {
  const wrap = $('res-breakdown-wrap'), tbody = $('res-breakdown-body'), sumEl = $('res-breakdown-summary');
  const rows = lc?.breakdown || [];
  if (!rows.length) { wrap.classList.add('hidden'); return; }
  wrap.classList.remove('hidden');

  const maxDmg = Math.max(0, ...rows.map((r) => r.totalDamage));
  const t = lc.totals || {};
  const hybridCount = rows.filter((r) => r.isHybrid).length;
  const modCount = rows.reduce((acc, r) => acc + (r.mods?.length || 0), 0);
  const hwCount = store.run?.hardware?.length || 0;
  const extraParts = [];
  if (hybridCount > 0) extraParts.push(`HIBRIDAS: ${hybridCount}`);
  if (modCount > 0) extraParts.push(`GRABADOS: ${modCount}`);
  if (hwCount > 0) extraParts.push(`HARDWARE: ${hwCount}`);
  sumEl.textContent = `GAIN: ${t.peakGain || 0} | CHG: ${t.peakCharge || 0} | SYNC: ${t.peakSync || 0}${extraParts.length ? ` | ${extraParts.join(' · ')}` : ''}`;

  tbody.innerHTML = rows.map((row) => {
    const isMvp = maxDmg > 0 && row.totalDamage === maxDmg, isFilter = row.type === 'FILTER';
    const multStr = row.isBlocked ? 'BLOQ' : isFilter ? `${row.filterBadge || 'BUFF'}${row.triggers > 1 ? ` (x${row.triggers})` : ''}` : `x${row.mult >= 10 ? row.mult.toFixed(1) : row.mult.toFixed(2).replace(/\.00$/, '.0')}${row.triggers > 1 ? ` · ${row.triggers}x` : ''}`;
    const barPct = maxDmg > 0 ? Math.round((row.totalDamage / maxDmg) * 100) : 0;

    const modPips = (row.mods || []).map((mId) => {
      const mDef = getCardModDef(mId);
      if (!mDef) return '';
      return `<span class="rb-mod-pip" style="--pip-c:${mDef.accent};" title="Grabado: ${mDef.name}">${renderModIconSvg(mDef.id)}</span>`;
    }).join('');
    const hDef = row.headId ? getHeadDef(row.headId) : null;
    const headPip = hDef
      ? `<span class="rb-head-pip" style="--pip-c:${hDef.accent};" title="Cabezal: ${hDef.name} ${headRankLabel(row.headRank || 1)}">${renderHeadIconSvg(hDef.id)}</span>`
      : '';
    const extraIcons = (modPips || headPip) ? `<span class="rb-extra-icons">${modPips}${headPip}</span>` : '';

    return `
      <tr class="${isMvp ? 'rb-mvp' : ''}">
        <td>0${row.slot + 1}</td>
        <td>
          <div class="rb-card-cell">
            <div class="rb-mini-icon set-${row.set}">${getCardIconSvg(row.cardId, row.set)}</div>
            <span class="rb-card-name">${row.name}</span>
            ${row.isHybrid ? `<span class="hybrid-tier-badge hybrid-tier-sm">${UI_ICONS.hybrid}<span>HIBRIDA</span></span>` : formatRarityTokens(`${row.rarity}*`)}
            <span class="card-rank-badge">${rankLabel(row.rank)}</span>
            ${extraIcons}
            ${isMvp ? '<span class="rb-mvp-badge">MVP</span>' : ''}
          </div>
        </td>
        <td class="num"><span class="rb-mult-pill ${isFilter ? 'is-filter' : ''}">${multStr}</span></td>
        <td class="num">
          <div class="rb-dmg-cell">
            <div class="rb-bar-track"><div class="rb-bar-fill" style="width:${barPct}%;"></div></div>
            <span class="rb-dmg-val">${isFilter && row.totalDamage <= 0 ? '--' : `${formatCompactNum(row.totalDamage)} LM`}</span>
            <span class="rb-pct">${isFilter && row.totalDamage <= 0 ? 'BUFF' : `${row.pct}%`}</span>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

export function renderResults() {
  const run = store.run;
  if (!run || !run.lastCombat) return;
  const lc = run.lastCombat;

  renderHearts($('res-hearts'), run.lives, run.maxLives);
  $('res-lumens').textContent = `${fmtBigNum(lc.lumens)} LM`;
  $('res-tiers').textContent = `${lc.reachedTiers} / 3`;
  $('res-bonus').textContent = `+${lc.bonusCr} CR${lc.bonusReroll ? ` +${lc.bonusReroll} RR` : ''}`;
  renderResultsBreakdown(lc);

  // Banner de nuevos desbloqueos (Cartas, Sets, Grabados, Hardware)
  const unlockBanner = $('res-unlocks-banner');
  const unlockList = $('res-unlocks-list');
  const freshUnlocks = run.newUnlocks || [];
  if (unlockBanner && unlockList) {
    if (freshUnlocks.length > 0) {
      unlockBanner.classList.remove('hidden');
      const kindLabel = { feature: 'SISTEMA', card: 'CARTA', set: 'SET', mod: 'GRABADO', hardware: 'HARDWARE' };
      unlockList.innerHTML = freshUnlocks.map((u) => `<span class="res-unlock-chip" title="${u.reason || ''}"><strong>${kindLabel[u.kind] || 'NUEVO'}:</strong> ${u.name}</span>`).join('');
      run.newUnlocks = [];
    } else {
      unlockBanner.classList.add('hidden');
    }
  }

  const rewardsWrap = $('res-rewards-wrap');
  const contWrap = $('res-continue-wrap');
  const nextBtn = $('res-btn-next');
  const endlessBtn = $('res-btn-endless');
  const grantSummary = $('res-grant-summary');
  const rPad = formatRoundPad(run.round);

  if (endlessBtn) endlessBtn.classList.add('hidden');

  if (run.status === 'victory_choice' || run.status === 'victory') {
    $('res-headline').textContent = 'CINTA MAESTRA COMPLETADA';
    $('res-subline').textContent = `SUPERASTE LAS ${run.maxRounds} PISTAS (${run.modeName}) // RECORD PICO: ${formatCompactNum(run.peakCombatLumens || lc.lumens)} LM`;
    rewardsWrap.classList.add('hidden');
    contWrap.classList.remove('hidden');

    if (run.unlockedNextTape) {
      grantSummary.textContent = `NUEVA CINTA DESBLOQUEADA: ${run.unlockedNextTape.code} // ${run.unlockedNextTape.name} — Puedes seguir en Modo Infinito o volver al Menu.`;
    } else {
      grantSummary.textContent = 'Victoria total registrada en tu Album. Puedes seguir en Modo Infinito (Pista 10+) o volver al Menu.';
    }

    if (endlessBtn) {
      endlessBtn.classList.remove('hidden');
      endlessBtn.textContent = 'CONTINUAR (MODO INFINITO)';
      endlessBtn.onclick = () => {
        store.audio.playUI('merge');
        run.endlessMode = true;
        run.status = 'playing';
        run.round += 1;
        run.vipShop = true;
        run.credits += 10;
        assignRoundEncounter(run);
        rollShop(run, true, store.settings);
        addLog(`MODO INFINITO ACTIVADO // Pista ${run.round}. Tienda VIP abierta con +10 CR.`);
        saveRun(run);
        store.setScene('shop');
      };
    }

    nextBtn.textContent = 'VOLVER AL MENU';
    nextBtn.onclick = () => {
      store.audio.playUI('snap');
      recordRunFinished(run, 'victory');
      clearSavedRun();
      store.run = null;
      store.setScene('menu');
    };
    return;
  }

  if (run.status === 'defeat') {
    $('res-headline').textContent = run.endlessMode ? `MODO INFINITO // PISTA ${rPad}` : 'SENAL PERDIDA // DERROTA';
    $('res-subline').textContent = run.endlessMode
      ? `ALCANZASTE LA PISTA ${run.round} EN INFINITO // RECORD PICO: ${formatCompactNum(run.peakCombatLumens || lc.lumens)} LM`
      : `SIN VIDAS EN LA PISTA ${rPad}`;
    rewardsWrap.classList.add('hidden');
    contWrap.classList.remove('hidden');
    grantSummary.textContent = 'Partida guardada en tu Historial del Album.';
    nextBtn.textContent = 'VOLVER AL MENU';
    nextBtn.onclick = () => {
      store.audio.playUI('snap');
      recordRunFinished(run, run.endlessMode ? 'endless_finish' : 'defeat');
      clearSavedRun();
      store.run = null;
      store.setScene('menu');
    };
    return;
  }

  if (lc.passed) {
    $('res-headline').textContent = `PISTA ${rPad} SUPERADA${run.endlessMode ? ' (INFINITO)' : ''}`;
    $('res-subline').textContent = lc.reachedTiers === 3 ? 'RANGO PRISMA PERFECTO (3/3 HITOS)' : `OBJETIVO SUPERADO (${lc.reachedTiers}/3 HITOS)`;
    $('res-reward-title').textContent = 'ELIGE 1 DE LAS 2 RECOMPENSAS';
  } else {
    $('res-headline').textContent = 'CUOTA NO ALCANZADA (-1 CORAZON)';
    $('res-subline').textContent = lc.earnedSurvivalReward ? `PERMANECES EN PISTA ${rPad} (${run.lives} VIDAS) // ELIGE RECOMPENSA PARA REINTENTAR` : `PERMANECES EN PISTA ${rPad} (${run.lives} VIDAS) // EQUIPA MAS CINTAS PARA OBTENER RECOMPENSA`;
    $('res-reward-title').textContent = 'ELIGE 1 RECOMPENSA DE SUPERVIVENCIA';
  }

  if (!run.rewardPicked && run.pendingRewards.length > 0) {
    rewardsWrap.classList.remove('hidden'); contWrap.classList.add('hidden');
    $('res-shop-notice').textContent = lc.passed
      ? (run.pendingShopAfterReward ? 'TIENDA DE HITO DISPONIBLE DESPUES DE ELEGIR' : `TIENDA AUTOMATICA EN ${run.shopEvery - (run.enemiesDefeated % run.shopEvery)} VICTORIAS`)
      : `REINTENTARAS LA PISTA ${rPad} TRAS ELEGIR`;
    const grid = $('rewards-grid'); grid.innerHTML = '';
    run.pendingRewards.forEach((rw) => {
      const btn = document.createElement('button');
      btn.className = `reward-card prism-border ${rw.rarityHint ? `rw-r${rw.rarityHint}` : (rw.vip ? 'rw-r4' : '')}`;
      btn.innerHTML = `<div class="reward-tag-row"><div class="reward-icon-box">${getRewardIconHtml(rw.icon)}</div><span class="tag">${formatRarityTokens(rw.badge)}</span></div><div class="reward-title">${formatRarityTokens(rw.title)}</div><div class="reward-desc">${formatPrismDescription(rw.desc)}</div><div class="reward-tag-row"><span>CLIC PARA RECLAMAR</span><span>-></span></div>`;
      btn.onclick = () => {
        store.audio.playUI('buy');
        const tl = [], { openShopNow } = applyRewardChoice(run, rw, tl, store.settings);
        tl.forEach((m) => addLog(m));
        run.rewardPicked = true;
        if (lc.passed && (run.endlessMode || run.round < run.maxRounds)) { run.round += 1; assignRoundEncounter(run); }
        store.backdrop.pulse(0.8);
        const goShop = openShopNow || run.pendingShopAfterReward; run.pendingShopAfterReward = false;
        if (goShop) { rollShop(run, true, store.settings); saveRun(run); store.setScene('shop'); } else { saveRun(run); store.setScene('planning'); }
      };
      grid.appendChild(btn);
    });
  } else {
    rewardsWrap.classList.add('hidden'); contWrap.classList.remove('hidden');
    grantSummary.textContent = lc.passed ? 'Recompensa aplicada.' : `Reorganiza tu mazo y reintenta la Pista ${rPad}.`;
    nextBtn.textContent = 'VOLVER A MESA OPTICA';
    nextBtn.onclick = () => { store.audio.playUI('snap'); store.setScene('planning'); };
  }
}

export function initCombatBindings() {
  $('combat-btn-speed').onclick = () => { store.audio.playUI('snap'); setSpeed((store.settings.speed % 4) + 1); };
}
```

### `src/scenes/introSequence.js` (478 líneas | 17.6 KB)

```javascript
// ============================================================================
// LAMPYRIS GAMES // Intro Cinematica Directa al Menu
// Modulo 100% autocontenido:
// 1. Pantalla negra + precarga real de datos/recursos del juego.
// 2. Entrada optica prismatica (enfoque de lente + convergencia RGB + anillos
//    de cristal + luciernagas luminosas) revelando lampyrislogo.png.
// 3. Climax con barrido especular y destellos cristalinos en estrella.
// 4. Transicion diagonal de cristales y prismas que barre limpiamente el logo
//    y revela directamente el Menu Principal.
// ============================================================================

import { loadProfile } from '../state/profileStore.js';
import { loadRun } from '../engine/shop.js';

const LOGO_SRC = './src/lampyrislogo.png';

function easeOutQuint(t) { return 1 - Math.pow(1 - t, 5); }
function easeInOutCubic(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

function buildDiagonalOpenClip(u) {
  if (u <= 0.0001) return 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)';
  if (u >= 1.9999) return 'polygon(100% 100%, 100% 100%, 100% 100%)';
  if (u <= 1) {
    const p = (u * 100).toFixed(3);
    return `polygon(${p}% 0%, 100% 0%, 100% 100%, 0% 100%, 0% ${p}%)`;
  }
  const v = ((u - 1) * 100).toFixed(3);
  return `polygon(100% ${v}%, 100% 100%, ${v}% 100%)`;
}

function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

async function preloadGameAssets(onProgress) {
  const steps = [
    { label: 'CARGANDO IDENTIDAD OPTICA', task: () => loadImage(LOGO_SRC) },
    { label: 'SINCRONIZANDO TIPOGRAFIAS', task: () => (document.fonts ? document.fonts.ready.catch(() => {}) : Promise.resolve()) },
    { label: 'LEYENDO PERFIL Y ALBUM', task: () => { try { loadProfile(); loadRun(); } catch { /* ignore */ } return Promise.resolve(); } },
    { label: 'COMPILANDO SHADER PRISMATICO', task: () => fetch('./shaders/prism_fx.wgsl').then((r) => (r.ok ? r.text() : '')).catch(() => '') },
  ];

  for (let i = 0; i < steps.length; i++) {
    onProgress(Math.round(((i + 0.35) / steps.length) * 100), steps[i].label);
    await steps[i].task();
    onProgress(Math.round(((i + 1) / steps.length) * 100), steps[i].label);
  }
  onProgress(100, 'PRISM TAPE // LISTO');
}

function buildOverlayDom() {
  const existing = document.getElementById('intro-lampyris-overlay');
  if (existing) existing.remove();

  const root = document.createElement('div');
  root.id = 'intro-lampyris-overlay';
  root.innerHTML = `
    <div class="intro-black-veil" id="intro-black-veil">
      <canvas id="intro-bg-canvas" aria-hidden="true"></canvas>

      <div class="intro-logo-stage" id="intro-logo-stage">
        <div class="intro-logo-wrap">
          <img class="intro-logo-chroma chroma-cyan" id="intro-chroma-c" src="${LOGO_SRC}" alt="" aria-hidden="true" draggable="false" />
          <img class="intro-logo-chroma chroma-magenta" id="intro-chroma-m" src="${LOGO_SRC}" alt="" aria-hidden="true" draggable="false" />
          <img class="intro-logo-img" id="intro-logo-img" src="${LOGO_SRC}" alt="Lampyris Games" draggable="false" />
          <div class="intro-logo-sheen" aria-hidden="true"></div>
        </div>
        <div class="intro-studio-caption">PRESENTS // PRISM TAPE</div>
      </div>

      <div class="intro-loader-bar-wrap" id="intro-loader-wrap">
        <div class="intro-loader-label" id="intro-loader-label">INICIALIZANDO...</div>
        <div class="intro-loader-track"><div class="intro-loader-fill" id="intro-loader-fill"></div></div>
      </div>
    </div>

    <canvas id="intro-prism-canvas" aria-hidden="true"></canvas>
  `;
  document.body.appendChild(root);
  return root;
}

export function runLampyrisIntro({ audio = null, backdrop = null, onRevealMenu = null } = {}) {
  const overlay = buildOverlayDom();
  const veilEl = overlay.querySelector('#intro-black-veil');
  const bgCanvas = overlay.querySelector('#intro-bg-canvas');
  const bgCtx = bgCanvas.getContext('2d');
  const fgCanvas = overlay.querySelector('#intro-prism-canvas');
  const fgCtx = fgCanvas.getContext('2d');
  const logoStage = overlay.querySelector('#intro-logo-stage');
  const logoImgEl = overlay.querySelector('#intro-logo-img');
  const chromaC = overlay.querySelector('#intro-chroma-c');
  const chromaM = overlay.querySelector('#intro-chroma-m');
  const loaderWrap = overlay.querySelector('#intro-loader-wrap');
  const loaderLabel = overlay.querySelector('#intro-loader-label');
  const loaderFill = overlay.querySelector('#intro-loader-fill');

  // Asegura centrado del logo dentro del velo recortable
  veilEl.style.display = 'flex';
  veilEl.style.flexDirection = 'column';
  veilEl.style.alignItems = 'center';
  veilEl.style.justifyContent = 'center';

  let w = window.innerWidth;
  let h = window.innerHeight;
  let rafId = null;
  let finished = false;
  let menuRevealed = false;
  let phase = 'loading'; // loading -> logo_in -> logo_hold -> transition_to_menu -> done
  let phaseStart = performance.now();

  const motes = Array.from({ length: 42 }, (_, i) => {
    const ang = Math.random() * Math.PI * 2;
    const dist = 160 + Math.random() * Math.max(w, h) * 0.45;
    return {
      ang,
      dist,
      baseDist: dist,
      angSpd: (Math.random() < 0.5 ? 1 : -1) * (0.12 + Math.random() * 0.25),
      r: 1.1 + Math.random() * 2.5,
      hue: i % 3 === 0 ? 45 : (i % 3 === 1 ? 194 : 288),
      phase: Math.random() * Math.PI * 2,
    };
  });

  const glints = [
    { rx: -0.22, ry: -0.18, start: 0.12, dur: 0.55, size: 22, hue: 192 },
    { rx:  0.24, ry: -0.15, start: 0.26, dur: 0.58, size: 26, hue: 46  },
    { rx:  0.00, ry: -0.02, start: 0.42, dur: 0.62, size: 32, hue: 48  },
    { rx: -0.16, ry:  0.22, start: 0.55, dur: 0.52, size: 18, hue: 300 },
    { rx:  0.28, ry:  0.20, start: 0.66, dur: 0.50, size: 20, hue: 196 },
  ];

  let transShards = [];

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = Math.max(320, window.innerWidth);
    h = Math.max(240, window.innerHeight);
    for (const [c, ctx] of [[bgCanvas, bgCtx], [fgCanvas, fgCtx]]) {
      c.width = Math.round(w * dpr);
      c.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }
  window.addEventListener('resize', resize);
  resize();

  function drawStarGlint(ctx, x, y, size, hue, alpha) {
    if (alpha <= 0.01 || size <= 1) return;
    ctx.save();
    ctx.translate(x, y);
    ctx.globalCompositeOperation = 'screen';

    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, size);
    g.addColorStop(0, `rgba(255, 255, 255, ${(alpha * 0.95).toFixed(3)})`);
    g.addColorStop(0.28, `hsla(${hue}, 100%, 78%, ${(alpha * 0.58).toFixed(3)})`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, size, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(0, -size * 1.15);
    ctx.lineTo(size * 0.14, -size * 0.14);
    ctx.lineTo(size * 1.15, 0);
    ctx.lineTo(size * 0.14, size * 0.14);
    ctx.lineTo(0, size * 1.15);
    ctx.lineTo(-size * 0.14, size * 0.14);
    ctx.lineTo(-size * 1.15, 0);
    ctx.lineTo(-size * 0.14, -size * 0.14);
    ctx.closePath();
    ctx.fillStyle = `rgba(255, 255, 255, ${(alpha * 0.92).toFixed(3)})`;
    ctx.fill();
    ctx.restore();
  }

  function drawDiamondShard(ctx, x, y, len, wid, rot, hue, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.beginPath();
    ctx.moveTo(0, -len * 0.5);
    ctx.lineTo(wid * 0.52, -len * 0.06);
    ctx.lineTo(0, len * 0.5);
    ctx.lineTo(-wid * 0.52, len * 0.06);
    ctx.closePath();

    const g = ctx.createLinearGradient(-wid * 0.5, -len * 0.5, wid * 0.5, len * 0.5);
    g.addColorStop(0, `hsla(${hue}, 100%, 84%, ${(alpha * 0.68).toFixed(3)})`);
    g.addColorStop(0.5, `rgba(255, 255, 255, ${(alpha * 0.58).toFixed(3)})`);
    g.addColorStop(1, `hsla(${(hue + 95) % 360}, 100%, 76%, ${(alpha * 0.62).toFixed(3)})`);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.strokeStyle = `rgba(255, 255, 255, ${(alpha * 0.92).toFixed(3)})`;
    ctx.lineWidth = 1.25;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, -len * 0.5);
    ctx.lineTo(0, len * 0.5);
    ctx.strokeStyle = `hsla(${(hue + 45) % 360}, 100%, 92%, ${(alpha * 0.55).toFixed(3)})`;
    ctx.lineWidth = 0.85;
    ctx.stroke();
    ctx.restore();
  }

  function startTransitionToMenu() {
    if (phase === 'transition_to_menu' || phase === 'done') return;
    phase = 'transition_to_menu';
    phaseStart = performance.now();
    overlay.classList.add('is-revealing');
    loaderWrap.classList.add('is-hidden');

    if (!menuRevealed) {
      menuRevealed = true;
      if (typeof onRevealMenu === 'function') onRevealMenu();
      try { backdrop?.pulse?.(0.95); } catch { /* ignore */ }
      try { audio?.playUI?.('milestone', 1); } catch { /* ignore */ }
    }

    transShards = Array.from({ length: 24 }, (_, i) => ({
      tLine: (i + 0.5) / 24 + (Math.random() - 0.5) * 0.03,
      offset: (Math.random() - 0.5) * 52,
      len: 30 + Math.random() * 64,
      wid: 10 + Math.random() * 19,
      rot: (Math.random() - 0.5) * 0.55,
      spin: (Math.random() - 0.5) * 2.5,
      hue: (185 + i * 20) % 360,
    }));
  }

  // Opcional: clic o tecla adelanta limpiamente a la transicion al menu
  const onSkip = (e) => {
    if (e?.type === 'keydown' && e.code !== 'Space' && e.code !== 'Enter' && e.code !== 'Escape') return;
    if (phase === 'logo_in' || phase === 'logo_hold') {
      startTransitionToMenu();
    }
  };
  overlay.addEventListener('pointerdown', onSkip);
  window.addEventListener('keydown', onSkip);

  function drawBgGeometry(now, energy) {
    bgCtx.clearRect(0, 0, w, h);
    if (energy <= 0.01) return;

    const cx = w * 0.5;
    const cy = h * 0.49;
    const baseR = Math.min(w, h) * 0.30;
    const t = now * 0.001;

    bgCtx.save();
    bgCtx.globalCompositeOperation = 'screen';

    const aura = bgCtx.createRadialGradient(cx, cy, 8, cx, cy, baseR * 1.45);
    aura.addColorStop(0, `rgba(255, 212, 86, ${(energy * 0.16).toFixed(3)})`);
    aura.addColorStop(0.42, `rgba(116, 232, 255, ${(energy * 0.09).toFixed(3)})`);
    aura.addColorStop(0.74, `rgba(196, 138, 255, ${(energy * 0.05).toFixed(3)})`);
    aura.addColorStop(1, 'rgba(0,0,0,0)');
    bgCtx.fillStyle = aura;
    bgCtx.fillRect(0, 0, w, h);

    for (let k = 0; k < 2; k++) {
      const sides = k === 0 ? 4 : 6;
      const rad = baseR * (k === 0 ? 1.04 : 0.84) * (0.92 + energy * 0.08);
      const rot = t * (k === 0 ? 0.14 : -0.18) + k * 0.5;
      bgCtx.save();
      bgCtx.translate(cx, cy);
      bgCtx.rotate(rot);
      bgCtx.beginPath();
      for (let i = 0; i <= sides; i++) {
        const a = (i * Math.PI * 2) / sides;
        const px = Math.cos(a) * rad;
        const py = Math.sin(a) * rad;
        if (i === 0) bgCtx.moveTo(px, py);
        else bgCtx.lineTo(px, py);
      }
      bgCtx.closePath();
      bgCtx.strokeStyle = k === 0
        ? `rgba(176, 236, 255, ${(energy * 0.18).toFixed(3)})`
        : `rgba(255, 218, 120, ${(energy * 0.16).toFixed(3)})`;
      bgCtx.lineWidth = 1.1;
      bgCtx.stroke();
      bgCtx.restore();
    }

    for (const m of motes) {
      m.ang += m.angSpd * 0.016;
      const targetDist = m.baseDist * (0.58 + (1 - energy) * 0.45);
      m.dist += (targetDist - m.dist) * 0.03;
      const mx = cx + Math.cos(m.ang) * m.dist;
      const my = cy + Math.sin(m.ang) * m.dist * 0.72;
      const tw = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * 2.8 + m.phase));
      bgCtx.fillStyle = `hsla(${m.hue}, 96%, 80%, ${(tw * energy * 0.48).toFixed(3)})`;
      bgCtx.beginPath();
      bgCtx.arc(mx, my, m.r, 0, Math.PI * 2);
      bgCtx.fill();
    }

    bgCtx.restore();
  }

  function drawDiagonalPrismFront(u, raw) {
    let x1, y1, x2, y2;
    if (u <= 1) {
      x1 = u * w; y1 = 0;
      x2 = 0;     y2 = u * h;
    } else {
      const v = u - 1;
      x1 = w;     y1 = v * h;
      x2 = v * w; y2 = h;
    }
    const dx = x2 - x1, dy = y2 - y1;
    if (Math.hypot(dx, dy) < 6) return;

    const nx = h / Math.hypot(w, h);
    const ny = w / Math.hypot(w, h);
    const lineAngle = Math.atan2(dy, dx);
    const envelope = Math.sin(raw * Math.PI);
    const alpha = Math.min(1, 0.26 + envelope * 0.94);

    fgCtx.save();
    fgCtx.globalCompositeOperation = 'screen';

    const drawStrip = (shift, lw, col, blur = 0) => {
      fgCtx.save();
      fgCtx.strokeStyle = col;
      fgCtx.lineWidth = lw;
      fgCtx.lineCap = 'round';
      if (blur > 0) { fgCtx.shadowColor = col; fgCtx.shadowBlur = blur; }
      fgCtx.beginPath();
      fgCtx.moveTo(x1 + nx * shift, y1 + ny * shift);
      fgCtx.lineTo(x2 + nx * shift, y2 + ny * shift);
      fgCtx.stroke();
      fgCtx.restore();
    };

    drawStrip(0,   68, `rgba(128, 234, 255, ${(alpha * 0.20).toFixed(3)})`, 30);
    drawStrip(-26, 17, `rgba(98, 230, 255, ${(alpha * 0.60).toFixed(3)})`, 14);
    drawStrip(-11, 11, `rgba(182, 138, 255, ${(alpha * 0.60).toFixed(3)})`, 12);
    drawStrip(11,  11, `rgba(255, 128, 206, ${(alpha * 0.58).toFixed(3)})`, 12);
    drawStrip(24,  13, `rgba(255, 214, 106, ${(alpha * 0.52).toFixed(3)})`, 14);
    drawStrip(0,   5.2, `rgba(255, 255, 255, ${(alpha * 0.98).toFixed(3)})`, 18);

    for (const s of transShards) {
      const px = x1 + dx * s.tLine + nx * (s.offset * (0.4 + envelope * 0.85));
      const py = y1 + dy * s.tLine + ny * (s.offset * (0.4 + envelope * 0.85));
      drawDiamondShard(fgCtx, px, py, s.len * (0.7 + envelope * 0.55), s.wid * (0.7 + envelope * 0.42), lineAngle + s.rot + raw * s.spin, s.hue, alpha);
    }
    fgCtx.restore();
  }

  function tick(now) {
    if (finished) return;
    const elapsed = (now - phaseStart) * 0.001;

    fgCtx.clearRect(0, 0, w, h);

    if (phase === 'loading') {
      drawBgGeometry(now, 0.22);
    } else if (phase === 'logo_in') {
      const dur = 1.55;
      const t = Math.min(1, elapsed / dur);
      const e = easeOutQuint(t);

      const op = 0.05 + e * 0.95;
      const sc = 0.88 + e * 0.12;
      const blur = Math.max(0, (1 - e) * 12);
      const chromaShift = (1 - e) * 20;
      const chromaOp = Math.sin(t * Math.PI) * 0.65 * (1 - t * 0.45);

      logoStage.style.opacity = op.toFixed(3);
      logoStage.style.transform = `scale(${sc.toFixed(4)})`;
      logoStage.style.filter = blur > 0.15 ? `blur(${blur.toFixed(2)}px)` : 'none';

      chromaC.style.opacity = chromaOp.toFixed(3);
      chromaC.style.transform = `translate(${(-chromaShift).toFixed(2)}px, ${(-chromaShift * 0.35).toFixed(2)}px)`;
      chromaM.style.opacity = chromaOp.toFixed(3);
      chromaM.style.transform = `translate(${chromaShift.toFixed(2)}px, ${(chromaShift * 0.35).toFixed(2)}px)`;

      drawBgGeometry(now, 0.25 + e * 0.75);

      if (t > 0.35 && t < 0.92) {
        const fp = (t - 0.35) / 0.57;
        const fa = Math.sin(fp * Math.PI) * 0.42;
        fgCtx.save();
        fgCtx.globalCompositeOperation = 'screen';
        const gw = w * (0.25 + fp * 0.45);
        const g = fgCtx.createLinearGradient(w * 0.5 - gw * 0.5, h * 0.46, w * 0.5 + gw * 0.5, h * 0.46);
        g.addColorStop(0, 'rgba(120,234,255,0)');
        g.addColorStop(0.35, `rgba(120,234,255,${(fa * 0.55).toFixed(3)})`);
        g.addColorStop(0.5, `rgba(255,244,210,${fa.toFixed(3)})`);
        g.addColorStop(0.65, `rgba(255,190,110,${(fa * 0.55).toFixed(3)})`);
        g.addColorStop(1, 'rgba(230,150,255,0)');
        fgCtx.fillStyle = g;
        fgCtx.fillRect(w * 0.5 - gw * 0.5, h * 0.46 - 2, gw, 4);
        fgCtx.restore();
      }

      if (t >= 0.58) logoStage.classList.add('is-caption-on');
      if (t >= 1) {
        phase = 'logo_hold';
        phaseStart = now;
        logoStage.style.filter = 'none';
        chromaC.style.opacity = '0';
        chromaM.style.opacity = '0';
        logoStage.classList.add('is-sheen');
      }
    } else if (phase === 'logo_hold') {
      const dur = 1.15;
      const breathe = 1 + Math.sin(elapsed * 3.4) * 0.011;
      logoStage.style.opacity = '1';
      logoStage.style.transform = `scale(${breathe.toFixed(4)})`;

      drawBgGeometry(now, 1.0);

      const rect = logoImgEl.getBoundingClientRect();
      const lcx = rect.left + rect.width * 0.5;
      const lcy = rect.top + rect.height * 0.5;
      for (const gl of glints) {
        if (elapsed >= gl.start && elapsed <= gl.start + gl.dur) {
          const gp = (elapsed - gl.start) / gl.dur;
          const ga = Math.sin(gp * Math.PI);
          drawStarGlint(fgCtx, lcx + gl.rx * rect.width, lcy + gl.ry * rect.height, gl.size * (0.65 + ga * 0.55), gl.hue, ga);
        }
      }

      if (elapsed >= dur) {
        startTransitionToMenu();
      }
    } else if (phase === 'transition_to_menu') {
      // El propio frente diagonal de cristales barre limpiamente el velo + logo y abre el Menu Principal
      const dur = 0.88;
      const raw = Math.min(1, elapsed / dur);
      const eased = easeInOutCubic(raw);
      const u = eased * 2;

      drawBgGeometry(now, Math.max(0, 1 - raw * 1.1));
      veilEl.style.clipPath = buildDiagonalOpenClip(u);
      drawDiagonalPrismFront(u, raw);

      if (raw >= 1) {
        cleanup();
        return;
      }
    }

    rafId = requestAnimationFrame(tick);
  }

  function cleanup() {
    finished = true;
    phase = 'done';
    if (rafId) cancelAnimationFrame(rafId);
    window.removeEventListener('resize', resize);
    window.removeEventListener('keydown', onSkip);
    overlay.removeEventListener('pointerdown', onSkip);
    overlay.remove();
  }

  rafId = requestAnimationFrame(tick);

  preloadGameAssets((pct, label) => {
    if (loaderFill) loaderFill.style.width = `${pct}%`;
    if (loaderLabel) loaderLabel.textContent = label;
  }).then(() => {
    if (phase === 'loading') {
      phase = 'logo_in';
      phaseStart = performance.now();
    }
  });
}
```

### `src/scenes/menuScene.js` (186 líneas | 9.6 KB)

```javascript
import { store, $, addLog } from '../state/gameStore.js';
import {
  TAPE_MODES, createInitialRun, isTapeUnlocked, isTapeCompleted,
  grantStarterCard, rollShop, saveRun, loadRun,
} from '../engine/shop.js';
import { formatCompactNum } from '../engine/combat.js';
import { getTapeStat, TAPE_ACHIEVEMENTS, getCollectionSummary, isSetUnlocked } from '../state/profileStore.js';
import { SET_META, ALL_PLAYABLE_SETS } from '../data/cards.js';
import { getSetEmblemSvg, renderCassetteHeroSvg, UI_ICONS } from '../ui/cardIcons.js';

export function renderMenu() {
  const saved = loadRun();
  const contWrap = $('menu-continue-wrap');
  const btnCont = $('menu-btn-continue');
  const metaEl = $('menu-save-meta');

  if (saved) {
    if (contWrap) contWrap.classList.remove('hidden');
    if (btnCont) btnCont.classList.remove('hidden');
    if (metaEl) {
      metaEl.classList.remove('hidden');
      const roundStr = saved.endlessMode ? `PISTA ${saved.round} ∞` : `PISTA ${saved.round}/${saved.maxRounds}`;
      metaEl.textContent = `${roundStr} // ${saved.lives} VIDAS // ${saved.enabledSets.map((s) => SET_META[s]?.code || s).join('+')}`;
    }
  } else {
    if (contWrap) contWrap.classList.add('hidden');
    if (btnCont) btnCont.classList.add('hidden');
    if (metaEl) metaEl.classList.add('hidden');
  }

  const albumBtnLabel = $('menu-album-label');
  if (albumBtnLabel) {
    const sum = getCollectionSummary();
    albumBtnLabel.textContent = `ALBUM (${sum.pct}%)`;
  }
}

function toggleNormalSet(setKey, maxSets = 2) {
  if (!isSetUnlocked(setKey, store.settings)) return;
  store.audio.playUI('snap');
  if (store.selectedNormalSets.includes(setKey)) {
    if (store.selectedNormalSets.length <= 1) return;
    store.selectedNormalSets = store.selectedNormalSets.filter((s) => s !== setKey);
  } else {
    store.selectedNormalSets = store.selectedNormalSets.length >= maxSets
      ? [...store.selectedNormalSets.slice(1), setKey]
      : [...store.selectedNormalSets, setKey];
  }
  renderTapeSelector();
}

export function renderTapeSelector() {
  const mode = TAPE_MODES[store.tapeCursor];
  const unlocked = isTapeUnlocked(mode, store.settings);
  const completed = isTapeCompleted(mode.id);
  const stat = getTapeStat(mode.id);
  const stage = $('tape-stage');

  // Asegurar que los sets seleccionados esten desbloqueados y dentro del limite de esta Cinta
  const unlockedSets = ALL_PLAYABLE_SETS.filter((k) => isSetUnlocked(k, store.settings));
  store.selectedNormalSets = store.selectedNormalSets.filter((s) => unlockedSets.includes(s)).slice(0, mode.maxSets || 2);
  if (store.selectedNormalSets.length === 0) store.selectedNormalSets = unlockedSets.slice(0, Math.min(2, mode.maxSets || 2));

  if (store.currentScene === 'tapes') {
    const tSet = store.selectedNormalSets[0] || mode.defaultSets[0] || 'general';
    store.audio.setSceneContext('tapes', tSet);
    store.backdrop?.setTheme(tSet);
  }

  stage.classList.toggle('is-completed', completed);

  const reqTape = mode.requires ? TAPE_MODES.find((m) => m.id === mode.requires) : null;
  const chips = ALL_PLAYABLE_SETS.map((key) => {
    const setOpen = isSetUnlocked(key, store.settings);
    const active = store.selectedNormalSets.includes(key);
    return `<button class="set-chip ${active ? 'enabled' : ''}" data-set="${key}" ${(!unlocked || !setOpen) ? 'disabled' : ''} title="${setOpen ? `Incluir ${SET_META[key].label}` : 'Bloqueado: vence un Jefe usando tu ultimo set desbloqueado'}">${getSetEmblemSvg(key)}<span>${SET_META[key].label}</span>${setOpen ? '' : UI_ICONS.lockXs}</button>`;
  }).join('');

  const setBoxHtml = `
    <span class="set-picker-title">ELIGE HASTA ${mode.maxSets} SETS (${store.selectedNormalSets.length}/${mode.maxSets}) · MEZCLA LIBRE DE SETS</span>
    <div class="set-toggle-grid">${chips}</div>
  `;

  const maxTrackStr = stat.maxRoundReached > 0
    ? (stat.maxRoundReached > mode.maxRounds ? `Pista ${stat.maxRoundReached} ∞` : `Pista ${stat.maxRoundReached} / ${mode.maxRounds}`)
    : 'Sin intentar';
  const bestLumensStr = stat.bestLumens > 0 ? `${formatCompactNum(stat.bestLumens)} LM` : '—';
  const achBadgesHtml = TAPE_ACHIEVEMENTS.map((a) => {
    const earned = (stat.achievements || []).includes(a.id);
    return `<span class="tape-ach-pill ${earned ? 'earned' : ''}" title="${a.desc}"><span class="ach-dot">${earned ? UI_ICONS.star4 : UI_ICONS.ringEmpty}</span><span>${a.label}</span></span>`;
  }).join('');

  stage.innerHTML = `
    <div class="cassette-art prism-border ${unlocked ? '' : 'locked'} ${completed ? 'completed' : ''}">
      ${renderCassetteHeroSvg(mode, { completed })}
      <div class="tag ${completed ? 'tag-mastered' : ''}">${unlocked ? (completed ? `${UI_ICONS.star4} ${mode.code} // MASTERED` : mode.code) : `${UI_ICONS.lockXs} BLOQUEADA`}</div>
      <div class="tape-mini-clears">${stat.clears > 0 ? `${stat.clears} ${stat.clears === 1 ? 'Victoria' : 'Victorias'}` : (unlocked ? 'Sin completar' : `REQ: ${reqTape?.code || 'TAPE-01'}`)}</div>
    </div>
    <div class="tape-info">
      <div class="tape-rules-row">
        <span class="tag">${mode.code}</span>
        <span class="tag tag-intro">${mode.ruleBadge || `${mode.maxRounds} PISTAS`}</span>
        <span class="tag">${mode.lives} VIDAS</span>
        ${completed ? `<span class="tag tag-mastered">${UI_ICONS.star4} COMPLETADA</span>` : ''}
        ${!unlocked && reqTape ? `<span class="tag tag-outro">${UI_ICONS.lockXs} REQ: COMPLETAR ${reqTape.code}</span>` : ''}
      </div>
      <h3 class="tape-mode-name">${mode.name}</h3>
      <p class="tape-mode-desc">${mode.desc}</p>
      <div class="tape-records-panel">
        <div class="tape-record-metric">
          <span class="metric-label">RECORD LUMENS</span>
          <strong class="tape-record-val">${bestLumensStr}</strong>
        </div>
        <div class="tape-record-metric">
          <span class="metric-label">PISTA MAS ALTA</span>
          <strong class="tape-record-val">${maxTrackStr}</strong>
        </div>
        <div class="tape-ach-row">${achBadgesHtml}</div>
      </div>
      <div class="set-picker-box">${setBoxHtml}</div>
    </div>
  `;

  if (unlocked) {
    stage.querySelectorAll('.set-chip:not(:disabled)').forEach((btn) => {
      btn.onclick = () => toggleNormalSet(btn.dataset.set, mode.maxSets || 2);
    });
  }

  const dotsEl = $('tapes-dots');
  dotsEl.innerHTML = TAPE_MODES.map((m, idx) => {
    const done = isTapeCompleted(m.id);
    return `<span class="tape-dot ${idx === store.tapeCursor ? 'active' : ''} ${done ? 'completed' : ''}" data-idx="${idx}" title="${m.code} ${m.name}${done ? ' (Completada)' : ''}"></span>`;
  }).join('');
  dotsEl.querySelectorAll('.tape-dot').forEach((d) => { d.onclick = () => { store.audio.playUI('snap'); store.tapeCursor = Number(d.dataset.idx); renderTapeSelector(); }; });

  const startBtn = $('tapes-btn-start');
  const minSets = Math.min(mode.minSets || 1, unlockedSets.length);
  startBtn.disabled = !unlocked || store.selectedNormalSets.length < minSets;
  startBtn.innerHTML = unlocked ? `${UI_ICONS.play}<span>INSERTAR ${mode.code} // INICIAR</span>` : `${UI_ICONS.lock}<span>CINTA BLOQUEADA</span>`;
}

export function initMenuBindings() {
  $('menu-btn-continue').onclick = () => { const s = loadRun(); if (!s) return; store.audio.playUI('snap'); store.run = s; store.setScene(['planning', 'results', 'shop'].includes(s.scene) ? s.scene : 'planning'); };
  $('menu-btn-new').onclick = () => { store.audio.playUI('snap'); store.tapeCursor = 0; store.setScene('tapes'); };
  $('menu-btn-catalog').onclick = () => { store.audio.playUI('snap'); store.catalog.open('cards'); };
  if ($('menu-btn-guide')) $('menu-btn-guide').onclick = () => { store.audio.playUI('snap'); store.openPauseModal('guide', true); };
  $('menu-btn-settings').onclick = () => { store.audio.playUI('snap'); store.openPauseModal('settings', true); };

  $('tape-prev').onclick = () => { store.audio.playUI('snap'); store.tapeCursor = (store.tapeCursor - 1 + TAPE_MODES.length) % TAPE_MODES.length; renderTapeSelector(); };
  $('tape-next').onclick = () => { store.audio.playUI('snap'); store.tapeCursor = (store.tapeCursor + 1) % TAPE_MODES.length; renderTapeSelector(); };
  $('tapes-btn-back').onclick = () => { store.audio.playUI('snap'); store.setScene('menu'); };

  $('tapes-btn-start').onclick = () => {
    const mode = TAPE_MODES[store.tapeCursor];
    if (!isTapeUnlocked(mode, store.settings)) return;
    store.audio.playUI('merge');
    const sets = [...store.selectedNormalSets];
    const run = createInitialRun({ modeId: mode.id, enabledSets: sets, settings: store.settings });
    store.run = run;

    const starters = { relay: 'lead_in_beam', gain: 'analog_amp', loop: 'static_charge', sync: 'sync_clock', scrap: 'echo_fire', dub: 'raw_master' };
    const secondStarters = { relay: 'crystal_pulse', gain: 'deep_calibration', loop: 'flash_discharge', sync: 'link_relay_a', scrap: 'blank_reel', dub: 'smelt_deck' };

    if (sets.length >= 2) {
      grantStarterCard(run, starters[sets[0]] || 'raw_signal');
      grantStarterCard(run, starters[sets[1]] || 'raw_signal');
      grantStarterCard(run, 'cold_open');
    } else {
      grantStarterCard(run, starters[sets[0]] || 'raw_signal');
      grantStarterCard(run, secondStarters[sets[0]] || 'raw_signal');
      grantStarterCard(run, 'cold_open');
    }
    if (mode.runMods?.startPatch) {
      grantStarterCard(run, mode.runMods.startPatch);
    }

    run.deck[0] = run.bench[2]; run.bench[2] = null;
    run.deck[1] = run.bench[0]; run.bench[0] = null;

    rollShop(run, true, store.settings);
    addLog(`${mode.code} (${mode.name}) insertada. Organiza tu cinta y pulsa Iniciar Batalla.`);
    saveRun(run);
    store.setScene('planning');
  };
}
```

### `src/scenes/pauseModal.js` (116 líneas | 7.5 KB)

```javascript
import { store, $, addLog } from '../state/gameStore.js';
import { hasSavedRun, clearSavedRun, saveRun, saveSettings } from '../engine/shop.js';
import { SET_META, SET_GUIDES, ALL_PLAYABLE_SETS } from '../data/cards.js';
import { formatPrismDescription } from '../ui/boardUI.js';
import { hideCardTooltip, clearHoverMergeHighlights } from '../ui/tooltipUI.js';
import { hideTraitPopover } from '../ui/traitSidebar.js';
import { getSetEmblemSvg } from '../ui/cardIcons.js';
import { syncSpeedUI, setSpeed } from './combatScene.js';
import { renderMenu, renderTapeSelector } from './menuScene.js';
import { toggleQuickGlossary } from '../ui/glossaryUI.js';
import { renderPlanning, renderShopScene } from './planningScene.js';

function switchPauseTab(tabName) {
  document.querySelectorAll('.pause-nav button').forEach((b) => b.classList.toggle('btn-active', b.dataset.ptab === tabName));
  document.querySelectorAll('.pause-section').forEach((sec) => sec.classList.toggle('active', sec.id === `ptab-${tabName}`));
  if (tabName === 'guide') renderGuideList();
  if (tabName === 'settings') renderSettingsPanel();
}

function renderGuideList() {
  const list = $('guide-list'), activeSets = store.run ? store.run.enabledSets : store.selectedNormalSets;
  list.innerHTML = ALL_PLAYABLE_SETS.map((key) => {
    const meta = SET_META[key], g = SET_GUIDES[key], isEnabled = activeSets.includes(key);
    return `<div class="guide-card ${isEnabled ? 'active-set' : ''}"><div class="guide-card-head"><div style="display:flex; align-items:center; gap:7px;">${getSetEmblemSvg(key)}<strong>${meta.label}</strong></div><span class="tag">${isEnabled ? 'HABILITADO' : meta.code}</span></div><p>${formatPrismDescription(g.how)}</p><p style="color:var(--text-muted);"><strong>Consejo:</strong> ${g.tip}</p></div>`;
  }).join('');
}

function renderSettingsPanel() {
  const s = store.settings;
  $('set-toggle-shader').textContent = s.shaderEnabled ? 'ACTIVO' : 'DESACTIVADO';
  $('set-toggle-shader').classList.toggle('btn-active', s.shaderEnabled);
  const shaderSub = $('set-shader-backend-sub');
  if (shaderSub && store.backdrop) {
    shaderSub.textContent = s.shaderEnabled
      ? `Motor activo: ${store.backdrop.backendName || 'WebGL2 (GLSL)'} — Desactivalo para maximo ahorro de GPU`
      : 'Desactivado (ahorro de GPU)';
  }
  $('set-toggle-tester').textContent = s.testerMode ? 'ACTIVO' : 'DESACTIVADO';
  $('set-toggle-tester').classList.toggle('btn-active', !!s.testerMode);
  $('set-toggle-sandbox').textContent = s.sandboxEnabled ? 'ACTIVO' : 'DESACTIVADO';
  $('set-toggle-sandbox').classList.toggle('btn-active', s.sandboxEnabled);
  $('set-btn-add-cr').disabled = !(store.run && store.run.status === 'playing' && s.sandboxEnabled);
  $('set-toggle-mute').textContent = s.muted ? 'SILENCIADO' : 'ACTIVO';
  $('set-toggle-mute').classList.toggle('btn-active', !s.muted);
  $('set-music-vol').textContent = `${Math.round(s.musicVol * 100)}%`;
  $('set-sfx-vol').textContent = `${Math.round(s.sfxVol * 100)}%`;
  $('set-btn-clear-save').disabled = !hasSavedRun();
}

export function openPauseModal(initialTab = 'main', fromMenu = false) {
  hideCardTooltip(); hideTraitPopover(); clearHoverMergeHighlights();
  store.isPaused = true;
  $('pause-title').textContent = fromMenu ? 'AJUSTES' : 'PAUSA';
  $('pause-btn-menu').classList.toggle('hidden', fromMenu);
  $('pause-btn-resume').textContent = fromMenu ? 'VOLVER' : 'CONTINUAR';
  syncSpeedUI(); switchPauseTab(initialTab);
  $('pause-modal').classList.add('open');
}

export function closePauseModal() {
  store.isPaused = false;
  $('pause-modal').classList.remove('open');
  if (store.currentScene === 'planning' && store.run) renderPlanning();
  if (store.currentScene === 'shop' && store.run) renderShopScene();
  if (store.currentScene === 'tapes') renderTapeSelector();
}

export function initPauseBindings() {
  ['plan-btn-pause', 'combat-btn-pause', 'shop-btn-pause'].forEach((id) => {
    const btn = $(id);
    if (btn) btn.onclick = () => { store.audio.playUI('snap'); openPauseModal('main', false); };
  });
  $('pause-btn-close').onclick = closePauseModal;
  $('pause-btn-resume').onclick = closePauseModal;
  $('pause-modal').addEventListener('click', (e) => { if (e.target === $('pause-modal')) closePauseModal(); });
  document.querySelectorAll('.pause-nav button').forEach((btn) => { btn.onclick = () => { store.audio.playUI('snap'); switchPauseTab(btn.dataset.ptab); }; });
  $('pause-btn-guide-jump').onclick = () => switchPauseTab('guide');
  $('pause-btn-settings-jump').onclick = () => switchPauseTab('settings');
  $('pause-btn-catalog').onclick = () => store.catalog.open();
  document.querySelectorAll('#pause-speed-selector button').forEach((btn) => { btn.onclick = () => { store.audio.playUI('snap'); setSpeed(Number(btn.dataset.speed)); }; });
  $('pause-btn-menu').onclick = () => {
    store.audio.playUI('snap');
    store.combatToken++; store.isPlayingCombat = false; store.crystal3D.stop(); store.cardFX.stop();
    if (store.run && store.run.status === 'playing') { if (store.currentScene === 'combat') store.run.scene = 'planning'; saveRun(store.run); }
    closePauseModal(); store.setScene('menu');
  };
  $('set-toggle-shader').onclick = () => { store.settings.shaderEnabled = !store.settings.shaderEnabled; saveSettings(store.settings); store.backdrop.setEnabled(store.settings.shaderEnabled); renderSettingsPanel(); };
  $('set-toggle-tester').onclick = () => { store.settings.testerMode = !store.settings.testerMode; saveSettings(store.settings); store.audio.playUI('snap'); renderSettingsPanel(); if (store.currentScene === 'tapes') renderTapeSelector(); };
  $('set-toggle-sandbox').onclick = () => { store.settings.sandboxEnabled = !store.settings.sandboxEnabled; saveSettings(store.settings); renderSettingsPanel(); };
  $('set-btn-add-cr').onclick = () => {
    if (!store.run || !store.settings.sandboxEnabled) return;
    store.run.credits += 25; store.audio.playUI('buy'); addLog('[SANDBOX] +25 CR anadidos desde Ajustes.'); saveRun(store.run);
    if (store.currentScene === 'shop') renderShopScene(); else if (store.currentScene === 'planning') renderPlanning();
  };
  $('set-toggle-mute').onclick = () => { store.settings.muted = !store.settings.muted; saveSettings(store.settings); store.audio.applySettings(store.settings); renderSettingsPanel(); };
  $('set-music-vol').onclick = () => {
    const steps = [0, 0.25, 0.48, 0.72, 0.95], idx = steps.findIndex((v) => v > store.settings.musicVol + 0.02);
    store.settings.musicVol = idx === -1 ? 0 : steps[idx]; store.settings.muted = false;
    saveSettings(store.settings); store.audio.applySettings(store.settings); store.audio.playUI('snap'); renderSettingsPanel();
  };
  $('set-sfx-vol').onclick = () => {
    const steps = [0, 0.35, 0.72, 1.0], idx = steps.findIndex((v) => v > store.settings.sfxVol + 0.02);
    store.settings.sfxVol = idx === -1 ? 0 : steps[idx]; store.settings.muted = false;
    saveSettings(store.settings); store.audio.applySettings(store.settings); store.audio.playUI('snap'); renderSettingsPanel();
  };
  $('set-btn-clear-save').onclick = () => { clearSavedRun(); renderSettingsPanel(); if (store.currentScene === 'menu') renderMenu(); };

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if ($('quick-glossary-popover')?.classList.contains('open')) toggleQuickGlossary(false);
      else if ($('catalog-modal').classList.contains('open')) $('catalog-modal').classList.remove('open');
      else if (store.isPaused) closePauseModal();
      else if (['planning', 'combat', 'shop'].includes(store.currentScene)) openPauseModal('main', false);
    }
  });
}
```

### `src/scenes/planningScene.js` (417 líneas | 20.9 KB)

```javascript
import { store, $, addLog } from '../state/gameStore.js';
import {
  assignRoundEncounter, getRoundQuota, rollShop, buyShopItem, buyHeadItem,
  buyModItem, buyHardwareItem, ejectHardware, saveRun,
} from '../engine/shop.js';
import { buildCardElement, formatPrismDescription, formatRarityTokens } from '../ui/boardUI.js';
import { renderTraitSidebar, hideTraitPopover } from '../ui/traitSidebar.js';
import {
  showCardTooltip, showHeadTooltip, showModTooltip, showHardwareTooltip, hideCardTooltip,
  highlightHoverMergeMatches, highlightHoverHeadMergeMatches, clearHoverMergeHighlights,
} from '../ui/tooltipUI.js';
import { renderCardGrid, renderHeadSockets, renderModBench, bindEjectZone } from '../ui/dragDropUI.js';
import { bindGlossaryBadges } from '../ui/glossaryUI.js';
import { UI_ICONS } from '../ui/cardIcons.js';
import { SET_META, getCardDef } from '../data/cards.js';
import { getCardModDef, renderModIconSvg } from '../data/cardMods.js';
import { getHardwareDef, renderHardwareIconSvg } from '../data/hardware.js';
import { getHeadDef, getHeadDesc, renderHeadIconSvg } from '../data/heads.js';
import { resolveEncounterDef } from '../data/bosses.js';
import { isFeatureUnlocked, getFeatureUnlockInfo } from '../state/profileStore.js';

export function formatRoundPad(r) {
  return String(r || 1).padStart(2, '0');
}

export function formatRoundLabel(run) {
  if (!run) return '1 / 9';
  return run.endlessMode ? `${run.round} ∞` : `${run.round} / ${run.maxRounds}`;
}

export function renderHearts(el, current, max) {
  if (!el) return;
  let html = '';
  for (let i = 0; i < max; i++) html += i < current ? UI_ICONS.heartFull : UI_ICONS.heartEmpty;
  el.innerHTML = html;
}

export function renderHardwareStrip(rowEl, countEl, run, { interactive = true } = {}) {
  if (!rowEl || !run) return;
  const hwOpen = isFeatureUnlocked('hardware', store.settings);
  const owned = run.hardware || [];
  if (!hwOpen && owned.length === 0) {
    if (countEl) countEl.innerHTML = `${UI_ICONS.lockXs} BLOQ`;
    rowEl.style.gridTemplateColumns = '1fr';
    rowEl.innerHTML = `<div class="hw-slot-chip is-locked-feature" title="${getFeatureUnlockInfo('hardware')?.text || 'Completa 2 Cintas'}">${UI_ICONS.lockXs}<span>${getFeatureUnlockInfo('hardware')?.text || 'Completa 2 Cintas'}</span></div>`;
    return;
  }

  const maxSlots = run.maxHardwareSlots || 3;
  if (countEl) countEl.textContent = `${owned.length} / ${maxSlots}`;
  rowEl.style.gridTemplateColumns = `repeat(${Math.min(4, maxSlots)}, minmax(0, 1fr))`;
  rowEl.innerHTML = '';

  for (let i = 0; i < maxSlots; i++) {
    const hwId = owned[i];
    const def = hwId ? getHardwareDef(hwId) : null;
    const chip = document.createElement('div');
    chip.className = `hw-slot-chip ${def ? 'filled' : ''}`;
    if (def) {
      chip.style.setProperty('--hw-c', def.accent);
      chip.innerHTML = `${renderHardwareIconSvg(def.id, 'hw-chip-svg')}<span>${def.shortName || def.name}</span>`;
      chip.addEventListener('mouseenter', () => showHardwareTooltip(chip, def.id, 2, 3));
      chip.addEventListener('mouseleave', hideCardTooltip);
      if (interactive) {
        chip.title = 'Clic para vender Hardware (+40% CR)';
        chip.onclick = () => {
          if (store.isPlayingCombat) return;
          const tl = [];
          if (ejectHardware(run, i, tl)) {
            tl.forEach((m) => addLog(m));
            store.audio.playUI('eject');
            saveRun(run);
            if (store.currentScene === 'shop') renderShopScene();
            else renderPlanning();
          }
        };
      }
    } else {
      chip.innerHTML = `<span class="hw-empty-lbl">HW-0${i + 1}</span>`;
    }
    rowEl.appendChild(chip);
  }
}

export function renderBossBanner(el) {
  const run = store.run;
  if (!el || !run) return;
  const enc = resolveEncounterDef(run.roundEncounter || assignRoundEncounter(run));
  const themeLbl = enc.baseTheme === 'white' ? 'CRISTAL BLANCO' : 'OBSIDIANA';
  const quotaStr = `${getRoundQuota(run).toLocaleString()} LM`;
  const rPad = formatRoundPad(run.round);
  const nextBoss = Math.ceil(run.round / 3) * 3;

  el.className = enc.isBoss ? 'boss-banner is-boss' : 'boss-banner';
  el.innerHTML = `
    <div class="sb-enemy-top">
      <div class="boss-crystal-pill"><svg class="ui-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12,2 21,9 12,22 3,9" fill="currentColor" fill-opacity="0.2"/><line x1="3" y1="9" x2="21" y2="9"/></svg></div>
      <div class="sb-enemy-head-meta">
        <div class="sb-enemy-badge-row"><span class="boss-badge">${enc.isBoss ? `JEFE // PISTA ${rPad}` : `ENEMIGO // PISTA ${rPad}`}</span><span class="tag">${themeLbl}</span></div>
        <span class="boss-name">${enc.name}</span>
      </div>
    </div>
    <div class="boss-rule"><strong>${enc.ruleTitle || 'Anomalia'}:</strong> ${formatPrismDescription(enc.ruleDesc || `Proximo Jefe en Pista ${formatRoundPad(nextBoss)}.`)}</div>
    <div class="sb-enemy-quota-row"><span>${enc.isBoss ? 'OBJETIVO DE JEFE' : `JEFE EN PISTA ${formatRoundPad(nextBoss)}`}</span><strong>${quotaStr}</strong></div>
  `;
}

function getBwDivisor(run) {
  let div = 10;
  for (const hwId of (run.hardware || [])) {
    const hw = getHardwareDef(hwId);
    if (hw && typeof hw.getBandwidthDivisor === 'function') div = Math.min(div, hw.getBandwidthDivisor());
  }
  return div;
}

function renderDeckPermanentStrip(el) {
  const run = store.run;
  if (!el || !run) return;
  const quota = getRoundQuota(run);
  const bwDiv = getBwDivisor(run);
  const bwHits = Math.floor((run.permBandwidth || 0) / bwDiv);
  const deckCount = run.deck.filter(Boolean).length;
  const maxSlots = run.runMods?.maxDeckSlots || 6;

  el.innerHTML = `
    <div class="dt-group">
      <span class="dt-label">BONOS PERMANENTES</span>
      <span class="dt-pill dt-perm-gain" data-glossary="GAIN">GAIN PERM <strong>+${run.permGain || 0}</strong></span>
      <span class="dt-pill dt-perm-bw" data-glossary="BW">BW PERM <strong>${run.permBandwidth || 0}</strong> (+${bwHits} Hits)</span>
      <span class="dt-pill dt-perm-merge" data-glossary="ECHO">FUSIONES <strong>${run.totalMerges || 0}</strong></span>
      ${run.runMods?.combatPasses > 1 ? '<span class="dt-pill" data-glossary="INTRO">DOBLE CARA <strong>A -> B</strong></span>' : ''}
    </div>
    <div class="dt-group">
      <span class="dt-pill">CINTAS EN DECK <strong>${deckCount} / ${maxSlots}</strong></span>
      <span class="dt-pill dt-total-est">OBJETIVO <strong>${quota.toLocaleString()} LM</strong></span>
    </div>
  `;
  bindGlossaryBadges(el);
}

export function renderPlanning() {
  const run = store.run;
  if (!run) return;
  hideCardTooltip();
  clearHoverMergeHighlights();

  const enc = resolveEncounterDef(run.roundEncounter || assignRoundEncounter(run));
  const rPad = formatRoundPad(run.round);

  const headsOpen = isFeatureUnlocked('heads', store.settings) || (run.deckHeads || []).some(Boolean) || (run.headBench || []).some(Boolean);
  const modsOpen = isFeatureUnlocked('mods', store.settings) || (run.modBench || []).some(Boolean);
  const hybridsOpen = isFeatureUnlocked('hybrids', store.settings);

  if ($('tabletop-scene-title')) $('tabletop-scene-title').textContent = 'MESA OPTICA';
  if ($('tabletop-deck-title')) $('tabletop-deck-title').textContent = `CINTA DE REPRODUCCION (${run.runMods?.maxDeckSlots || 6} SLOTS${headsOpen ? ' + CABEZALES' : ''})`;
  if ($('tabletop-idle-badge')) $('tabletop-idle-badge').textContent = enc.isBoss ? `JEFE // PISTA ${rPad}` : `ENEMIGO // PISTA ${rPad}`;
  if ($('tabletop-idle-name')) $('tabletop-idle-name').textContent = enc.name;
  if ($('tabletop-idle-affix')) $('tabletop-idle-affix').innerHTML = `<strong>${enc.ruleTitle || 'Anomalia'}:</strong> ${formatPrismDescription(enc.ruleDesc || '')}`;
  if ($('tabletop-idle-enemy-pill')) $('tabletop-idle-enemy-pill').classList.toggle('is-boss', !!enc.isBoss);

  renderHearts($('plan-hearts'), run.lives, run.maxLives);
  if ($('plan-round')) $('plan-round').textContent = formatRoundLabel(run);
  if ($('plan-quota')) $('plan-quota').textContent = `${getRoundQuota(run).toLocaleString()} LM`;
  if ($('plan-credits')) $('plan-credits').textContent = `${run.credits} CR`;
  if ($('plan-rerolls')) $('plan-rerolls').textContent = `${run.freeRerolls}`;
  if ($('plan-next-shop')) $('plan-next-shop').textContent = `${run.shopEvery - (run.enemiesDefeated % run.shopEvery)} vict.`;
  if ($('plan-sets-label')) $('plan-sets-label').textContent = `SETS: ${run.enabledSets.map((s) => SET_META[s]?.label.toUpperCase() || s).join(' + ')}`;
  if ($('plan-flow-hint')) $('plan-flow-hint').textContent = hybridsOpen ? 'Hover: sinergias, fusiones y recetas hibridas' : 'Hover: sinergias y fusiones MK';

  renderHardwareStrip($('plan-hardware-row'), $('plan-hw-count'), run, { interactive: true });
  renderBossBanner($('plan-boss-banner'));
  renderTraitSidebar($('plan-traits'), run);
  renderDeckPermanentStrip($('plan-deck-telemetry'));
  renderCardGrid($('deck-grid'), 'deck', 6);
  if ($('deck-heads-row')) $('deck-heads-row').classList.toggle('hidden', !headsOpen);
  if (headsOpen) renderHeadSockets($('deck-heads-row'), 'deckHeads', 6, $('deck-grid'));
  renderCardGrid($('bench-grid'), 'bench', 8);
  if (headsOpen) {
    renderHeadSockets($('plan-head-bench'), 'headBench', 6, null);
  } else if ($('plan-head-bench')) {
    $('plan-head-bench').innerHTML = `<span class="feature-locked-pill">${UI_ICONS.lockXs} ${getFeatureUnlockInfo('heads')?.text || 'Derrota al primer Jefe (Pista 3/9)'}</span>`;
  }
  if (modsOpen) {
    renderModBench($('plan-mod-bench'));
  } else if ($('plan-mod-bench')) {
    $('plan-mod-bench').innerHTML = `<span class="feature-locked-pill">${UI_ICONS.lockXs} ${getFeatureUnlockInfo('mods')?.text || 'Completa tu primera Cinta'}</span>`;
  }

  // P1.1: Cristal 3D siempre visible y en estado de reposo durante el planeamiento
  store.crystal3D.spawn(enc);
}

export function renderShopScene() {
  const run = store.run;
  if (!run) return;
  hideCardTooltip();
  clearHoverMergeHighlights();

  const headsOpen = isFeatureUnlocked('heads', store.settings);
  const modsOpen = isFeatureUnlocked('mods', store.settings);
  const hwOpen = isFeatureUnlocked('hardware', store.settings);
  const showHeadsRow = headsOpen || (run.deckHeads || []).some(Boolean) || (run.headBench || []).some(Boolean);
  const showModsRow = modsOpen || (run.modBench || []).some(Boolean);

  renderHearts($('shop-hearts'), run.lives, run.maxLives);
  if ($('shop-credits')) $('shop-credits').textContent = `${run.credits} CR`;
  if ($('shop-free-rerolls')) $('shop-free-rerolls').textContent = `${run.freeRerolls}`;
  if ($('shop-next-round')) $('shop-next-round').textContent = formatRoundLabel(run);
  if ($('shop-quota')) $('shop-quota').textContent = `${getRoundQuota(run).toLocaleString()} LM`;
  if ($('shop-sets-sub')) $('shop-sets-sub').innerHTML = formatRarityTokens(`${(run.vipShop || run.runMods?.alwaysVip) ? 'VIP (3*/4*) // ' : ''}${run.enabledSets.map((s) => SET_META[s]?.label.toUpperCase() || s).join(' + ')} + GEN`);
  if ($('shop-flow-hint')) $('shop-flow-hint').textContent = 'Arrastra cartas, cabezales o grabados para equipar o fusionar';

  renderHardwareStrip($('shop-hardware-row'), $('shop-hw-count'), run, { interactive: true });
  renderBossBanner($('shop-boss-banner'));
  renderTraitSidebar($('shop-traits'), run);
  renderDeckPermanentStrip($('shop-deck-telemetry'));

  const rrBtn = $('shop-btn-reroll');
  rrBtn.disabled = !(run.rerollCost === 0 || run.freeRerolls > 0 || run.credits >= run.rerollCost);
  if (run.rerollCost === 0) {
    rrBtn.innerHTML = `<span class="rr-left">${UI_ICONS.reroll}<span class="rr-text-col"><span class="rr-title">REROLL</span><span class="rr-next-hint">Sig: 2 CR</span></span></span><span class="rr-cost rr-free">GRATIS</span>`;
  } else if (run.freeRerolls > 0) {
    rrBtn.innerHTML = `<span class="rr-left">${UI_ICONS.reroll}<span class="rr-text-col"><span class="rr-title">REROLL</span><span class="rr-next-hint">Pago: ${run.rerollCost} CR</span></span></span><span class="rr-cost rr-free">GRATIS (${run.freeRerolls})</span>`;
  } else {
    rrBtn.innerHTML = `<span class="rr-left">${UI_ICONS.reroll}<span class="rr-text-col"><span class="rr-title">REROLL</span><span class="rr-next-hint">Sig: ${run.rerollCost + 1} CR</span></span></span><span class="rr-cost">${run.rerollCost} CR</span>`;
  }

  const grid = $('shop-grid');
  grid.innerHTML = '';
  run.shop.forEach((offer, idx) => {
    const wrap = document.createElement('div');
    wrap.className = `shop-slot ${offer.sold ? 'sold' : ''}`;
    wrap.dataset.shopIndex = idx;
    if (offer.sold) { wrap.textContent = 'ADQUIRIDA'; }
    else {
      const def = getCardDef(offer.cardId);
      const virtualShopCard = { uid: `shop_offer_${idx}`, cardId: offer.cardId, rarity: def ? def.rarity : 1, rank: 1 };
      const cardEl = buildCardElement(virtualShopCard, { mode: 'shop', showCost: true });
      cardEl.addEventListener('mouseenter', () => {
        showCardTooltip(cardEl, virtualShopCard, idx, 3, null);
        highlightHoverMergeMatches(virtualShopCard, wrap, 'shop', idx);
      });
      cardEl.addEventListener('mouseleave', () => { hideCardTooltip(); clearHoverMergeHighlights(); });
      cardEl.onclick = () => {
        const tl = [], res = buyShopItem(run, idx, tl);
        if (res.ok) { tl.forEach((m) => addLog(m)); store.audio.playUI('buy'); store.backdrop.pulse(0.45); saveRun(run); renderShopScene(); }
        else { addLog(`[TIENDA] ${res.reason}`); }
      };
      wrap.appendChild(cardEl);
    }
    grid.appendChild(wrap);
  });

  const headList = $('head-shop-list');
  headList.innerHTML = '';
  if (!headsOpen) {
    const lockRow = document.createElement('div');
    lockRow.className = 'head-offer-card is-locked-feature';
    lockRow.innerHTML = `
      <div class="locked-emblem-box">${UI_ICONS.lock}</div>
      <div class="head-offer-info">
        <div class="head-offer-top"><span class="head-offer-name">CABEZALES OPTICOS BLOQUEADOS</span></div>
        <div class="head-offer-desc">Desbloqueo: <strong>${getFeatureUnlockInfo('heads')?.text || 'Derrota al primer Jefe (Pista 3/9)'}</strong>.</div>
      </div>
    `;
    headList.appendChild(lockRow);
  } else {
    (run.headShop || []).forEach((offer, idx) => {
      const row = document.createElement('div');
      row.className = `head-offer-card ${offer.sold ? 'sold' : ''}`;
      row.dataset.headShopIndex = idx;
      if (offer.sold) { row.textContent = 'CABEZAL ADQUIRIDO'; }
      else {
        const def = getHeadDef(offer.headId);
        const virtualHead = { uid: `head_shop_offer_${idx}`, headId: offer.headId, rank: 1 };
        row.innerHTML = `<div class="head-disc hd-r${def.rarity}" style="flex-shrink:0; pointer-events:none;">${renderHeadIconSvg(def.id)}</div><div class="head-offer-info"><div class="head-offer-top"><span class="head-offer-name">${def.name}</span><span class="head-offer-cost">${offer.cost} CR</span></div><div class="head-offer-desc">${formatPrismDescription(getHeadDesc(def.id, 1))}</div></div>`;
        row.addEventListener('mouseenter', () => {
          showHeadTooltip(row, virtualHead, 2, 3);
          highlightHoverHeadMergeMatches(virtualHead, row, 'headShop', idx);
        });
        row.addEventListener('mouseleave', () => { hideCardTooltip(); clearHoverMergeHighlights(); });
        row.onclick = () => {
          const tl = [], res = buyHeadItem(run, idx, tl);
          if (res.ok) { tl.forEach((m) => addLog(m)); store.audio.playUI('buy'); store.backdrop.pulse(0.5); saveRun(run); renderShopScene(); }
          else { addLog(`[CABEZALES] ${res.reason}`); }
        };
      }
      headList.appendChild(row);
    });
  }

  // Ofertas de Grabado (Card Mod) + Hardware Global (Reliquia)
  const extras = $('shop-extras-strip');
  if (extras) {
    extras.innerHTML = '';
    const modOffer = run.modShop;
    const modEl = document.createElement('div');
    if (!modsOpen) {
      modEl.className = 'shop-extra-offer is-locked-feature';
      modEl.innerHTML = `
        <div class="shop-extra-icon-box is-locked">${UI_ICONS.lock}</div>
        <div class="shop-extra-info">
          <span class="shop-extra-kicker">GRABADOS BLOQUEADOS</span>
          <span class="shop-extra-desc">Desbloqueo: <strong>${getFeatureUnlockInfo('mods')?.text || 'Completa tu primera Cinta'}</strong>.</span>
        </div>
      `;
    } else if (!modOffer || modOffer.sold) {
      modEl.className = 'shop-extra-offer sold';
      modEl.textContent = 'GRABADO AGOTADO';
    } else {
      modEl.className = 'shop-extra-offer';
      const mDef = getCardModDef(modOffer.modId);
      modEl.style.setProperty('--extra-c', mDef.accent);
      modEl.innerHTML = `
        <div class="shop-extra-icon-box" style="--extra-c:${mDef.accent};">${renderModIconSvg(mDef.id, 'shop-extra-svg')}</div>
        <div class="shop-extra-info">
          <span class="shop-extra-kicker">GRABADO // ${mDef.shortLabel}</span>
          <span class="shop-extra-name">${mDef.name}</span>
          <span class="shop-extra-desc">${formatPrismDescription(mDef.desc)}</span>
        </div>
        <span class="head-offer-cost">${modOffer.cost} CR</span>
      `;
      modEl.addEventListener('mouseenter', () => showModTooltip(modEl, mDef.id, 2, 3));
      modEl.addEventListener('mouseleave', hideCardTooltip);
      modEl.onclick = () => {
        const tl = [], res = buyModItem(run, tl);
        if (res.ok) { tl.forEach((m) => addLog(m)); store.audio.playUI('buy'); store.backdrop.pulse(0.45); saveRun(run); renderShopScene(); }
        else { addLog(`[GRABADO] ${res.reason}`); }
      };
    }
    extras.appendChild(modEl);

    const hwOffer = run.hardwareShop;
    const hwEl = document.createElement('div');
    if (!hwOpen) {
      hwEl.className = 'shop-extra-offer is-locked-feature';
      hwEl.innerHTML = `
        <div class="shop-extra-icon-box is-locked">${UI_ICONS.lock}</div>
        <div class="shop-extra-info">
          <span class="shop-extra-kicker">HARDWARE BLOQUEADO</span>
          <span class="shop-extra-desc">Desbloqueo: <strong>${getFeatureUnlockInfo('hardware')?.text || 'Completa 2 Cintas'}</strong>.</span>
        </div>
      `;
    } else if (!hwOffer || hwOffer.sold) {
      hwEl.className = 'shop-extra-offer sold';
      hwEl.textContent = 'HARDWARE AGOTADO';
    } else {
      hwEl.className = 'shop-extra-offer';
      const hDef = getHardwareDef(hwOffer.hwId);
      hwEl.style.setProperty('--extra-c', hDef.accent);
      hwEl.innerHTML = `
        <div class="shop-extra-icon-box" style="--extra-c:${hDef.accent};">${renderHardwareIconSvg(hDef.id, 'shop-extra-svg')}</div>
        <div class="shop-extra-info">
          <span class="shop-extra-kicker">HARDWARE // ${hDef.code}</span>
          <span class="shop-extra-name">${hDef.name}</span>
          <span class="shop-extra-desc">${formatPrismDescription(hDef.desc)}</span>
        </div>
        <span class="head-offer-cost">${hwOffer.cost} CR</span>
      `;
      hwEl.addEventListener('mouseenter', () => showHardwareTooltip(hwEl, hDef.id, 2, 3));
      hwEl.addEventListener('mouseleave', hideCardTooltip);
      hwEl.onclick = () => {
        const tl = [], res = buyHardwareItem(run, tl);
        if (res.ok) { tl.forEach((m) => addLog(m)); store.audio.playUI('merge'); store.backdrop.pulse(0.55); saveRun(run); renderShopScene(); }
        else { addLog(`[HARDWARE] ${res.reason}`); }
      };
    }
    extras.appendChild(hwEl);
  }

  renderCardGrid($('shop-deck-grid'), 'deck', 6);
  if ($('shop-deck-heads-row')) $('shop-deck-heads-row').classList.toggle('hidden', !showHeadsRow);
  if (showHeadsRow) renderHeadSockets($('shop-deck-heads-row'), 'deckHeads', 6, $('shop-deck-grid'));
  renderCardGrid($('shop-bench-grid'), 'bench', 8);
  if (showHeadsRow) {
    renderHeadSockets($('shop-head-bench'), 'headBench', 6, null);
  } else if ($('shop-head-bench')) {
    $('shop-head-bench').innerHTML = `<span class="feature-locked-pill">${UI_ICONS.lockXs} ${getFeatureUnlockInfo('heads')?.text || 'Derrota al primer Jefe (Pista 3/9)'}</span>`;
  }
  if (showModsRow) {
    renderModBench($('shop-mod-bench'));
  } else if ($('shop-mod-bench')) {
    $('shop-mod-bench').innerHTML = `<span class="feature-locked-pill">${UI_ICONS.lockXs} ${getFeatureUnlockInfo('mods')?.text || 'Completa tu primera Cinta'}</span>`;
  }
}

export function initPlanningAndShopBindings(onStartCombat) {
  bindEjectZone($('eject-zone'));
  bindEjectZone($('shop-eject-zone'));

  const launchCombatFromWorkspace = () => {
    if (!store.run || !store.run.deck.some(Boolean)) {
      addLog('[DECK] Coloca al menos una cinta en el Playback Deck.');
      return;
    }
    store.run.vipShop = Boolean(store.run.runMods?.alwaysVip);
    store.audio.playUI('snap');
    hideCardTooltip();
    hideTraitPopover();
    clearHoverMergeHighlights();
    store.setScene('combat');
    onStartCombat();
  };

  $('plan-btn-fight').onclick = launchCombatFromWorkspace;
  $('shop-btn-leave').onclick = launchCombatFromWorkspace;

  $('shop-btn-reroll').onclick = () => {
    if (store.run && rollShop(store.run, false, store.settings)) {
      store.audio.playUI('reroll');
      store.backdrop.pulse(0.28);
      saveRun(store.run);
      renderShopScene();
    }
  };
}
```

### `src/state/gameStore.js` (46 líneas | 1.3 KB)

```javascript
import { loadSettings } from '../engine/shop.js';
import { collectOwnedSets } from '../ui/traitSidebar.js';

export const $ = (id) => document.getElementById(id);

export const store = {
  settings: { muted: false, musicVol: 0.48, sfxVol: 0.72, testerMode: false, ...loadSettings() },
  run: null,
  currentScene: 'menu',
  isPlayingCombat: false,
  combatToken: 0,
  isPaused: false,
  lastCombatGenre: null,
  activeCombatForecast: Array(6).fill(null),
  tapeCursor: 0,
  selectedNormalSets: ['relay', 'gain'],
  dragPayload: null,
  backdrop: null,
  crystal3D: null,
  cardFX: null,
  audio: null,
  catalog: null,
  setScene: () => {},
  openPauseModal: () => {},
  renderPlanning: () => {},
  renderShopScene: () => {},
};

export function addLog(msg) {
  const p = $('plan-ticker'), s = $('shop-ticker');
  if (p) p.textContent = msg;
  if (s) s.textContent = msg;
}

export function getDominantDeckSet() {
  if (!store.run) return 'general';
  const owned = collectOwnedSets(store.run);
  const deckSet = owned.find((o) => o.deck > 0 && o.set !== 'general');
  if (deckSet) return deckSet.set;
  const anySet = owned.find((o) => o.set !== 'general');
  return anySet ? anySet.set : (store.run.enabledSets?.[0] || 'general');
}

export function getStepDelay() {
  return ({ 1: 1350, 2: 720, 3: 340, 4: 130 })[store.settings.speed] || 1350;
}
```

### `src/state/profileStore.js` (604 líneas | 26.1 KB)

```javascript
import { TAPE_MODES, SET_UNLOCK_CHAIN } from '../data/tapes.js';
import { CARDS, BASE_CARDS, HYBRID_CARDS, SET_META, CARD_UNLOCK_RULES, getCardDef, isHybridCard } from '../data/cards.js';
import { OPTICAL_HEADS } from '../data/heads.js';
import { CARD_MODS, getCardModDef } from '../data/cardMods.js';
import { HARDWARE_DEFS, getHardwareDef } from '../data/hardware.js';

const LEGACY_PROGRESS_KEY = 'prism_tape_progress_v1';
const PROFILE_KEY = 'prism_tape_profile_v2';
const MAX_HISTORY = 25;

// Mapeo de compatibilidad para partidas antiguas (v1 -> P2)
const LEGACY_MODE_MAP = {
  tape_relay: 'tape_standard',
  tape_gain: 'tape_gold',
  tape_loop: 'tape_optical',
  tape_sync: 'tape_dual_side',
  tape_scrap: 'tape_hybrid',
  tape_dub: 'tape_overclock',
  normal_dual: 'tape_prisma',
};

export const TAPE_ACHIEVEMENTS = [
  { id: 'clear', label: 'COMPLETADA', desc: 'Supera la Pista 09 de esta cinta.' },
  { id: 'flawless', label: 'SIN DANO', desc: 'Completa la Pista 09 sin perder ninguna vida.' },
  { id: 'boss_prism', label: 'PRISMA 3/3', desc: 'Alcanza 3/3 hitos contra un Jefe en esta cinta.' },
  { id: 'endless_12', label: 'INFINITO 12+', desc: 'Supera la Pista 12 en Modo Infinito.' },
];

export const GLOBAL_ACHIEVEMENTS = [
  { id: 'first_clear', label: 'PRIMERA MAESTRA', desc: 'Completa tu primera cinta (Pista 09).' },
  { id: 'all_sets_unlocked', label: 'ECOSISTEMA COMPLETO', desc: 'Desbloquea los 6 sets del juego.' },
  { id: 'master_all', label: 'COLECCION CINTAS', desc: 'Completa las 7 cintas del selector.' },
  { id: 'first_hybrid', label: 'ALQUIMIA OPTICA', desc: 'Forja tu primera Carta Hibrida por fusion cruzada.' },
  { id: 'lumens_500k', label: 'SUPERNOVA 500K', desc: 'Emite 500,000+ Lumens en un solo combate.' },
  { id: 'lumens_2m', label: 'HIPERPRISMA 2M', desc: 'Emite 2,000,000+ Lumens en un solo combate.' },
  { id: 'cards_half', label: 'ARCHIVISTA 50%', desc: 'Descubre al menos 24 cartas base distintas.' },
  { id: 'cards_all', label: 'ARCHIVO MAESTRO', desc: 'Descubre las 48 cartas base del juego.' },
  { id: 'head_mk3', label: 'CABEZAL MK.III', desc: 'Fusiona un cabezal optico hasta nivel MK.III.' },
  { id: 'endless_15', label: 'SENAL ETERNA', desc: 'Alcanza la Pista 15 en Modo Infinito.' },
];

export const FEATURE_UNLOCK_RULES = {
  heads: {
    id: 'heads',
    name: 'Cabezales Opticos',
    text: 'Derrota al primer Jefe (Pista 3/9)',
  },
  mods: {
    id: 'mods',
    name: 'Grabados de Carta',
    text: 'Completa tu primera Cinta (Pista 9/9)',
  },
  hardware: {
    id: 'hardware',
    name: 'Hardware (Reliquias)',
    text: 'Completa 2 Cintas',
  },
  hybrids: {
    id: 'hybrids',
    name: 'Fusiones Hibridas',
    text: 'Completa 3 Cintas',
  },
};

export function getFeatureUnlockInfo(featureId) {
  return FEATURE_UNLOCK_RULES[featureId] || null;
}

function createEmptyTapeStat() {
  return {
    completed: false, clears: 0, bestLumens: 0, maxRoundReached: 0,
    bestEndlessRound: 0, flawlessClears: 0, bossPrismClears: 0, achievements: [],
  };
}

function createEmptyProfile() {
  return {
    version: 3,
    completedModes: [],
    unlockedFeatures: [],
    unlockedSets: ['relay', 'gain'],
    unlockedCards: [],
    unlockedMods: [],
    unlockedHardware: [],
    tapeStats: {},
    discoveredCards: {},
    discoveredHeads: {},
    discoveredMods: {},
    discoveredHardware: {},
    globalAchievements: [],
    records: {
      bestSingleCombatLumens: { value: 0, modeId: null, round: 0, date: null },
      bestRunTotalLumens: { value: 0, modeId: null, round: 0, date: null },
      highestRound: { value: 0, modeId: null, date: null },
      totalRuns: 0, totalVictories: 0, totalCombatsWon: 0,
      bossesDefeated: 0, scrapEjected: 0, hybridsCrafted: 0,
      totalModsApplied: 0, totalHardwareInstalled: 0,
      maxActivationsSingleCombat: 0, maxGainSingleCombat: 0,
      maxChargeSingleCombat: 0, maxSyncSingleCombat: 0,
      maxBandwidthRun: 0, maxMergesRun: 0, maxRankReached: 1,
      totalMerges: 0, totalHeadMerges: 0, totalLumensLifetime: 0,
    },
    runHistory: [],
  };
}

function normalizeProfile(raw) {
  const base = createEmptyProfile();
  if (!raw || typeof raw !== 'object') return base;

  const rawModes = Array.isArray(raw.completedModes) ? raw.completedModes : [];
  const mappedModes = [...new Set(rawModes.map((id) => LEGACY_MODE_MAP[id] || id))];

  const unlockedSets = Array.isArray(raw.unlockedSets)
    ? [...new Set(['relay', 'gain', ...raw.unlockedSets])]
    : ['relay', 'gain'];

  // Si ya tenia cintas antiguas completadas, mantener sus sets desbloqueados
  if (rawModes.includes('tape_gain')) unlockedSets.push('loop');
  if (rawModes.includes('tape_loop')) unlockedSets.push('sync');
  if (rawModes.includes('tape_sync')) unlockedSets.push('scrap');
  if (rawModes.includes('tape_scrap')) unlockedSets.push('dub');

  const tapeStats = {};
  if (raw.tapeStats && typeof raw.tapeStats === 'object') {
    for (const [k, v] of Object.entries(raw.tapeStats)) {
      const targetKey = LEGACY_MODE_MAP[k] || k;
      tapeStats[targetKey] = { ...createEmptyTapeStat(), ...(tapeStats[targetKey] || {}), ...(v || {}) };
    }
  }

  const unlockedFeatures = Array.isArray(raw.unlockedFeatures) ? [...new Set(raw.unlockedFeatures)] : [];
  const bossesDef = Number(raw.records?.bossesDefeated || 0);
  if (bossesDef >= 1 || mappedModes.length >= 1) addUnique(unlockedFeatures, 'heads');
  if (mappedModes.length >= 1) addUnique(unlockedFeatures, 'mods');
  if (mappedModes.length >= 2) addUnique(unlockedFeatures, 'hardware');
  if (mappedModes.length >= 3) addUnique(unlockedFeatures, 'hybrids');

  const p = {
    ...base,
    ...raw,
    version: 3,
    completedModes: mappedModes,
    unlockedFeatures,
    unlockedSets: [...new Set(unlockedSets)],
    unlockedCards: Array.isArray(raw.unlockedCards) ? [...new Set(raw.unlockedCards)] : [],
    unlockedMods: Array.isArray(raw.unlockedMods) ? [...new Set(raw.unlockedMods)] : [],
    unlockedHardware: Array.isArray(raw.unlockedHardware) ? [...new Set(raw.unlockedHardware)] : [],
    tapeStats,
    discoveredCards: raw.discoveredCards && typeof raw.discoveredCards === 'object' ? { ...raw.discoveredCards } : {},
    discoveredHeads: raw.discoveredHeads && typeof raw.discoveredHeads === 'object' ? { ...raw.discoveredHeads } : {},
    discoveredMods: raw.discoveredMods && typeof raw.discoveredMods === 'object' ? { ...raw.discoveredMods } : {},
    discoveredHardware: raw.discoveredHardware && typeof raw.discoveredHardware === 'object' ? { ...raw.discoveredHardware } : {},
    globalAchievements: Array.isArray(raw.globalAchievements) ? [...new Set(raw.globalAchievements)] : [],
    records: { ...base.records, ...(raw.records || {}) },
    runHistory: Array.isArray(raw.runHistory) ? raw.runHistory.slice(0, MAX_HISTORY) : [],
  };

  for (const modeId of p.completedModes) {
    if (!p.tapeStats[modeId]) p.tapeStats[modeId] = createEmptyTapeStat();
    p.tapeStats[modeId].completed = true;
    if (p.tapeStats[modeId].maxRoundReached < 9) p.tapeStats[modeId].maxRoundReached = 9;
    if (!p.tapeStats[modeId].achievements.includes('clear')) p.tapeStats[modeId].achievements.push('clear');
  }
  return p;
}

export function loadProfile() {
  try {
    const rawProfile = localStorage.getItem(PROFILE_KEY);
    if (rawProfile) return normalizeProfile(JSON.parse(rawProfile));
    const legacyRaw = localStorage.getItem(LEGACY_PROGRESS_KEY);
    const legacy = legacyRaw ? JSON.parse(legacyRaw) : {};
    const migrated = normalizeProfile({
      completedModes: Array.isArray(legacy.completedModes) ? legacy.completedModes : [],
    });
    saveProfile(migrated);
    return migrated;
  } catch {
    return createEmptyProfile();
  }
}

export function saveProfile(profile) {
  try {
    const norm = normalizeProfile(profile);
    localStorage.setItem(PROFILE_KEY, JSON.stringify(norm));
    localStorage.setItem(LEGACY_PROGRESS_KEY, JSON.stringify({ completedModes: norm.completedModes }));
  } catch { /* ignore quota */ }
}

function ensureTapeStat(profile, modeId) {
  if (!profile.tapeStats[modeId]) profile.tapeStats[modeId] = createEmptyTapeStat();
  const st = profile.tapeStats[modeId];
  if (!Array.isArray(st.achievements)) st.achievements = [];
  return st;
}

function addUnique(arr, id) {
  if (!arr.includes(id)) { arr.push(id); return true; }
  return false;
}

export function isFeatureUnlocked(featureId, settings = {}) {
  if (settings?.testerMode) return true;
  if (!FEATURE_UNLOCK_RULES[featureId]) return true;
  const p = loadProfile();
  if (p.unlockedFeatures.includes(featureId)) return true;
  if (featureId === 'heads') return (p.records?.bossesDefeated || 0) >= 1 || p.completedModes.length >= 1;
  if (featureId === 'mods') return p.completedModes.length >= 1;
  if (featureId === 'hardware') return p.completedModes.length >= 2;
  if (featureId === 'hybrids') return p.completedModes.length >= 3;
  return false;
}

export function isSetUnlocked(setKey, settings = {}) {
  if (settings?.testerMode) return true;
  if (setKey === 'general' || setKey === 'relay' || setKey === 'gain') return true;
  return loadProfile().unlockedSets.includes(setKey);
}

export function isCardUnlocked(cardId, settings = {}) {
  if (settings?.testerMode || settings?.sandboxEnabled) return true;
  if (!CARD_UNLOCK_RULES[cardId]) return true;
  return loadProfile().unlockedCards.includes(cardId);
}

export function isModUnlocked(modId, settings = {}) {
  if (settings?.testerMode) return true;
  if (!isFeatureUnlocked('mods', settings)) return false;
  const def = getCardModDef(modId);
  if (!def?.unlockCondition) return true;
  return loadProfile().unlockedMods.includes(modId);
}

export function isHardwareUnlocked(hwId, settings = {}) {
  if (settings?.testerMode) return true;
  if (!isFeatureUnlocked('hardware', settings)) return false;
  const def = getHardwareDef(hwId);
  if (!def?.unlockCondition) return true;
  return loadProfile().unlockedHardware.includes(hwId);
}

function evaluateMilestonesAndUnlocks(profile, run = null) {
  const newUnlocks = [];
  const rec = profile.records;

  const tryUnlockFeature = (featureId, cond) => {
    if (!cond || profile.unlockedFeatures.includes(featureId)) return;
    profile.unlockedFeatures.push(featureId);
    const info = FEATURE_UNLOCK_RULES[featureId];
    newUnlocks.push({ kind: 'feature', id: featureId, name: info?.name || featureId, reason: info?.text || '' });
  };

  // Desbloqueo progresivo de sistemas del juego
  tryUnlockFeature('heads', (rec.bossesDefeated || 0) >= 1 || profile.completedModes.length >= 1);
  tryUnlockFeature('mods', profile.completedModes.length >= 1);
  tryUnlockFeature('hardware', profile.completedModes.length >= 2);
  tryUnlockFeature('hybrids', profile.completedModes.length >= 3);

  const tryUnlockCard = (cardId, cond) => {
    if (!cond || profile.unlockedCards.includes(cardId)) return;
    profile.unlockedCards.push(cardId);
    const def = getCardDef(cardId);
    newUnlocks.push({ kind: 'card', id: cardId, name: def?.name || cardId, reason: CARD_UNLOCK_RULES[cardId]?.text || '' });
  };
  const tryUnlockMod = (modId, cond) => {
    if (!cond || profile.unlockedMods.includes(modId)) return;
    profile.unlockedMods.push(modId);
    const def = getCardModDef(modId);
    newUnlocks.push({ kind: 'mod', id: modId, name: def?.name || modId, reason: def?.unlockCondition?.text || '' });
  };
  const tryUnlockHw = (hwId, cond) => {
    if (!cond || profile.unlockedHardware.includes(hwId)) return;
    profile.unlockedHardware.push(hwId);
    const def = getHardwareDef(hwId);
    newUnlocks.push({ kind: 'hardware', id: hwId, name: def?.name || hwId, reason: def?.unlockCondition?.text || '' });
  };

  // Desbloqueo gradual de cartas avanzadas
  tryUnlockCard('overclock_relay', (rec.totalCombatsWon || 0) >= 3);
  tryUnlockCard('optical_cascade', (rec.bestSingleCombatLumens?.value || 0) >= 5000);
  tryUnlockCard('prism_finale', (rec.bossesDefeated || 0) >= 2);
  tryUnlockCard('strobe_splitter', (rec.maxGainSingleCombat || 0) >= 65);
  tryUnlockCard('auto_rewind', (rec.maxActivationsSingleCombat || 0) >= 8);
  tryUnlockCard('supernova_head', (rec.maxChargeSingleCombat || 0) >= 22);
  tryUnlockCard('master_out', (rec.maxSyncSingleCombat || 0) >= 10);
  tryUnlockCard('bitrate_converter', (rec.scrapEjected || 0) >= 3);
  tryUnlockCard('infinite_tape', (rec.maxBandwidthRun || 0) >= 25);
  tryUnlockCard('chromatic_burn', (rec.maxMergesRun || 0) >= 6);
  tryUnlockCard('gold_master_patch', (rec.maxRankReached || 1) >= 3);
  tryUnlockCard('mirror_dub', profile.completedModes.length >= 1);

  // Desbloqueo gradual de mods & hardware
  tryUnlockMod('charge_coat', (rec.maxChargeSingleCombat || 0) >= 25);
  tryUnlockMod('twin_pulse', (rec.bossesDefeated || 0) >= 2);
  tryUnlockMod('overclock_etch', (rec.bestSingleCombatLumens?.value || 0) >= 15000);
  tryUnlockHw('hw_hybrid_catalyst', (rec.hybridsCrafted || 0) >= 1);
  tryUnlockHw('hw_ring_loop', profile.completedModes.length >= 1);

  // Desbloqueo gradual de sets al vencer jefes o completar cintas jugando con el ultimo set desbloqueado
  if (run) {
    const setsUsed = run.enabledSets || [];
    const curUnlocked = profile.unlockedSets;
    const latestSet = [...SET_UNLOCK_CHAIN].reverse().find((s) => curUnlocked.includes(s));
    const nextLockedSet = SET_UNLOCK_CHAIN.find((s) => !curUnlocked.includes(s));
    if (nextLockedSet) {
      const usedLatest = latestSet && setsUsed.includes(latestSet);
      const bossMilestone = (run.round >= 3 && run.lastCombat?.passed) || run.status === 'victory_choice' || run.status === 'victory';
      if ((usedLatest && bossMilestone) || (profile.completedModes.length >= curUnlocked.length - 1)) {
        if (addUnique(profile.unlockedSets, nextLockedSet)) {
          newUnlocks.push({ kind: 'set', id: nextLockedSet, name: `SET ${nextLockedSet.toUpperCase()}`, reason: 'Nuevo arquetipo disponible en el Selector de Cintas' });
        }
      }
    }
  }

  // Logros globales
  const ga = profile.globalAchievements;
  if (profile.completedModes.length >= 1) addUnique(ga, 'first_clear');
  if (SET_UNLOCK_CHAIN.every((s) => profile.unlockedSets.includes(s))) addUnique(ga, 'all_sets_unlocked');
  if (TAPE_MODES.every((m) => profile.completedModes.includes(m.id))) addUnique(ga, 'master_all');
  if ((rec.hybridsCrafted || 0) >= 1) addUnique(ga, 'first_hybrid');
  if ((rec.bestSingleCombatLumens?.value || 0) >= 500000) addUnique(ga, 'lumens_500k');
  if ((rec.bestSingleCombatLumens?.value || 0) >= 2000000) addUnique(ga, 'lumens_2m');

  const baseDiscCount = Object.keys(profile.discoveredCards).filter((id) => BASE_CARDS.some((c) => c.id === id)).length;
  if (baseDiscCount >= 24) addUnique(ga, 'cards_half');
  if (baseDiscCount >= BASE_CARDS.length) addUnique(ga, 'cards_all');
  if (Object.values(profile.discoveredHeads).some((h) => (h?.maxRank || 1) >= 3)) addUnique(ga, 'head_mk3');
  if ((rec.highestRound?.value || 0) >= 15) addUnique(ga, 'endless_15');

  return newUnlocks;
}

export function getTapeStat(modeId) {
  const profile = loadProfile();
  return { ...createEmptyTapeStat(), ...(profile.tapeStats[modeId] || {}) };
}

export function discoverCard(cardId, rank = 1, damage = 0) {
  if (!cardId) return [];
  const profile = loadProfile();
  const cur = profile.discoveredCards[cardId] || { count: 0, maxRank: 1, bestDamage: 0, firstSeenAt: Date.now() };
  cur.count = (cur.count || 0) + 1;
  cur.maxRank = Math.max(cur.maxRank || 1, rank || 1);
  cur.bestDamage = Math.max(cur.bestDamage || 0, Math.round(damage || 0));
  profile.discoveredCards[cardId] = cur;
  profile.records.maxRankReached = Math.max(profile.records.maxRankReached || 1, rank || 1);
  const unlocks = evaluateMilestonesAndUnlocks(profile);
  saveProfile(profile);
  return unlocks;
}

export function discoverHead(headId, rank = 1) {
  if (!headId) return;
  const profile = loadProfile();
  const cur = profile.discoveredHeads[headId] || { count: 0, maxRank: 1, firstSeenAt: Date.now() };
  cur.count = (cur.count || 0) + 1;
  cur.maxRank = Math.max(cur.maxRank || 1, rank || 1);
  profile.discoveredHeads[headId] = cur;
  evaluateMilestonesAndUnlocks(profile);
  saveProfile(profile);
}

export function discoverMod(modId) {
  if (!modId) return;
  const profile = loadProfile();
  profile.discoveredMods[modId] = (profile.discoveredMods[modId] || 0) + 1;
  saveProfile(profile);
}

export function discoverHardware(hwId) {
  if (!hwId) return;
  const profile = loadProfile();
  profile.discoveredHardware[hwId] = (profile.discoveredHardware[hwId] || 0) + 1;
  saveProfile(profile);
}

export function recordModAppliedInProfile(modId) {
  const profile = loadProfile();
  profile.records.totalModsApplied = (profile.records.totalModsApplied || 0) + 1;
  if (modId) profile.discoveredMods[modId] = (profile.discoveredMods[modId] || 0) + 1;
  saveProfile(profile);
}

export function recordHardwareInstalledInProfile(hwId) {
  const profile = loadProfile();
  profile.records.totalHardwareInstalled = (profile.records.totalHardwareInstalled || 0) + 1;
  if (hwId) profile.discoveredHardware[hwId] = (profile.discoveredHardware[hwId] || 0) + 1;
  saveProfile(profile);
}

export function getSetUnlockProgress(settings = {}) {
  const profile = loadProfile();
  const keys = [...SET_UNLOCK_CHAIN, 'general'];
  const rows = keys.map((key) => {
    const setCards = BASE_CARDS.filter((c) => c.set === key);
    const setOpen = isSetUnlocked(key, settings);
    const unlockedCount = setOpen ? setCards.filter((c) => isCardUnlocked(c.id, settings)).length : 0;
    const discoveredCount = setCards.filter((c) => Boolean(profile.discoveredCards[c.id])).length;
    const total = setCards.length;
    return {
      key,
      label: SET_META[key]?.label || key.toUpperCase(),
      code: SET_META[key]?.code || key.toUpperCase(),
      isHybridGroup: false,
      setUnlocked: setOpen,
      total,
      unlocked: unlockedCount,
      discovered: discoveredCount,
      pctUnlocked: Math.round((unlockedCount / Math.max(1, total)) * 100),
      pctDiscovered: Math.round((discoveredCount / Math.max(1, total)) * 100),
    };
  });

  const hybridsOpen = isFeatureUnlocked('hybrids', settings);
  const hybDiscovered = HYBRID_CARDS.filter((c) => Boolean(profile.discoveredCards[c.id])).length;
  rows.push({
    key: 'hybrid',
    label: 'Hibridas',
    code: 'HYB',
    isHybridGroup: true,
    setUnlocked: hybridsOpen,
    total: HYBRID_CARDS.length,
    unlocked: hybridsOpen ? HYBRID_CARDS.length : 0,
    discovered: hybDiscovered,
    pctUnlocked: hybridsOpen ? 100 : 0,
    pctDiscovered: Math.round((hybDiscovered / Math.max(1, HYBRID_CARDS.length)) * 100),
  });
  return rows;
}

export function recordMergeInProfile(kind = 'card', run = null) {
  const profile = loadProfile();
  if (kind === 'head') profile.records.totalHeadMerges = (profile.records.totalHeadMerges || 0) + 1;
  else if (kind === 'hybrid') {
    profile.records.hybridsCrafted = (profile.records.hybridsCrafted || 0) + 1;
    profile.records.totalMerges = (profile.records.totalMerges || 0) + 1;
  } else {
    profile.records.totalMerges = (profile.records.totalMerges || 0) + 1;
  }
  if (run) {
    profile.records.maxMergesRun = Math.max(profile.records.maxMergesRun || 0, run.totalMerges || 0);
  }
  const unlocks = evaluateMilestonesAndUnlocks(profile, run);
  saveProfile(profile);
  return unlocks;
}

export function recordScrapEjectInProfile(run = null) {
  const profile = loadProfile();
  profile.records.scrapEjected = (profile.records.scrapEjected || 0) + 1;
  if (run) profile.records.maxBandwidthRun = Math.max(profile.records.maxBandwidthRun || 0, run.permBandwidth || 0);
  const unlocks = evaluateMilestonesAndUnlocks(profile, run);
  saveProfile(profile);
  return unlocks;
}

export function recordCombatProgress(run, { passed, lumens, reachedTiers, isBoss, breakdown = [], totals = {} }) {
  if (!run) return [];
  const profile = loadProfile();
  const st = ensureTapeStat(profile, run.modeId);
  const now = Date.now();

  if (run.round > st.maxRoundReached) st.maxRoundReached = run.round;
  if (lumens > st.bestLumens) st.bestLumens = lumens;
  if (passed && run.round > run.maxRounds && run.round > st.bestEndlessRound) st.bestEndlessRound = run.round;
  if (passed && isBoss && reachedTiers >= 3) {
    st.bossPrismClears = (st.bossPrismClears || 0) + 1;
    addUnique(st.achievements, 'boss_prism');
  }
  if (passed && run.round >= 12) addUnique(st.achievements, 'endless_12');

  const rec = profile.records;
  rec.totalLumensLifetime = (rec.totalLumensLifetime || 0) + Math.max(0, Math.round(lumens || 0));
  if (passed) {
    rec.totalCombatsWon = (rec.totalCombatsWon || 0) + 1;
    if (isBoss) rec.bossesDefeated = (rec.bossesDefeated || 0) + 1;
  }

  const totalTriggers = breakdown.reduce((acc, r) => acc + (r.triggers || 0), 0);
  rec.maxActivationsSingleCombat = Math.max(rec.maxActivationsSingleCombat || 0, totalTriggers);
  rec.maxGainSingleCombat = Math.max(rec.maxGainSingleCombat || 0, totals.peakGain || 0);
  rec.maxChargeSingleCombat = Math.max(rec.maxChargeSingleCombat || 0, totals.totalCharge || totals.peakCharge || 0);
  rec.maxSyncSingleCombat = Math.max(rec.maxSyncSingleCombat || 0, totals.peakSync || 0);
  rec.maxBandwidthRun = Math.max(rec.maxBandwidthRun || 0, totals.finalBandwidth || run.permBandwidth || 0);
  rec.maxMergesRun = Math.max(rec.maxMergesRun || 0, run.totalMerges || 0);

  if (lumens > (rec.bestSingleCombatLumens?.value || 0)) {
    rec.bestSingleCombatLumens = { value: lumens, modeId: run.modeId, round: run.round, date: now };
  }
  if ((run.totalRunLumens || 0) > (rec.bestRunTotalLumens?.value || 0)) {
    rec.bestRunTotalLumens = { value: run.totalRunLumens || 0, modeId: run.modeId, round: run.round, date: now };
  }
  if (run.round > (rec.highestRound?.value || 0)) {
    rec.highestRound = { value: run.round, modeId: run.modeId, date: now };
  }

  for (const row of breakdown) {
    if (!row?.cardId) continue;
    const cur = profile.discoveredCards[row.cardId] || { count: 1, maxRank: row.rank || 1, bestDamage: 0, firstSeenAt: now };
    cur.maxRank = Math.max(cur.maxRank || 1, row.rank || 1);
    cur.bestDamage = Math.max(cur.bestDamage || 0, Math.round(row.totalDamage || 0));
    profile.discoveredCards[row.cardId] = cur;
    rec.maxRankReached = Math.max(rec.maxRankReached || 1, row.rank || 1);
  }

  for (const h of (run.deckHeads || [])) {
    if (!h?.headId) continue;
    const cur = profile.discoveredHeads[h.headId] || { count: 1, maxRank: h.rank || 1, firstSeenAt: now };
    cur.maxRank = Math.max(cur.maxRank || 1, h.rank || 1);
    profile.discoveredHeads[h.headId] = cur;
  }

  const unlocks = evaluateMilestonesAndUnlocks(profile, run);
  saveProfile(profile);
  return unlocks;
}

export function recordTapeVictory(run) {
  if (!run) return { wasNew: false, unlockedNext: null, newUnlocks: [] };
  const profile = loadProfile();
  const st = ensureTapeStat(profile, run.modeId);
  const wasNew = !profile.completedModes.includes(run.modeId);

  if (wasNew) profile.completedModes.push(run.modeId);
  st.completed = true;
  st.clears = (st.clears || 0) + 1;
  st.maxRoundReached = Math.max(st.maxRoundReached || 0, run.round);
  addUnique(st.achievements, 'clear');

  if (run.lives >= run.maxLives) {
    st.flawlessClears = (st.flawlessClears || 0) + 1;
    addUnique(st.achievements, 'flawless');
  }

  profile.records.totalVictories = (profile.records.totalVictories || 0) + 1;
  const newUnlocks = evaluateMilestonesAndUnlocks(profile, run);
  saveProfile(profile);

  const unlockedNext = TAPE_MODES.find((m) => m.requires === run.modeId) || null;
  return { wasNew, unlockedNext, newUnlocks };
}

export function recordRunFinished(run, outcome) {
  if (!run || run._historyRecorded) return;
  run._historyRecorded = true;
  const profile = loadProfile();
  const st = ensureTapeStat(profile, run.modeId);

  st.maxRoundReached = Math.max(st.maxRoundReached || 0, run.round || 1);
  if ((run.peakCombatLumens || 0) > st.bestLumens) st.bestLumens = run.peakCombatLumens || 0;
  profile.records.totalRuns = (profile.records.totalRuns || 0) + 1;

  const breakdown = run.lastCombat?.breakdown || [];
  const mvpRow = [...breakdown].sort((a, b) => (b.totalDamage || 0) - (a.totalDamage || 0))[0] || null;
  const deckSnapshot = (run.deck || []).filter(Boolean).map((c) => ({ cardId: c.cardId, rank: c.rank || 1 }));
  const headsSnapshot = (run.deckHeads || []).filter(Boolean).map((h) => ({ headId: h.headId, rank: h.rank || 1 }));

  profile.runHistory.unshift({
    id: `run_${Date.now().toString(36)}`,
    date: Date.now(),
    modeId: run.modeId,
    modeName: run.modeName,
    sets: [...(run.enabledSets || [])],
    outcome,
    roundReached: run.round || 1,
    maxRounds: run.maxRounds || 9,
    endlessMode: !!run.endlessMode,
    peakLumens: Math.round(run.peakCombatLumens || run.lastCombat?.lumens || 0),
    totalLumens: Math.round(run.totalRunLumens || run.lastCombat?.lumens || 0),
    totalMerges: run.totalMerges || 0,
    livesLeft: run.lives || 0,
    maxLives: run.maxLives || 4,
    mvpCardId: mvpRow?.cardId || deckSnapshot[0]?.cardId || null,
    mvpCardName: mvpRow?.name || null,
    deckSnapshot,
    headsSnapshot,
  });
  if (profile.runHistory.length > MAX_HISTORY) profile.runHistory = profile.runHistory.slice(0, MAX_HISTORY);

  evaluateMilestonesAndUnlocks(profile, run);
  saveProfile(profile);
}

export function getCollectionSummary() {
  const profile = loadProfile();
  const discoveredCardCount = Object.keys(profile.discoveredCards).filter((id) => CARDS.some((c) => c.id === id)).length;
  const discoveredHeadCount = Object.keys(profile.discoveredHeads).filter((id) => OPTICAL_HEADS.some((h) => h.id === id)).length;
  const discoveredModCount = Object.keys(profile.discoveredMods).filter((id) => CARD_MODS.some((m) => m.id === id)).length;
  const discoveredHwCount = Object.keys(profile.discoveredHardware).filter((id) => HARDWARE_DEFS.some((h) => h.id === id)).length;
  const totalItems = CARDS.length + OPTICAL_HEADS.length + CARD_MODS.length + HARDWARE_DEFS.length;
  const pct = Math.round(((discoveredCardCount + discoveredHeadCount + discoveredModCount + discoveredHwCount) / Math.max(1, totalItems)) * 100);
  return {
    discoveredCardCount, totalCards: CARDS.length,
    discoveredHeadCount, totalHeads: OPTICAL_HEADS.length,
    discoveredModCount, totalMods: CARD_MODS.length,
    discoveredHwCount, totalHardware: HARDWARE_DEFS.length,
    completedTapes: profile.completedModes.length, totalTapes: TAPE_MODES.length,
    unlockedSetsCount: profile.unlockedSets.length,
    pct,
  };
}
```

### `src/ui/boardUI.js` (260 líneas | 13.8 KB)

```javascript
import { getCardDef, getCardSets, isHybridCard, getCardFilterBadge, SET_META, RARITY_META, rankIdx, rankLabel } from '../data/cards.js';
import { getCardModDef, renderModIconSvg } from '../data/cardMods.js';
import { renderHardwareIconSvg } from '../data/hardware.js';
import { getCardIconSvg, getSetEmblemSvg, renderRarityStarsSvg, UI_ICONS } from './cardIcons.js';
import { formatCompactNum } from '../engine/combat.js';

let _arcUid = 1;

const INLINE_STAR_SVG = '<svg class="inline-star-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1.8 L14.9 8.9 L22.4 9.5 L16.6 14.5 L18.4 22 L12 17.9 L5.6 22 L7.4 14.5 L1.6 9.5 L9.1 8.9 Z"/></svg>';

export function formatRarityTokens(rawHtml) {
  if (!rawHtml) return '';
  const parts = String(rawHtml).split(/(<[^>]+>)/g);
  for (let i = 0; i < parts.length; i++) {
    if (parts[i].startsWith('<')) continue;
    parts[i] = parts[i].replace(
      /\b([1-4])\*(\+?)/g,
      (_, n, plus) => `<span class="rarity-inline ri-${n}">${n}${INLINE_STAR_SVG}${plus}</span>`
    );
  }
  return parts.join('');
}

const KEYWORD_RULES = [
  { rx: /\b(CHARGE)\b/g, cls: 'kw-prism kw-loop' },
  { rx: /\b(SYNC)\b/g, cls: 'kw-prism kw-sync' },
  { rx: /\b(GAIN(?:\s+permanente)?)\b/g, cls: 'kw-prism kw-gain' },
  { rx: /\b(BANDWIDTH|BW)\b/g, cls: 'kw-prism kw-scrap' },
  { rx: /(\[ECHO\]|\bECHO\b)/g, cls: 'kw-prism kw-dub' },
  { rx: /(\[SCRAP\]|\bSCRAP\b)/g, cls: 'kw-prism kw-scrap' },
  { rx: /(\[INTRO\]|\bINTRO\b)/g, cls: 'kw-prism kw-intro' },
  { rx: /(\[OUTRO\]|\bOUTRO\b)/g, cls: 'kw-prism kw-outro' },
  { rx: /(\[PARCHE\]|Re-dispara|Relevo(?:\s+total)?|Inicia cadena|fusionarse|Duplica|Absorbe|SIGNAL|FILTER|MOD|Prism Master|Gold Master Patch|Splice Patch)/g, cls: 'kw-prism' },
];

export function formatPrismDescription(rawHtml) {
  const withStars = formatRarityTokens(rawHtml);
  const parts = withStars.split(/(<[^>]+>)/g);
  for (let i = 0; i < parts.length; i++) {
    if (parts[i].startsWith('<')) continue;
    let seg = parts[i];
    for (const rule of KEYWORD_RULES) seg = seg.replace(rule.rx, `<span class="${rule.cls}">$1</span>`);
    parts[i] = seg;
  }
  return parts.join('');
}

function resolvePowerReadout(def, cardInstance, r, liveStats) {
  const bs = cardInstance?.bonusStats || { base: 0, hits: 0, mult: 0 };
  const effBase = def.base[r] + (bs.base || 0);
  const effHits = Math.max(0, def.hits[r] + (bs.hits || 0));
  const isAttack = def.type === 'SIGNAL' || effBase > 0;
  if (liveStats?.isBlocked) return { mainText: 'BLOQ', multText: 'x0.0', dmgState: 'debuffed', multState: 'debuffed' };

  if (!isAttack) {
    const label = liveStats?.filterBadge || getCardFilterBadge(def, r, false);
    const trig = liveStats?.triggers || 1;
    return { mainText: label, multText: trig > 1 ? `x${trig} ACT` : def.type, dmgState: 'filter', multState: trig > 1 ? 'buffed' : 'base' };
  }

  const baseDmg = Math.round(effBase * Math.max(1, effHits) * (1 + (bs.mult || 0)));
  const rawBaseDmg = def.base[r] * def.hits[r];
  const dmg = liveStats ? (liveStats.damage ?? liveStats.totalDamage ?? baseDmg) : baseDmg;
  const mult = liveStats ? (liveStats.mult ?? (1 + (bs.mult || 0))) : (1 + (bs.mult || 0));
  const multStr = `x${mult >= 10 ? mult.toFixed(1) : mult.toFixed(2).replace(/\.00$/, '.0')}`;

  return {
    mainText: formatCompactNum(dmg), multText: multStr,
    dmgState: dmg > rawBaseDmg ? 'buffed' : dmg < rawBaseDmg ? 'debuffed' : 'base',
    multState: mult > 1.01 ? 'buffed' : mult < 0.99 ? 'debuffed' : 'base',
  };
}

function getArcMainFontSize(mainText) {
  if (mainText.length >= 8) return 14.5;
  if (mainText.length >= 6) return 16.5;
  return 19;
}

function buildCurvedPowerArcSvg(uid, { mainText, multText, dmgState, multState }) {
  const pTop = `arcTop_${uid}`, pBot = `arcBot_${uid}`, gRim = `arcRim_${uid}`;
  const mainSize = getArcMainFontSize(mainText);

  return `
    <svg class="power-arc-svg dmg-${dmgState} mult-${multState}" viewBox="0 0 180 62" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs>
        <path id="${pTop}" d="M 12,38 Q 90,26 168,38" />
        <path id="${pBot}" d="M 24,55 Q 90,46 156,55" />
        <linearGradient id="${gRim}" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="var(--set-c1, #5be2ff)" />
          <stop offset="50%" stop-color="#ffffff" />
          <stop offset="100%" stop-color="var(--set-c2, #ff7cc8)" />
        </linearGradient>
      </defs>
      <path class="arc-plate" d="M 6,59 Q 90,47 174,59 L 169,13 Q 90,0 11,13 Z" />
      <path class="arc-crest-line" d="M 12,13 Q 90,1 168,13" stroke="url(#${gRim})" />
      <text class="arc-dmg-text" font-size="${mainSize}"><textPath href="#${pTop}" startOffset="50%" text-anchor="middle">${mainText}</textPath></text>
      <text class="arc-mult-text" font-size="11.5"><textPath href="#${pBot}" startOffset="50%" text-anchor="middle">${multText}</textPath></text>
    </svg>
  `;
}

export function updateCardPowerArc(cardEl, cardInstance, liveStats) {
  if (!cardEl || !cardInstance) return;
  const def = getCardDef(liveStats?.effectiveCardId || cardInstance.cardId); if (!def) return;
  const arcBox = cardEl.querySelector('.card-power-arc'); if (!arcBox) return;

  const readout = resolvePowerReadout(def, cardInstance, rankIdx(cardInstance.rank), liveStats);
  const nextKey = `${readout.mainText}|${readout.multText}`;
  if (arcBox.dataset.readoutKey === nextKey) return;

  arcBox.dataset.readoutKey = nextKey;
  const dmgPath = arcBox.querySelector('.arc-dmg-text textPath');
  const multPath = arcBox.querySelector('.arc-mult-text textPath');
  const dmgTextEl = arcBox.querySelector('.arc-dmg-text');
  const svgEl = arcBox.querySelector('.power-arc-svg');

  if (dmgPath) dmgPath.textContent = readout.mainText;
  if (multPath) multPath.textContent = readout.multText;
  if (dmgTextEl) dmgTextEl.setAttribute('font-size', String(getArcMainFontSize(readout.mainText)));
  if (svgEl) {
    svgEl.classList.remove('dmg-base', 'dmg-buffed', 'dmg-debuffed', 'dmg-filter', 'mult-base', 'mult-buffed', 'mult-debuffed');
    svgEl.classList.add(`dmg-${readout.dmgState}`, `mult-${readout.multState}`);
  }
  arcBox.classList.remove('arc-stat-flash');
  void arcBox.offsetWidth;
  arcBox.classList.add('arc-stat-flash');
}

export function buildCardElement(cardInstance, { mode = 'shop', showCost = false, liveStats = null } = {}) {
  const def = getCardDef(cardInstance.cardId);
  const r = rankIdx(cardInstance.rank);
  const hybrid = isHybridCard(def);
  const rarity = hybrid ? 0 : (cardInstance.rarity || def.rarity || 1);
  const cardSets = getCardSets(def);
  const mods = (cardInstance.mods || []).map((id) => getCardModDef(id)).filter(Boolean);
  const el = document.createElement('div');
  el.className = `tape-card set-${def.set} ${hybrid ? 'rarity-hybrid' : `rarity-${rarity}`} mode-${mode} rank-${cardInstance.rank}${hybrid ? ' is-hybrid' : ''}${mods.length ? ' has-mods' : ''}`;
  el.dataset.set = def.set; el.dataset.rarity = hybrid ? 'hybrid' : rarity; el.dataset.cardId = def.id;

  if (cardInstance.justMerged) { el.classList.add('merged-anim'); cardInstance.justMerged = false; }

  const posBadges = def.tags.filter((t) => t === 'INTRO' || t === 'OUTRO').map((t) => `<span class="tag tag-${t.toLowerCase()}">${t}</span>`).join('');
  const setBadgesHtml = cardSets.map((s) => `<span class="card-set-badge set-badge-${s}">${getSetEmblemSvg(s)}<span>${SET_META[s]?.code || s}</span></span>`).join('');
  const modSealsHtml = mods.length
    ? `<div class="card-mod-seals">${mods.map((m) => `<span class="card-mod-seal" style="--mod-c:${m.accent};" title="${m.name}">${renderModIconSvg(m.id, 'card-seal-svg')}</span>`).join('')}</div>`
    : '';
  const tierLeftHtml = hybrid
    ? `<div class="hybrid-tier-badge" title="Categoria Especial: Fusion Hibrida (sin estrellas)">${UI_ICONS.hybrid}<span>HIBRIDA</span></div>`
    : `<div class="rarity-stars-wrap" title="Rareza ${rarity} (${RARITY_META[rarity].label})">${renderRarityStarsSvg(rarity)}</div>`;
  const showDesc = mode === 'shop' || mode === 'catalog';
  const rankHtml = `${rankLabel(cardInstance.rank)}${cardInstance.rank >= 4 ? ` ${UI_ICONS.star4}` : ''}`;
  const readout = resolvePowerReadout(def, cardInstance, r, liveStats);
  const arcUid = _arcUid++;

  el.innerHTML = `
    <div class="card-base-png" aria-hidden="true"></div>
    <div class="card-fx-layer" aria-hidden="true"></div>
    <div class="card-content">
      <div class="cassette-strip">
        ${tierLeftHtml}
        <div class="strip-right-group">
          ${showCost ? `<span class="card-cost-pill">${def.cost} CR</span>` : ''}
          <span class="card-rank-badge">${rankHtml}</span>
        </div>
      </div>
      ${modSealsHtml}
      <div class="card-icon-stage">${getCardIconSvg(def.id, def.set)}</div>
      <div class="card-header-block">
        <div class="card-name">${def.name}</div>
        <div class="card-meta-row">
          ${setBadgesHtml}
          <span class="card-type-pill">${def.type}</span>
          ${posBadges}
        </div>
      </div>
      ${showDesc ? `<div class="card-desc">${formatPrismDescription(def.desc(r))}</div>` : ''}
      <div class="card-power-arc" data-readout-key="${readout.mainText}|${readout.multText}">
        ${buildCurvedPowerArcSvg(arcUid, readout)}
      </div>
    </div>
  `;
  return el;
}

export function buildCardTooltipHtml(cardInstance, liveStats = null, { slotHardware = [] } = {}) {
  const def = getCardDef(cardInstance.cardId); if (!def) return '';
  const r = rankIdx(cardInstance.rank);
  const hybrid = isHybridCard(def);
  const rarity = hybrid ? 0 : (cardInstance.rarity || def.rarity || 1);
  const rMeta = RARITY_META[rarity] || RARITY_META[1];
  const cardSets = getCardSets(def);
  const bs = cardInstance.bonusStats || { base: 0, hits: 0, mult: 0 };
  const mods = (cardInstance.mods || []).map((id) => getCardModDef(id)).filter(Boolean);
  const isAttack = def.type === 'SIGNAL' || (def.base[0] + (bs.base || 0)) > 0;

  const mkStrip = isAttack
    ? [0, 1, 2].map((idx) => {
        const lbl = ['MK.I', 'MK.II', 'MK.III'][idx];
        const active = (cardInstance.rank - 1) === idx || (cardInstance.rank >= 4 && idx === 2);
        return `<span class="tt-mk-pill ${active ? 'active' : ''}">${lbl}: ${def.base[idx] + (bs.base || 0)}x${def.hits[idx] + (bs.hits || 0)}</span>`;
      }).join('')
    : `<span class="tt-mk-pill active">${rankLabel(cardInstance.rank)}${cardInstance.rank >= 4 ? ' (Doble Disparo)' : ''}</span>`;

  const liveBanner = (liveStats && isAttack && !liveStats.isBlocked)
    ? `<div class="tt-live-row"><span>DANO REAL: <strong>${formatCompactNum(liveStats.totalDamage ?? liveStats.damage ?? 0)} LM</strong></span><span>MULT: <strong>x${(liveStats.mult ?? 1).toFixed(2)}</strong></span><span>${liveStats.hits} Hits${liveStats.triggers > 1 ? ` x${liveStats.triggers}` : ''}</span></div>`
    : '';

  const bonusParts = [];
  if (bs.base) bonusParts.push(`${bs.base > 0 ? '+' : ''}${bs.base} Base`);
  if (bs.hits) bonusParts.push(`${bs.hits > 0 ? '+' : ''}${bs.hits} Hits`);
  if (bs.mult) bonusParts.push(`${bs.mult > 0 ? '+' : ''}${Math.round(bs.mult * 100)}% Mult`);
  const bonusRow = bonusParts.length ? `<div class="tt-live-row"><span>BONOS CARTA: <strong>${bonusParts.join(' · ')}</strong></span></div>` : '';

  const modsHtml = mods.length
    ? `<div class="tt-mods-box"><div class="tt-section-kicker">GRABADOS EN ESTA CARTA</div>${mods.map((m) => `<div class="tt-mod-line"><span class="tt-mod-seal-badge" style="--mod-c:${m.accent};">${renderModIconSvg(m.id, 'tt-mod-svg')}</span><div class="tt-mod-text"><strong style="color:${m.accent};">${m.name}</strong><span>${formatPrismDescription(m.desc)}</span></div></div>`).join('')}</div>`
    : '';

  const hwHtml = Array.isArray(slotHardware) && slotHardware.length
    ? `<div class="tt-mods-box tt-hw-box"><div class="tt-section-kicker">MEJORAS DE HARDWARE EN ESTE SLOT</div>${slotHardware.map((h) => `<div class="tt-mod-line"><span class="tt-mod-seal-badge" style="--mod-c:${h.accent};">${renderHardwareIconSvg(h.id, 'tt-mod-svg')}</span><div class="tt-mod-text"><strong style="color:${h.accent};">${h.name} (${h.code})</strong><span>${formatPrismDescription(h.desc)}</span></div></div>`).join('')}</div>`
    : '';

  const setBadgesHtml = cardSets.map((s) => `<span class="card-set-badge set-badge-${s}">${getSetEmblemSvg(s)}<span>${SET_META[s]?.label || s}</span></span>`).join('');
  const tierTagHtml = hybrid
    ? `<span class="tt-rarity-tag tt-r-hybrid">${UI_ICONS.hybrid}<span>FUSION HIBRIDA</span></span>`
    : `<span class="tt-rarity-tag tt-r-${rarity}">${renderRarityStarsSvg(rarity)}<span>${rMeta.label}</span></span>`;

  const mergeHint = def.tags.includes('PATCH')
    ? `Arrastra sobre una cinta ${def.params.targetRank === 1 ? 'MK.I' : 'MK.II'} para mejorarla.`
    : hybrid
      ? 'Categoria Hibrida: solo evoluciona con otra copia exacta de esta misma Hibrida (mismo MK) o con Parches.'
      : 'Arrastra sobre una copia identica (mismo MK) para fusionar, o sobre otro set en MK.I para Fusion Hibrida.';

  return `
    <div class="tt-bar ${hybrid ? 'tt-rarity-hybrid' : `tt-rarity-${rarity}`}"></div>
    <div class="tt-head">
      <div class="tt-icon">${getCardIconSvg(def.id, def.set)}</div>
      <div class="tt-titles">
        <div class="tt-name-row"><strong class="tt-name">${def.name}</strong><span class="card-rank-badge">${rankLabel(cardInstance.rank)}</span></div>
        <div class="tt-meta-row">${tierTagHtml}${setBadgesHtml}</div>
      </div>
    </div>
    ${liveBanner}
    ${bonusRow}
    <div class="tt-desc">${formatPrismDescription(def.desc(r))}</div>
    ${modsHtml}
    ${hwHtml}
    <div class="tt-mk-row">${mkStrip}</div>
    <div class="tt-hint">${mergeHint}</div>
  `;
}

export function spawnFloatingPop(slotEl, text, setKey = 'general') {
  if (!slotEl) return;
  const pop = document.createElement('div');
  pop.className = `floating-pop pop-${setKey}`;
  pop.textContent = text;
  slotEl.appendChild(pop);
  setTimeout(() => pop.remove(), 980);
}
```

### `src/ui/cardIcons.js` (155 líneas | 19.0 KB)

```javascript
export const UI_ICONS = {
  play: `<svg class="ui-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><polygon points="6,4 20,12 6,20" fill="currentColor" fill-opacity="0.22"/></svg>`,
  pause: `<svg class="ui-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor"/><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor"/></svg>`,
  speed: `<svg class="ui-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><polygon points="4,6 12,12 4,18" fill="currentColor" fill-opacity="0.25"/><polygon points="12,6 20,12 12,18" fill="currentColor" fill-opacity="0.25"/></svg>`,
  reroll: `<svg class="ui-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M20 11a8 8 0 1 0 2 5.2"/><polyline points="20 4 20 11 13 11"/></svg>`,
  close: `<svg class="ui-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>`,
  info: `<svg class="ui-svg ui-svg-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><line x1="12" y1="10" x2="12" y2="16"/><circle cx="12" cy="7.2" r="0.8" fill="currentColor"/></svg>`,
  star4: `<svg class="ui-svg ui-svg-xs" viewBox="0 0 24 24" fill="currentColor"><path d="M12 1 L14.8 9.2 L23 12 L14.8 14.8 L12 23 L9.2 14.8 L1 12 L9.2 9.2 Z"/></svg>`,
  heartFull: `<svg class="heart-svg heart-full" viewBox="0 0 24 24" fill="currentColor"><path d="M12 20.6 L10.5 19.2 C5.4 14.6 2 11.5 2 7.8 C2 4.8 4.4 2.5 7.4 2.5 C9.1 2.5 10.8 3.3 12 4.7 C13.2 3.3 14.9 2.5 16.6 2.5 C19.6 2.5 22 4.8 22 7.8 C22 11.5 18.6 14.6 13.5 19.2 Z"/></svg>`,
  heartEmpty: `<svg class="heart-svg heart-empty" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20.2 L10.6 18.9 C5.7 14.5 2.5 11.5 2.5 8 C2.5 5.2 4.7 3 7.5 3 C9.2 3 10.8 3.8 12 5.2 C13.2 3.8 14.8 3 16.5 3 C19.3 3 21.5 5.2 21.5 8 C21.5 11.5 18.3 14.5 13.4 18.9 Z"/></svg>`,
  lock: `<svg class="ui-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11 V7 a4 4 0 0 1 8 0 V11"/></svg>`,
  lockXs: `<svg class="ui-svg ui-svg-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11 V7 a4 4 0 0 1 8 0 V11"/></svg>`,
  ringEmpty: `<svg class="ui-svg ui-svg-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><circle cx="12" cy="12" r="7"/></svg>`,
  hybrid: `<svg class="ui-svg ui-svg-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9.2" cy="12" r="5.5"/><circle cx="14.8" cy="12" r="5.5"/></svg>`,
  modSeal: `<svg class="ui-svg ui-svg-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12,2.5 20.5,7.5 20.5,16.5 12,21.5 3.5,16.5 3.5,7.5"/><circle cx="12" cy="12" r="3" fill="currentColor" fill-opacity="0.35"/></svg>`,
  hardware: `<svg class="ui-svg ui-svg-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="5" width="14" height="14" rx="2.5"/><rect x="9" y="9" width="6" height="6" rx="1" fill="currentColor" fill-opacity="0.25"/><path d="M9 2 V5 M15 2 V5 M9 19 V22 M15 19 V22 M2 9 H5 M2 15 H5 M19 9 H22 M19 15 H22"/></svg>`,
  shop: `<svg class="ui-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12,2 21,8 12,22 3,8" fill="currentColor" fill-opacity="0.14"/><line x1="3" y1="8" x2="21" y2="8"/><line x1="12" y1="2" x2="12" y2="22"/></svg>`,
  reward: `<svg class="ui-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="8" width="18" height="13" rx="2"/><line x1="12" y1="8" x2="12" y2="21"/><path d="M3 12 H21"/><path d="M12 8 C10 4, 6 4, 7 8 M12 8 C14 4, 18 4, 17 8"/></svg>`,
  patch: `<svg class="ui-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12,2 22,12 12,22 2,12" fill="currentColor" fill-opacity="0.15"/><line x1="12" y1="7" x2="12" y2="17"/><line x1="7" y1="12" x2="17" y2="12"/></svg>`,
  spools: `<svg class="spool-svg" viewBox="0 0 36 12" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="6" cy="6" r="4"/><circle cx="6" cy="6" r="1.2" fill="currentColor"/><line x1="10" y1="6" x2="26" y2="6" stroke-dasharray="2 2"/><circle cx="30" cy="6" r="4"/><circle cx="30" cy="6" r="1.2" fill="currentColor"/></svg>`,
};

export function renderCassetteHeroSvg(mode, { completed = false } = {}) {
  const c1 = completed ? '#fde047' : mode.accent1;
  const c2 = completed ? '#ff9de2' : mode.accent2;
  const cMid = completed ? '#7ceeff' : mode.accent1;
  const bodyFill = completed ? '#1d1810' : '#121724';
  const badgeStroke = completed ? '#fde047' : mode.accent1;
  return `
    <svg class="cassette-hero-svg ${completed ? 'is-mastered' : ''}" viewBox="0 0 240 152" fill="none">
      <defs>
        <linearGradient id="cg_${mode.id}_${completed ? 'm' : 'n'}" x1="0" y1="0" x2="240" y2="152" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="${c1}" stop-opacity="0.95"/>
          <stop offset="52%" stop-color="${cMid}" stop-opacity="0.88"/>
          <stop offset="100%" stop-color="${c2}" stop-opacity="0.95"/>
        </linearGradient>
      </defs>
      <rect x="6" y="6" width="228" height="140" rx="14" fill="${bodyFill}" stroke="url(#cg_${mode.id}_${completed ? 'm' : 'n'})" stroke-width="${completed ? '3' : '2.4'}"/>
      <rect x="20" y="18" width="200" height="50" rx="7" fill="url(#cg_${mode.id}_${completed ? 'm' : 'n'})" fill-opacity="${completed ? '0.24' : '0.14'}" stroke="url(#cg_${mode.id}_${completed ? 'm' : 'n'})" stroke-opacity="${completed ? '0.88' : '0.55'}"/>
      <line x1="30" y1="34" x2="154" y2="34" stroke="${completed ? '#fff6cc' : '#eef4ff'}" stroke-opacity="0.82" stroke-width="2"/>
      <line x1="30" y1="48" x2="112" y2="48" stroke="${completed ? '#fde047' : '#9bb0d4'}" stroke-opacity="0.72" stroke-width="1.5"/>
      <rect x="172" y="26" width="38" height="28" rx="4" fill="${completed ? '#241c0d' : '#0c101a'}" stroke="${badgeStroke}" stroke-opacity="0.9"/>
      ${completed
        ? `<polygon points="191,31 193.5,37.5 200,40 193.5,42.5 191,49 188.5,42.5 182,40 188.5,37.5" fill="#fde047"/>`
        : `<text x="191" y="44" text-anchor="middle" fill="#f3f6fd" font-family="monospace" font-size="10" font-weight="800">${mode.code.split('-')[1] || '01'}</text>`}
      <rect x="44" y="76" width="152" height="44" rx="22" fill="${completed ? '#120e07' : '#090c14'}" stroke="${completed ? '#fde047' : '#7f8ca8'}" stroke-opacity="${completed ? '0.68' : '0.45'}"/>
      <g class="reel-spin" style="transform-origin: 82px 98px;">
        <circle cx="82" cy="98" r="15" stroke="${c1}" stroke-width="2.2"/>
        <circle cx="82" cy="98" r="5" fill="${c1}"/>
        <line x1="82" y1="83" x2="82" y2="91" stroke="#fff" stroke-width="1.6"/>
        <line x1="82" y1="105" x2="82" y2="113" stroke="#fff" stroke-width="1.6"/>
        <line x1="67" y1="98" x2="75" y2="98" stroke="#fff" stroke-width="1.6"/>
        <line x1="89" y1="98" x2="97" y2="98" stroke="#fff" stroke-width="1.6"/>
      </g>
      <g class="reel-spin" style="transform-origin: 158px 98px;">
        <circle cx="158" cy="98" r="15" stroke="${c2}" stroke-width="2.2"/>
        <circle cx="158" cy="98" r="5" fill="${c2}"/>
        <line x1="158" y1="83" x2="158" y2="91" stroke="#fff" stroke-width="1.6"/>
        <line x1="158" y1="105" x2="158" y2="113" stroke="#fff" stroke-width="1.6"/>
        <line x1="143" y1="98" x2="151" y2="98" stroke="#fff" stroke-width="1.6"/>
        <line x1="165" y1="98" x2="173" y2="98" stroke="#fff" stroke-width="1.6"/>
      </g>
      <rect x="104" y="88" width="32" height="20" rx="4" fill="${completed ? '#261f11' : '#171e2f'}" stroke="${completed ? '#fde047' : '#7f8ca8'}" stroke-opacity="0.65"/>
      <path d="M58 146 L70 128 H170 L182 146" stroke="${completed ? '#fde047' : '#7f8ca8'}" stroke-opacity="0.65" stroke-width="1.6"/>
      <circle cx="84" cy="138" r="3" fill="${completed ? '#fde047' : '#7f8ca8'}" fill-opacity="0.72"/>
      <circle cx="156" cy="138" r="3" fill="${completed ? '#fde047' : '#7f8ca8'}" fill-opacity="0.72"/>
    </svg>
  `;
}

const SET_FRAMES = {
  general: `<rect x="8" y="10" width="48" height="44" rx="7" class="svg-frame"/><path d="M8 20 H56 M16 15 H22 M42 15 H48" class="svg-sub"/>`,
  relay: `<polygon points="32,5 59,32 32,59 5,32" class="svg-frame"/><line x1="10" y1="54" x2="54" y2="10" class="svg-sub" stroke-dasharray="3 3"/>`,
  gain: `<circle cx="32" cy="32" r="24" class="svg-frame"/><circle cx="32" cy="32" r="18" class="svg-sub" stroke-dasharray="4 3"/>`,
  loop: `<path d="M13 21 A22 22 0 0 1 51 21" class="svg-frame"/><path d="M51 43 A22 22 0 0 1 13 43" class="svg-frame"/><circle cx="13" cy="21" r="2.5" class="svg-dot"/><circle cx="51" cy="43" r="2.5" class="svg-dot"/>`,
  sync: `<polygon points="18,10 46,10 56,32 46,54 18,54 8,32" class="svg-frame"/><line x1="2" y1="32" x2="8" y2="32" class="svg-accent"/><line x1="56" y1="32" x2="62" y2="32" class="svg-accent"/>`,
  scrap: `<polygon points="14,8 50,8 56,16 56,48 50,56 14,56 8,48 8,16" class="svg-frame"/><line x1="11" y1="48" x2="53" y2="16" class="svg-sub"/>`,
  dub: `<rect x="10" y="10" width="36" height="36" rx="7" class="svg-sub"/><rect x="18" y="18" width="36" height="36" rx="7" class="svg-frame"/>`,
};

const CARD_GLYPHS = {
  raw_signal: `<polyline points="14,38 23,38 28,25 34,47 40,32 50,32" class="svg-core"/>`,
  cold_open: `<line x1="17" y1="27" x2="17" y2="47" class="svg-accent"/><polygon points="24,27 46,37 24,47" class="svg-core"/>`,
  coin_op_tape: `<circle cx="32" cy="37" r="10" class="svg-core"/><path d="M32 30 V44 M28 34 H36 M28 40 H36" class="svg-accent"/>`,
  royalty_bonus: `<polygon points="32,24 37,33 47,33 39,39 42,48 32,42 22,48 25,39 17,33 27,33" class="svg-core"/>`,
  splice_patch: `<path d="M22 28 L42 46 M42 28 L22 46" class="svg-accent"/><rect x="26" y="31" width="12" height="12" rx="2" class="svg-core"/>`,
  gold_master_patch: `<polygon points="32,23 44,37 32,51 20,37" class="svg-core"/><path d="M32 29 V45 M24 37 H40" class="svg-accent"/>`,
  mirror_dub: `<rect x="18" y="27" width="14" height="19" rx="2" class="svg-core"/><rect x="32" y="27" width="14" height="19" rx="2" class="svg-accent" stroke-dasharray="2.5 2"/>`,
  coupon_reel: `<rect x="16" y="26" width="32" height="18" rx="3" class="svg-core"/><circle cx="16" cy="35" r="3" class="svg-sub"/><circle cx="48" cy="35" r="3" class="svg-sub"/><line x1="27" y1="26" x2="27" y2="44" class="svg-accent" stroke-dasharray="2.5 2"/><circle cx="37" cy="35" r="3.5" class="svg-accent"/>`,
  dividend_pulse: `<polyline points="15,44 25,36 33,40 46,24" class="svg-core"/><polyline points="38,24 46,24 46,32" class="svg-accent"/><circle cx="25" cy="36" r="2.5" class="svg-dot"/>`,
  voucher_tape: `<polygon points="32,20 46,29 41,45 23,45 18,29" class="svg-core"/><polygon points="32,26 36,33 32,40 28,33" class="svg-accent"/>`,
  phantom_dub: `<rect x="18" y="26" width="14" height="20" rx="2" class="svg-accent" stroke-dasharray="2.5 2"/><rect x="32" y="26" width="14" height="20" rx="2" class="svg-core"/><polyline points="26,36 34,36" class="svg-accent"/>`,
  prism_broker: `<polygon points="32,20 46,34 32,48 18,34" class="svg-core"/><line x1="18" y1="34" x2="46" y2="34" class="svg-accent"/><circle cx="32" cy="34" r="4" class="svg-dot"/>`,
  echo_stencil: `<rect x="17" y="25" width="16" height="20" rx="3" class="svg-core"/><rect x="31" y="25" width="16" height="20" rx="3" class="svg-accent"/><circle cx="25" cy="35" r="3" class="svg-dot"/><circle cx="39" cy="35" r="3" class="svg-dot"/>`,
  crystal_pulse: `<polygon points="32,18 42,32 32,46 22,32" class="svg-core"/><circle cx="32" cy="32" r="3" class="svg-dot"/>`,
  refraction_burst: `<polygon points="22,32 34,20 34,44" class="svg-core"/><line x1="34" y1="27" x2="48" y2="21" class="svg-accent"/><line x1="34" y1="37" x2="48" y2="43" class="svg-accent"/>`,
  lead_in_beam: `<line x1="17" y1="32" x2="45" y2="32" class="svg-core"/><polyline points="36,23 46,32 36,41" class="svg-accent"/>`,
  white_flare: `<path d="M32 14 L35.5 28.5 L50 32 L35.5 35.5 L32 50 L28.5 35.5 L14 32 L28.5 28.5 Z" class="svg-core"/>`,
  lumen_bias: `<circle cx="32" cy="32" r="7" class="svg-core"/><path d="M32 15 V21 M32 43 V49 M15 32 H21 M43 32 H49" class="svg-accent"/>`,
  spectral_wash: `<path d="M18 39 C24 23, 40 23, 46 39" class="svg-core"/><path d="M22 43 C27 31, 37 31, 42 43" class="svg-accent"/>`,
  overclock_relay: `<polyline points="18,32 28,22 28,28 44,28 36,20" class="svg-core"/><polyline points="46,32 36,42 36,36 20,36 28,44" class="svg-accent"/>`,
  optical_cascade: `<polyline points="16,24 28,32 16,40" class="svg-sub"/><polyline points="26,24 38,32 26,40" class="svg-core"/><polyline points="36,24 48,32 36,40" class="svg-accent"/>`,
  prism_finale: `<polygon points="32,16 46,42 18,42" class="svg-core"/><path d="M32 16 L32 48 M20 26 L44 38 M44 26 L20 38" class="svg-accent"/>`,
  analog_amp: `<path d="M18 40 V32 M25 40 V25 M32 40 V20 M39 40 V27 M46 40 V34" class="svg-core"/>`,
  deep_calibration: `<circle cx="32" cy="32" r="9" class="svg-core"/><path d="M32 16 V23 M32 41 V48 M16 32 H23 M41 32 H48" class="svg-accent"/>`,
  pre_amp_bus: `<path d="M18 24 H46 M18 40 H46" class="svg-core"/><line x1="18" y1="32" x2="46" y2="32" class="svg-accent"/><circle cx="26" cy="24" r="2.5" class="svg-dot"/><circle cx="38" cy="32" r="2.5" class="svg-dot"/><circle cx="30" cy="40" r="2.5" class="svg-dot"/>`,
  harmonic_boost: `<path d="M16 32 Q24 18 32 32 T48 32" class="svg-core"/><path d="M16 32 Q24 46 32 32 T48 32" class="svg-accent"/>`,
  feedback_doubler: `<polyline points="20,38 32,20 44,38" class="svg-core"/><polyline points="24,44 32,31 40,44" class="svg-accent"/>`,
  five_track_array: `<path d="M20 20 V44 M32 16 V48 M44 20 V44" class="svg-core"/><path d="M26 18 V46 M38 18 V46" class="svg-accent"/>`,
  strobe_splitter: `<circle cx="32" cy="32" r="5" class="svg-core"/><path d="M32 16 V23 M32 41 V48 M18 22 L24 27 M40 37 L46 42 M46 22 L40 27 M24 37 L18 42" class="svg-accent"/>`,
  static_charge: `<polygon points="34,15 22,34 32,34 29,49 42,30 32,30" class="svg-core"/>`,
  capacitor_bank: `<path d="M16 32 H27 M37 32 H48" class="svg-core"/><path d="M27 20 V44 M37 20 V44" class="svg-accent"/>`,
  signal_bus: `<circle cx="22" cy="32" r="4" class="svg-core"/><circle cx="42" cy="32" r="4" class="svg-core"/><path d="M26 32 H38 M32 22 V42" class="svg-accent"/>`,
  auto_rewind: `<polygon points="31,24 19,32 31,40" class="svg-core"/><polygon points="44,24 32,32 44,40" class="svg-accent"/>`,
  voltage_multiplier: `<path d="M22 24 L32 34 L42 24 M22 34 L32 44 L42 34" class="svg-core"/><circle cx="32" cy="19" r="2.5" class="svg-dot"/>`,
  flash_discharge: `<polygon points="32,16 37,28 48,32 37,36 32,48 27,36 16,32 27,28" class="svg-accent"/><circle cx="32" cy="32" r="4" class="svg-core"/>`,
  supernova_head: `<circle cx="32" cy="32" r="9" class="svg-core"/><path d="M32 13 V20 M32 44 V51 M13 32 H20 M44 32 H51 M19 19 L24 24 M40 40 L45 45 M45 19 L40 24 M24 40 L19 45" class="svg-accent"/>`,
  sync_clock: `<circle cx="32" cy="32" r="11" class="svg-core"/><polyline points="32,25 32,32 38,35" class="svg-accent"/>`,
  link_relay_a: `<rect x="19" y="26" width="14" height="12" rx="6" class="svg-core"/><rect x="31" y="26" width="14" height="12" rx="6" class="svg-accent"/>`,
  link_relay_b: `<rect x="16" y="25" width="12" height="14" rx="4" class="svg-core"/><line x1="28" y1="32" x2="36" y2="32" class="svg-accent"/><polygon points="36,24 48,32 36,40" class="svg-accent"/>`,
  bridge_deck: `<path d="M18 39 C22 24, 42 24, 46 39" class="svg-core"/><line x1="16" y1="39" x2="48" y2="39" class="svg-accent"/><line x1="32" y1="27" x2="32" y2="39" class="svg-sub"/>`,
  daisy_booster: `<circle cx="22" cy="32" r="5" class="svg-core"/><circle cx="32" cy="22" r="4" class="svg-accent"/><circle cx="42" cy="32" r="5" class="svg-core"/><circle cx="32" cy="42" r="4" class="svg-accent"/>`,
  master_out: `<polygon points="22,20 46,32 22,44" class="svg-core"/><line x1="46" y1="20" x2="46" y2="44" class="svg-accent"/>`,
  blank_reel: `<circle cx="32" cy="32" r="12" class="svg-core"/><circle cx="32" cy="32" r="4" class="svg-accent"/><path d="M32 20 V28 M32 36 V44" class="svg-sub"/>`,
  chrome_cassette: `<rect x="18" y="22" width="28" height="20" rx="3" class="svg-core"/><circle cx="26" cy="32" r="3" class="svg-accent"/><circle cx="38" cy="32" r="3" class="svg-accent"/>`,
  clock_directive: `<polygon points="32,18 45,32 32,46 19,32" class="svg-accent"/><path d="M25 32 H39 M32 25 V39" class="svg-core"/>`,
  echo_fire: `<polyline points="17,38 25,22 32,34 39,22 47,38" class="svg-core"/><line x1="17" y1="44" x2="47" y2="44" class="svg-accent"/>`,
  bitrate_converter: `<rect x="18" y="21" width="8" height="8" class="svg-core"/><rect x="38" y="21" width="8" height="8" class="svg-accent"/><rect x="28" y="35" width="8" height="8" class="svg-core"/><path d="M26 25 H38 M32 25 V35" class="svg-accent"/>`,
  infinite_tape: `<path d="M23 32 C23 25, 30 25, 32 32 C34 39, 41 39, 41 32 C41 25, 34 25, 32 32 C30 39, 23 39, 23 32 Z" class="svg-core"/>`,
  smelt_deck: `<polygon points="24,26 48,26 42,46 30,46" class="svg-core"/><line x1="28" y1="34" x2="44" y2="34" class="svg-accent"/>`,
  raw_master: `<circle cx="36" cy="36" r="8" class="svg-core"/><circle cx="28" cy="28" r="5" class="svg-accent"/>`,
  duplicate_seed: `<rect x="22" y="22" width="12" height="12" rx="2" class="svg-accent"/><rect x="34" y="34" width="12" height="12" rx="2" class="svg-core"/><path d="M34 28 H40 V34" class="svg-sub"/>`,
  prism_master: `<polygon points="36,21 47,36 36,51 25,36" class="svg-core"/><polygon points="28,15 39,30 28,45 17,30" class="svg-accent"/>`,
  re_dub_bridge: `<polyline points="22,36 30,28 38,36 46,28" class="svg-core"/><polyline points="22,44 30,36 38,44 46,36" class="svg-accent"/>`,
  chromatic_burn: `<path d="M36 20 C42 27, 46 33, 46 39 A10 10 0 0 1 26 39 C26 33, 30 27, 36 20 Z" class="svg-core"/><circle cx="36" cy="39" r="3.5" class="svg-accent"/>`,
};

export function getCardIconSvg(cardId, set) {
  const frame = SET_FRAMES[set] || SET_FRAMES.general;
  const glyph = CARD_GLYPHS[cardId] || `<circle cx="32" cy="32" r="10" class="svg-core"/>`;
  return `<svg class="card-icon-svg icon-set-${set}" viewBox="0 0 64 64" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${frame}${glyph}</svg>`;
}

export function getSetEmblemSvg(set) {
  const frame = SET_FRAMES[set] || SET_FRAMES.general;
  return `<svg class="ui-svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${frame}</svg>`;
}
export function renderRarityStarsSvg(rarity) {
  const n = Math.min(4, Math.max(1, rarity || 1));
  let s = '';
  for (let i = 0; i < n; i++) {
    s += `<svg class="rarity-star-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1.8 L14.9 8.9 L22.4 9.5 L16.6 14.5 L18.4 22 L12 17.9 L5.6 22 L7.4 14.5 L1.6 9.5 L9.1 8.9 Z"/></svg>`;
  }
  return s;
}
```

### `src/ui/dragDropUI.js` (509 líneas | 20.9 KB)

```javascript
import { store, $, addLog, getDominantDeckSet } from '../state/gameStore.js';
import {
  canApplyPatch, applyPatchCard, canMergeCards, mergeDraggedCards,
  canCrossFuseCards, crossFuseDraggedCards, getHybridRecipeTarget,
  canMergeHeads, mergeDraggedHeads, applyModConsumableToCard,
  ejectCard, ejectHead, saveRun,
} from '../engine/shop.js';
import { buildCardElement, formatPrismDescription, formatRarityTokens } from './boardUI.js';
import { showSynergyOverlay, clearSynergyOverlay } from './synergyOverlay.js';
import {
  showCardTooltip, showHeadTooltip, showModTooltip, showHardwareTooltip, showSlotEnhancementsTooltip, hideCardTooltip,
  highlightHoverMergeMatches, highlightHoverHeadMergeMatches, clearHoverMergeHighlights,
} from './tooltipUI.js';
import { getCardIconSvg, getSetEmblemSvg, renderRarityStarsSvg, UI_ICONS } from './cardIcons.js';
import { getCardDef, getCardSets, isHybridCard, SET_META, RARITY_META } from '../data/cards.js';
import { getCardModDef, renderModIconSvg } from '../data/cardMods.js';
import { getSlotHardwareEnhancements, renderHardwareIconSvg } from '../data/hardware.js';
import { getHeadDef, getHeadShortName, headRankLabel, renderHeadIconSvg } from '../data/heads.js';
import { resolveEncounterDef } from '../data/bosses.js';

let _activePreviewKey = null;

export function hideHybridFusionPreview() {
  _activePreviewKey = null;
  const el = $('hybrid-fusion-preview');
  if (!el) return;
  el.classList.remove('visible', 'pos-left', 'pos-right');
  el.setAttribute('aria-hidden', 'true');
}

function showHybridFusionPreview(hybridDef, srcDef, dstDef, clientX = 0, clientY = 0) {
  const el = $('hybrid-fusion-preview');
  if (!el || !hybridDef) return;
  const key = `${hybridDef.id}|${srcDef?.id || ''}|${dstDef?.id || ''}`;
  if (_activePreviewKey !== key) {
    _activePreviewKey = key;
    const sets = getCardSets(hybridDef);
    const setBadges = sets.map((s) => `<span class="card-set-badge set-badge-${s}">${getSetEmblemSvg(s)}<span>${SET_META[s]?.label || s}</span></span>`).join('');
    const isAttack = hybridDef.type === 'SIGNAL' || (hybridDef.base?.[0] || 0) > 0;
    const statPill = isAttack
      ? `<span class="hfp-stat-pill">BASE <strong>${hybridDef.base[0]}</strong> × <strong>${hybridDef.hits[0]}</strong> HITS</span>`
      : `<span class="hfp-stat-pill">TIPO <strong>${hybridDef.type}</strong></span>`;
    el.innerHTML = `
      <div class="hfp-kicker">${UI_ICONS.hybrid}<span>VISTA PREVIA // FUSION HIBRIDA</span></div>
      <div class="hfp-recipe-row">
        <span class="hfp-part set-${srcDef?.set || 'general'}">${srcDef?.name || 'Cinta A'}</span>
        <span class="hfp-plus">+</span>
        <span class="hfp-part set-${dstDef?.set || 'general'}">${dstDef?.name || 'Cinta B'}</span>
      </div>
      <div class="hfp-card-head">
        <div class="hfp-icon set-${hybridDef.set}">${getCardIconSvg(hybridDef.id, hybridDef.set)}</div>
        <div class="hfp-titles">
          <div class="hfp-name-row"><strong>${hybridDef.name}</strong><span class="card-rank-badge">MK.I</span></div>
          <div class="hfp-meta-row">
            <span class="tt-rarity-tag tt-r-hybrid">${UI_ICONS.hybrid}<span>FUSION HIBRIDA</span></span>
            ${setBadges}
          </div>
          ${statPill}
        </div>
      </div>
      <div class="hfp-desc">${formatPrismDescription(hybridDef.desc(0))}</div>
      <div class="hfp-foot">Solo cartas MK.I · Suelta para forjar esta Hibrida (hereda Grabados y Bonos)</div>
    `;
  }

  el.classList.add('visible');
  el.setAttribute('aria-hidden', 'false');

  const margin = 14;
  const offsetX = 78;
  const offsetY = 44;
  const w = el.offsetWidth || 350;
  const h = el.offsetHeight || 225;

  // Costado superior derecho alejado del cursor y de la carta arrastrada; si no cabe, costado superior izquierdo
  const fitsRight = (clientX + offsetX + w + margin) <= window.innerWidth;
  let left = fitsRight ? (clientX + offsetX) : (clientX - w - offsetX);
  left = Math.max(margin, Math.min(window.innerWidth - w - margin, left));

  let top = clientY - h - offsetY;
  if (top < margin) top = Math.max(margin, Math.min(window.innerHeight - h - margin, clientY - Math.round(h * 0.55)));

  el.style.left = `${Math.round(left)}px`;
  el.style.top = `${Math.round(top)}px`;
}

export function refreshActiveWorkspace() {
  if (!store.run) return;
  saveRun(store.run);
  store.audio.setSceneContext(store.currentScene, getDominantDeckSet());
  if (store.currentScene === 'shop') store.renderShopScene();
  else if (store.currentScene === 'planning') store.renderPlanning();
}

export function clearMergeHighlights() {
  document.querySelectorAll('.slot.drop-merge-ready, .slot.drop-hybrid-ready, .slot.drop-mod-ready, .head-socket.drop-merge-ready').forEach((s) => {
    s.classList.remove('drop-merge-ready', 'drop-hybrid-ready', 'drop-mod-ready');
    s.removeAttribute('data-merge-label');
    s.removeAttribute('data-hybrid-label');
    s.removeAttribute('data-mod-label');
  });
}

function highlightValidCardTargets(srcLoc) {
  clearMergeHighlights();
  const run = store.run;
  if (!run || !srcLoc) return;
  const srcCard = run[srcLoc.zone][srcLoc.index];
  if (!srcCard) return;

  const mkRoman = ['', 'MK.I', 'MK.II', 'MK.III', 'MK.IV'];
  document.querySelectorAll('.slot[data-zone]').forEach((slotEl) => {
    const z = slotEl.dataset.zone, idx = Number(slotEl.dataset.index);
    if (z === srcLoc.zone && idx === srcLoc.index) return;
    const dstCard = run[z]?.[idx];
    if (!dstCard) return;
    if (canApplyPatch(srcCard, dstCard)) {
      slotEl.classList.add('drop-merge-ready');
      slotEl.dataset.mergeLabel = `MEJORAR -> ${mkRoman[dstCard.rank + 1]}`;
    } else if (canMergeCards(srcCard, dstCard)) {
      slotEl.classList.add('drop-merge-ready');
      slotEl.dataset.mergeLabel = `FUSIONAR -> ${mkRoman[dstCard.rank + 1]}`;
    } else {
      const hybridDef = getHybridRecipeTarget(srcCard, dstCard, store.settings);
      if (hybridDef) {
        slotEl.classList.add('drop-hybrid-ready');
        slotEl.dataset.hybridLabel = `FUSION HIBRIDA: ${hybridDef.name}`;
      }
    }
  });
}

function highlightValidModTargets(modId) {
  clearMergeHighlights();
  const run = store.run;
  const mDef = getCardModDef(modId);
  if (!run || !mDef) return;
  document.querySelectorAll('.slot[data-zone]').forEach((slotEl) => {
    const z = slotEl.dataset.zone, idx = Number(slotEl.dataset.index);
    const dstCard = run[z]?.[idx];
    if (!dstCard) return;
    const def = getCardDef(dstCard.cardId);
    if (!def || def.tags?.includes('PATCH')) return;
    if ((dstCard.mods || []).includes(modId)) return;
    slotEl.classList.add('drop-mod-ready');
    slotEl.dataset.modLabel = `GRABAR ${mDef.shortLabel}`;
  });
}

function highlightValidHeadTargets(srcLoc) {
  clearMergeHighlights();
  const run = store.run;
  if (!run || !srcLoc) return;
  const srcHead = run[srcLoc.zone]?.[srcLoc.index];
  if (!srcHead) return;

  document.querySelectorAll('.head-socket[data-head-zone]').forEach((sockEl) => {
    const z = sockEl.dataset.headZone, idx = Number(sockEl.dataset.headIndex);
    if (z === srcLoc.zone && idx === srcLoc.index) return;
    const dstHead = run[z]?.[idx];
    if (canMergeHeads(srcHead, dstHead)) {
      sockEl.classList.add('drop-merge-ready');
      sockEl.dataset.mergeLabel = `FUSION -> ${headRankLabel((dstHead.rank || 1) + 1)}`;
    }
  });
}

function handleCardDrop(src, dst) {
  const run = store.run;
  if (!run || store.isPlayingCombat || !src || !dst) return;
  if (src.zone === dst.zone && src.index === dst.index) return;
  const srcCard = run[src.zone][src.index], dstCard = run[dst.zone][dst.index];
  if (!srcCard) return;

  if (canApplyPatch(srcCard, dstCard)) {
    const tl = [];
    if (applyPatchCard(run, src, dst, tl)) { tl.forEach((m) => addLog(m)); store.audio.playUI('merge'); store.backdrop.pulse(0.95); }
    else { tl.forEach((m) => addLog(m)); }
    refreshActiveWorkspace();
    return;
  }
  if (canMergeCards(srcCard, dstCard)) {
    const tl = [];
    if (mergeDraggedCards(run, src, dst, tl)) { tl.forEach((m) => addLog(m)); store.audio.playUI('merge'); store.backdrop.pulse(0.95); }
    refreshActiveWorkspace();
    return;
  }
  if (canCrossFuseCards(srcCard, dstCard, store.settings)) {
    const tl = [];
    if (crossFuseDraggedCards(run, src, dst, tl, store.settings)) {
      tl.forEach((m) => addLog(m));
      store.audio.playUI('milestone', 2);
      store.backdrop.pulse(1.25);
    }
    refreshActiveWorkspace();
    return;
  }
  run[dst.zone][dst.index] = srcCard;
  run[src.zone][src.index] = dstCard;
  store.audio.playUI('snap');
  refreshActiveWorkspace();
}

function handleHeadDrop(src, dst) {
  const run = store.run;
  if (!run || store.isPlayingCombat || !src || !dst) return;
  if (src.zone === dst.zone && src.index === dst.index) return;
  const srcHead = run[src.zone][src.index], dstHead = run[dst.zone][dst.index];
  if (!srcHead) return;

  if (canMergeHeads(srcHead, dstHead)) {
    const tl = [];
    if (mergeDraggedHeads(run, src, dst, tl)) {
      tl.forEach((m) => addLog(m));
      store.audio.playUI('merge');
      store.backdrop.pulse(0.95);
    }
    refreshActiveWorkspace();
    return;
  }

  run[dst.zone][dst.index] = srcHead;
  run[src.zone][src.index] = dstHead;
  store.audio.playUI('snap');
  store.backdrop.pulse(0.35);
  refreshActiveWorkspace();
}

export function renderCardGrid(containerEl, zoneName, count) {
  if (!containerEl) return;
  const run = store.run;
  containerEl.innerHTML = '';
  const list = run[zoneName];
  const encounter = resolveEncounterDef(run.roundEncounter);
  const maxDeckSlots = run.runMods?.maxDeckSlots || 6;

  const hasDoubleIntro = (run.hardware || []).includes('hw_double_intro');

  for (let i = 0; i < count; i++) {
    const slot = document.createElement('div');
    slot.className = 'slot';
    slot.dataset.zone = zoneName;
    slot.dataset.index = i;
    const card = list[i];
    const cardDef = card ? getCardDef(card.cardId) : null;
    let slotHws = [];
    if (zoneName === 'deck') {
      if (i === 0 || (i === 1 && hasDoubleIntro)) slot.classList.add('slot-intro');
      if (i === maxDeckSlots - 1) slot.classList.add('slot-outro');
      if (i >= maxDeckSlots) slot.classList.add('slot-sealed');
      else {
        const isBlocked = typeof encounter?.isSlotBlocked === 'function' ? encounter.isSlotBlocked(i) : (encounter?.disabledSlot === i);
        if (isBlocked) slot.classList.add('slot-boss-disabled');
      }
      slotHws = getSlotHardwareEnhancements(run, i, {
        def: cardDef,
        headInst: (run.deckHeads || [])[i] || null,
        isHybrid: cardDef ? isHybridCard(cardDef) : false,
      });
      if (slotHws.length > 0) slot.classList.add('slot-has-hw');
    }

    const labelText = zoneName === 'deck'
      ? (i === 0 ? '01 // INTRO' : (i === 1 && hasDoubleIntro) ? '02 // INTRO' : i === maxDeckSlots - 1 ? `0${i + 1} // OUTRO` : `0${i + 1}`)
      : `B-0${i + 1}`;
    const labelBar = document.createElement('div');
    labelBar.className = 'slot-label';
    labelBar.innerHTML = `<span>${labelText}</span>`;

    if (slotHws.length > 0) {
      const hwBadges = document.createElement('div');
      hwBadges.className = 'slot-hw-badges';
      slotHws.forEach((hw) => {
        const pip = document.createElement('span');
        pip.className = 'slot-hw-pip';
        pip.style.setProperty('--hw-c', hw.accent);
        pip.innerHTML = renderHardwareIconSvg(hw.id, 'slot-hw-svg');
        pip.addEventListener('mouseenter', (ev) => {
          ev.stopPropagation();
          showHardwareTooltip(pip, hw.id, i, count);
        });
        pip.addEventListener('mouseleave', hideCardTooltip);
        hwBadges.appendChild(pip);
      });
      hwBadges.addEventListener('mouseenter', () => {
        if (slotHws.length > 1) showSlotEnhancementsTooltip(hwBadges, i, slotHws, i, count);
      });
      labelBar.appendChild(hwBadges);
    }
    slot.appendChild(labelBar);

    slot.addEventListener('dragover', (e) => {
      if (store.dragPayload?.kind !== 'card' && store.dragPayload?.kind !== 'mod') return;
      e.preventDefault();
      slot.classList.add('drag-over');
      if (store.dragPayload?.kind === 'card') {
        const srcLoc = store.dragPayload;
        const srcCard = run[srcLoc.zone]?.[srcLoc.index];
        const dstCard = run[zoneName]?.[i];
        const hybridDef = (srcLoc.zone !== zoneName || srcLoc.index !== i)
          ? getHybridRecipeTarget(srcCard, dstCard, store.settings)
          : null;
        if (hybridDef) {
          showHybridFusionPreview(hybridDef, getCardDef(srcCard?.cardId), getCardDef(dstCard?.cardId), e.clientX, e.clientY);
        } else {
          hideHybridFusionPreview();
        }
      }
    });
    slot.addEventListener('dragleave', (e) => {
      if (e.relatedTarget && slot.contains(e.relatedTarget)) return;
      slot.classList.remove('drag-over');
      hideHybridFusionPreview();
    });
    slot.addEventListener('drop', (e) => {
      e.preventDefault();
      slot.classList.remove('drag-over');
      hideHybridFusionPreview();
      clearMergeHighlights();
      clearHoverMergeHighlights();
      if (store.dragPayload?.kind === 'card') {
        const src = store.dragPayload;
        store.dragPayload = null;
        handleCardDrop(src, { zone: zoneName, index: i });
      } else if (store.dragPayload?.kind === 'mod') {
        const src = store.dragPayload;
        store.dragPayload = null;
        const tl = [];
        if (applyModConsumableToCard(run, src.index, { zone: zoneName, index: i }, tl)) {
          tl.forEach((m) => addLog(m));
          store.audio.playUI('merge');
          store.backdrop.pulse(0.8);
          refreshActiveWorkspace();
        } else {
          tl.forEach((m) => addLog(m));
        }
      }
    });

    if (card) {
      const cardEl = buildCardElement(card, { mode: zoneName === 'deck' ? 'deck' : 'bench', liveStats: null });
      cardEl.draggable = true;

      cardEl.addEventListener('mouseenter', () => {
        showCardTooltip(cardEl, card, i, count, null, { deckSlot: zoneName === 'deck' ? i : null });
        highlightHoverMergeMatches(card, slot, zoneName, i);
        if (zoneName === 'deck') showSynergyOverlay(containerEl, run, i);
      });
      cardEl.addEventListener('mouseleave', () => {
        hideCardTooltip();
        clearHoverMergeHighlights();
        if (zoneName === 'deck') clearSynergyOverlay(containerEl);
      });
      cardEl.addEventListener('dragstart', (e) => {
        hideCardTooltip();
        hideHybridFusionPreview();
        clearHoverMergeHighlights();
        if (zoneName === 'deck') clearSynergyOverlay(containerEl);
        store.dragPayload = { kind: 'card', zone: zoneName, index: i };
        cardEl.classList.add('is-dragging');
        if (e.dataTransfer) e.dataTransfer.effectAllowed = 'move';
        highlightValidCardTargets(store.dragPayload);
      });
      cardEl.addEventListener('dragend', () => {
        cardEl.classList.remove('is-dragging');
        store.dragPayload = null;
        hideHybridFusionPreview();
        clearMergeHighlights();
      });
      slot.appendChild(cardEl);
    } else {
      const empty = document.createElement('div');
      empty.className = 'slot-empty-hint';
      empty.textContent = zoneName === 'deck' ? (i >= maxDeckSlots ? 'SELLADO' : 'CINTA') : 'VACIO';
      slot.appendChild(empty);
    }
    containerEl.appendChild(slot);
  }
}

export function renderHeadSockets(containerEl, zoneName, count, linkedDeckGridEl = null) {
  if (!containerEl) return;
  const run = store.run;
  containerEl.innerHTML = '';
  const list = run[zoneName] || Array(count).fill(null);

  for (let i = 0; i < count; i++) {
    const inst = list[i], def = inst ? getHeadDef(inst.headId) : null;
    const rank = inst?.rank || 1;
    const wrap = document.createElement('div');
    wrap.className = `head-socket-wrap ${def ? 'has-head' : ''}`;
    const socket = document.createElement('div');
    socket.className = 'head-socket';
    socket.dataset.headZone = zoneName;
    socket.dataset.headIndex = i;

    socket.addEventListener('dragover', (e) => { if (store.dragPayload?.kind !== 'head') return; e.preventDefault(); socket.classList.add('drag-over'); });
    socket.addEventListener('dragleave', () => socket.classList.remove('drag-over'));
    socket.addEventListener('drop', (e) => {
      e.preventDefault();
      socket.classList.remove('drag-over');
      clearMergeHighlights();
      clearHoverMergeHighlights();
      if (store.dragPayload?.kind === 'head') {
        const src = store.dragPayload;
        store.dragPayload = null;
        handleHeadDrop(src, { zone: zoneName, index: i });
      }
    });

    if (def) {
      const disc = document.createElement('div');
      disc.className = `head-disc hd-r${def.rarity} hd-rank-${rank}`;
      if (inst.justMerged) { disc.classList.add('merged-anim'); inst.justMerged = false; }
      disc.draggable = true;
      disc.innerHTML = `${renderHeadIconSvg(def.id)}<span class="head-rank-pip">${headRankLabel(rank)}</span>`;
      disc.addEventListener('mouseenter', () => {
        showHeadTooltip(disc, inst, i, count);
        highlightHoverHeadMergeMatches(inst, socket, zoneName, i);
        if (linkedDeckGridEl) showSynergyOverlay(linkedDeckGridEl, run, i);
      });
      disc.addEventListener('mouseleave', () => {
        hideCardTooltip();
        clearHoverMergeHighlights();
        if (linkedDeckGridEl) clearSynergyOverlay(linkedDeckGridEl);
      });
      disc.addEventListener('dragstart', (e) => {
        hideCardTooltip();
        clearHoverMergeHighlights();
        if (linkedDeckGridEl) clearSynergyOverlay(linkedDeckGridEl);
        store.dragPayload = { kind: 'head', zone: zoneName, index: i };
        disc.classList.add('is-dragging');
        if (e.dataTransfer) e.dataTransfer.effectAllowed = 'move';
        highlightValidHeadTargets(store.dragPayload);
      });
      disc.addEventListener('dragend', () => { disc.classList.remove('is-dragging'); store.dragPayload = null; clearMergeHighlights(); });
      socket.appendChild(disc);
    }

    const cap = document.createElement('div');
    cap.className = 'head-socket-caption';
    cap.innerHTML = def ? formatRarityTokens(getHeadShortName(def.id, rank)) : (zoneName === 'deckHeads' ? `MOD 0${i + 1}` : `H-0${i + 1}`);
    wrap.appendChild(socket);
    wrap.appendChild(cap);
    containerEl.appendChild(wrap);
  }
}

export function renderModBench(containerEl) {
  if (!containerEl || !store.run) return;
  const list = store.run.modBench || Array(4).fill(null);
  containerEl.innerHTML = '';

  list.forEach((item, idx) => {
    if (!item) {
      const empty = document.createElement('span');
      empty.className = 'mod-token-empty';
      empty.textContent = `M-0${idx + 1}`;
      containerEl.appendChild(empty);
      return;
    }
    const def = getCardModDef(item.modId);
    if (!def) return;
    const tok = document.createElement('div');
    tok.className = 'mod-token';
    tok.style.setProperty('--mod-c', def.accent);
    tok.draggable = true;
    tok.innerHTML = `${renderModIconSvg(def.id, 'mod-tok-svg')}<span>${def.shortLabel}</span>`;
    tok.addEventListener('mouseenter', () => showModTooltip(tok, def.id, idx, list.length));
    tok.addEventListener('mouseleave', hideCardTooltip);
    tok.addEventListener('dragstart', (e) => {
      hideCardTooltip();
      hideHybridFusionPreview();
      clearHoverMergeHighlights();
      store.dragPayload = { kind: 'mod', index: idx, modId: def.id };
      if (e.dataTransfer) e.dataTransfer.effectAllowed = 'move';
      highlightValidModTargets(def.id);
    });
    tok.addEventListener('dragend', () => { store.dragPayload = null; hideHybridFusionPreview(); clearMergeHighlights(); });
    containerEl.appendChild(tok);
  });
}

export function bindEjectZone(el) {
  if (!el) return;
  el.ondragover = (e) => { if (store.dragPayload) { e.preventDefault(); el.classList.add('drag-over'); hideHybridFusionPreview(); } };
  el.ondragleave = () => el.classList.remove('drag-over');
  el.ondrop = (e) => {
    e.preventDefault();
    el.classList.remove('drag-over');
    hideHybridFusionPreview();
    clearMergeHighlights();
    clearHoverMergeHighlights();
    if (!store.dragPayload || !store.run) return;
    const tl = [];
    if (store.dragPayload.kind === 'card' && ejectCard(store.run, store.dragPayload.zone, store.dragPayload.index, tl)) { tl.forEach((m) => addLog(m)); store.audio.playUI('eject'); store.backdrop.pulse(0.45); }
    else if (store.dragPayload.kind === 'head' && ejectHead(store.run, store.dragPayload.zone, store.dragPayload.index, tl)) { tl.forEach((m) => addLog(m)); store.audio.playUI('eject'); store.backdrop.pulse(0.45); }
    else if (store.dragPayload.kind === 'mod' && store.run.modBench?.[store.dragPayload.index]) {
      const mDef = getCardModDef(store.run.modBench[store.dragPayload.index].modId);
      store.run.modBench[store.dragPayload.index] = null;
      const refund = Math.max(2, Math.floor((mDef?.cost || 5) * 0.4));
      store.run.credits += refund;
      addLog(`[EJECT GRABADO] ${mDef?.name || 'Grabado'} vendido -> +${refund} CR`);
      store.audio.playUI('eject');
    }
    store.dragPayload = null;
    refreshActiveWorkspace();
  };
}
```

### `src/ui/encyclopedia.js` (492 líneas | 24.0 KB)

```javascript
import {
  CARDS, HYBRID_CARDS, SET_META, RARITY_META,
  getCardDef, getCardSets, isHybridCard, cardMatchesSet, getCardUnlockRule, rankLabel,
} from '../data/cards.js';
import { CARD_MODS, renderModIconSvg } from '../data/cardMods.js';
import { HARDWARE_DEFS, renderHardwareIconSvg } from '../data/hardware.js';
import { OPTICAL_HEADS, getHeadDesc, headRankLabel, renderHeadIconSvg } from '../data/heads.js';
import { TAPE_MODES } from '../data/tapes.js';
import { formatCompactNum } from '../engine/combat.js';
import {
  loadProfile, getCollectionSummary, getSetUnlockProgress, isCardUnlocked, isModUnlocked, isHardwareUnlocked,
  isFeatureUnlocked, getFeatureUnlockInfo,
  TAPE_ACHIEVEMENTS, GLOBAL_ACHIEVEMENTS,
} from '../state/profileStore.js';
import { store } from '../state/gameStore.js';
import { buildCardElement, formatPrismDescription } from './boardUI.js';
import { getCardIconSvg, getSetEmblemSvg, renderRarityStarsSvg, UI_ICONS } from './cardIcons.js';

function formatShortDate(ts) {
  if (!ts) return '—';
  try {
    const d = new Date(ts);
    return d.toLocaleDateString('es-ES', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
  } catch {
    return '—';
  }
}

export function initEncyclopedia({ modalEl, tabsEl, progressEl, filterBarEl, gridEl, panelEl, subtitleEl, closeBtn, onSpawnCard, canSpawn }) {
  let activeTab = 'cards';
  let activeCardFilter = 'all';
  let activeHeadFilter = 'all';
  let revealUndiscovered = false;

  const cardFilters = [
    { key: 'all', label: `Todas (${CARDS.length})` },
    { key: 'hybrid', label: `Hibridas (${HYBRID_CARDS.length})` },
    ...Object.entries(SET_META).map(([key, meta]) => ({
      key,
      label: `${meta.label} (${CARDS.filter((c) => !c.isHybrid && c.set === key).length})`,
    })),
  ];

  const headFilters = [
    { key: 'all', label: `Todos (${OPTICAL_HEADS.length})` },
    { key: '2', label: `2* Raros (${OPTICAL_HEADS.filter((h) => h.rarity === 2).length})` },
    { key: '3', label: `3* Epicos (${OPTICAL_HEADS.filter((h) => h.rarity === 3).length})` },
    { key: '4', label: `4* Legendarios (${OPTICAL_HEADS.filter((h) => h.rarity === 4).length})` },
  ];

  function renderHeaderProgress() {
    const sum = getCollectionSummary();
    if (progressEl) {
      progressEl.innerHTML = `
        <span>COLECCION <strong>${sum.pct}%</strong></span>
        <span class="alb-prog-sep">·</span>
        <span>${sum.discoveredCardCount}/${sum.totalCards} CARTAS</span>
        <span class="alb-prog-sep">·</span>
        <span>${sum.discoveredHeadCount}/${sum.totalHeads} CABEZALES</span>
        <span class="alb-prog-sep">·</span>
        <span>${sum.unlockedSetsCount}/6 SETS</span>
      `;
    }
    if (tabsEl) {
      tabsEl.querySelectorAll('button[data-atab]').forEach((btn) => {
        btn.classList.toggle('btn-active', btn.dataset.atab === activeTab);
      });
    }
  }

  function renderCardsTab() {
    const profile = loadProfile();
    const sandbox = canSpawn();
    const showAll = sandbox || revealUndiscovered;
    const discoveredCount = Object.keys(profile.discoveredCards).filter((id) => CARDS.some((c) => c.id === id)).length;

    subtitleEl.textContent = sandbox
      ? `Modo Sandbox activo: clic en cualquier carta para inyectarla en tu bandeja (${discoveredCount}/${CARDS.length} descubiertas)`
      : `Progreso: ${discoveredCount} / ${CARDS.length} cartas (48 base + 15 hibridas por fusion cruzada)`;

    filterBarEl.classList.remove('hidden');
    gridEl.classList.remove('hidden');
    if (panelEl) panelEl.classList.add('hidden');

    filterBarEl.innerHTML = '';
    for (const f of cardFilters) {
      const btn = document.createElement('button');
      btn.className = `btn filter-btn ${activeCardFilter === f.key ? 'active' : ''}`;
      btn.textContent = f.label;
      btn.onclick = () => { activeCardFilter = f.key; renderCardsTab(); };
      filterBarEl.appendChild(btn);
    }

    if (!sandbox) {
      const revBtn = document.createElement('button');
      revBtn.className = `btn filter-btn alb-reveal-btn ${revealUndiscovered ? 'active' : ''}`;
      revBtn.textContent = revealUndiscovered ? 'Ocultar bloqueadas' : 'Ver catalogo completo';
      revBtn.onclick = () => { revealUndiscovered = !revealUndiscovered; renderCardsTab(); };
      filterBarEl.appendChild(revBtn);
    }

    gridEl.innerHTML = '';
    const list = activeCardFilter === 'all'
      ? CARDS
      : activeCardFilter === 'hybrid'
        ? HYBRID_CARDS
        : CARDS.filter((c) => cardMatchesSet(c, activeCardFilter));

    for (const def of list) {
      const disc = profile.discoveredCards[def.id];
      const isDiscovered = !!disc;
      const unlocked = isCardUnlocked(def.id, store.settings);
      const unlockRule = getCardUnlockRule(def.id);

      if ((!isDiscovered || !unlocked) && !showAll) {
        const lockedEl = document.createElement('div');
        lockedEl.className = `album-locked-card set-${def.set} rarity-${def.rarity}`;
        const setBadges = getCardSets(def).map((s) => `<span class="card-set-badge set-badge-${s}">${getSetEmblemSvg(s)}<span>${SET_META[s]?.code || s}</span></span>`).join('');
        const lockTitle = !unlocked ? 'CARTA BLOQUEADA' : isHybridCard(def) ? 'RECETA HIBRIDA' : 'NO DESCUBIERTA';
        const lockHint = !unlocked && unlockRule
          ? `DESBLOQUEO: ${unlockRule.text}`
          : isHybridCard(def)
            ? `Fusiona: ${getCardSets(def).map((s) => SET_META[s]?.label || s).join(' + ')}`
            : `${def.type} · ${def.cost} CR`;

        lockedEl.innerHTML = `
          <div class="alb-lock-top">
            ${isHybridCard(def)
              ? `<div class="hybrid-tier-badge">${UI_ICONS.hybrid}<span>HIBRIDA</span></div>`
              : `<div class="rarity-stars-wrap">${renderRarityStarsSvg(def.rarity)}</div>`}
            <div style="display:flex; gap:4px;">${setBadges}</div>
          </div>
          <div class="alb-lock-center">
            <div class="alb-lock-q">${!unlocked ? UI_ICONS.lock : '?'}</div>
            <div class="alb-lock-label">${lockTitle}</div>
            <div class="alb-lock-sub">${lockHint}</div>
          </div>
        `;
        gridEl.appendChild(lockedEl);
        continue;
      }

      const wrap = document.createElement('div');
      wrap.className = `album-card-cell ${isDiscovered ? 'is-discovered' : 'is-unseen-preview'}`;
      const cardEl = buildCardElement({ cardId: def.id, rank: 1 }, { mode: 'catalog', showCost: true });
      if (sandbox) {
        cardEl.title = 'Clic para inyectar en Bandeja (Sandbox)';
        cardEl.onclick = () => onSpawnCard(def.id);
      } else {
        cardEl.style.cursor = 'default';
      }
      wrap.appendChild(cardEl);

      const metaBar = document.createElement('div');
      metaBar.className = 'album-card-meta';
      if (isDiscovered) {
        metaBar.innerHTML = `
          <span class="alb-meta-ok">MAX ${rankLabel(disc.maxRank || 1)}</span>
          <span>${disc.bestDamage > 0 ? `REC ${formatCompactNum(disc.bestDamage)} LM` : `x${disc.count || 1} vista`}</span>
        `;
      } else if (!unlocked && unlockRule) {
        metaBar.innerHTML = `<span class="alb-meta-unseen">${UI_ICONS.lockXs} ${unlockRule.text}</span>`;
      } else {
        const hybridsOpen = isFeatureUnlocked('hybrids', store.settings);
        metaBar.innerHTML = `<span class="alb-meta-unseen">${isHybridCard(def) ? (hybridsOpen ? 'FORJAR POR FUSION' : `${UI_ICONS.lockXs} ${getFeatureUnlockInfo('hybrids')?.text}`) : 'SIN DESCUBRIR'}</span><span>VISTA PREVIA</span>`;
      }
      wrap.appendChild(metaBar);
      gridEl.appendChild(wrap);
    }
  }

  function renderHeadsTab() {
    const profile = loadProfile();
    const showAll = canSpawn() || revealUndiscovered;
    const discoveredCount = Object.keys(profile.discoveredHeads).filter((id) => OPTICAL_HEADS.some((h) => h.id === id)).length;

    const headsOpen = isFeatureUnlocked('heads', store.settings);
    subtitleEl.textContent = headsOpen
      ? `Cabezales Opticos: ${discoveredCount} / ${OPTICAL_HEADS.length} descubiertos · Fusionables hasta MK.III`
      : `Cabezales Opticos bloqueados — ${getFeatureUnlockInfo('heads')?.text || 'Derrota al primer Jefe (Pista 3/9)'}`;
    filterBarEl.classList.remove('hidden');
    gridEl.classList.add('hidden');
    if (panelEl) panelEl.classList.remove('hidden');

    filterBarEl.innerHTML = '';
    for (const f of headFilters) {
      const btn = document.createElement('button');
      btn.className = `btn filter-btn ${activeHeadFilter === f.key ? 'active' : ''}`;
      btn.textContent = f.label;
      btn.onclick = () => { activeHeadFilter = f.key; renderHeadsTab(); };
      filterBarEl.appendChild(btn);
    }
    const revBtn = document.createElement('button');
    revBtn.className = `btn filter-btn alb-reveal-btn ${revealUndiscovered ? 'active' : ''}`;
    revBtn.textContent = revealUndiscovered ? 'Ocultar bloqueados' : 'Ver todos los cabezales';
    revBtn.onclick = () => { revealUndiscovered = !revealUndiscovered; renderHeadsTab(); };
    filterBarEl.appendChild(revBtn);

    const list = activeHeadFilter === 'all' ? OPTICAL_HEADS : OPTICAL_HEADS.filter((h) => String(h.rarity) === activeHeadFilter);

    panelEl.innerHTML = `<div class="album-heads-grid">${list.map((h) => {
      const disc = profile.discoveredHeads[h.id];
      const unlocked = !!disc;
      if (!unlocked && !showAll) {
        return `
          <div class="album-head-card is-locked">
            <div class="alb-head-top">
              <div class="head-disc hd-r${h.rarity} alb-head-mystery">?</div>
              <div class="alb-head-titles">
                <strong>CABEZAL DESCONOCIDO</strong>
                <div class="alb-head-sub">${renderRarityStarsSvg(h.rarity)}<span>${h.code} · ${h.cost} CR</span></div>
              </div>
            </div>
            <p class="alb-head-desc">Encuentra y compra este cabezal en la Tienda para registrarlo en tu Album.</p>
          </div>
        `;
      }
      const rMeta = RARITY_META[h.rarity] || RARITY_META[2];
      const tiersHtml = [0, 1, 2].map((r) => `<span class="tt-mk-pill ${unlocked && (disc.maxRank || 1) - 1 === r ? 'active' : ''}">${['MK.I', 'MK.II', 'MK.III'][r]}: ${h.mkSummary(r)}</span>`).join('');
      return `
        <div class="album-head-card ${unlocked ? 'is-discovered' : 'is-preview'}">
          <div class="alb-head-top">
            <div class="head-disc hd-r${h.rarity}" style="pointer-events:none; flex-shrink:0;">${renderHeadIconSvg(h.id)}</div>
            <div class="alb-head-titles">
              <div class="alb-head-name-row"><strong>${h.name}</strong><span class="head-offer-cost">${h.cost} CR</span></div>
              <div class="alb-head-sub">${renderRarityStarsSvg(h.rarity)}<span>${rMeta.label} · ${h.code}</span>${unlocked ? `<span class="card-rank-badge">MAX ${headRankLabel(disc.maxRank || 1)}</span>` : '<span class="tag">SIN DESCUBRIR</span>'}</div>
            </div>
          </div>
          <p class="alb-head-desc">${formatPrismDescription(getHeadDesc(h.id, 1))}</p>
          <div class="tt-mk-row">${tiersHtml}</div>
        </div>
      `;
    }).join('')}</div>`;
  }

  function renderModsAndHardwareTab() {
    const profile = loadProfile();
    const modsOpen = isFeatureUnlocked('mods', store.settings);
    const hwOpen = isFeatureUnlocked('hardware', store.settings);
    const modsReq = getFeatureUnlockInfo('mods')?.text || 'Completa tu primera Cinta';
    const hwReq = getFeatureUnlockInfo('hardware')?.text || 'Completa 2 Cintas';

    subtitleEl.textContent = 'Grabados Permanentes de Carta (arrastrables) y Reliquias Globales de Hardware (pasivas)';
    filterBarEl.classList.add('hidden');
    gridEl.classList.add('hidden');
    if (panelEl) panelEl.classList.remove('hidden');

    const modsHtml = CARD_MODS.map((m) => {
      const unlocked = isModUnlocked(m.id, store.settings);
      const seen = Boolean(profile.discoveredMods[m.id]);
      const lockText = !modsOpen ? modsReq : (m.unlockCondition?.text || modsReq);
      return `
        <div class="album-head-card ${seen ? 'is-discovered' : !unlocked ? 'is-locked' : ''}">
          <div class="alb-head-top">
            <div class="alb-svg-emblem" style="--emblem-c:${m.accent};">${unlocked ? renderModIconSvg(m.id) : UI_ICONS.lock}</div>
            <div class="alb-head-titles">
              <div class="alb-head-name-row"><strong>${unlocked ? m.name : 'GRABADO BLOQUEADO'}</strong><span class="head-offer-cost">${m.cost} CR</span></div>
              <div class="alb-head-sub">${unlocked ? (seen ? '<span class="alb-meta-ok">DESCUBIERTO</span>' : '<span class="tag">DISPONIBLE EN TIENDA</span>') : `<span class="tag">${UI_ICONS.lockXs} ${lockText}</span>`}</div>
            </div>
          </div>
          <p class="alb-head-desc">${unlocked ? formatPrismDescription(m.desc) : `Condicion: ${lockText}`}</p>
        </div>
      `;
    }).join('');

    const hwHtml = HARDWARE_DEFS.map((h) => {
      const unlocked = isHardwareUnlocked(h.id, store.settings);
      const seen = Boolean(profile.discoveredHardware[h.id]);
      const lockText = !hwOpen ? hwReq : (h.unlockCondition?.text || hwReq);
      return `
        <div class="album-head-card ${seen ? 'is-discovered' : !unlocked ? 'is-locked' : ''}">
          <div class="alb-head-top">
            <div class="alb-svg-emblem" style="--emblem-c:${h.accent};">${unlocked ? renderHardwareIconSvg(h.id) : UI_ICONS.lock}</div>
            <div class="alb-head-titles">
              <div class="alb-head-name-row"><strong>${unlocked ? h.name : 'HARDWARE BLOQUEADO'}</strong><span class="head-offer-cost">${h.cost} CR</span></div>
              <div class="alb-head-sub">${unlocked ? (seen ? '<span class="alb-meta-ok">INSTALADO</span>' : '<span class="tag">DISPONIBLE EN TIENDA</span>') : `<span class="tag">${UI_ICONS.lockXs} ${lockText}</span>`}</div>
            </div>
          </div>
          <p class="alb-head-desc">${unlocked ? formatPrismDescription(h.desc) : `Condicion: ${lockText}`}</p>
        </div>
      `;
    }).join('');

    panelEl.innerHTML = `
      <div class="album-records-wrap">
        <div class="album-section-heading">GRABADOS PERMANENTES DE CARTA (${CARD_MODS.length})${modsOpen ? '' : ` — ${UI_ICONS.lockXs} ${modsReq}`}</div>
        <div class="album-heads-grid">${modsHtml}</div>
        <div class="album-section-heading">HARDWARE GLOBAL / RELIQUIAS (${HARDWARE_DEFS.length})${hwOpen ? '' : ` — ${UI_ICONS.lockXs} ${hwReq}`}</div>
        <div class="album-heads-grid">${hwHtml}</div>
      </div>
    `;
  }

  function renderRecordsTab() {
    const profile = loadProfile();
    const rec = profile.records;
    const sum = getCollectionSummary();

    subtitleEl.textContent = 'Records globales de Lumens, dominio por cinta y logros desbloqueados';
    filterBarEl.classList.add('hidden');
    gridEl.classList.add('hidden');
    if (panelEl) panelEl.classList.remove('hidden');

    const bestCombatTape = TAPE_MODES.find((m) => m.id === rec.bestSingleCombatLumens?.modeId);
    const highestRoundTape = TAPE_MODES.find((m) => m.id === rec.highestRound?.modeId);

    const kpisHtml = `
      <div class="album-kpi-grid">
        <div class="album-kpi-card kpi-gold">
          <span class="metric-label">RECORD LUMENS (1 COMBATE)</span>
          <strong>${rec.bestSingleCombatLumens?.value > 0 ? `${formatCompactNum(rec.bestSingleCombatLumens.value)} LM` : '—'}</strong>
          <small>${bestCombatTape ? `${bestCombatTape.code} · Pista ${rec.bestSingleCombatLumens.round}` : 'Sin registro'}</small>
        </div>
        <div class="album-kpi-card kpi-cyan">
          <span class="metric-label">RECORD LUMENS (PARTIDA)</span>
          <strong>${rec.bestRunTotalLumens?.value > 0 ? `${formatCompactNum(rec.bestRunTotalLumens.value)} LM` : '—'}</strong>
          <small>Acumulado en una partida</small>
        </div>
        <div class="album-kpi-card kpi-purple">
          <span class="metric-label">PISTA MAS ALTA</span>
          <strong>${rec.highestRound?.value > 0 ? `Pista ${rec.highestRound.value}${rec.highestRound.value > 9 ? ' ∞' : ''}` : '—'}</strong>
          <small>${highestRoundTape ? highestRoundTape.name : 'Sin registro'}</small>
        </div>
        <div class="album-kpi-card">
          <span class="metric-label">VICTORIAS / PARTIDAS</span>
          <strong>${rec.totalVictories || 0} / ${rec.totalRuns || 0}</strong>
          <small>${rec.bossesDefeated || 0} jefes vencidos</small>
        </div>
        <div class="album-kpi-card">
          <span class="metric-label">FUSIONES E HIBRIDAS</span>
          <strong>${(rec.totalMerges || 0) + (rec.totalHeadMerges || 0)}</strong>
          <small>${rec.hybridsCrafted || 0} hibridas forjadas · ${rec.totalHeadMerges || 0} cabezales</small>
        </div>
        <div class="album-kpi-card">
          <span class="metric-label">GRABADOS Y HARDWARE</span>
          <strong>${rec.totalModsApplied || 0} MODS · ${rec.totalHardwareInstalled || 0} HW</strong>
          <small>${sum.discoveredModCount}/${sum.totalMods} grabados · ${sum.discoveredHwCount}/${sum.totalHardware} hardware</small>
        </div>
        <div class="album-kpi-card">
          <span class="metric-label">SETS Y COLECCION</span>
          <strong>${sum.unlockedSetsCount}/6 SETS · ${sum.pct}%</strong>
          <small>${sum.discoveredCardCount}/${sum.totalCards} cartas · ${sum.discoveredHeadCount}/${sum.totalHeads} cabezales</small>
        </div>
      </div>
    `;

    const setProgressRows = getSetUnlockProgress(store.settings);
    const setProgressHtml = `
      <div class="album-section-heading">PROGRESO DE DESBLOQUEO Y DESCUBRIMIENTO POR SET</div>
      <div class="album-set-progress-grid">
        ${setProgressRows.map((sp) => `
          <div class="alb-set-prog-card ${sp.setUnlocked ? '' : 'is-locked'} ${sp.isHybridGroup ? 'is-hybrid-group' : ''}">
            <div class="alb-set-prog-head">
              <span class="alb-set-prog-title">${sp.isHybridGroup ? UI_ICONS.hybrid : getSetEmblemSvg(sp.key)}<span>${sp.label.toUpperCase()}</span></span>
              <span>${sp.setUnlocked ? `${sp.discovered}/${sp.total}` : `${UI_ICONS.lockXs} BLOQ`}</span>
            </div>
            <div class="alb-set-prog-bar">
              <div class="alb-set-prog-unlocked" style="width:${sp.pctUnlocked}%;"></div>
              <div class="alb-set-prog-discovered" style="width:${sp.pctDiscovered}%;"></div>
            </div>
            <div class="alb-set-prog-meta">
              <span>Desbloqueadas: <strong>${sp.unlocked}/${sp.total}</strong></span>
              <span>${sp.isHybridGroup ? 'Forjadas' : 'Descubiertas'}: <strong>${sp.pctDiscovered}%</strong></span>
            </div>
          </div>
        `).join('')}
      </div>
    `;

    const tapesHtml = `
      <div class="album-section-heading">DOMINIO DE CINTAS (${sum.completedTapes} / ${sum.totalTapes})</div>
      <div class="album-tapes-grid">
        ${TAPE_MODES.map((m) => {
          const st = profile.tapeStats[m.id] || {};
          const done = profile.completedModes.includes(m.id);
          const badges = TAPE_ACHIEVEMENTS.map((a) => {
            const ok = (st.achievements || []).includes(a.id);
            return `<span class="tape-ach-pill ${ok ? 'earned' : ''}" title="${a.desc}"><span class="ach-dot">${ok ? UI_ICONS.star4 : UI_ICONS.ringEmpty}</span><span>${a.label}</span></span>`;
          }).join('');
          return `
            <div class="album-tape-row ${done ? 'is-completed' : ''}">
              <div class="alb-tape-head">
                <span class="tag ${done ? 'tag-mastered' : ''}">${done ? `${UI_ICONS.star4} ${m.code}` : m.code}</span>
                <strong>${m.name}</strong>
              </div>
              <div class="alb-tape-stats">
                <span>Record: <strong>${st.bestLumens > 0 ? `${formatCompactNum(st.bestLumens)} LM` : '—'}</strong></span>
                <span>Pista Max: <strong>${st.maxRoundReached > 0 ? `${st.maxRoundReached}${st.maxRoundReached > 9 ? ' ∞' : '/9'}` : '—'}</strong></span>
                <span>Victorias: <strong>${st.clears || 0}</strong></span>
              </div>
              <div class="tape-ach-row">${badges}</div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    const earnedGlobal = profile.globalAchievements || [];
    const achHtml = `
      <div class="album-section-heading">LOGROS GLOBALES (${earnedGlobal.length} / ${GLOBAL_ACHIEVEMENTS.length})</div>
      <div class="album-ach-grid">
        ${GLOBAL_ACHIEVEMENTS.map((a) => {
          const ok = earnedGlobal.includes(a.id);
          return `
            <div class="album-ach-card ${ok ? 'earned' : ''}">
              <div class="alb-ach-icon">${ok ? UI_ICONS.star4 : UI_ICONS.ringEmpty}</div>
              <div>
                <div class="alb-ach-title">${a.label}</div>
                <div class="alb-ach-desc">${a.desc}</div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    panelEl.innerHTML = `<div class="album-records-wrap">${kpisHtml}${setProgressHtml}${tapesHtml}${achHtml}</div>`;
  }

  function renderHistoryTab() {
    const profile = loadProfile();
    const list = profile.runHistory || [];

    subtitleEl.textContent = `Historial de tus ultimas ${list.length} partidas completadas o finalizadas`;
    filterBarEl.classList.add('hidden');
    gridEl.classList.add('hidden');
    if (panelEl) panelEl.classList.remove('hidden');

    if (!list.length) {
      panelEl.innerHTML = `<div class="album-empty-state">Aun no tienes partidas registradas en el historial. Completa o finaliza una cinta para ver tu registro aqui.</div>`;
      return;
    }

    panelEl.innerHTML = `<div class="album-history-list">${list.map((entry) => {
      const outcomeClass = entry.outcome === 'victory' ? 'out-win' : entry.outcome === 'endless_finish' ? 'out-endless' : 'out-loss';
      const outcomeLabel = entry.outcome === 'victory' ? `${UI_ICONS.star4} VICTORIA` : entry.outcome === 'endless_finish' ? `∞ INFINITO P.${entry.roundReached}` : 'DERROTA';
      const setChips = (entry.sets || []).map((s) => `<span class="tag">${SET_META[s]?.code || s}</span>`).join('');
      const deckIcons = (entry.deckSnapshot || []).map((c) => {
        const def = getCardDef(c.cardId);
        if (!def) return '';
        return `<div class="alb-hist-card-chip set-${def.set}" title="${def.name} ${rankLabel(c.rank)}">${getCardIconSvg(def.id, def.set)}<span>${rankLabel(c.rank)}</span></div>`;
      }).join('');

      return `
        <div class="album-history-item ${outcomeClass}">
          <div class="alb-hist-left">
            <div class="alb-hist-top">
              <span class="alb-outcome-pill ${outcomeClass}">${outcomeLabel}</span>
              <strong>${entry.modeName || entry.modeId}</strong>
              ${setChips}
              <span class="alb-hist-date">${formatShortDate(entry.date)}</span>
            </div>
            <div class="alb-hist-metrics">
              <span>Pista: <strong>${entry.roundReached}${entry.endlessMode ? ' ∞' : `/${entry.maxRounds || 9}`}</strong></span>
              <span>Pico: <strong>${formatCompactNum(entry.peakLumens)} LM</strong></span>
              <span>Total: <strong>${formatCompactNum(entry.totalLumens)} LM</strong></span>
              <span>Fusiones: <strong>${entry.totalMerges || 0}</strong></span>
              ${entry.mvpCardName ? `<span>MVP: <strong>${entry.mvpCardName}</strong></span>` : ''}
            </div>
          </div>
          <div class="alb-hist-deck">${deckIcons}</div>
        </div>
      `;
    }).join('')}</div>`;
  }

  function renderActiveTab() {
    renderHeaderProgress();
    if (activeTab === 'cards') renderCardsTab();
    else if (activeTab === 'heads') renderHeadsTab();
    else if (activeTab === 'mods') renderModsAndHardwareTab();
    else if (activeTab === 'records') renderRecordsTab();
    else if (activeTab === 'history') renderHistoryTab();
  }

  if (tabsEl) {
    tabsEl.querySelectorAll('button[data-atab]').forEach((btn) => {
      btn.onclick = () => { activeTab = btn.dataset.atab; renderActiveTab(); };
    });
  }

  closeBtn.onclick = () => modalEl.classList.remove('open');
  modalEl.addEventListener('click', (e) => { if (e.target === modalEl) modalEl.classList.remove('open'); });

  return {
    open(initialTab = 'cards') {
      activeTab = initialTab || 'cards';
      renderActiveTab();
      modalEl.classList.add('open');
    },
  };
}
```

### `src/ui/glossaryUI.js` (184 líneas | 7.1 KB)

```javascript
import { store, $ } from '../state/gameStore.js';
import { getHardwareDef } from '../data/hardware.js';

function getCurrentBwDivisor(run) {
  let div = 10;
  for (const hwId of (run?.hardware || [])) {
    const hw = getHardwareDef(hwId);
    if (hw && typeof hw.getBandwidthDivisor === 'function') div = Math.min(div, hw.getBandwidthDivisor());
  }
  return div;
}

export const GLOSSARY_TERMS = [
  {
    key: 'GAIN',
    title: 'GAIN (Dano Plano por Pulso)',
    accent: '#45ebd0',
    desc: 'Cada punto de GAIN suma <strong>+1 Lumen plano a CADA golpe (pulso)</strong> de cualquier cinta SIGNAL. Se reinicia tras el combate salvo fuentes permanentes.',
    live: (run, snap) => {
      const cur = snap?.gain ?? run?.permGain ?? 0;
      const perm = run?.permGain ?? 0;
      return `Actual: <strong>+${cur} LM/pulso</strong> (Permanente: +${perm})`;
    },
  },
  {
    key: 'BW',
    title: 'BANDWIDTH / BW (Pulsos Globales)',
    accent: '#ff8e52',
    desc: 'Acumulado reciclando cintas [SCRAP] en EJECT o con filtros BW. Cada bloque de BW otorga <strong>+1 Pulso (Hit) adicional a TODAS tus cartas SIGNAL</strong>.',
    live: (run, snap) => {
      const div = snap?.bwDivisor || getCurrentBwDivisor(run);
      const cur = snap?.bandwidth ?? run?.permBandwidth ?? 0;
      const hits = Math.floor(cur / div);
      return `Actual: <strong>${cur} BW</strong> (cada ${div} = +1 Hit) -> <strong>+${hits} Pulsos globales</strong>`;
    },
  },
  {
    key: 'CHARGE',
    title: 'CHARGE (Multiplicador Acumulado)',
    accent: '#a77dff',
    desc: 'Cada carga de CHARGE otorga <strong>+10% multiplicador</strong> (mejorable con Voltage Multiplier) a la siguiente cinta SIGNAL, consumiendose al disparar salvo retencion.',
    live: (run, snap) => {
      const cur = snap?.charge ?? 0;
      return `Actual: <strong>${cur} CHARGE</strong> (+${cur * 10}% mult base al proximo SIGNAL)`;
    },
  },
  {
    key: 'SYNC',
    title: 'SYNC (Cadena Contigua)',
    accent: '#ff9c52',
    desc: 'Iniciada por Sync Clock o Ancla SYNC. Cada SIGNAL adyacente sin huecos ni filtros mantiene viva la cadena y escala rematadores [OUTRO] como Master Out.',
    live: (run, snap) => {
      const cur = snap?.sync ?? 0;
      return `Actual: <strong>${cur} cargas SYNC</strong> (+${Math.floor(cur / 3)} hits potenciales en Master Out)`;
    },
  },
  {
    key: 'ECHO',
    title: '[ECHO] (Resonancia de Copias)',
    accent: '#ffd269',
    desc: 'Las cintas [ECHO] potencian a otras cartas con el mismo nombre o set y alimentan el pozo de dano ECHO absorbido por rematadores como Chromatic Burn.',
    live: (run) => `Fusiones en esta run: <strong>${run?.totalMerges || 0}</strong>`,
  },
  {
    key: 'INTRO',
    title: '[INTRO] y [OUTRO]',
    accent: '#5be2ff',
    desc: '<strong>[INTRO]</strong> se activa en el primer slot (Slot 01). <strong>[OUTRO]</strong> se activa en la ultima cinta ocupada del Deck. Pueden forzarse con Cabezales o Etiquetas.',
    live: () => 'Tip: Coloca buffers [INTRO] al inicio y rematadores [OUTRO] al final.',
  },
  {
    key: 'HYBRID',
    title: 'FUSION HIBRIDA (Cruce de Sets)',
    accent: '#ff7cc8',
    desc: 'Arrastra una cinta base de un Set sobre una de otro Set distinto para forjar una <strong>Carta Hibrida MK.I</strong> que pertenece a ambos sets. Solo sube de MK fusionandola con otra copia identica o con Parches.',
    live: (run) => `Sets activos en esta run: <strong>${(run?.enabledSets || []).map((s) => s.toUpperCase()).join(' + ') || '—'}</strong>`,
  },
];

const GLOSSARY_MAP = Object.fromEntries(GLOSSARY_TERMS.map((t) => [t.key, t]));

let _liveSnap = null;
export function setGlossaryCombatSnapshot(snap) { _liveSnap = snap; }

export function showGlossaryTooltip(anchorEl, termKey) {
  const term = GLOSSARY_MAP[termKey];
  const tip = $('glossary-tooltip');
  if (!term || !tip || !anchorEl) return;

  const liveText = term.live ? term.live(store.run, store.currentScene === 'combat' ? _liveSnap : null) : '';
  tip.style.setProperty('--gl-c', term.accent);
  tip.innerHTML = `
    <div class="gl-tip-title">${term.title}</div>
    <div class="gl-tip-desc">${term.desc}</div>
    ${liveText ? `<div class="gl-tip-live">${liveText}</div>` : ''}
  `;
  tip.classList.add('visible');
  tip.setAttribute('aria-hidden', 'false');

  const rect = anchorEl.getBoundingClientRect();
  const w = tip.offsetWidth || 300, h = tip.offsetHeight || 110, m = 10;
  let left = rect.left + rect.width * 0.5 - w * 0.5;
  left = Math.max(m, Math.min(window.innerWidth - w - m, left));
  let top = rect.bottom + 8;
  if (top + h > window.innerHeight - m) top = Math.max(m, rect.top - h - 8);
  tip.style.left = `${Math.round(left)}px`;
  tip.style.top = `${Math.round(top)}px`;
}

export function hideGlossaryTooltip() {
  const tip = $('glossary-tooltip');
  if (!tip) return;
  tip.classList.remove('visible');
  tip.setAttribute('aria-hidden', 'true');
}

export function bindGlossaryBadges(rootEl = document) {
  rootEl.querySelectorAll('[data-glossary]').forEach((el) => {
    if (el.dataset.glossaryBound) return;
    el.dataset.glossaryBound = '1';
    el.addEventListener('mouseenter', () => showGlossaryTooltip(el, el.dataset.glossary));
    el.addEventListener('mouseleave', hideGlossaryTooltip);
  });
}

export function renderQuickGlossaryPopover() {
  const pop = $('quick-glossary-popover');
  const body = $('quick-glossary-body');
  if (!pop || !body) return;
  const run = store.run;
  const snap = store.currentScene === 'combat' ? _liveSnap : null;

  body.innerHTML = `
    <div class="qg-formula-box">
      <span class="qg-formula-label">FORMULA UNIVERSAL DE COMBATE</span>
      <code>(Base + Plano + GAIN) × Pulsos × (1 + Mult)</code>
    </div>
    <div class="qg-terms-list">
      ${GLOSSARY_TERMS.map((t) => `
        <div class="qg-term-item" style="--gl-c:${t.accent};">
          <div class="qg-term-head">
            <strong class="qg-term-name">${t.title}</strong>
          </div>
          <div class="qg-term-desc">${t.desc}</div>
          ${t.live ? `<div class="qg-term-live">${t.live(run, snap)}</div>` : ''}
        </div>
      `).join('')}
    </div>
  `;
}

export function toggleQuickGlossary(forceState = null) {
  const pop = $('quick-glossary-popover');
  if (!pop) return;
  const willOpen = forceState !== null ? Boolean(forceState) : !pop.classList.contains('open');
  if (willOpen) {
    renderQuickGlossaryPopover();
    pop.classList.add('open');
    pop.setAttribute('aria-hidden', 'false');
  } else {
    pop.classList.remove('open');
    pop.setAttribute('aria-hidden', 'true');
  }
}

export function initGlossaryBindings() {
  document.querySelectorAll('.btn-quick-glossary').forEach((btn) => {
    btn.onclick = (e) => {
      e.stopPropagation();
      store.audio?.playUI('snap');
      toggleQuickGlossary();
    };
  });
  const closeBtn = $('quick-glossary-close');
  if (closeBtn) closeBtn.onclick = () => toggleQuickGlossary(false);

  document.addEventListener('click', (e) => {
    const pop = $('quick-glossary-popover');
    if (pop?.classList.contains('open') && !pop.contains(e.target) && !e.target.closest('.btn-quick-glossary')) {
      toggleQuickGlossary(false);
    }
  });
  bindGlossaryBadges(document);
}
```

### `src/ui/synergyOverlay.js` (183 líneas | 10.8 KB)

```javascript
import { getCardDef, getCardSets } from '../data/cards.js';
import { resolveBossDef } from '../data/bosses.js';

const SET_GRADIENTS = {
  prism:   ['#5be2ff', '#c084fc', '#ff7cc8'],
  relay:   ['#5be2ff', '#9beeff', '#ff7cc8'],
  gain:    ['#45ebd0', '#5eead4', '#6eb2ff'],
  loop:    ['#a77dff', '#c084fc', '#4ceeff'],
  sync:    ['#ff9c52', '#ff7cc8', '#ff62b0'],
  scrap:   ['#ff8e52', '#ffd269', '#4be2f2'],
  dub:     ['#ffd269', '#fde047', '#c484ff'],
  general: ['#93b4ff', '#e2e8f0', '#c5b3ff'],
};

function computeExecutionOrder(run) {
  const boss = resolveBossDef(run.roundEncounter);
  const order = typeof boss?.getExecutionOrder === 'function' ? boss.getExecutionOrder() : [0, 1, 2, 3, 4, 5];
  const disabledSlot = typeof boss?.isSlotBlocked === 'function'
    ? [0, 1, 2, 3, 4, 5].find((s) => boss.isSlotBlocked(s)) ?? -1
    : (typeof boss?.disabledSlot === 'number' ? boss.disabledSlot : -1);
  return { order, disabledSlot, boss };
}

function getOrderNumbers(run) {
  const { order, disabledSlot } = computeExecutionOrder(run);
  const map = {};
  let seq = 1;
  for (const s of order) {
    if (s === disabledSlot) continue;
    if (run.deck[s]) map[s] = seq++;
  }
  return map;
}

function analyzeSlotSynergies(run, srcSlot) {
  const { order, disabledSlot } = computeExecutionOrder(run);
  const card = run.deck[srcSlot];
  const head = (run.deckHeads || [])[srcSlot];
  if (!card && !head) return { links: [], orderNums: {}, disabledSlot };

  const links = [];
  const srcPos = order.indexOf(srcSlot);
  const nextSlots = order.slice(srcPos + 1).filter((s) => s !== disabledSlot && run.deck[s]);
  const prevSlots = order.slice(0, srcPos).filter((s) => s !== disabledSlot && run.deck[s]);
  const findNextSignal = () => nextSlots.find((s) => getCardDef(run.deck[s].cardId)?.type !== 'FILTER');
  const lastOccupied = [...order].reverse().find((s) => s !== disabledSlot && run.deck[s]);

  if (card) {
    const def = getCardDef(card.cardId);
    const set = def.set;
    if (def.id === 'mirror_dub' && prevSlots.length > 0) links.push({ from: srcSlot, to: prevSlots[prevSlots.length - 1], color: 'prism', label: 'CLONA' });
    if (def.id === 're_dub_bridge' && prevSlots.length > 0) links.push({ from: srcSlot, to: prevSlots[prevSlots.length - 1], color: 'dub', label: 'ECO IZQ' });
    if (['lead_in_beam', 'overclock_relay', 'optical_cascade'].includes(def.id)) {
      const target = findNextSignal();
      if (target !== undefined) links.push({ from: srcSlot, to: target, color: 'relay', label: def.id === 'optical_cascade' ? 'RELEVO 100%' : def.id === 'overclock_relay' ? 'BUFF MULT' : 'RELEVO' });
    }
    if (def.id === 'auto_rewind' && srcPos + 1 < order.length) {
      const nxt = order[srcPos + 1];
      if (nxt !== disabledSlot && run.deck[nxt]) links.push({ from: srcSlot, to: nxt, color: 'loop', label: 'RE-DISPARA' });
    }
    if (['static_charge', 'capacitor_bank', 'voltage_multiplier', 'flash_discharge'].includes(def.id)) {
      const target = findNextSignal();
      if (target !== undefined) links.push({ from: srcSlot, to: target, color: 'loop', label: 'CARGA CHG' });
    }
    if (def.id === 'signal_bus') nextSlots.forEach((s) => { if (getCardDef(run.deck[s].cardId)?.type === 'FILTER') links.push({ from: srcSlot, to: s, color: 'loop', label: '+CHARGE' }); });
    if (['lumen_bias', 'spectral_wash', 'pre_amp_bus', 'clock_directive', 'smelt_deck'].includes(def.id)) nextSlots.forEach((s) => { if (getCardDef(run.deck[s].cardId)?.type !== 'FILTER') links.push({ from: srcSlot, to: s, color: set, label: 'BUFEA' }); });
    if (['harmonic_boost', 'feedback_doubler', 'bitrate_converter', 'analog_amp', 'deep_calibration'].includes(def.id)) {
      nextSlots.forEach((s) => {
        const td = getCardDef(run.deck[s].cardId);
        if (td?.tags.includes('GAIN') || td?.type === 'SIGNAL') links.push({ from: srcSlot, to: s, color: 'gain', label: '+GAIN' });
      });
    }
    if (def.set === 'sync') {
      if (def.id === 'master_out') prevSlots.forEach((s) => { if (getCardDef(run.deck[s].cardId)?.set === 'sync') links.push({ from: s, to: srcSlot, color: 'sync', label: 'SYNC' }); });
      else {
        const nextSync = nextSlots.find((s) => getCardDef(run.deck[s].cardId)?.set === 'sync');
        if (nextSync !== undefined) links.push({ from: srcSlot, to: nextSync, color: 'sync', label: 'CADENA SYNC' });
        if (def.id === 'link_relay_b' && lastOccupied !== undefined && lastOccupied !== srcSlot) links.push({ from: srcSlot, to: lastOccupied, color: 'sync', label: 'BUFF OUTRO' });
      }
    }
    if (def.id === 'prism_master') nextSlots.forEach((s) => { const td = getCardDef(run.deck[s].cardId); if (td?.id === 'prism_master' || td?.id === 're_dub_bridge' || td?.id === 'chromatic_burn') links.push({ from: srcSlot, to: s, color: 'dub', label: 'ECO +%' }); });
    if (def.id === 'chromatic_burn') prevSlots.forEach((s) => { if (getCardDef(run.deck[s].cardId)?.tags.includes('ECHO')) links.push({ from: s, to: srcSlot, color: 'dub', label: 'ABSORBE' }); });
    if (def.id === 'prism_finale') prevSlots.forEach((s) => { links.push({ from: s, to: srcSlot, color: 'prism', label: '+% FINALE' }); });
  }

  if (head) {
    if (head.headId === 'rewind_head' && prevSlots.length > 0) links.push({ from: srcSlot, to: prevSlots[prevSlots.length - 1], color: 'loop', label: 'REGRESA' });
    if (head.headId === 'prism_pass_head' || head.headId === 'cascade_lens_head') {
      const target = findNextSignal();
      if (target !== undefined) links.push({ from: srcSlot, to: target, color: 'prism', label: head.headId === 'prism_pass_head' ? 'PASA MULT' : 'CASCADA' });
    }
    if (head.headId === 'echo_mirror_head' && card) {
      const mySet = getCardDef(card.cardId)?.set;
      nextSlots.forEach((s) => { if (getCardDef(run.deck[s].cardId)?.set === mySet) links.push({ from: srcSlot, to: s, color: 'dub', label: 'CABEZAL ECO' }); });
    }
    if (head.headId === 'prism_battery_head') {
      const target = findNextSignal();
      if (target !== undefined) links.push({ from: srcSlot, to: target, color: 'loop', label: 'RETIENE CHG' });
    }
    if (head.headId === 'filter_overdrive_head' && card && getCardDef(card.cardId)?.type === 'FILTER') {
      nextSlots.forEach((s) => { if (getCardDef(run.deck[s].cardId)?.type !== 'FILTER') links.push({ from: srcSlot, to: s, color: 'gain', label: 'ACEL. FILTRO' }); });
    }
    if (head.headId === 'chronos_loop_head') {
      prevSlots.forEach((s) => links.push({ from: s, to: srcSlot, color: 'prism', label: '+CRONOS' }));
    }
  }

  const seen = new Set();
  const uniqueLinks = links.filter((l) => { const k = `${l.from}_${l.to}`; if (seen.has(k) || l.from === l.to) return false; seen.add(k); return true; });
  return { links: uniqueLinks, orderNums: getOrderNumbers(run), disabledSlot };
}

export function clearSynergyOverlay(deckGridEl = null) {
  const layer = document.getElementById('synergy-overlay-layer');
  if (layer) layer.innerHTML = '';
  const root = deckGridEl || document;
  root.querySelectorAll('.slot.syn-source, .slot.syn-target').forEach((s) => s.classList.remove('syn-source', 'syn-target'));
  root.querySelectorAll('.syn-order-pill').forEach((p) => p.remove());
}

export function showSynergyOverlay(deckGridEl, run, srcSlot) {
  clearSynergyOverlay();
  if (!deckGridEl || !run) return;
  const { links, orderNums, disabledSlot } = analyzeSlotSynergies(run, srcSlot);
  const slotEls = Array.from(deckGridEl.children).filter((el) => el.classList.contains('slot'));
  if (!slotEls.length) return;

  slotEls.forEach((sEl, idx) => {
    if (!run.deck[idx]) return;
    const def = getCardDef(run.deck[idx].cardId);
    const pill = document.createElement('div');
    pill.className = 'syn-order-pill';
    if (idx === disabledSlot) { pill.classList.add('syn-blocked'); pill.textContent = 'BLOQUEADO'; }
    else if (orderNums[idx]) {
      pill.textContent = `#${orderNums[idx]} ${def?.type === 'FILTER' ? 'BUFF' : 'ATACA'}`;
      if (idx === srcSlot) pill.classList.add('syn-active');
    }
    sEl.appendChild(pill);
  });

  slotEls[srcSlot]?.classList.add('syn-source');
  links.forEach((l) => { const t = l.to === srcSlot ? l.from : l.to; slotEls[t]?.classList.add('syn-target'); });
  if (!links.length) return;

  const layer = document.getElementById('synergy-overlay-layer');
  if (!layer) return;

  const W = window.innerWidth, H = window.innerHeight;
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'synergy-svg-fixed');
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.setAttribute('width', `${W}`);
  svg.setAttribute('height', `${H}`);

  let defsHtml = `<defs><filter id="synGlow" x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation="2.8" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
  Object.entries(SET_GRADIENTS).forEach(([key, cols]) => {
    defsHtml += `<linearGradient id="synGrad_${key}" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="${cols[0]}"/><stop offset="50%" stop-color="${cols[1]}"/><stop offset="100%" stop-color="${cols[2]}"/></linearGradient><marker id="synArr_${key}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="${cols[2]}"/></marker>`;
  });
  defsHtml += '</defs>';

  let pathsHtml = '';
  links.forEach((l, i) => {
    const aEl = slotEls[l.from], bEl = slotEls[l.to];
    if (!aEl || !bEl) return;
    const aRect = aEl.getBoundingClientRect(), bRect = bEl.getBoundingClientRect();
    const x1 = aRect.left + aRect.width * 0.5, x2 = bRect.left + bRect.width * 0.5;
    const baseY = aRect.top + 8, dist = Math.abs(l.to - l.from);
    const peakY = Math.max(18, baseY - (34 + dist * 16 + (i % 3) * 11));
    const cx = (x1 + x2) * 0.5;
    const d = `M ${x1.toFixed(1)} ${baseY.toFixed(1)} Q ${cx.toFixed(1)} ${peakY.toFixed(1)} ${x2.toFixed(1)} ${baseY.toFixed(1)}`;
    const gKey = SET_GRADIENTS[l.color] ? l.color : 'prism';

    pathsHtml += `<path d="${d}" fill="none" stroke="url(#synGrad_${gKey})" stroke-width="4.2" opacity="0.28" filter="url(#synGlow)"/><path d="${d}" fill="none" stroke="url(#synGrad_${gKey})" stroke-width="2.4" class="syn-arc-flow" marker-end="url(#synArr_${gKey})"/><circle cx="${x1.toFixed(1)}" cy="${baseY.toFixed(1)}" r="4.2" fill="${SET_GRADIENTS[gKey][0]}"/>`;
    if (i < 3) {
      const labelY = Math.max(16, (baseY + peakY) * 0.5 - 3);
      const pillW = Math.max(58, l.label.length * 6.8 + 14);
      pathsHtml += `<g transform="translate(${cx.toFixed(1)}, ${labelY.toFixed(1)})"><rect x="${(-pillW / 2).toFixed(1)}" y="-10" width="${pillW.toFixed(1)}" height="18" rx="9" fill="rgba(10,14,24,0.94)" stroke="${SET_GRADIENTS[gKey][1]}" stroke-width="1.2"/><text x="0" y="2.5" text-anchor="middle" fill="#f3f6fd" font-family="JetBrains Mono, monospace" font-size="9" font-weight="800">${l.label}</text></g>`;
    }
  });

  svg.innerHTML = defsHtml + pathsHtml;
  layer.appendChild(svg);
}
```

### `src/ui/tooltipUI.js` (285 líneas | 12.7 KB)

```javascript
import { store, $ } from '../state/gameStore.js';
import { buildCardTooltipHtml, formatPrismDescription } from './boardUI.js';
import { renderRarityStarsSvg } from './cardIcons.js';
import { RARITY_META, SET_META, getCardDef, getCardSets, isHybridCard } from '../data/cards.js';
import { getCardModDef, renderModIconSvg } from '../data/cardMods.js';
import { getHardwareDef, renderHardwareIconSvg, getSlotHardwareEnhancements } from '../data/hardware.js';
import { getHeadDef, getHeadDesc, headRankIdx, headRankLabel, renderHeadIconSvg } from '../data/heads.js';
import { canMergeCards, canApplyPatch, canMergeHeads, getHybridRecipeTarget } from '../engine/shop.js';
import { isFeatureUnlocked } from '../state/profileStore.js';

let tooltipTimer = null;

export function hideCardTooltip() {
  clearTimeout(tooltipTimer);
  const el = $('card-tooltip');
  if (!el) return;
  el.classList.remove('visible');
  el.setAttribute('aria-hidden', 'true');
}

function positionTooltipOver(targetEl, index, totalCols) {
  const el = $('card-tooltip');
  const rect = targetEl.getBoundingClientRect();
  const ttW = el.offsetWidth || 315, ttH = el.offsetHeight || 190, margin = 12;
  let left = index <= 1 ? rect.left : index >= totalCols - 2 ? rect.right - ttW : rect.left + (rect.width / 2) - (ttW / 2);
  left = Math.max(margin, Math.min(window.innerWidth - ttW - margin, left));
  let top = rect.top - ttH - 12;
  if (top < margin) top = Math.min(window.innerHeight - ttH - margin, rect.bottom + 12);
  el.style.left = `${Math.round(left)}px`;
  el.style.top = `${Math.round(top)}px`;
}

export function showCardTooltip(cardEl, cardInstance, index, totalCols, liveStats = null, { deckSlot = null } = {}) {
  if (store.dragPayload || !cardInstance) return;
  clearTimeout(tooltipTimer);
  tooltipTimer = setTimeout(() => {
    if (store.dragPayload) return;
    const el = $('card-tooltip');
    if (!el) return;
    let slotHardware = [];
    if (deckSlot !== null && store.run) {
      const def = getCardDef(cardInstance.cardId);
      slotHardware = getSlotHardwareEnhancements(store.run, deckSlot, {
        def,
        headInst: (store.run.deckHeads || [])[deckSlot] || null,
        isHybrid: def ? isHybridCard(def) : false,
      });
    }
    el.innerHTML = buildCardTooltipHtml(cardInstance, liveStats, { slotHardware });
    el.classList.add('visible');
    el.setAttribute('aria-hidden', 'false');
    positionTooltipOver(cardEl, index, totalCols);
  }, 65);
}

export function showHeadTooltip(headEl, headInput, index, totalCols) {
  if (store.dragPayload || !headInput) return;
  const headId = typeof headInput === 'string' ? headInput : headInput.headId;
  const rank = typeof headInput === 'string' ? 1 : (headInput.rank || 1);
  const def = getHeadDef(headId);
  if (!def) return;
  clearTimeout(tooltipTimer);
  tooltipTimer = setTimeout(() => {
    if (store.dragPayload) return;
    const el = $('card-tooltip');
    if (!el) return;
    const rMeta = RARITY_META[def.rarity] || RARITY_META[2];
    const r = headRankIdx(rank);
    const mkStrip = [0, 1, 2].map((idx) => {
      const lbl = ['MK.I', 'MK.II', 'MK.III'][idx];
      const txt = typeof def.mkSummary === 'function' ? def.mkSummary(idx) : lbl;
      return `<span class="tt-mk-pill ${r === idx ? 'active' : ''}">${lbl}: ${txt}</span>`;
    }).join('');

    el.innerHTML = `
      <div class="tt-bar tt-rarity-${def.rarity}"></div>
      <div class="tt-head">
        <div class="tt-icon">${renderHeadIconSvg(def.id)}</div>
        <div class="tt-titles">
          <div class="tt-name-row"><strong class="tt-name">${def.name}</strong><span class="card-rank-badge">${headRankLabel(rank)}</span></div>
          <div class="tt-meta-row"><span class="tt-rarity-tag tt-r-${def.rarity}">${renderRarityStarsSvg(def.rarity)}<span>${rMeta.label}</span></span><span class="tag">${def.code}</span></div>
        </div>
      </div>
      <div class="tt-desc">${formatPrismDescription(getHeadDesc(def.id, rank))}</div>
      <div class="tt-mk-row">${mkStrip}</div>
      <div class="tt-hint">Arrastra sobre un cabezal identico del mismo MK para fusionar (hasta MK.III), o a un circulo del Deck.</div>
    `;
    el.classList.add('visible');
    el.setAttribute('aria-hidden', 'false');
    positionTooltipOver(headEl, index, totalCols);
  }, 65);
}

export function showModTooltip(modEl, modId, index = 1, totalCols = 3) {
  if (store.dragPayload || !modId) return;
  const def = getCardModDef(modId);
  if (!def) return;
  clearTimeout(tooltipTimer);
  tooltipTimer = setTimeout(() => {
    if (store.dragPayload) return;
    const el = $('card-tooltip');
    if (!el) return;
    el.innerHTML = `
      <div class="tt-bar tt-rarity-${def.rarity || 2}"></div>
      <div class="tt-head">
        <div class="tt-icon tt-icon-accent" style="--tt-ic:${def.accent};">${renderModIconSvg(def.id, 'tt-svg-lg')}</div>
        <div class="tt-titles">
          <div class="tt-name-row"><strong class="tt-name">${def.name}</strong><span class="card-mod-pill" style="--mod-c:${def.accent};">${def.shortLabel}</span></div>
          <div class="tt-meta-row"><span class="tag">GRABADO PERMANENTE</span><span class="tag">${def.cost} CR</span></div>
        </div>
      </div>
      <div class="tt-desc">${formatPrismDescription(def.desc)}</div>
      <div class="tt-hint">Arrastra este Grabado sobre cualquier cinta de tu Deck o Almacen para aplicarlo permanentemente.</div>
    `;
    el.classList.add('visible');
    el.setAttribute('aria-hidden', 'false');
    positionTooltipOver(modEl, index, totalCols);
  }, 60);
}

export function showHardwareTooltip(hwEl, hwId, index = 2, totalCols = 3) {
  if (store.dragPayload || !hwId) return;
  const def = getHardwareDef(hwId);
  if (!def) return;
  clearTimeout(tooltipTimer);
  tooltipTimer = setTimeout(() => {
    if (store.dragPayload) return;
    const el = $('card-tooltip');
    if (!el) return;
    el.innerHTML = `
      <div class="tt-bar tt-rarity-${def.rarity || 3}"></div>
      <div class="tt-head">
        <div class="tt-icon tt-icon-accent" style="--tt-ic:${def.accent};">${renderHardwareIconSvg(def.id, 'tt-svg-lg')}</div>
        <div class="tt-titles">
          <div class="tt-name-row"><strong class="tt-name">${def.name}</strong><span class="tag">${def.code}</span></div>
          <div class="tt-meta-row"><span class="tag">HARDWARE GLOBAL</span><span class="tag">${def.cost} CR</span></div>
        </div>
      </div>
      <div class="tt-desc">${formatPrismDescription(def.desc)}</div>
      <div class="tt-hint">Efecto pasivo permanente en toda la run. Clic en el slot instalado para venderlo si necesitas espacio.</div>
    `;
    el.classList.add('visible');
    el.setAttribute('aria-hidden', 'false');
    positionTooltipOver(hwEl, index, totalCols);
  }, 60);
}

export function showSlotEnhancementsTooltip(anchorEl, slotIdx, hwList, index = 0, totalCols = 6) {
  if (store.dragPayload || !Array.isArray(hwList) || !hwList.length) return;
  clearTimeout(tooltipTimer);
  tooltipTimer = setTimeout(() => {
    if (store.dragPayload) return;
    const el = $('card-tooltip');
    if (!el) return;
    const rows = hwList.map((h) => `
      <div class="tt-mod-line">
        <span class="tt-mod-seal-badge" style="--mod-c:${h.accent};">${renderHardwareIconSvg(h.id, 'tt-mod-svg')}</span>
        <div class="tt-mod-text"><strong style="color:${h.accent};">${h.name} (${h.code})</strong><span>${formatPrismDescription(h.desc)}</span></div>
      </div>
    `).join('');
    el.innerHTML = `
      <div class="tt-bar tt-rarity-3"></div>
      <div class="tt-head">
        <div class="tt-titles">
          <div class="tt-name-row"><strong class="tt-name">MEJORAS EN SLOT 0${slotIdx + 1}</strong><span class="tag">${hwList.length} ACTIVA${hwList.length > 1 ? 'S' : ''}</span></div>
        </div>
      </div>
      <div class="tt-mods-box tt-hw-box">${rows}</div>
    `;
    el.classList.add('visible');
    el.setAttribute('aria-hidden', 'false');
    positionTooltipOver(anchorEl, index, totalCols);
  }, 55);
}

export function clearHoverMergeHighlights() {
  document.querySelectorAll('.hover-merge-match, .hover-merge-origin, .hover-hybrid-match, .hover-hybrid-recipe-part').forEach((el) => {
    el.classList.remove('hover-merge-match', 'hover-merge-origin', 'hover-hybrid-match', 'hover-hybrid-recipe-part');
    el.removeAttribute('data-hover-merge');
    el.removeAttribute('data-hybrid-label');
    el.removeAttribute('data-recipe-label');
  });
}

export function highlightHoverMergeMatches(probeCard, originEl, originZone, originIndex) {
  clearHoverMergeHighlights();
  const run = store.run;
  if (!run || !probeCard || store.dragPayload) return;
  const activeSceneEl = $(`scene-${store.currentScene === 'combat' ? 'planning' : store.currentScene}`);
  if (!activeSceneEl) return;

  const probeDef = getCardDef(probeCard.cardId);
  const probeIsBase = probeDef && !isHybridCard(probeDef) && probeDef.set !== 'general' && !probeDef.tags?.includes('PATCH');
  const mkRoman = ['', 'MK.I', 'MK.II', 'MK.III', 'MK.IV'];
  let matchCount = 0;

  activeSceneEl.querySelectorAll('.slot[data-zone]').forEach((slotEl) => {
    const z = slotEl.dataset.zone, idx = Number(slotEl.dataset.index);
    if (z === originZone && idx === originIndex) return;
    const other = run[z]?.[idx];
    if (!other) return;
    const otherDef = getCardDef(other.cardId);

    if (canMergeCards(probeCard, other)) {
      slotEl.classList.add('hover-merge-match');
      slotEl.dataset.hoverMerge = `FUSION -> ${mkRoman[other.rank + 1]}`;
      matchCount++;
    } else if (canApplyPatch(probeCard, other)) {
      slotEl.classList.add('hover-merge-match');
      slotEl.dataset.hoverMerge = `MEJORAR -> ${mkRoman[other.rank + 1]}`;
      matchCount++;
    } else if (isFeatureUnlocked('hybrids', store.settings) && (probeCard.rank || 1) === 1 && probeIsBase && otherDef && isHybridCard(otherDef) && getCardSets(otherDef).includes(probeDef.set)) {
      // P2.2: Ya existe una Hibrida y la carta seleccionada es parte de su receta -> brillo sutil de receta
      slotEl.classList.add('hover-hybrid-recipe-part');
      slotEl.dataset.recipeLabel = `RECETA: ${getCardSets(otherDef).map((s) => SET_META[s]?.code || s).join('+')}`;
    } else {
      const hybridTarget = getHybridRecipeTarget(probeCard, other, store.settings);
      if (hybridTarget) {
        slotEl.classList.add('hover-hybrid-match');
        slotEl.dataset.hybridLabel = `HIBRIDA: ${hybridTarget.name}`;
      }
    }
  });

  if (store.currentScene === 'shop' && originZone !== 'shop') {
    activeSceneEl.querySelectorAll('.shop-slot[data-shop-index]').forEach((shopSlotEl) => {
      const sIdx = Number(shopSlotEl.dataset.shopIndex);
      const offer = run.shop?.[sIdx];
      if (!offer || offer.sold) return;
      const def = getCardDef(offer.cardId);
      if (!def) return;
      const shopVirtual = { uid: `shop_probe_${sIdx}`, cardId: offer.cardId, rarity: def.rarity, rank: 1 };
      if (canMergeCards(probeCard, shopVirtual)) {
        shopSlotEl.classList.add('hover-merge-match');
        shopSlotEl.dataset.hoverMerge = 'FUSION -> MK.II';
        matchCount++;
      }
    });
  }

  if (matchCount > 0 && originEl) {
    originEl.classList.add('hover-merge-origin');
    if (originZone === 'shop') originEl.dataset.hoverMerge = `FUSIONABLE (${matchCount})`;
  }
}

export function highlightHoverHeadMergeMatches(probeHead, originEl, originZone, originIndex) {
  clearHoverMergeHighlights();
  const run = store.run;
  if (!run || !probeHead || store.dragPayload) return;
  const activeSceneEl = $(`scene-${store.currentScene === 'combat' ? 'planning' : store.currentScene}`);
  if (!activeSceneEl) return;

  let matchCount = 0;
  activeSceneEl.querySelectorAll('.head-socket[data-head-zone]').forEach((sockEl) => {
    const z = sockEl.dataset.headZone, idx = Number(sockEl.dataset.headIndex);
    if (z === originZone && idx === originIndex) return;
    const other = run[z]?.[idx];
    if (!other) return;
    if (canMergeHeads(probeHead, other)) {
      sockEl.classList.add('hover-merge-match');
      sockEl.dataset.hoverMerge = `FUSION -> ${headRankLabel((other.rank || 1) + 1)}`;
      matchCount++;
    }
  });

  if (store.currentScene === 'shop' && originZone !== 'headShop') {
    activeSceneEl.querySelectorAll('.head-offer-card[data-head-shop-index]').forEach((offerEl) => {
      const sIdx = Number(offerEl.dataset.headShopIndex);
      const offer = run.headShop?.[sIdx];
      if (!offer || offer.sold) return;
      const shopVirtual = { uid: `head_shop_probe_${sIdx}`, headId: offer.headId, rank: 1 };
      if (canMergeHeads(probeHead, shopVirtual)) {
        offerEl.classList.add('hover-merge-match');
        offerEl.dataset.hoverMerge = 'FUSION -> MK.II';
        matchCount++;
      }
    });
  }

  if (matchCount > 0 && originEl) {
    originEl.classList.add('hover-merge-origin');
    if (originZone === 'headShop') originEl.dataset.hoverMerge = `FUSIONABLE (${matchCount})`;
  }
}
```

### `src/ui/traitSidebar.js` (146 líneas | 8.4 KB)

```javascript
import { SET_META, getCardDef, getCardSets } from '../data/cards.js';
import { getSetEmblemSvg } from './cardIcons.js';
import { formatPrismDescription } from './boardUI.js';

export const TFT_SET_DOCS = {
  relay: {
    color: '#5be2ff', color2: '#ff7cc8',
    tagline: 'Transferencia -> Siguiente SIGNAL',
    mechanic: 'Pasa dano plano y multiplicadores de izquierda a derecha hacia la siguiente carta SIGNAL. Escala multiplicativamente en cadena.',
    howToPlay: 'Coloca FILTER globales (Lumen Bias, Spectral Wash) al inicio, encadena Lead-In Beam, Overclock Relay y Optical Cascade en el centro y remata en Slot 06 con Prism Finale.',
    synergy: 'Cruza perfecto con GAIN (infla Optical Cascade antes de transferir todo su dano) y con Cabezales Lente Relevo o Dual.',
    tip: 'Cuantas mas cartas se activen antes de Prism Finale, mayor sera su multiplicador final.',
  },
  gain: {
    color: '#45ebd0', color2: '#6eb2ff',
    tagline: '+1 Lumen por cada Pulso (Hit)',
    mechanic: 'Cada punto de GAIN suma +1 de dano plano a CADA golpe individual de cualquier carta SIGNAL. Se reinicia cada ronda salvo fuentes permanentes.',
    howToPlay: 'Genera GAIN al inicio con Analog Amp, Deep Calibration y Pre-Amp Bus; multiplicalo con Harmonic Boost y Feedback Doubler; remata con multi-hit (Five-Track Array, Strobe Splitter).',
    synergy: 'Escala explosivamente con BANDWIDTH (+Pulsos globales) y con Cabezal Divisor Pulsos (+2 Hits).',
    tip: 'Juega Deep Calibration desde pistas tempranas para acumular GAIN permanente toda la partida.',
  },
  loop: {
    color: '#a77dff', color2: '#4ceeff',
    tagline: 'CHARGE (+10%/carga) y Re-disparo',
    mechanic: 'Las cargas CHARGE otorgan +10% (o mas con Voltage Multiplier) a la siguiente SIGNAL y se consumen al atacar. Auto-Rewind repite la carta a su derecha hasta 99 veces.',
    howToPlay: 'Apila FILTER generadores de CHARGE y coloca Auto-Rewind justo a la izquierda de tu mejor generador o de otro Auto-Rewind; remata al final con Supernova Head.',
    synergy: 'Con fusion manual puedes dejar dos Auto-Rewind MK.I seguidos para multiplicar triggers en cascada.',
    tip: 'Flash Discharge conserva parte del CHARGE al atacar, ideal como puente intermedio.',
  },
  sync: {
    color: '#ff9c52', color2: '#ff62b0',
    tagline: 'Cadena contigua -> Remate OUTRO',
    mechanic: 'Sync Clock abre la cadena SYNC. Cada carta SIGNAL adyacente a su derecha mantiene viva la cadena y suma cargas SYNC. Un hueco vacio o un FILTER rompe la cadena.',
    howToPlay: 'Coloca Sync Clock al inicio, pega Link Relay A/B y Bridge Deck sin huecos ni filtros en medio, y pon Master Out en el ultimo slot [OUTRO].',
    synergy: 'Usa Daisy Booster o el Cabezal Ancla SYNC para meter cartas FILTER sin romper la cadena.',
    tip: 'Usa las lineas SVG en hover para comprobar que ningun hueco corte tu cadena SYNC.',
  },
  scrap: {
    color: '#ff8e52', color2: '#4be2f2',
    tagline: 'Vender [SCRAP] -> +Pulsos globales',
    mechanic: 'Al vender cintas [SCRAP] en EJECT obtienes BANDWIDTH permanente. Cada 10 de BANDWIDTH otorga +1 Pulso (Hit) adicional a TODAS tus cartas SIGNAL toda la partida.',
    howToPlay: 'Compra Blank Reel y Chrome Cassette para reciclarlas en EJECT y subir tu contador permanente; combina con Echo Fire, Bitrate Converter e Infinite Tape.',
    synergy: 'Bitrate Converter transforma tu BANDWIDTH en GAIN masivo y multiplica tus golpes por tu propio dano plano.',
    tip: 'Fusionar una cinta [SCRAP] a MK.II antes de venderla otorga mas del doble de BANDWIDTH.',
  },
  dub: {
    color: '#ffd269', color2: '#c484ff',
    tagline: 'Evolucion al fusionar + [ECHO]',
    mechanic: 'Premia fusionar copias y repetir cartas con el mismo nombre. Raw Master evoluciona a Prism Master al fusionarse y cada Prism Master buffea a todas las copias de su mismo nombre.',
    howToPlay: 'Fusiona Raw Master y Duplicate Seed para fabricar varios Prism Master; colocalos en fila (o clona con Mirror Dub) y cierra con Chromatic Burn para absorber el dano [ECHO].',
    synergy: 'Re-Dub Bridge adopta el nombre [ECHO] de la carta a su izquierda y escala por fusiones totales.',
    tip: 'A veces conviene mantener 2 o 3 Prism Master en fila en lugar de fusionarlos todos.',
  },
  general: {
    color: '#93b4ff', color2: '#c5b3ff',
    tagline: 'Economia, Parches y Clonacion',
    mechanic: 'Cartas neutras compatibles con cualquier mazo: generan Creditos (Coin-Op Tape, Royalty Bonus), mejoran rangos (Parches) o clonan tu mejor carta (Mirror Dub).',
    howToPlay: 'Usa Cold Open para sobrevivir Pistas 1-3 y vendela en Acto II. Arrastra Splice Patch sobre MK.I y Gold Master Patch (4*) sobre MK.II.',
    synergy: 'Mirror Dub a la derecha de tu carta mas fuerte clona motores como Auto-Rewind, Optical Cascade o Prism Master.',
    tip: 'Vende tus 1* obsoletas en EJECT para financiar Cabezales Opticos en Tienda.',
  },
};

export function collectOwnedSets(run) {
  const counts = {};
  if (!run) return [];
  const scan = (arr, isDeck) => {
    (arr || []).forEach((inst) => {
      if (!inst) return;
      const def = getCardDef(inst.cardId);
      if (!def) return;
      for (const setKey of getCardSets(def)) {
        if (!counts[setKey]) counts[setKey] = { set: setKey, deck: 0, bench: 0 };
        if (isDeck) counts[setKey].deck += 1;
        else counts[setKey].bench += 1;
      }
    });
  };
  scan(run.deck, true);
  scan(run.bench, false);
  return Object.values(counts).sort((a, b) => (b.deck - a.deck) || ((b.deck + b.bench) - (a.deck + a.bench)));
}

let _popoverEl = null;
let _hideTimer = null;
function ensurePopover() { if (!_popoverEl) _popoverEl = document.getElementById('trait-popover'); return _popoverEl; }

export function hideTraitPopover() {
  clearTimeout(_hideTimer);
  const pop = ensurePopover();
  if (pop) pop.classList.remove('visible');
}

function showTraitPopover(anchorEl, setKey, counts) {
  const pop = ensurePopover();
  const doc = TFT_SET_DOCS[setKey], meta = SET_META[setKey];
  if (!pop || !doc || !meta) return;
  clearTimeout(_hideTimer);
  pop.style.setProperty('--tr-c1', doc.color);
  pop.style.setProperty('--tr-c2', doc.color2);
  pop.innerHTML = `
    <div class="tp-head">
      <div class="tp-emblem">${getSetEmblemSvg(setKey)}</div>
      <div class="tp-titles"><strong>${meta.label}</strong><span>${doc.tagline}</span></div>
      <span class="tag">${counts.deck} DECK / ${counts.deck + counts.bench} TOT</span>
    </div>
    <div class="tp-block"><div class="tp-label">QUE HACE</div><p>${formatPrismDescription(doc.mechanic)}</p></div>
    <div class="tp-block"><div class="tp-label">COMO JUGARLO</div><p>${formatPrismDescription(doc.howToPlay)}</p></div>
    <div class="tp-block"><div class="tp-label">SINERGIAS</div><p>${formatPrismDescription(doc.synergy)}</p></div>
    <div class="tp-tip"><strong>TIP:</strong> ${formatPrismDescription(doc.tip)}</div>
  `;
  pop.classList.add('visible');
  const rect = anchorEl.getBoundingClientRect();
  const popW = pop.offsetWidth || 340, popH = pop.offsetHeight || 290;
  const onRightSide = rect.left > window.innerWidth * 0.45;
  const targetLeft = onRightSide
    ? Math.max(12, rect.left - popW - 12)
    : Math.min(window.innerWidth - popW - 12, rect.right + 12);
  pop.style.left = `${Math.round(targetLeft)}px`;
  pop.style.top = `${Math.round(Math.max(12, Math.min(window.innerHeight - popH - 12, rect.top - 10)))}px`;
}

export function renderTraitSidebar(containerEl, run) {
  if (!containerEl || !run) return;
  const items = collectOwnedSets(run);
  if (!items.length) { containerEl.innerHTML = `<div class="trait-empty">Sin cintas activas</div>`; return; }

  containerEl.innerHTML = `<div class="trait-sidebar-title">ARQUETIPOS ACTIVOS</div>`;
  for (const item of items) {
    const meta = SET_META[item.set], doc = TFT_SET_DOCS[item.set] || TFT_SET_DOCS.general;
    const pill = document.createElement('div');
    pill.className = `trait-pill ${item.deck > 0 ? 'active-in-deck' : 'bench-only'}`;
    pill.style.setProperty('--tr-c1', doc.color);
    pill.style.setProperty('--tr-c2', doc.color2);
    pill.innerHTML = `
      <div class="trait-hex">${getSetEmblemSvg(item.set)}</div>
      <div class="trait-info">
        <div class="trait-name-row"><span class="trait-name">${meta.label}</span><span class="trait-count">${item.deck}</span></div>
        <div class="trait-sub">${doc.tagline}</div>
      </div>
    `;
    pill.addEventListener('mouseenter', () => showTraitPopover(pill, item.set, item));
    pill.addEventListener('mouseleave', () => { _hideTimer = setTimeout(hideTraitPopover, 80); });
    containerEl.appendChild(pill);
  }
}
```

### `tools/generate-card-bases.ps1` (155 líneas | 7.0 KB)

```powershell
param(
  [string]$OutDir = (Join-Path (Split-Path $PSScriptRoot -Parent) 'assets\cards')
)

Add-Type -AssemblyName System.Drawing
New-Item -ItemType Directory -Force -Path $OutDir | Out-Null

$W = 300
$H = 420

$Sets = @{
  general = @{ LT=@(248,250,255); LB=@(224,230,240); DT=@(44,50,64); DB=@(20,24,34); A1=@(115,222,255); A2=@(205,165,255); LN=@(142,155,178) }
  relay   = @{ LT=@(250,253,255); LB=@(226,234,249); DT=@(40,52,72); DB=@(24,24,42); A1=@(88,232,255);  A2=@(255,126,208); LN=@(120,162,210) }
  gain    = @{ LT=@(244,252,252); LB=@(218,236,238); DT=@(30,54,58); DB=@(16,28,34); A1=@(72,238,205);  A2=@(106,196,255); LN=@(98,164,170)  }
  loop    = @{ LT=@(247,244,255); LB=@(224,220,248); DT=@(46,38,72); DB=@(22,18,40); A1=@(168,124,255); A2=@(92,236,255);  LN=@(138,128,198) }
  sync    = @{ LT=@(253,247,246); LB=@(235,226,235); DT=@(62,42,54); DB=@(30,20,30); A1=@(255,178,96);  A2=@(255,110,194); LN=@(184,142,166) }
  scrap   = @{ LT=@(243,245,249); LB=@(216,222,232); DT=@(46,48,56); DB=@(22,24,30); A1=@(255,148,96);  A2=@(88,224,236);  LN=@(134,146,164) }
  dub     = @{ LT=@(253,250,245); LB=@(236,230,226); DT=@(58,50,46); DB=@(28,24,28); A1=@(255,214,116); A2=@(214,138,255); LN=@(176,160,152) }
}

function New-Pt([int]$x, [int]$y) { New-Object System.Drawing.Point($x, $y) }
function New-Col([int]$a, $rgb) { [System.Drawing.Color]::FromArgb($a, [int]$rgb[0], [int]$rgb[1], [int]$rgb[2]) }
function New-Pen([int]$a, $rgb, [float]$w = 1.5) { New-Object System.Drawing.Pen((New-Col $a $rgb), $w) }

function New-RoundPath([float]$x, [float]$y, [float]$w, [float]$h, [float]$r) {
  $gp = New-Object System.Drawing.Drawing2D.GraphicsPath
  [float]$d = $r * 2
  $gp.AddArc($x, $y, $d, $d, [float]180, [float]90)
  $gp.AddArc([float]($x + $w - $d), $y, $d, $d, [float]270, [float]90)
  $gp.AddArc([float]($x + $w - $d), [float]($y + $h - $d), $d, $d, [float]0, [float]90)
  $gp.AddArc($x, [float]($y + $h - $d), $d, $d, [float]90, [float]90)
  $gp.CloseFigure()
  return $gp
}

function Render-Base([string]$k, [hashtable]$s, [bool]$dk) {
  $bmp = New-Object System.Drawing.Bitmap($W, $H, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.Clear([System.Drawing.Color]::Transparent)
  $g.SetClip((New-RoundPath 0 0 ($W - 1) ($H - 1) 16))

  $cT   = if ($dk) { $s.DT } else { $s.LT }
  $cB   = if ($dk) { $s.DB } else { $s.LB }
  $ea   = if ($dk) { 58 } else { 44 }
  $shA  = if ($dk) { 24 } else { 76 }
  $scA  = if ($dk) { 14 } else { 12 }
  $wA   = if ($dk) { 46 } else { 96 }
  $wRgb = if ($dk) { @(14,18,28) } else { @(255,255,255) }
  $pWA  = if ($dk) { 75 } else { 165 }
  $rimA = if ($dk) { 95 } else { 215 }
  $suf  = if ($dk) { '_dark' } else { '' }

  $bg = New-Object System.Drawing.Drawing2D.LinearGradientBrush((New-Pt 0 0), (New-Pt $W $H), (New-Col 255 $cT), (New-Col 255 $cB))
  $g.FillRectangle($bg, 0, 0, $W, $H)

  $bL = New-Object System.Drawing.Drawing2D.LinearGradientBrush((New-Pt 0 0), (New-Pt 85 0), (New-Col $ea $s.A1), (New-Col 0 $s.A1))
  $g.FillRectangle($bL, 0, 0, 85, $H)

  $bR = New-Object System.Drawing.Drawing2D.LinearGradientBrush((New-Pt ($W - 85) 0), (New-Pt $W 0), (New-Col 0 $s.A2), (New-Col $ea $s.A2))
  $g.FillRectangle($bR, ($W - 85), 0, 85, $H)

  [System.Drawing.Point[]]$sh = @((New-Pt -20 260), (New-Pt 210 -20), (New-Pt 290 -20), (New-Pt 40 310))
  $g.FillPolygon((New-Object System.Drawing.SolidBrush((New-Col $shA @(255,255,255)))), $sh)

  $sp = New-Pen $scA @(255,255,255) 1
  for ($y = 4; $y -lt $H; $y += 4) { $g.DrawLine($sp, 0, $y, $W, $y) }

  $well = New-RoundPath 18 52 ($W - 36) 174 14
  $g.FillPath((New-Object System.Drawing.SolidBrush((New-Col $wA $wRgb))), $well)
  $g.DrawPath((New-Pen 90 $s.LN 1.2), $well)

  $pL = New-Pen 80 $s.LN 1.3
  $p1 = New-Pen 130 $s.A1 2.0
  $p2 = New-Pen 130 $s.A2 2.0
  $pW = New-Pen $pWA @(255,255,255) 1.5
  $cx = 150; $cy = 139

  switch ($k) {
    'general' {
      $g.DrawRectangle($pL, 42, 76, 216, 126)
      $g.DrawEllipse($p1, ($cx - 56), ($cy - 24), 48, 48)
      $g.DrawEllipse($p2, ($cx + 8),  ($cy - 24), 48, 48)
      $g.DrawLine($pW, ($cx - 8), $cy, ($cx + 8), $cy)
    }
    'relay' {
      [System.Drawing.Point[]]$d = @((New-Pt $cx 66), (New-Pt ($cx + 72) $cy), (New-Pt $cx 212), (New-Pt ($cx - 72) $cy))
      $g.DrawPolygon($p1, $d)
      $g.DrawLine($p1, 20, 206, 280, 72)
      $g.DrawLine($p2, 20, 215, 280, 81)
      $g.DrawLine($pW, 20, 197, 280, 63)
    }
    'gain' {
      foreach ($rad in @(36, 56, 76)) {
        $g.DrawEllipse($pL, ($cx - $rad), ($cy - $rad), ($rad * 2), ($rad * 2))
      }
      for ($i = 0; $i -lt 9; $i++) {
        $bx = 42 + ($i * 27)
        $bh = 18 + (($i % 3) * 14)
        $pBar = if ($i % 2 -eq 0) { $p1 } else { $p2 }
        $g.DrawLine($pBar, $bx, 216, $bx, (216 - $bh))
      }
    }
    'loop' {
      $g.DrawArc($p1, [float]($cx - 74), [float]($cy - 54), [float]148, [float]108, [float]18, [float]144)
      $g.DrawArc($p2, [float]($cx - 74), [float]($cy - 54), [float]148, [float]108, [float]198, [float]144)
      $g.DrawEllipse($pW, ($cx - 46), ($cy - 46), 92, 92)
      $g.DrawLine($p1, 22, $cy, 62, $cy)
      $g.DrawLine($p2, 238, $cy, 278, $cy)
    }
    'sync' {
      $g.DrawLine($p1, 0, $cy, ($cx - 58), $cy)
      $g.DrawLine($p2, ($cx + 58), $cy, $W, $cy)
      [System.Drawing.Point[]]$hex = for ($i = 0; $i -lt 6; $i++) {
        $ang = [Math]::PI * (60 * $i) / 180.0
        New-Pt ([int]($cx + 58 * [Math]::Cos($ang))) ([int]($cy + 58 * [Math]::Sin($ang)))
      }
      $g.DrawPolygon($p1, $hex)
      $g.DrawEllipse($p2, ($cx - 38), ($cy - 38), 76, 76)
    }
    'scrap' {
      for ($i = -2; $i -le 5; $i++) {
        $x0 = 24 + ($i * 42)
        $g.DrawLine($pL, $x0, 56, ($x0 + 62), 222)
      }
      $g.FillRectangle((New-Object System.Drawing.SolidBrush((New-Col 30 $s.A1))), 22, 126, ($W - 44), 26)
      $g.DrawRectangle($p2, 22, 126, ($W - 44), 26)
    }
    'dub' {
      $g.DrawPath($p1, (New-RoundPath ($cx - 64) ($cy - 54) 104 100 12))
      $g.DrawPath($pW, (New-RoundPath ($cx - 52) ($cy - 48) 104 100 12))
      $g.DrawPath($p2, (New-RoundPath ($cx - 40) ($cy - 42) 104 100 12))
    }
  }

  $tp = New-Pen 145 $s.LN 2
  $g.DrawLine($tp, 12, 12, 26, 12); $g.DrawLine($tp, 12, 12, 12, 26)
  $g.DrawLine($tp, ($W - 12), 12, ($W - 26), 12); $g.DrawLine($tp, ($W - 12), 12, ($W - 12), 26)
  $g.DrawLine($tp, 12, ($H - 12), 26, ($H - 12)); $g.DrawLine($tp, 12, ($H - 12), 12, ($H - 26))
  $g.DrawLine($tp, ($W - 12), ($H - 12), ($W - 26), ($H - 12)); $g.DrawLine($tp, ($W - 12), ($H - 12), ($W - 12), ($H - 26))
  $g.DrawLine($pL, 20, ($H - 46), ($W - 20), ($H - 46))
  $g.DrawPath((New-Pen $rimA @(255,255,255) 2), (New-RoundPath 2 2 ($W - 5) ($H - 5) 15))

  $outFile = Join-Path $OutDir ("base_" + $k + $suf + ".png")
  $bmp.Save($outFile, [System.Drawing.Imaging.ImageFormat]::Png)
  $g.Dispose()
  $bmp.Dispose()
}

foreach ($k in $Sets.Keys) {
  Render-Base $k $Sets[$k] $false
  Render-Base $k $Sets[$k] $true
}

Write-Host "[PRISM TAPE] 14 bases PNG generadas en $OutDir"
```
