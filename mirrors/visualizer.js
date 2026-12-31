/* ==========================================================================
   DorkBox Studios — Interactive 3D AMS Mirror Frame Configurator
   Built with Three.js + RoomEnvironment + OrbitControls + GLTFLoader.
   XSS-safe DOM construction (zero innerHTML).
   ========================================================================== */

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const CATALOG_URL = '../../assets/mirrors/catalog.json?v=8';
const ASSETS_BASE = '../../assets/mirrors/';

const CAMERA_PRESETS = {
  angle: { pos: [0.18, 0.12, 0.37], target: [0, 0, 0] },
  front: { pos: [0, 0, 0.43], target: [0, 0, 0] },
  back:  { pos: [0, 0, -0.43], target: [0, 0, 0] }
};

function normalizeHex(raw) {
  if (!raw) return null;
  const cleaned = String(raw).trim().replace(/^#/, '').toUpperCase();
  if (/^[0-9A-F]{6}$/.test(cleaned)) return '#' + cleaned;
  return null;
}

function showToast(msg) {
  const toastEl = document.getElementById('toast');
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.hidden = false;
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => { toastEl.hidden = true; }, 2400);
}

async function copyText(text, successMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg);
  } catch (_) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(successMsg);
    } catch (__) {
      showToast('Copy failed — select from summary');
    }
    document.body.removeChild(ta);
  }
}

