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
