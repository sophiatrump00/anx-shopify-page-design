/**
 * SuntNeew Real-Time Full-Sphere WebGL 3D Viewer (Shared across EU Jump Starter PDPs)
 * Supports 360° × 180° free orbit, zoom, 3D world-space CAD dimensions & instant reset.
 */
import * as THREE from './sn-jump-three.js';
import { OrbitControls } from './sn-jump-orbit-controls.js';
import { GLTFLoader } from './sn-jump-gltf-loader.js';
import { DRACOLoader } from './sn-jump-draco-loader.js';
import { RoomEnvironment } from './sn-jump-room-env.js';

export function initJumpStarter3DViewer(opts) {
  const root = typeof opts.mount === 'string' ? document.querySelector(opts.mount) : opts.mount;
  if (!root) return null;

  let lang = opts.lang === 'en' ? 'en' : 'de';
  const hasDims = Boolean(opts.dims && opts.dims.h && opts.dims.w && opts.dims.d);

  const copy = {
    de: {
      badge: '3D',
      dimsBtn: 'Maße',
      autoOn: 'Auto: An',
      autoOff: 'Auto',
      reset: 'Reset',
      hint: '← Frei drehen (360° × 180°) & zoomen →',
      loading: '3D-Modell wird geladen…',
      err: '3D-Modell konnte nicht geladen werden.',
    },
    en: {
      badge: '3D',
      dimsBtn: 'Size',
      autoOn: 'Auto: On',
      autoOff: 'Auto',
      reset: 'Reset',
      hint: '← Free orbit (360° × 180°) & zoom →',
      loading: 'Loading interactive 3D model…',
      err: '3D model unavailable.',
    },
  };

  function dimSummaryText() {
    if (!hasDims) return '';
    const weight = lang === 'en' ? (opts.dims.weightEn || opts.dims.weightDe) : opts.dims.weightDe;
    return `${opts.dims.h} × ${opts.dims.w} × ${opts.dims.d}${weight ? ' · ' + weight : ''}`;
  }

  root.innerHTML = `
    <div class="js-360-wrap">
      <div class="js-360-stage">
        <div class="js-360-top-hud">
          <span class="js-360-pill-badge"><span class="js-360-pill-dot" aria-hidden="true"></span><span data-3d-badge>${copy[lang].badge}</span></span>
          <div class="js-360-hud-right">
            ${hasDims ? `<button type="button" class="js-360-auto-btn" data-3d-dims aria-pressed="true">📐 <span data-3d-dimslabel>${copy[lang].dimsBtn}</span></button>` : ''}
            <button type="button" class="js-360-auto-btn" data-3d-auto aria-pressed="false">↻ <span data-3d-autolabel>${copy[lang].autoOff}</span></button>
            <button type="button" class="js-360-auto-btn" data-3d-reset>⟲ <span data-3d-resetlabel>${copy[lang].reset}</span></button>
          </div>
        </div>
        <div class="js-360-webgl" data-3d-canvas-host></div>
        ${hasDims ? `
          <div class="js-3d-dim-layer" data-3d-dim-layer>
            <span class="js-3d-dim-tag" data-3d-dim-tag="h">${opts.dims.h}</span>
            <span class="js-3d-dim-tag" data-3d-dim-tag="w">${opts.dims.w}</span>
            <span class="js-3d-dim-tag" data-3d-dim-tag="d">${opts.dims.d}</span>
            <div class="js-3d-dim-summary" data-3d-dim-summary>${dimSummaryText()}</div>
          </div>
        ` : ''}
        <div class="js-360-hint" data-3d-hint>${copy[lang].hint}</div>
        <div class="js-360-loader" data-3d-loader>
          ${opts.posterUrl ? `<img class="js-360-poster-preview" src="${opts.posterUrl}" alt="" aria-hidden="true">` : ''}
          <span class="js-360-loader__pill" data-3d-loadtxt>${copy[lang].loading}</span>
        </div>
      </div>
    </div>
  `;

  const stage = root.querySelector('.js-360-stage');
  const host = root.querySelector('[data-3d-canvas-host]');
  const loaderEl = root.querySelector('[data-3d-loader]');
  const loadTxtEl = root.querySelector('[data-3d-loadtxt]');
  const badgeEl = root.querySelector('[data-3d-badge]');
  const dimsBtn = root.querySelector('[data-3d-dims]');
  const dimsLabel = root.querySelector('[data-3d-dimslabel]');
  const dimLayer = root.querySelector('[data-3d-dim-layer]');
  const dimSummaryEl = root.querySelector('[data-3d-dim-summary]');
  const tagEls = {
    h: root.querySelector('[data-3d-dim-tag="h"]'),
    w: root.querySelector('[data-3d-dim-tag="w"]'),
    d: root.querySelector('[data-3d-dim-tag="d"]'),
  };
  const autoBtn = root.querySelector('[data-3d-auto]');
  const autoLabel = root.querySelector('[data-3d-autolabel]');
  const resetBtn = root.querySelector('[data-3d-reset]');
  const resetLabel = root.querySelector('[data-3d-resetlabel]');
  const hintEl = root.querySelector('[data-3d-hint]');

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.04;
  renderer.domElement.className = 'js-360-canvas js-3d-webgl-canvas';
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xf3f4f6);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  if ('environmentIntensity' in scene) {
    scene.environmentIntensity = 0.78;
  }

  scene.add(new THREE.HemisphereLight(0xffffff, 0x9ca3af, 0.30));

  const keyLight = new THREE.DirectionalLight(0xffffff, 1.75);
  keyLight.position.set(2.4, 3.2, 2.5);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xeef2ff, 0.42);
  fillLight.position.set(-2.5, 1.1, 1.6);
  scene.add(fillLight);

  const rimLight = new THREE.DirectionalLight(0xffffff, 1.45);
  rimLight.position.set(-0.3, 2.2, -2.8);
  scene.add(rimLight);

  const camera = new THREE.PerspectiveCamera(32, 1, 0.01, 50);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.065;
  controls.enablePan = false;
  controls.enableZoom = true;
  controls.minPolarAngle = 0.04;
  controls.maxPolarAngle = Math.PI - 0.04;
  controls.rotateSpeed = 0.85;
  controls.zoomSpeed = 0.85;
  controls.autoRotateSpeed = 2.4;

  let homePos = new THREE.Vector3(0.22, 0.10, 0.36);
  let homeTarget = new THREE.Vector3(0, 0, 0);
  let autoSpin = false;
  let dimsVisible = hasDims;
  let dimGroup = null;
  const dimAnchors = { h: null, w: null, d: null };
  const projVec = new THREE.Vector3();
  let interacted = false;
  let rafId = null;
  let destroyed = false;
  let loadedModel = null;
  let shadowMesh = null;
  let shadowTex = null;
  let pendingAccentHex = opts.accentColor || null;

  function addContactShadow(box, size, maxDim) {
    if (shadowMesh) {
      scene.remove(shadowMesh);
      shadowMesh.geometry.dispose();
      shadowMesh.material.dispose();
    }
    if (shadowTex) shadowTex.dispose();
    const cv = document.createElement('canvas');
    cv.width = 256;
    cv.height = 256;
    const ctx = cv.getContext('2d');
    const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 124);
    grad.addColorStop(0.0, 'rgba(15, 23, 42, 0.24)');
    grad.addColorStop(0.45, 'rgba(15, 23, 42, 0.11)');
    grad.addColorStop(1.0, 'rgba(15, 23, 42, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
    shadowTex = new THREE.CanvasTexture(cv);
    const pw = Math.max(size.x * 1.45, maxDim * 0.65);
    const pd = Math.max(size.z * 1.65, maxDim * 0.55);
    const geo = new THREE.PlaneGeometry(pw, pd);
    const mat = new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false });
    shadowMesh = new THREE.Mesh(geo, mat);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.set(0, box.min.y - maxDim * 0.004, 0);
    scene.add(shadowMesh);
  }

  function applyAccentColor(hex) {
    pendingAccentHex = hex;
    if (!loadedModel || !hex) return;
    loadedModel.traverse((child) => {
      if (!child.isMesh || !child.material) return;
      const mats = Array.isArray(child.material) ? child.material : [child.material];
      for (const m of mats) {
        if (m.name && m.name.includes('A20Accent') && m.color) {
          m.color.set(hex);
          m.needsUpdate = true;
        }
      }
    });
  }

  function hideHint() {
    if (interacted) return;
    interacted = true;
    hintEl?.classList.add('is-hidden');
  }

  function setAutoSpin(val) {
    autoSpin = !!val;
    controls.autoRotate = autoSpin;
    autoBtn.setAttribute('aria-pressed', autoSpin ? 'true' : 'false');
    autoLabel.textContent = autoSpin ? copy[lang].autoOn : copy[lang].autoOff;
    if (autoSpin) hideHint();
  }

  function setDimsVisible(val) {
    if (!hasDims) return;
    dimsVisible = !!val;
    if (dimGroup) dimGroup.visible = dimsVisible;
    if (dimLayer) dimLayer.hidden = !dimsVisible;
    dimsBtn?.setAttribute('aria-pressed', dimsVisible ? 'true' : 'false');
  }

  function resetCamera() {
    setAutoSpin(false);
    camera.position.copy(homePos);
    controls.target.copy(homeTarget);
    controls.update();
  }

  dimsBtn?.addEventListener('click', () => setDimsVisible(!dimsVisible));
  autoBtn.addEventListener('click', () => setAutoSpin(!autoSpin));
  resetBtn.addEventListener('click', resetCamera);
  renderer.domElement.addEventListener('dblclick', resetCamera);
  controls.addEventListener('start', () => {
    setAutoSpin(false);
    hideHint();
  });

  function buildDimensionBrackets(box, maxDim) {
    if (dimGroup) {
      scene.remove(dimGroup);
    }
    const g = new THREE.Group();
    const min = box.min;
    const max = box.max;
    const gap = maxDim * 0.085;
    const tick = maxDim * 0.024;
    const lineMat = new THREE.LineBasicMaterial({ color: 0x334155, transparent: true, opacity: 0.72 });

    function addBracket(pts) {
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      g.add(new THREE.LineSegments(geo, lineMat));
    }

    // 1. Height (Y axis on left side)
    const hx = min.x - gap;
    const hz = max.z * 0.25;
    addBracket([
      new THREE.Vector3(hx, min.y, hz), new THREE.Vector3(hx, max.y, hz),
      new THREE.Vector3(hx - tick, min.y, hz), new THREE.Vector3(hx + tick, min.y, hz),
      new THREE.Vector3(hx - tick, max.y, hz), new THREE.Vector3(hx + tick, max.y, hz),
    ]);
    dimAnchors.h = new THREE.Vector3(hx, 0, hz);

    // 2. Width (X axis along bottom)
    const wy = min.y - gap * 0.85;
    const wz = max.z * 0.35;
    addBracket([
      new THREE.Vector3(min.x, wy, wz), new THREE.Vector3(max.x, wy, wz),
      new THREE.Vector3(min.x, wy - tick, wz), new THREE.Vector3(min.x, wy + tick, wz),
      new THREE.Vector3(max.x, wy - tick, wz), new THREE.Vector3(max.x, wy + tick, wz),
    ]);
    dimAnchors.w = new THREE.Vector3(0, wy, wz);

    // 3. Depth (Z axis along right side)
    const dx = max.x + gap;
    const dy = min.y - gap * 0.15;
    addBracket([
      new THREE.Vector3(dx, dy, min.z), new THREE.Vector3(dx, dy, max.z),
      new THREE.Vector3(dx, dy - tick, min.z), new THREE.Vector3(dx, dy + tick, min.z),
      new THREE.Vector3(dx, dy - tick, max.z), new THREE.Vector3(dx, dy + tick, max.z),
    ]);
    dimAnchors.d = new THREE.Vector3(dx, dy, 0);

    dimGroup = g;
    dimGroup.visible = dimsVisible;
    scene.add(dimGroup);
  }

  function updateDimTags() {
    if (!hasDims || !dimsVisible || !dimGroup) return;
    const w = stage.clientWidth || 600;
    const h = stage.clientHeight || 600;
    const minY = w < 440 ? 48 : 54;
    const maxY = h - (w < 440 ? 40 : 46);
    const padX = w < 440 ? 28 : 36;

    for (const key of ['h', 'w', 'd']) {
      const el = tagEls[key];
      const anchor = dimAnchors[key];
      if (!el || !anchor) continue;
      projVec.copy(anchor).project(camera);
      if (projVec.z > 1) {
        el.style.opacity = '0';
        continue;
      }
      el.style.opacity = '1';
      const rawX = (projVec.x * 0.5 + 0.5) * w;
      const rawY = (-projVec.y * 0.5 + 0.5) * h;
      const clampedX = Math.max(padX, Math.min(w - padX, rawX));
      const clampedY = Math.max(minY, Math.min(maxY, rawY));
      el.style.transform = `translate3d(${clampedX.toFixed(1)}px, ${clampedY.toFixed(1)}px, 0) translate(-50%, -50%)`;
    }
  }

  function resize() {
    const w = Math.max(200, stage.clientWidth || 600);
    const h = Math.max(200, stage.clientHeight || 600);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    updateDimTags();
  }
  const ro = new ResizeObserver(resize);
  ro.observe(stage);
  resize();

  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath(opts.dracoPath || 'https://www.gstatic.com/draco/versioned/decoders/1.5.7/');
  const gltfLoader = new GLTFLoader();
  gltfLoader.setDRACOLoader(dracoLoader);

  gltfLoader.load(
    opts.glbUrl,
    (gltf) => {
      if (destroyed) return;
      const model = gltf.scene;
      loadedModel = model;
      const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy() || 4);
      model.traverse((child) => {
        if (!child.isMesh || !child.material) return;
        const mats = Array.isArray(child.material) ? child.material : [child.material];
        for (const m of mats) {
          if ('envMapIntensity' in m) {
            m.envMapIntensity = (m.metalness >= 0.45) ? 1.15 : 0.80;
          }
          for (const tk of ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap', 'aoMap']) {
            if (m[tk]) {
              m[tk].anisotropy = maxAniso;
              m[tk].needsUpdate = true;
            }
          }
          m.needsUpdate = true;
        }
      });
      scene.add(model);
      if (pendingAccentHex) applyAccentColor(pendingAccentHex);

      const initBox = new THREE.Box3().setFromObject(model);
      const center = initBox.getCenter(new THREE.Vector3());
      model.position.sub(center);

      const box = new THREE.Box3().setFromObject(model);
      const size = box.getSize(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z) || 0.2;

      addContactShadow(box, size, maxDim);
      if (hasDims) {
        buildDimensionBrackets(box, maxDim);
      }

      const fovRad = THREE.MathUtils.degToRad(camera.fov);
      const distFactor = hasDims ? 1.62 : 1.48;
      const dist = (maxDim / (2 * Math.tan(fovRad / 2))) * distFactor;

      homeTarget.set(0, 0, 0);
      homePos.set(dist * 0.34, dist * 0.16, dist * 0.93);
      camera.position.copy(homePos);
      camera.near = maxDim * 0.02;
      camera.far = maxDim * 40;
      camera.updateProjectionMatrix();

      controls.target.copy(homeTarget);
      controls.minDistance = dist * 0.56;
      controls.maxDistance = dist * 2.25;
      controls.update();

      loaderEl.hidden = true;
      renderer.render(scene, camera);
      updateDimTags();
    },
    undefined,
    (err) => {
      console.error('3D load error:', err);
      loadTxtEl.textContent = copy[lang].err;
    }
  );

  function animate() {
    if (destroyed) return;
    rafId = requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene, camera);
    updateDimTags();
  }
  animate();

  return {
    setLang(nextLang) {
      lang = nextLang === 'en' ? 'en' : 'de';
      badgeEl.textContent = copy[lang].badge;
      if (dimsLabel) dimsLabel.textContent = copy[lang].dimsBtn;
      if (dimSummaryEl) dimSummaryEl.textContent = dimSummaryText();
      autoLabel.textContent = autoSpin ? copy[lang].autoOn : copy[lang].autoOff;
      resetLabel.textContent = copy[lang].reset;
      if (hintEl) hintEl.textContent = copy[lang].hint;
      if (!loaderEl.hidden) loadTxtEl.textContent = copy[lang].loading;
    },
    setAccentColor(hex) {
      applyAccentColor(hex);
    },
    destroy() {
      destroyed = true;
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
      controls.dispose();
      dracoLoader.dispose();
      if (shadowMesh) {
        shadowMesh.geometry.dispose();
        shadowMesh.material.dispose();
      }
      if (shadowTex) shadowTex.dispose();
      pmrem.dispose();
      envTex.dispose();
      renderer.dispose();
    },
  };
}

window.initJumpStarter3DViewer = initJumpStarter3DViewer;