async function initVisualizer() {
  const slug = document.body.getAttribute('data-mirror-slug');
  const stage = document.getElementById('viewport-stage');
  const loaderEl = document.getElementById('viewport-loader');
  const loaderText = document.getElementById('loader-text');
  if (!slug || !stage) return;

  // 1. Load catalog.json
  let catalog;
  try {
    const res = await fetch(CATALOG_URL);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    catalog = await res.json();
  } catch (err) {
    if (loaderText) loaderText.textContent = 'Could not load mirror catalog.';
    return;
  }

  const mirror = (catalog.mirrors || []).find((m) => m.slug === slug);
  if (!mirror) {
    if (loaderText) loaderText.textContent = 'Mirror design not found.';
    return;
  }

  const finishPresets = catalog.finishPresets || {
    matte: { label: 'Matte PLA', roughness: 0.72, metalness: 0.0 },
    basic: { label: 'Basic PLA', roughness: 0.42, metalness: 0.0 },
    silk:  { label: 'Silk PLA',  roughness: 0.24, metalness: 0.65 }
  };
  const palette = catalog.filamentPalette || [];

  function lookupPalette(hex, fallbackFinish) {
    const upper = normalizeHex(hex);
    const match = palette.find((p) => normalizeHex(p.hex) === upper);
    if (match) return { name: match.name, hex: upper, finish: match.finish };
    return { name: 'Custom Color', hex: upper || '#1E1E1E', finish: fallbackFinish || 'basic' };
  }

  // 2. Build initial slot state (defaults overridden by URL ?s1=...&s2=...&s3=...&s4=...)
  const urlParams = new URLSearchParams(window.location.search);
  const slotState = mirror.slots.map((slot) => {
    const paramKey = 's' + slot.slotIndex;
    const rawParam = urlParams.get(paramKey);
    if (rawParam) {
      const parts = rawParam.split('-');
      const parsedHex = normalizeHex(parts[0]);
      const parsedFinish = parts[1] && finishPresets[parts[1]] ? parts[1] : null;
      if (parsedHex) {
        const matched = lookupPalette(parsedHex, parsedFinish || slot.defaultFinish);
        return {
          slotIndex: slot.slotIndex,
          materialName: slot.materialName,
          label: slot.label,
          colorName: matched.name,
          hex: matched.hex,
          finish: parsedFinish || matched.finish
        };
      }
    }
    return {
      slotIndex: slot.slotIndex,
      materialName: slot.materialName,
      label: slot.label,
      colorName: slot.defaultColorName,
      hex: normalizeHex(slot.defaultHex) || '#1E1E1E',
      finish: slot.defaultFinish || 'basic'
    };
  });

  let activeSlotIdx = 0;
  let loadedModel = null;
  let backTrayMesh = null;
  let mirrorGlassMesh = null;
  let backTrayRestX = 0;
  let backTrayRestZ = 0;
  let mirrorGlassRestZ = 0;
  let exploded = false;

  // 3. Populate design header & quick design switcher
  const titleEl = document.getElementById('mirror-title');
  const tagEl = document.getElementById('mirror-tagline');
  const styleEl = document.getElementById('mirror-style-badge');
  const specsEl = document.getElementById('mirror-specs');
  const switcherEl = document.getElementById('design-switcher');

  if (titleEl) titleEl.textContent = mirror.name;
  if (tagEl) tagEl.textContent = mirror.tagline;
  if (styleEl) styleEl.textContent = mirror.style;

  if (specsEl) {
    while (specsEl.firstChild) specsEl.removeChild(specsEl.firstChild);
    const dims = mirror.dimensionsMm || [224, 224, 15.7];
    const items = [
      dims[0] + ' × ' + dims[1] + ' × ' + dims[2] + ' mm',
      '5.9" × 5.9" Real Glass Tile',
      '45° Dovetail Slide-Rail',
      '~45% Lighter Skeleton Back'
    ];
    items.forEach((txt) => {
      const s = document.createElement('span');
      s.textContent = txt;
      specsEl.appendChild(s);
    });
  }

  if (switcherEl) {
    while (switcherEl.firstChild) switcherEl.removeChild(switcherEl.firstChild);
    catalog.mirrors.forEach((m) => {
      const a = document.createElement('a');
      a.className = 'design-pill' + (m.slug === slug ? ' is-active' : '');
      a.href = '../' + m.slug + '/';
      a.textContent = m.name;
      switcherEl.appendChild(a);
    });
  }

  // 4. Initialize Three.js Studio Scene
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(stage.clientWidth, stage.clientHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  stage.appendChild(renderer.domElement);

  const scene = new THREE.Scene();

  // Studio Environment Map -> Realistic reflections on Mirror_Glass & Silk PLA!
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  pmrem.dispose();

  const camera = new THREE.PerspectiveCamera(38, stage.clientWidth / stage.clientHeight, 0.01, 20);
  camera.position.set(...CAMERA_PRESETS.angle.pos);

  // Subtle studio 3-point lighting to complement RoomEnvironment
  const keyLight = new THREE.DirectionalLight(0xffffff, 1.15);
  keyLight.position.set(1.2, 1.6, 2.0);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xdce8ff, 0.45);
  fillLight.position.set(-1.5, 0.5, 1.2);
  scene.add(fillLight);

  const rimLight = new THREE.DirectionalLight(0xffdde3, 0.55);
  rimLight.position.set(0.0, 1.1, -1.8);
  scene.add(rimLight);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.enablePan = false;
  controls.minDistance = 0.22;
  controls.maxDistance = 0.85;
  controls.target.set(0, 0, 0);

  // Camera preset smooth transition state
  let camAnim = null;
  function animateCameraTo(presetKey) {
    const p = CAMERA_PRESETS[presetKey];
    if (!p) return;
    camAnim = {
      startPos: camera.position.clone(),
      endPos: new THREE.Vector3(...p.pos),
      startTarget: controls.target.clone(),
      endTarget: new THREE.Vector3(...p.target),
      startTime: performance.now(),
      duration: 480
    };
    document.querySelectorAll('[data-cam-preset]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-cam-preset') === presetKey);
    });
  }

  // Cancel camera preset animation if user grabs canvas
  controls.addEventListener('start', () => {
    camAnim = null;
  });

  // ResizeObserver for crisp responsive canvas
  const ro = new ResizeObserver(() => {
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    if (w > 0 && h > 0) {
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    }
  });
  ro.observe(stage);

  // 5. Apply material colors & PLA finishes live to the loaded GLB
  function applySlotToModel(slotObj) {
    if (!loadedModel) return;
    const preset = finishPresets[slotObj.finish] || finishPresets.basic;
    loadedModel.traverse((obj) => {
      if (obj.isMesh && obj.material) {
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach((mat) => {
          if (mat.name === slotObj.materialName) {
            mat.color.set(slotObj.hex);
            mat.roughness = preset.roughness;
            mat.metalness = preset.metalness;
            mat.envMapIntensity = slotObj.finish === 'silk' ? 1.25 : 0.85;
            mat.needsUpdate = true;
          }
        });
      }
    });
  }

  function applyAllSlotsToModel() {
    slotState.forEach(applySlotToModel);
  }

  // 6. Sync URL query parameters (?s1=...&s2=...&s3=...&s4=...)
  function syncUrl() {
    const params = new URLSearchParams();
    slotState.forEach((s) => {
      const hexClean = s.hex.replace(/^#/, '');
      const palMatch = palette.find((p) => normalizeHex(p.hex) === s.hex);
      const val = palMatch && palMatch.finish === s.finish ? hexClean : (hexClean + '-' + s.finish);
      params.set('s' + s.slotIndex, val);
    });
    const newUrl = window.location.pathname + '?' + params.toString();
    window.history.replaceState(null, '', newUrl);
  }

  // 7. Build & update interactive controls UI
  const slotListEl = document.getElementById('slot-list');
  const paletteTitleEl = document.getElementById('palette-slot-title');
  const paletteReadoutEl = document.getElementById('palette-active-readout');
  const filamentGridEl = document.getElementById('filament-grid');
  const customColorInput = document.getElementById('custom-color-input');
  const finishPillsEl = document.getElementById('finish-pills');
  const orderListEl = document.getElementById('order-summary-list');

  function renderSlotButtons() {
    if (!slotListEl) return;
    while (slotListEl.firstChild) slotListEl.removeChild(slotListEl.firstChild);
    slotState.forEach((s, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'slot-btn' + (idx === activeSlotIdx ? ' is-active' : '');
      btn.setAttribute('aria-pressed', String(idx === activeSlotIdx));
      btn.addEventListener('click', () => {
        activeSlotIdx = idx;
        renderControls();
      });

      const dot = document.createElement('span');
      dot.className = 'slot-dot';
      dot.style.backgroundColor = s.hex;
      btn.appendChild(dot);

      const meta = document.createElement('span');
      meta.className = 'slot-meta';

      const num = document.createElement('span');
      num.className = 'slot-num';
      num.textContent = 'Slot ' + s.slotIndex;
      meta.appendChild(num);

      const name = document.createElement('span');
      name.className = 'slot-name';
      name.textContent = s.label;
      meta.appendChild(name);

      const col = document.createElement('span');
      col.className = 'slot-color-label';
      col.textContent = s.colorName;
      meta.appendChild(col);

      btn.appendChild(meta);
      slotListEl.appendChild(btn);
    });
  }

  function renderPalette() {
    const active = slotState[activeSlotIdx];
    const finishInfo = finishPresets[active.finish] || finishPresets.basic;
    if (paletteTitleEl) {
      paletteTitleEl.textContent = 'Slot ' + active.slotIndex + ': ' + active.label;
    }
    if (paletteReadoutEl) {
      paletteReadoutEl.textContent = active.colorName + ' · ' + finishInfo.label + ' (' + active.hex + ')';
    }
    if (customColorInput) {
      customColorInput.value = active.hex.toLowerCase();
    }
    if (finishPillsEl) {
      finishPillsEl.querySelectorAll('[data-finish-choice]').forEach((btn) => {
        btn.classList.toggle('is-active', btn.getAttribute('data-finish-choice') === active.finish);
      });
    }

    if (!filamentGridEl) return;
    while (filamentGridEl.firstChild) filamentGridEl.removeChild(filamentGridEl.firstChild);
    palette.forEach((swatch) => {
      const hex = normalizeHex(swatch.hex);
      const isSelected = active.hex === hex && active.finish === swatch.finish;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filament-swatch' + (isSelected ? ' is-selected' : '');
      btn.title = swatch.name + ' (' + (finishPresets[swatch.finish]?.label || swatch.finish) + ' · ' + hex + ')';
      btn.setAttribute('aria-label', swatch.name + ' ' + swatch.finish + ' PLA');
      btn.addEventListener('click', () => {
        active.hex = hex;
        active.finish = swatch.finish;
        active.colorName = swatch.name;
        applySlotToModel(active);
        syncUrl();
        renderControls();
      });

      const circle = document.createElement('span');
      circle.className = 'filament-circle';
      circle.style.backgroundColor = hex;
      circle.setAttribute('data-finish', swatch.finish);
      btn.appendChild(circle);

      const shortName = swatch.name
        .replace(/^Matte\s+/i, '')
        .replace(/^Silk\s+/i, '')
        .replace(/^Neon\s+/i, '')
        .replace(/^Retro\s+/i, '')
        .replace(/^Electric\s+/i, '')
        .replace(/^Cyber\s+/i, '')
        .split(' ')[0];

      const lbl = document.createElement('span');
      lbl.className = 'filament-short';
      lbl.textContent = shortName;
      btn.appendChild(lbl);

      const fin = document.createElement('span');
      fin.className = 'filament-finish-tag';
      fin.textContent = swatch.finish;
      btn.appendChild(fin);

      filamentGridEl.appendChild(btn);
    });
  }

  function renderOrderSummary() {
    if (!orderListEl) return;
    while (orderListEl.firstChild) orderListEl.removeChild(orderListEl.firstChild);
    slotState.forEach((s) => {
      const li = document.createElement('li');
      const left = document.createElement('span');
      left.textContent = 'Slot ' + s.slotIndex + ' (' + s.label + ')';
      const right = document.createElement('code');
      const finishLabel = (finishPresets[s.finish]?.label || s.finish);
      right.textContent = s.colorName + ' · ' + finishLabel + ' ' + s.hex;
      li.appendChild(left);
      li.appendChild(right);
      orderListEl.appendChild(li);
    });
  }

  function renderControls() {
    renderSlotButtons();
    renderPalette();
    renderOrderSummary();
  }

  // Custom color & finish inputs
  if (customColorInput) {
    customColorInput.addEventListener('input', () => {
      const hex = normalizeHex(customColorInput.value);
      if (!hex) return;
      const active = slotState[activeSlotIdx];
      const matched = lookupPalette(hex, active.finish);
      active.hex = matched.hex;
      active.colorName = matched.name;
      applySlotToModel(active);
      syncUrl();
      renderControls();
    });
  }

  if (finishPillsEl) {
    finishPillsEl.querySelectorAll('[data-finish-choice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const fin = btn.getAttribute('data-finish-choice');
        if (!finishPresets[fin]) return;
        const active = slotState[activeSlotIdx];
        active.finish = fin;
        applySlotToModel(active);
        syncUrl();
        renderControls();
      });
    });
  }

  // Camera presets & Explode button
  document.querySelectorAll('[data-cam-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      animateCameraTo(btn.getAttribute('data-cam-preset'));
    });
  });

  const explodeBtn = document.getElementById('explode-btn');
  if (explodeBtn) {
    explodeBtn.addEventListener('click', () => {
      exploded = !exploded;
      explodeBtn.classList.toggle('is-active', exploded);
      explodeBtn.setAttribute('aria-pressed', String(exploded));
      if (exploded) {
        animateCameraTo('angle');
      }
    });
  }

  // Reset to Default button
  const resetBtn = document.getElementById('reset-colors-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      mirror.slots.forEach((slot, idx) => {
        slotState[idx].hex = normalizeHex(slot.defaultHex) || '#1E1E1E';
        slotState[idx].finish = slot.defaultFinish || 'basic';
        slotState[idx].colorName = slot.defaultColorName;
      });
      applyAllSlotsToModel();
      window.history.replaceState(null, '', window.location.pathname);
      renderControls();
      showToast('Reset to signature DorkBox colorway');
    });
  }

  // Copy Custom Color Selection button
  const copyOrderBtn = document.getElementById('copy-order-btn');
  if (copyOrderBtn) {
    copyOrderBtn.addEventListener('click', () => {
      syncUrl();
      const lines = [
        'DorkBox Studios — Custom 4-Color Mirror Frame Order',
        'Design: ' + mirror.name + ' (' + mirror.style + ')',
        ...slotState.map((s) => {
          const finLabel = finishPresets[s.finish]?.label || s.finish;
          return 'AMS Slot ' + s.slotIndex + ' (' + s.label + '): ' + s.colorName + ' [' + finLabel + ', ' + s.hex + ']';
        }),
        'Live 3D Preview: ' + window.location.href
      ];
      copyText(lines.join('\n'), 'Copied 4-color order summary to clipboard!');
    });
  }

  // Copy Share Link button
  const copyLinkBtn = document.getElementById('copy-link-btn');
  if (copyLinkBtn) {
    copyLinkBtn.addEventListener('click', () => {
      syncUrl();
      copyText(window.location.href, 'Copied shareable 3D color link!');
    });
  }

  renderControls();

  // 7b. Render Real Finished Print Photos (when present in catalog.json) + Lightbox
  if (Array.isArray(mirror.finishedPhotos) && mirror.finishedPhotos.length > 0) {
    const finSection = document.getElementById('finished-photos-section');
    const finRow = document.getElementById('finished-photos-row');
    const lb = document.getElementById('mirror-lightbox');
    const lbContent = document.getElementById('mirror-lb-content');
    const lbCaption = document.getElementById('mirror-lb-caption');
    const lbCounter = document.getElementById('mirror-lb-counter');
    const lbClose = document.getElementById('mirror-lb-close');
    const lbPrev = document.getElementById('mirror-lb-prev');
    const lbNext = document.getElementById('mirror-lb-next');
    let lbIdx = 0;
    let lbLastFocus = null;

    function renderLb() {
      const p = mirror.finishedPhotos[lbIdx];
      if (!p || !lbContent) return;
      while (lbContent.firstChild) lbContent.removeChild(lbContent.firstChild);
      const im = document.createElement('img');
      im.src = ASSETS_BASE + p.file;
      im.alt = p.caption || (mirror.name + ' finished print');
      lbContent.appendChild(im);
      if (lbCaption) lbCaption.textContent = mirror.name + ' — ' + (p.caption || '');
      if (lbCounter) lbCounter.textContent = (lbIdx + 1) + ' / ' + mirror.finishedPhotos.length;
    }

    function openLb(idx) {
      if (!lb) return;
      lbLastFocus = document.activeElement;
      lbIdx = idx;
      renderLb();
      lb.hidden = false;
      document.body.style.overflow = 'hidden';
      if (lbClose) lbClose.focus();
    }

    function closeLb() {
      if (!lb || lb.hidden) return;
      lb.hidden = true;
      if (lbContent) while (lbContent.firstChild) lbContent.removeChild(lbContent.firstChild);
      document.body.style.overflow = '';
      if (lbLastFocus && typeof lbLastFocus.focus === 'function') lbLastFocus.focus();
    }

    function stepLb(delta) {
      const len = mirror.finishedPhotos.length;
      lbIdx = (lbIdx + delta + len) % len;
      renderLb();
    }

    if (lbClose) lbClose.addEventListener('click', closeLb);
    if (lbPrev) lbPrev.addEventListener('click', () => stepLb(-1));
    if (lbNext) lbNext.addEventListener('click', () => stepLb(1));
    if (lb) lb.addEventListener('click', (e) => { if (e.target === lb) closeLb(); });
    document.addEventListener('keydown', (e) => {
      if (!lb || lb.hidden) return;
      if (e.key === 'Escape') closeLb();
      else if (e.key === 'ArrowLeft') stepLb(-1);
      else if (e.key === 'ArrowRight') stepLb(1);
    });

    if (finSection && finRow) {
      while (finRow.firstChild) finRow.removeChild(finRow.firstChild);
      mirror.finishedPhotos.forEach((p, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'finished-photo-card';
        btn.setAttribute('aria-label', 'Enlarge photo: ' + (p.caption || mirror.name));
        btn.addEventListener('click', () => openLb(idx));

        const wrap = document.createElement('span');
        wrap.className = 'finished-photo-wrap';
        const img = document.createElement('img');
        img.src = ASSETS_BASE + p.file;
        img.alt = p.caption || (mirror.name + ' finished 3D print');
        img.loading = 'lazy';
        wrap.appendChild(img);
        btn.appendChild(wrap);

        const cap = document.createElement('span');
        cap.className = 'finished-photo-cap';
        cap.textContent = p.caption || '';
        btn.appendChild(cap);

        finRow.appendChild(btn);
      });
      finSection.hidden = false;
    }
  }

  // 8. Load GLB Model
  const gltfLoader = new GLTFLoader();
  gltfLoader.load(
    ASSETS_BASE + mirror.glb + '?v=3',
    (gltf) => {
      loadedModel = gltf.scene;

      // Keep Mirror_Glass super crisp & reflective; locate back_tray and mirror_glass for Slide-Rail Explode view
      loadedModel.traverse((obj) => {
        if (obj.isMesh) {
          if (obj.name === 'back_tray') {
            backTrayMesh = obj;
            backTrayRestX = obj.position.x;
            backTrayRestZ = obj.position.z;
          } else if (obj.name === 'mirror_glass') {
            mirrorGlassMesh = obj;
            mirrorGlassRestZ = obj.position.z;
          }
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((mat) => {
            if (mat && mat.name === 'Mirror_Glass') {
              mat.metalness = 1.0;
              mat.roughness = 0.035;
              mat.envMapIntensity = 1.45;
              mat.needsUpdate = true;
            }
          });
        }
      });

      scene.add(loadedModel);
      applyAllSlotsToModel();
      if (loaderEl) loaderEl.hidden = true;
    },
    (xhr) => {
      if (loaderText && xhr.total) {
        const pct = Math.min(100, Math.round((xhr.loaded / xhr.total) * 100));
        loaderText.textContent = 'Loading 3D Mirror... ' + pct + '%';
      }
    },
    () => {
      if (loaderText) loaderText.textContent = 'Error loading 3D model. Try refreshing.';
    }
  );

  // 9. Animation loop (smooth OrbitControls damping + camera presets + Explode lerp)
  function tick(now) {
    requestAnimationFrame(tick);

    if (camAnim) {
      const t = Math.min(1, (now - camAnim.startTime) / camAnim.duration);
      const ease = 1 - Math.pow(1 - t, 3);
      camera.position.lerpVectors(camAnim.startPos, camAnim.endPos, ease);
      controls.target.lerpVectors(camAnim.startTarget, camAnim.endTarget, ease);
      if (t >= 1) camAnim = null;
    }

    if (backTrayMesh) {
      // Slide horizontally Left (-X) along the 45-degree dovetail rail + slight -Z reveal
      const targetX = exploded ? backTrayRestX - 0.088 : backTrayRestX;
      const targetZ = exploded ? backTrayRestZ - 0.014 : backTrayRestZ;
      backTrayMesh.position.x += (targetX - backTrayMesh.position.x) * 0.12;
      backTrayMesh.position.z += (targetZ - backTrayMesh.position.z) * 0.12;
    }
    if (mirrorGlassMesh) {
      const targetZ = exploded ? mirrorGlassRestZ - 0.018 : mirrorGlassRestZ;
      mirrorGlassMesh.position.z += (targetZ - mirrorGlassMesh.position.z) * 0.12;
    }

    controls.update();
    renderer.render(scene, camera);
  }
  requestAnimationFrame(tick);
}

initVisualizer();
