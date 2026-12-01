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

export class PrismBackdrop {
  constructor(canvas) {
    this.canvas = canvas;
    this.gl = canvas.getContext('webgl2', { antialias: true, alpha: false });
    this.mouse = [0.5, 0.5];
    this.burst = 0;
    this.enabled = true;
    this.startTime = performance.now();
    this.program = null;
    this.uniforms = {};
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
    if (!this.gl) return;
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
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;

    this.program = prog;
    this.uniforms = {
      uResolution: gl.getUniformLocation(prog, 'uResolution'),
      uTime: gl.getUniformLocation(prog, 'uTime'),
      uMouse: gl.getUniformLocation(prog, 'uMouse'),
      uBurst: gl.getUniformLocation(prog, 'uBurst'),
      uLightMode: gl.getUniformLocation(prog, 'uLightMode'),
    };
    this.resize();
    this._loop();
  }

  _compile(type, source) {
    const gl = this.gl;
    const s = gl.createShader(type);
    gl.shaderSource(s, source);
    gl.compileShader(s);
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
  }

  resize() {
    if (!this.gl) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    this.canvas.width = Math.floor(window.innerWidth * dpr);
    this.canvas.height = Math.floor(window.innerHeight * dpr);
    this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
  }

  pulse(strength = 0.7) { this.burst = Math.min(1.6, this.burst + strength); }
  setEnabled(on) { this.enabled = !!on; document.body.classList.toggle('no-shader', !this.enabled); }

  _loop() {
    const gl = this.gl;
    if (this.program && gl && this.enabled) {
      const elapsed = (performance.now() - this.startTime) * 0.001;
      this.burst *= 0.92;
      gl.useProgram(this.program);
      gl.uniform2f(this.uniforms.uResolution, this.canvas.width, this.canvas.height);
      gl.uniform1f(this.uniforms.uTime, elapsed);
      gl.uniform2f(this.uniforms.uMouse, this.mouse[0], this.mouse[1]);
      gl.uniform1f(this.uniforms.uBurst, this.burst);
      gl.uniform1f(this.uniforms.uLightMode, 0.0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    requestAnimationFrame(() => this._loop());
  }
}