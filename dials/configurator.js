/* ==========================================================================
   DorkBox Studios — Tamagotchi Paradise 3D Click-Dial Configurator
   Interactive Three.js WebGL studio with smart dial/button compatibility,
   27 Bambu Lab PLA finishes, Click Test, Explode View & Etsy Order Code.
   XSS-safe DOM construction (zero innerHTML).
   ========================================================================== */

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const CATALOG_URL = '../assets/dials/catalog.json?v=4';
const ASSETS_BASE = '../assets/dials/';

// Dial dimensions are ~30–52 mm (0.030–0.052 m). Camera orbits cleanly around center.
const CAMERA_PRESETS = {
  angle: { pos: [0.052, 0.034, 0.072], target: [0, 0, 0.008] },
  front: { pos: [0.0,   0.0,   0.095], target: [0, 0, 0.008] },
  side:  { pos: [0.092, 0.006, 0.012], target: [0, 0, 0.008] },
  back:  { pos: [0.0,   0.012,-0.090], target: [0, 0, 0.008] }
};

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
      showToast('Copy failed — select from the box above');
    }
    document.body.removeChild(ta);
  }
}

async function initDialConfigurator() {
  const stage = document.getElementById('viewport-stage');
  const loaderEl = document.getElementById('viewport-loader');
  const loaderText = document.getElementById('loader-text');
  const dialSelect = document.getElementById('dial-select');
  const btnSelect = document.getElementById('button-select');
  const filamentGrid = document.getElementById('filament-grid');
  if (!stage || !dialSelect || !btnSelect) return;

  // 1. Fetch catalog.json
  let catalog;
  try {
    const res = await fetch(CATALOG_URL);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    catalog = await res.json();
  } catch (err) {
    if (loaderText) loaderText.textContent = 'Could not load Click-Dial catalog.';
    return;
  }

  const dials = catalog.dials || [];
  const buttons = catalog.buttons || [];
  const palette = catalog.filamentPalette || [];
  const finishPresets = catalog.finishPresets || {
    matte: { label: 'Matte PLA', roughness: 0.74, metalness: 0.0 },
    basic: { label: 'Basic PLA', roughness: 0.40, metalness: 0.0 },
    silk:  { label: 'Silk PLA',  roughness: 0.22, metalness: 0.65 }
  };
  const compatGroups = catalog.compatibilityGroups || {};

  function findColorByName(name) {
    return palette.find((c) => c.name === name) || palette[0];
  }

  function findDial(slug) {
    return dials.find((d) => d.slug === slug) || dials[0];
  }

  function getCompatibleButtons(dialObj) {
    return buttons.filter((b) => b.compatibilityGroup === dialObj.compatibilityGroup);
  }

  // 2. Initial state (supports shareable URL params ?dial=...&btn=...&dc=...&bc=...)
  const params = new URLSearchParams(window.location.search);
  let currentDial = findDial(params.get('dial') || 'ps-bow-flat');
  let compatBtns = getCompatibleButtons(currentDial);
  let currentButton = compatBtns.find((b) => b.id === params.get('btn'))
    || compatBtns.find((b) => b.id === currentDial.defaultButtonId)
    || compatBtns[0];

  let dialColor = findColorByName(params.get('dc') || currentDial.defaultDialColor);
  let buttonColor = findColorByName(params.get('bc') || currentDial.defaultButtonColor);
  let activeColorTarget = 'dial'; // 'dial' | 'button'
  let activeFinishFilter = 'all'; // 'all' | 'matte' | 'basic' | 'silk'

  // 3. Three.js WebGL Studio Scene
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(stage.clientWidth, stage.clientHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  stage.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  pmrem.dispose();

  const camera = new THREE.PerspectiveCamera(36, stage.clientWidth / stage.clientHeight, 0.002, 5);
  camera.position.set(...CAMERA_PRESETS.angle.pos);

  const keyLight = new THREE.DirectionalLight(0xffffff, 1.2);
  keyLight.position.set(0.3, 0.4, 0.5);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xdce8ff, 0.5);
  fillLight.position.set(-0.4, 0.2, 0.3);
  scene.add(fillLight);

  const rimLight = new THREE.DirectionalLight(0xffdde3, 0.6);
  rimLight.position.set(0.0, 0.3, -0.4);
  scene.add(rimLight);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.enablePan = false;
  controls.minDistance = 0.048;
  controls.maxDistance = 0.18;
  controls.target.set(...CAMERA_PRESETS.angle.target);

  const assemblyGroup = new THREE.Group();
  scene.add(assemblyGroup);

  let dialGroup = null;
  let buttonGroup = null;
  let exploded = false;
  let clickAnimStart = -1;
  let camAnim = null;

  const gltfLoader = new GLTFLoader();
  const glbCache = new Map();

  function loadGlb(relPath) {
    const url = ASSETS_BASE + relPath + '?v=3';
    if (glbCache.has(url)) {
      return Promise.resolve(glbCache.get(url).clone(true));
    }
    return new Promise((resolve, reject) => {
      gltfLoader.load(
        url,
        (gltf) => {
          glbCache.set(url, gltf.scene);
          resolve(gltf.scene.clone(true));
        },
        undefined,
        reject
      );
    });
  }

  function cloneAndStyle(root, colorObj, targetMatNames) {
    const preset = finishPresets[colorObj.finish] || finishPresets.basic;
    root.traverse((obj) => {
      if (!obj.isMesh || !obj.material) return;
      const matName = obj.material.name || '';
      // Keep UFO accent flame/windows colored cleanly if present
      if (targetMatNames && !targetMatNames.includes(matName)) {
        if (!obj.userData.clonedMat) {
          obj.material = obj.material.clone();
          obj.userData.clonedMat = true;
        }
        obj.material.roughness = 0.38;
        obj.material.metalness = 0.0;
        return;
      }
      if (!obj.userData.clonedMat) {
        obj.material = obj.material.clone();
        obj.userData.clonedMat = true;
      }
      obj.material.color.set(colorObj.hex);
      obj.material.roughness = preset.roughness;
      obj.material.metalness = preset.metalness;
      obj.material.needsUpdate = true;
    });
  }

  function applyColorsToScene() {
    if (dialGroup) cloneAndStyle(dialGroup, dialColor, ['Dial_Outer']);
    if (buttonGroup) cloneAndStyle(buttonGroup, buttonColor, ['Center_Button']);
  }

  let loadSeq = 0;
  async function sync3DModels() {
    const mySeq = ++loadSeq;
    if (loaderEl) {
      loaderEl.hidden = false;
      if (loaderText) loaderText.textContent = 'Loading ' + currentDial.name + '...';
    }
    try {
      const [newDial, newBtn] = await Promise.all([
        loadGlb(currentDial.glb),
        loadGlb(currentButton.glb)
      ]);
      if (mySeq !== loadSeq) return;

      if (dialGroup) assemblyGroup.remove(dialGroup);
      if (buttonGroup) assemblyGroup.remove(buttonGroup);

      dialGroup = newDial;
      buttonGroup = newBtn;

      const seatZ = (currentDial.zSeatMm || 6.8) * 0.001;
      buttonGroup.position.set(0, 0, exploded ? -0.014 : seatZ);

      assemblyGroup.add(dialGroup);
      assemblyGroup.add(buttonGroup);
      applyColorsToScene();

      // Center vertical target nicely on the dial
      const hMid = ((currentDial.dimensionsMm && currentDial.dimensionsMm[2]) || 13) * 0.00055;
      CAMERA_PRESETS.angle.target = [0, 0, hMid];
      CAMERA_PRESETS.front.target = [0, 0, hMid];
      CAMERA_PRESETS.side.target  = [0, 0, hMid];
      CAMERA_PRESETS.back.target  = [0, 0, hMid];
      controls.target.set(0, 0, hMid);

      if (loaderEl) loaderEl.hidden = true;
    } catch (err) {
      if (loaderText) loaderText.textContent = 'Failed to load 3D mesh.';
    }
  }

  // 4. Populate Dial Dropdown (grouped by category)
  const categoryOrder = [
    'Classics',
    '3D Sculpted',
    'Orbs',
    'Sweet Treats',
    'Kawaii Critters',
    'Magical & Celestial',
    'Nature Charms',
    'Fidget & Playful',
    'Basic Shapes',
    'Space Adventure'
  ];

  function populateDialDropdown() {
    while (dialSelect.firstChild) dialSelect.removeChild(dialSelect.firstChild);
    categoryOrder.forEach((cat) => {
      const items = dials.filter((d) => d.category === cat);
      if (!items.length) return;
      const og = document.createElement('optgroup');
      og.label = cat + ' (' + items.length + ')';
      items.forEach((d) => {
        const opt = document.createElement('option');
        opt.value = d.slug;
        opt.textContent = d.name;
        og.appendChild(opt);
      });
      dialSelect.appendChild(og);
    });
    dialSelect.value = currentDial.slug;
  }

  // 5. Populate Button Dropdown (ONLY compatible buttons for currentDial!)
  function populateButtonDropdown() {
    compatBtns = getCompatibleButtons(currentDial);
    while (btnSelect.firstChild) btnSelect.removeChild(btnSelect.firstChild);

    compatBtns.forEach((b) => {
      const opt = document.createElement('option');
      opt.value = b.id;
      opt.textContent = b.name;
      btnSelect.appendChild(opt);
    });

    // Ensure currentButton is compatible; if not, switch to dial's default
    if (!compatBtns.some((b) => b.id === currentButton.id)) {
      currentButton = compatBtns.find((b) => b.id === currentDial.defaultButtonId) || compatBtns[0];
    }
    btnSelect.value = currentButton.id;
    btnSelect.disabled = compatBtns.length <= 1;

    const grpMeta = compatGroups[currentDial.compatibilityGroup] || {};
    const isSwappable = compatBtns.length > 1;
    const countEl = document.getElementById('compat-count');
    const noteEl = document.getElementById('compat-note');
    const badgeEl = document.getElementById('compat-badge');

    if (countEl) {
      countEl.textContent = isSwappable
        ? compatBtns.length + ' compatible buttons'
        : 'Auto-matched button';
      countEl.classList.toggle('is-locked', !isSwappable);
    }
    if (noteEl) {
      noteEl.textContent = isSwappable
        ? 'Showing only buttons engineered to fit this dial\'s bore & height (' + (grpMeta.label || '') + ').'
        : 'This sculpted 3D dial uses its exact custom-matched center button — customize both colors freely below!';
    }
    if (badgeEl) {
      badgeEl.textContent = isSwappable ? 'Mix & Match Compatible' : 'Matched 3D Button';
      badgeEl.classList.toggle('is-locked', !isSwappable);
    }
  }

  // 6. Populate Filament Swatch Grid
  function renderPalette() {
    while (filamentGrid.firstChild) filamentGrid.removeChild(filamentGrid.firstChild);
    const activeColor = activeColorTarget === 'dial' ? dialColor : buttonColor;

    const filtered = activeFinishFilter === 'all'
      ? palette
      : palette.filter((c) => c.finish === activeFinishFilter);

    filtered.forEach((col) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filament-swatch' + (col.name === activeColor.name ? ' is-selected' : '');
      btn.setAttribute('aria-label', col.name + ' (' + col.finish + ')');
      btn.title = col.name;

      const dot = document.createElement('span');
      dot.className = 'swatch-dot' + (col.finish === 'silk' ? ' is-silk' : '');
      dot.style.backgroundColor = col.hex;

      const lbl = document.createElement('span');
      lbl.className = 'swatch-name';
      lbl.textContent = col.name.replace(/^(Matte|Basic|Silk)\s+/, '');

      btn.appendChild(dot);
      btn.appendChild(lbl);
      btn.addEventListener('click', () => {
        if (activeColorTarget === 'dial') {
          dialColor = col;
        } else {
          buttonColor = col;
        }
        applyColorsToScene();
        updateUIReadouts();
        renderPalette();
      });
      filamentGrid.appendChild(btn);
    });
  }

  function buildOrderCode() {
    return (
      'Dial: ' + currentDial.name + ' [' + dialColor.name + '] | ' +
      'Button: ' + currentButton.name + ' [' + buttonColor.name + ']'
    );
  }

  function updateUIReadouts() {
    const titleEl = document.getElementById('dial-title');
    const styleBadge = document.getElementById('dial-style-badge');
    const specsEl = document.getElementById('dial-specs');
    const swDial = document.getElementById('swatch-dial');
    const swBtn = document.getElementById('swatch-button');
    const rdDial = document.getElementById('readout-dial-color');
    const rdBtn = document.getElementById('readout-button-color');
    const palTitle = document.getElementById('palette-target-title');
    const codeEl = document.getElementById('order-code-preview');

    if (titleEl) titleEl.textContent = currentDial.name;
    if (styleBadge) styleBadge.textContent = currentDial.styleBadge;

    if (specsEl) {
      while (specsEl.firstChild) specsEl.removeChild(specsEl.firstChild);
      const d = currentDial.dimensionsMm || [42, 40, 13];
      [
        d[0] + ' × ' + d[1] + ' × ' + d[2] + ' mm',
        'Ø 19 mm 12-Rib Slip-On Bore',
        'Zero-Glue Captive Click'
      ].forEach((txt) => {
        const s = document.createElement('span');
        s.textContent = txt;
        specsEl.appendChild(s);
      });
    }

    if (swDial) swDial.style.backgroundColor = dialColor.hex;
    if (swBtn) swBtn.style.backgroundColor = buttonColor.hex;
    if (rdDial) rdDial.textContent = dialColor.name;
    if (rdBtn) rdBtn.textContent = buttonColor.name;
    if (palTitle) {
      palTitle.textContent = activeColorTarget === 'dial'
        ? 'Outer Dial Color — ' + dialColor.name
        : 'Center Button Color — ' + buttonColor.name;
    }
    if (codeEl) codeEl.textContent = buildOrderCode();
  }

  // 7. Wire UI Events
  dialSelect.addEventListener('change', () => {
    currentDial = findDial(dialSelect.value);
    populateButtonDropdown();
    updateUIReadouts();
    sync3DModels();
  });

  btnSelect.addEventListener('change', () => {
    const found = compatBtns.find((b) => b.id === btnSelect.value);
    if (found) {
      currentButton = found;
      updateUIReadouts();
      sync3DModels();
    }
  });

  document.querySelectorAll('[data-color-target]').forEach((tab) => {
    tab.addEventListener('click', () => {
      activeColorTarget = tab.getAttribute('data-color-target') || 'dial';
      document.querySelectorAll('[data-color-target]').forEach((t) => {
        t.classList.toggle('is-active', t === tab);
      });
      updateUIReadouts();
      renderPalette();
    });
  });

  document.querySelectorAll('[data-finish-filter]').forEach((pill) => {
    pill.addEventListener('click', () => {
      activeFinishFilter = pill.getAttribute('data-finish-filter') || 'all';
      document.querySelectorAll('[data-finish-filter]').forEach((p) => {
        p.classList.toggle('is-active', p === pill);
      });
      renderPalette();
    });
  });

  const swapBtn = document.getElementById('swap-colors-btn');
  if (swapBtn) {
    swapBtn.addEventListener('click', () => {
      const tmp = dialColor;
      dialColor = buttonColor;
      buttonColor = tmp;
      applyColorsToScene();
      updateUIReadouts();
      renderPalette();
      showToast('Swapped Outer Dial & Button colors!');
    });
  }

  const randBtn = document.getElementById('random-combo-btn');
  if (randBtn) {
    randBtn.addEventListener('click', () => {
      if (palette.length < 2) return;
      const i1 = Math.floor(Math.random() * palette.length);
      let i2 = Math.floor(Math.random() * palette.length);
      if (i2 === i1) i2 = (i1 + 1) % palette.length;
      dialColor = palette[i1];
      buttonColor = palette[i2];
      applyColorsToScene();
      updateUIReadouts();
      renderPalette();
    });
  }

  const clickTestBtn = document.getElementById('click-test-btn');
  if (clickTestBtn) {
    clickTestBtn.addEventListener('click', () => {
      if (exploded) {
        exploded = false;
        const exBtn = document.getElementById('explode-btn');
        if (exBtn) {
          exBtn.classList.remove('is-active');
          exBtn.setAttribute('aria-pressed', 'false');
        }
      }
      clickAnimStart = performance.now();
    });
  }

  const explodeBtn = document.getElementById('explode-btn');
  if (explodeBtn) {
    explodeBtn.addEventListener('click', () => {
      exploded = !exploded;
      explodeBtn.classList.toggle('is-active', exploded);
      explodeBtn.setAttribute('aria-pressed', String(exploded));
    });
  }

  function animateCameraTo(presetKey) {
    const p = CAMERA_PRESETS[presetKey];
    if (!p) return;
    camAnim = {
      startPos: camera.position.clone(),
      endPos: new THREE.Vector3(...p.pos),
      startTarget: controls.target.clone(),
      endTarget: new THREE.Vector3(...p.target),
      startTime: performance.now(),
      duration: 460
    };
    document.querySelectorAll('[data-cam-preset]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-cam-preset') === presetKey);
    });
  }

  document.querySelectorAll('[data-cam-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      animateCameraTo(btn.getAttribute('data-cam-preset'));
    });
  });

  controls.addEventListener('start', () => { camAnim = null; });

  const copyOrderBtn = document.getElementById('copy-order-btn');
  if (copyOrderBtn) {
    copyOrderBtn.addEventListener('click', () => {
      copyText(buildOrderCode(), 'Copied Etsy Order Code!');
    });
  }

  const copyLinkBtn = document.getElementById('copy-link-btn');
  if (copyLinkBtn) {
    copyLinkBtn.addEventListener('click', () => {
      const share = new URL(window.location.href);
      share.searchParams.set('dial', currentDial.slug);
      share.searchParams.set('btn', currentButton.id);
      share.searchParams.set('dc', dialColor.name);
      share.searchParams.set('bc', buttonColor.name);
      copyText(share.toString(), 'Copied shareable 3D link!');
    });
  }

  // ResizeObserver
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

  // 8. Animation Loop (smooth click travel + explode + camera transitions)
  function animate(now) {
    requestAnimationFrame(animate);

    if (camAnim) {
      const t = Math.min(1, (now - camAnim.startTime) / camAnim.duration);
      const ease = 1 - Math.pow(1 - t, 3);
      camera.position.lerpVectors(camAnim.startPos, camAnim.endPos, ease);
      controls.target.lerpVectors(camAnim.startTarget, camAnim.endTarget, ease);
      if (t >= 1) camAnim = null;
    }

    if (buttonGroup) {
      const seatZ = (currentDial.zSeatMm || 6.8) * 0.001;
      let targetZ = exploded ? -0.014 : seatZ;

      if (clickAnimStart > 0) {
        const dt = now - clickAnimStart;
        if (dt < 380) {
          // Smooth press down 2.0 mm and spring back up
          const phase = Math.sin((dt / 380) * Math.PI);
          targetZ = seatZ - phase * 0.0022;
        } else {
          clickAnimStart = -1;
        }
      }
      buttonGroup.position.z += (targetZ - buttonGroup.position.z) * 0.16;
    }

    controls.update();
    renderer.render(scene, camera);
  }

  // Boot!
  populateDialDropdown();
  populateButtonDropdown();
  updateUIReadouts();
  renderPalette();
  sync3DModels();
  requestAnimationFrame(animate);
}

initDialConfigurator();
