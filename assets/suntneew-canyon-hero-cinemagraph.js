// Multi-Slide WebGL2 Locked-Tripod 2.5D Cinemagraph Renderer for Canyon Screen 1
// - Underlying photography pixels are 100.0% static (ZERO UV warp / ZERO ghosting).
// - Supports 3 slides with GPU 320ms cross-dissolve, per-slide atmospheric parameters,
//   5-tap contrast-adaptive micro-sharpen, and 8.0s seamless cycle auto-advance.

const VERT_SRC = `#version 300 es
precision highp float;
layout(location = 0) in vec2 a_pos;
out vec2 v_ndc;
void main() {
  v_ndc = a_pos;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`;

const FRAG_SRC = `#version 300 es
precision highp float;

in vec2 v_ndc;
out vec4 outColor;

uniform sampler2D u_currPhoto;
uniform sampler2D u_currMask;
uniform sampler2D u_prevPhoto;
uniform sampler2D u_prevMask;

uniform vec2 u_viewSize;
uniform vec2 u_currImgSize;
uniform vec2 u_prevImgSize;
uniform vec2 u_currFocus;
uniform vec2 u_prevFocus;

uniform vec3 u_currMistColor;
uniform vec3 u_currParams; // (mistAmp, dappleAmp, goboScale)
uniform vec3 u_prevMistColor;
uniform vec3 u_prevParams;

uniform float u_time;
uniform float u_mix; // 1.0 = fully current slide, 0.0..1.0 during cross-dissolve

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 4; i++) {
    v += amp * noise(p);
    p = p * 2.04 + vec2(17.1, 31.7);
    amp *= 0.5;
  }
  return v;
}

vec2 coverUv(vec2 ndc, vec2 imgSize, vec2 focus) {
  vec2 px = vec2(0.5 + 0.5 * ndc.x, 0.5 - 0.5 * ndc.y) * u_viewSize;
  float coverScale = max(u_viewSize.x / imgSize.x, u_viewSize.y / imgSize.y);
  return focus + (px - focus * u_viewSize) / (imgSize * coverScale);
}

vec3 sampleCrisp(sampler2D tex, vec2 uv, vec2 imgSize) {
  vec2 texel = 1.0 / imgSize;
  vec3 c = texture(tex, uv).rgb;
  vec3 n = texture(tex, uv + vec2(0.0, -texel.y)).rgb;
  vec3 s = texture(tex, uv + vec2(0.0, texel.y)).rgb;
  vec3 e = texture(tex, uv + vec2(texel.x, 0.0)).rgb;
  vec3 w = texture(tex, uv + vec2(-texel.x, 0.0)).rgb;
  vec3 mn = min(c, min(min(n, s), min(e, w)));
  vec3 mx = max(c, max(max(n, s), max(e, w)));
  vec3 avg = 0.25 * (n + s + e + w);
  return clamp(c + (c - avg) * 0.16, mn, mx);
}

vec3 renderLayer(
  sampler2D photoTex,
  sampler2D maskTex,
  vec2 imgSize,
  vec2 focus,
  vec3 mistColor,
  vec3 params,
  float cyc,
  float phaseA,
  float phaseB,
  float blend
) {
  vec2 uv = coverUv(v_ndc, imgSize, focus);
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
    return vec3(0.08, 0.09, 0.11);
  }

  vec3 col = sampleCrisp(photoTex, uv, imgSize);
  vec3 m = texture(maskTex, uv).rgb;
  float mistMask = m.r;
  float dappleMask = m.g;
  float glintMask = m.b;

  float mistAmp = params.x;
  float dappleAmp = params.y;
  float goboScale = params.z;

  if (mistMask > 0.002 && mistAmp > 0.0) {
    float lumaMask = smoothstep(0.20, 0.62, dot(col, vec3(0.3333)));
    float wispA = fbm(uv * vec2(4.2, 8.2) - vec2(phaseA * 1.45, phaseA * 0.10));
    float wispB = fbm(uv * vec2(4.2, 8.2) - vec2(phaseB * 1.45, phaseB * 0.10) + vec2(4.2, 1.9));
    float wisp = smoothstep(0.34, 0.82, mix(wispA, wispB, blend));
    float veilOpacity = wisp * mistAmp * mistMask * (0.28 + 0.72 * lumaMask);
    col = mix(col, mistColor, veilOpacity);
  }

  if (dappleMask > 0.002 || glintMask > 0.002) {
    vec2 gPos = uv * vec2(goboScale, goboScale * 0.88);
    float nA = fbm(gPos - vec2(phaseA * 1.15, phaseA * 0.42));
    float nB = fbm(gPos - vec2(phaseB * 1.15, phaseB * 0.42) + vec2(3.7, 2.1));
    float wave = mix(nA, nB, blend);
    float breath = sin(6.28318530718 * cyc + uv.x * 2.2 - uv.y * 1.1) * 0.25;
    float gobo = clamp((wave - 0.5) * 1.9 + breath, -1.0, 1.0);

    float lumShift = gobo * dappleAmp * dappleMask;
    vec3 daylightTint = mix(vec3(0.968, 0.982, 1.008), vec3(1.036, 1.014, 0.978), gobo * 0.5 + 0.5);
    col = col * mix(vec3(1.0), daylightTint * (1.0 + lumShift), dappleMask);

    float specBoost = max(0.0, gobo) * 0.032 * glintMask;
    col += col * specBoost;
  }

  return clamp(col, 0.0, 1.0);
}

void main() {
  float cyc = fract(u_time / 8.0);
  float phaseA = cyc;
  float phaseB = fract(cyc + 0.5);
  float blend = 0.5 - 0.5 * cos(6.28318530718 * phaseA);

  vec3 currCol = renderLayer(
    u_currPhoto, u_currMask, u_currImgSize, u_currFocus, u_currMistColor, u_currParams,
    cyc, phaseA, phaseB, blend
  );

  if (u_mix >= 0.999) {
    outColor = vec4(currCol, 1.0);
    return;
  }

  vec3 prevCol = renderLayer(
    u_prevPhoto, u_prevMask, u_prevImgSize, u_prevFocus, u_prevMistColor, u_prevParams,
    cyc, phaseA, phaseB, blend
  );
  outColor = vec4(mix(prevCol, currCol, smoothstep(0.0, 1.0, u_mix)), 1.0);
}`;

