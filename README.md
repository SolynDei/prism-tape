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
