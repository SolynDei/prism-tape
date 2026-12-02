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