function compileShader(gl, type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    const err = gl.getShaderInfoLog(s);
    gl.deleteShader(s);
    throw new Error('Shader compile failed: ' + err);
  }
  return s;
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Failed to load ' + src));
    img.src = src;
  });
}

function createTexture(gl, img, anisoExt) {
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  if (anisoExt) {
    const maxAniso = gl.getParameter(anisoExt.MAX_TEXTURE_MAX_ANISOTROPY_EXT) || 4;
    gl.texParameterf(gl.TEXTURE_2D, anisoExt.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(4, maxAniso));
  }
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
  return tex;
}

export async function createHeroCinemagraph({ canvas, slides, onProgress, onSlideAuto, onReady, onFallback }) {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, preserveDrawingBuffer: false, powerPreference: 'default' });
  if (!gl || !slides?.length) {
    onFallback?.('webgl2-unavailable');
    return null;
  }

  let program;
  try {
    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      throw new Error(gl.getProgramInfoLog(program));
    }
  } catch (err) {
    onFallback?.(err.message);
    return null;
  }

  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  const vbo = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const anisoExt = gl.getExtension('EXT_texture_filter_anisotropic');
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);

  const gpuSlides = new Array(slides.length).fill(null);
  const loadSlideAssets = async (idx) => {
    const cfg = slides[idx];
    const [photoImg, maskImg] = await Promise.all([loadImage(cfg.photoSrc), loadImage(cfg.maskSrc)]);
    gpuSlides[idx] = {
      texPhoto: createTexture(gl, photoImg, anisoExt),
      texMask: createTexture(gl, maskImg, null),
      imgSize: [photoImg.naturalWidth, photoImg.naturalHeight],
      focus: cfg.focus || [0.5, 0.5],
      mistColor: cfg.mistColor || [0.72, 0.78, 0.84],
      params: [cfg.mistAmp ?? 0.065, cfg.dappleAmp ?? 0.055, cfg.goboScale ?? 2.4]
    };
  };

  try {
    await loadSlideAssets(0);
  } catch (err) {
    onFallback?.(err.message);
    return null;
  }

  // Defer background preloading of slides 1..N until after initial page load & idle
  const scheduleBgPreload = () => {
    const run = () => {
      Promise.all(slides.slice(1).map((_, i) => loadSlideAssets(i + 1).catch(() => {})));
    };
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(run, { timeout: 2500 });
    } else {
      window.setTimeout(run, 800);
    }
  };
  if (document.readyState === 'complete') {
    scheduleBgPreload();
  } else {
    window.addEventListener('load', scheduleBgPreload, { once: true });
  }

  const uCurrPhoto = gl.getUniformLocation(program, 'u_currPhoto');
  const uCurrMask = gl.getUniformLocation(program, 'u_currMask');
  const uPrevPhoto = gl.getUniformLocation(program, 'u_prevPhoto');
  const uPrevMask = gl.getUniformLocation(program, 'u_prevMask');
  const uViewSize = gl.getUniformLocation(program, 'u_viewSize');
  const uCurrImgSize = gl.getUniformLocation(program, 'u_currImgSize');
  const uPrevImgSize = gl.getUniformLocation(program, 'u_prevImgSize');
  const uCurrFocus = gl.getUniformLocation(program, 'u_currFocus');
  const uPrevFocus = gl.getUniformLocation(program, 'u_prevFocus');
  const uCurrMistColor = gl.getUniformLocation(program, 'u_currMistColor');
  const uCurrParams = gl.getUniformLocation(program, 'u_currParams');
  const uPrevMistColor = gl.getUniformLocation(program, 'u_prevMistColor');
  const uPrevParams = gl.getUniformLocation(program, 'u_prevParams');
  const uTime = gl.getUniformLocation(program, 'u_time');
  const uMix = gl.getUniformLocation(program, 'u_mix');

  let viewW = 1, viewH = 1;
  const syncSize = (entryRect) => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = entryRect || canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const w = Math.max(1, Math.round(rect.width * dpr));
    const h = Math.max(1, Math.round(rect.height * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    viewW = w;
    viewH = h;
    gl.viewport(0, 0, w, h);
  };
  syncSize();
  const onResize = () => syncSize();
  window.addEventListener('resize', onResize, { passive: true });
  let sizeRo = null;
  if ('ResizeObserver' in window) {
    sizeRo = new ResizeObserver((entries) => {
      const r = entries[0]?.contentRect;
      if (r) syncSize(r);
    });
    sizeRo.observe(canvas);
  }

  const CYCLE_SECONDS = 8.0;
  const DISSOLVE_SECONDS = 0.32;
  let currIdx = 0;
  let prevIdx = 0;
  let mixAmt = 1.0;
  let paused = false;
  let visible = true;
  let simTime = 0.0;
  let slideElapsed = 0.0;
  let lastTs = performance.now();
  let lastDrawTs = 0;
  let rafId = 0;

  const drawFrame = () => {
    if (!visible) return;
    const c = gpuSlides[currIdx] || gpuSlides[0];
    const p = gpuSlides[prevIdx] || c;
    if (!c) return;

    gl.useProgram(program);
    gl.bindVertexArray(vao);

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, c.texPhoto);
    gl.uniform1i(uCurrPhoto, 0);

    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, c.texMask);
    gl.uniform1i(uCurrMask, 1);

    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, p.texPhoto);
    gl.uniform1i(uPrevPhoto, 2);

    gl.activeTexture(gl.TEXTURE3);
    gl.bindTexture(gl.TEXTURE_2D, p.texMask);
    gl.uniform1i(uPrevMask, 3);

    gl.uniform2f(uViewSize, viewW, viewH);
    gl.uniform2f(uCurrImgSize, c.imgSize[0], c.imgSize[1]);
    gl.uniform2f(uPrevImgSize, p.imgSize[0], p.imgSize[1]);
    gl.uniform2f(uCurrFocus, c.focus[0], c.focus[1]);
    gl.uniform2f(uPrevFocus, p.focus[0], p.focus[1]);
    gl.uniform3fv(uCurrMistColor, c.mistColor);
    gl.uniform3fv(uCurrParams, c.params);
    gl.uniform3fv(uPrevMistColor, p.mistColor);
    gl.uniform3fv(uPrevParams, p.params);
    gl.uniform1f(uTime, simTime);
    gl.uniform1f(uMix, mixAmt);

    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  const setSlide = async (idx, { immediate = false } = {}) => {
    const next = ((idx % slides.length) + slides.length) % slides.length;
    if (!gpuSlides[next]) {
      await loadSlideAssets(next).catch(() => {});
    }
    if (next !== currIdx && gpuSlides[next]) {
      prevIdx = currIdx;
      currIdx = next;
      mixAmt = immediate ? 1.0 : 0.0;
    } else if (gpuSlides[next]) {
      currIdx = next;
      mixAmt = 1.0;
    }
    slideElapsed = 0.0;
    onProgress?.(currIdx, 2);
    drawFrame();
  };

  let inViewport = true;
  let tabActive = !document.hidden;
  let scrolling = false;
  let drawerOpen = false;
  let scrollResumeTimer = 0;

  const isLoopActive = () => visible && inViewport && tabActive && !scrolling && !drawerOpen;

  const startLoop = () => {
    if (rafId || !isLoopActive()) return;
    lastTs = performance.now();
    rafId = requestAnimationFrame(loop);
  };

  const stopLoop = () => {
    if (!rafId) return;
    cancelAnimationFrame(rafId);
    rafId = 0;
  };

  const loop = (now) => {
    rafId = 0;
    if (!isLoopActive()) return;
    const dt = Math.min(0.1, Math.max(0, (now - lastTs) / 1000));
    lastTs = now;

    if (mixAmt < 1.0) {
      mixAmt = Math.min(1.0, mixAmt + dt / DISSOLVE_SECONDS);
    }

    if (!paused) {
      simTime += dt;
      slideElapsed += dt;
      if (slideElapsed >= CYCLE_SECONDS) {
        const nextIdx = (currIdx + 1) % slides.length;
        onSlideAuto?.(nextIdx);
      } else {
        onProgress?.(currIdx, (slideElapsed / CYCLE_SECONDS) * 100);
      }
      if (mixAmt < 1.0 || now - lastDrawTs >= 32) {
        lastDrawTs = now;
        drawFrame();
      }
    } else if (mixAmt < 1.0) {
      lastDrawTs = now;
      drawFrame();
    }

    if (isLoopActive()) {
      rafId = requestAnimationFrame(loop);
    }
  };

  let visIo = null;
  if ('IntersectionObserver' in window) {
    visIo = new IntersectionObserver(
      (entries) => {
        inViewport = Boolean(entries[0]?.isIntersecting);
        if (isLoopActive()) {
          lastDrawTs = performance.now();
          drawFrame();
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.01 }
    );
    visIo.observe(canvas);
  }

  const onVisChange = () => {
    tabActive = !document.hidden;
    if (isLoopActive()) {
      lastDrawTs = performance.now();
      drawFrame();
      startLoop();
    } else {
      stopLoop();
    }
  };
  document.addEventListener('visibilitychange', onVisChange);

  const onScroll = () => {
    if (!scrolling) {
      scrolling = true;
      stopLoop();
    }
    window.clearTimeout(scrollResumeTimer);
    scrollResumeTimer = window.setTimeout(() => {
      scrolling = false;
      if (isLoopActive()) startLoop();
    }, 160);
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  const onDrawer = (e) => {
    drawerOpen = Boolean(e.detail?.open);
    if (isLoopActive()) {
      lastDrawTs = performance.now();
      drawFrame();
      startLoop();
    } else {
      stopLoop();
    }
  };
  window.addEventListener('suntneew:drawer', onDrawer);

  drawFrame();
  onReady?.();
  startLoop();

  return {
    setSlide,
    setPaused(flag) {
      paused = !!flag;
      lastTs = performance.now();
      drawFrame();
      if (isLoopActive()) startLoop();
    },
    setVisible(flag) {
      visible = !!flag;
      canvas.hidden = !visible;
      if (isLoopActive()) {
        lastTs = performance.now();
        drawFrame();
        startLoop();
      } else {
        stopLoop();
      }
    },
    setTime(sec) {
      simTime = Number(sec) || 0;
      slideElapsed = simTime % CYCLE_SECONDS;
      mixAmt = 1.0;
      onProgress?.(currIdx, (slideElapsed / CYCLE_SECONDS) * 100);
      drawFrame();
    },
    getState() {
      const c = gpuSlides[currIdx];
      return {
        currIdx,
        loadedCount: gpuSlides.filter(Boolean).length,
        paused,
        visible,
        simTime: Number(simTime.toFixed(3)),
        cyclePct: Number(((slideElapsed / CYCLE_SECONDS) * 100).toFixed(1)),
        imgSize: c ? c.imgSize : null,
        canvasSize: [canvas.width, canvas.height],
      };
    },
    destroy() {
      cancelAnimationFrame(rafId);
      window.clearTimeout(scrollResumeTimer);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('suntneew:drawer', onDrawer);
      document.removeEventListener('visibilitychange', onVisChange);
      sizeRo?.disconnect();
      visIo?.disconnect();
    }
  };
}
