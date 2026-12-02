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
