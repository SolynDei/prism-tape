// ============================================================================
// PRISM TAPE // WebGPU (WGSL) Starter Shader
// Listo para futuros efectos de partículas, bloom y dispersión prismática GPU
// ============================================================================

struct Uniforms {
    resolution : vec2<f32>,
    time       : f32,
    burst      : f32,
    mouse      : vec2<f32>,
    lightMode  : f32,
    _pad       : f32,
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

fn spectral_band(x : f32) -> vec3<f32> {
    // Dispersión arcoíris suave basada en cosenos (Iq palette)
    let a = vec3<f32>(0.82, 0.84, 0.88);
    let b = vec3<f32>(0.28, 0.28, 0.30);
    let c = vec3<f32>(1.0, 1.0, 1.0);
    let d = vec3<f32>(0.00, 0.33, 0.67);
    return a + b * cos(6.28318 * (c * x + d));
}

@fragment
fn fs_main(in : VertexOut) -> @location(0) vec4<f32> {
    let aspect = u.resolution.x / max(u.resolution.y, 1.0);
    let uv = (in.uv - vec2<f32>(0.5, 0.5)) * vec2<f32>(aspect, 1.0);

    let wave = sin(uv.x * 4.0 + u.time) * cos(uv.y * 3.0 - u.time * 0.7);
    let edge = 0.04 / (abs(wave) + 0.035);
    let prism = spectral_band(wave * 0.5 + u.time * 0.15) * edge * (0.4 + u.burst * 0.5);

    let baseDark = vec3<f32>(0.07, 0.08, 0.10);
    let baseSilver = vec3<f32>(0.90, 0.92, 0.95);
    let bg = mix(baseDark, baseSilver, u.lightMode);

    return vec4<f32>(clamp(bg + prism * 0.35, vec3<f32>(0.0), vec3<f32>(1.0)), 1.0);
}
