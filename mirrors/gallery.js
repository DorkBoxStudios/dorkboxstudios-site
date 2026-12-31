/* ==========================================================================
   DorkBox Studios — /mirrors/ Gallery + 4-Stage Engineering Evolution Timeline
   XSS-safe DOM rendering (zero innerHTML). Data source: catalog.json
   ========================================================================== */
(function initMirrorGallery() {
  const ASSETS = '../assets/mirrors/';

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const grid = document.getElementById('mirror-gallery-grid');
  if (!grid) return;

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function clear(node) {
    while (node && node.firstChild) node.removeChild(node.firstChild);
  }

  function statusKey(status) {
    const s = String(status || '').toLowerCase();
    if (s.includes('production')) return 'production';
    if (s.includes('breakthrough')) return 'breakthrough';
    if (s.includes('tested')) return 'tested';
    return 'retired';
  }

  function splitTitle(title) {
    const parts = String(title || '').split(' \u2014 ');
    if (parts.length >= 2) return { version: parts[0], name: parts.slice(1).join(' \u2014 ') };
    return { version: '', name: title || '' };
  }

  /* ---------------- Lightbox (supports both Finished Prints & Evolution groups) ---------------- */
  const lbGroups = { finished: [], evolution: [] };
  let lbActiveGroup = 'evolution';
  let lbIndex = 0;
  let lbLastFocus = null;
  const lb = document.getElementById('evo-lightbox');
  const lbContent = document.getElementById('evo-lb-content');
  const lbCaption = document.getElementById('evo-lb-caption');
  const lbCounter = document.getElementById('evo-lb-counter');
  const lbClose = document.getElementById('evo-lb-close');
  const lbPrev = document.getElementById('evo-lb-prev');
  const lbNext = document.getElementById('evo-lb-next');

  function renderLightbox() {
    const list = lbGroups[lbActiveGroup] || [];
    const item = list[lbIndex];
    if (!item || !lbContent) return;
    clear(lbContent);
    const img = el('img');
    img.src = item.src;
    img.alt = item.alt;
    lbContent.appendChild(img);
    if (lbCaption) lbCaption.textContent = item.caption;
    if (lbCounter) lbCounter.textContent = (lbIndex + 1) + ' / ' + list.length;
  }

  function openLightbox(group, index) {
    const list = lbGroups[group] || [];
    if (!lb || !list.length) return;
    lbLastFocus = document.activeElement;
    lbActiveGroup = group;
    lbIndex = index;
    renderLightbox();
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    if (!lb || lb.hidden) return;
    lb.hidden = true;
    clear(lbContent);
    document.body.style.overflow = '';
    if (lbLastFocus && typeof lbLastFocus.focus === 'function') lbLastFocus.focus();
  }

  function stepLightbox(delta) {
    const list = lbGroups[lbActiveGroup] || [];
    if (!list.length) return;
    lbIndex = (lbIndex + delta + list.length) % list.length;
    renderLightbox();
  }

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', () => stepLightbox(-1));
  if (lbNext) lbNext.addEventListener('click', () => stepLightbox(1));
  if (lb) {
    lb.addEventListener('click', (e) => {
      if (e.target === lb) closeLightbox();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (!lb || lb.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft') stepLightbox(-1);
    else if (e.key === 'ArrowRight') stepLightbox(1);
  });

  /* ---------------- Mirror Cards ---------------- */
  function renderMirrorCards(mirrors) {
    clear(grid);
    mirrors.forEach((m) => {
      const card = el('article', 'mirror-card');

      const mediaLink = el('a', 'mirror-card-media');
      mediaLink.href = './' + m.slug + '/';
      mediaLink.setAttribute('aria-label', 'Open ' + m.name + ' 3D color configurator');

      const img = el('img');
      img.src = ASSETS + m.preview;
      img.alt = m.name + ' 3D-printed mirror frame preview';
      img.loading = 'eager';
      mediaLink.appendChild(img);
      mediaLink.appendChild(el('span', 'mirror-style-pill', m.style));
      if (Array.isArray(m.finishedPhotos) && m.finishedPhotos.length > 0) {
        mediaLink.appendChild(el('span', 'mirror-printed-pill', m.finishedPhotos.length + ' Real Photos'));
      }
      card.appendChild(mediaLink);

      const body = el('div', 'mirror-card-body');
      body.appendChild(el('h2', null, m.name));
      body.appendChild(el('p', 'mirror-card-tagline', m.tagline));

      const meta = el('div', 'mirror-meta-row');
      const d = m.dimensionsMm || [224, 224, 14.4];
      [d[0] + '\u00d7' + d[1] + '\u00d7' + d[2] + ' mm', '45\u00b0 Dovetail Slide-Rail', '4 AMS Color Slots'].forEach((t) => {
        meta.appendChild(el('span', null, t));
      });
      body.appendChild(meta);

      const dots = el('div', 'default-dots');
      (m.slots || []).forEach((slot) => {
        const chip = el('span', 'default-dot-chip');
        const dot = el('span', 'dot-swatch');
        dot.style.backgroundColor = slot.defaultHex;
        chip.appendChild(dot);
        chip.appendChild(el('span', null, 'S' + slot.slotIndex + ': ' + slot.defaultColorName));
        dots.appendChild(chip);
      });
      body.appendChild(dots);

      const actions = el('div', 'mirror-card-actions');
      const cta = el('a', 'btn btn-primary', 'Customize ' + m.name + ' in 3D \u2192');
      cta.href = './' + m.slug + '/';
      actions.appendChild(cta);
      body.appendChild(actions);

      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  /* ---------------- Finished Physical Print Showcase ---------------- */
  function renderFinishedPrints(mirrors) {
    const section = document.getElementById('finished-prints');
    const container = document.getElementById('finished-groups');
    if (!section || !container) return;

    const withPhotos = mirrors.filter((m) => Array.isArray(m.finishedPhotos) && m.finishedPhotos.length > 0);
    if (!withPhotos.length) return;

    clear(container);
    lbGroups.finished.length = 0;

    withPhotos.forEach((m) => {
      const group = el('div', 'finished-group');

      const head = el('div', 'finished-group-head');
      const titleWrap = el('div');
      titleWrap.appendChild(el('h3', null, m.name));
      titleWrap.appendChild(el('span', 'finished-group-sub', m.tagline));
      head.appendChild(titleWrap);

      const cta = el('a', 'btn btn-secondary btn-sm', 'Customize ' + m.name + ' in 3D \u2192');
      cta.href = './' + m.slug + '/';
      head.appendChild(cta);
      group.appendChild(head);

      const photosRow = el('div', 'finished-photos-row');
      m.finishedPhotos.forEach((p) => {
        const idx = lbGroups.finished.length;
        const src = ASSETS + p.file;
        lbGroups.finished.push({
          src: src,
          alt: p.caption || (m.name + ' finished print'),
          caption: m.name + ' \u2014 ' + (p.caption || '')
        });

        const btn = el('button', 'finished-photo-card');
        btn.type = 'button';
        btn.setAttribute('aria-label', 'Enlarge ' + m.name + ' photo: ' + (p.caption || ''));
        btn.addEventListener('click', () => openLightbox('finished', idx));

        const imgWrap = el('span', 'finished-photo-wrap');
        const img = el('img');
        img.src = src;
        img.alt = p.caption || (m.name + ' finished 3D print');
        img.loading = 'lazy';
        imgWrap.appendChild(img);
        btn.appendChild(imgWrap);

        btn.appendChild(el('span', 'finished-photo-cap', p.caption || ''));
        photosRow.appendChild(btn);
      });

      group.appendChild(photosRow);
      container.appendChild(group);
    });

    section.hidden = false;
  }

  /* ---------------- 4-Stage Evolution Timeline ---------------- */
  function renderEvolution(proc) {
    const stepper = document.getElementById('evo-stepper');
    const timeline = document.getElementById('evo-timeline');
    const headingEl = document.getElementById('process-heading');
    const subtitleEl = document.getElementById('process-subtitle');
    if (!proc || !Array.isArray(proc.stages) || !timeline) return;

    if (headingEl && proc.title) headingEl.textContent = proc.title;
    if (subtitleEl && proc.subtitle) subtitleEl.textContent = proc.subtitle;

    clear(stepper);
    clear(timeline);
    lbGroups.evolution.length = 0;

    proc.stages.forEach((stage) => {
      const key = statusKey(stage.status);
      const t = splitTitle(stage.title);
      const anchorId = 'stage-' + stage.stage;

      // Stepper chip
      if (stepper) {
        const step = el('a', 'evo-step');
        step.href = '#' + anchorId;
        step.setAttribute('data-status', key);
        step.appendChild(el('span', 'evo-step-ver', t.version || ('Stage ' + stage.stage)));
        step.appendChild(el('span', 'evo-step-name', t.name));
        step.appendChild(el('span', 'evo-step-status', stage.status));
        stepper.appendChild(step);
      }

      // Timeline stage
      const li = el('li', 'evo-stage');
      li.id = anchorId;
      li.setAttribute('data-status', key);

      const marker = el('div', 'evo-marker');
      marker.setAttribute('aria-hidden', 'true');
      marker.appendChild(el('span', null, String(stage.stage)));
      li.appendChild(marker);

      const card = el('article', 'evo-card');

      const head = el('div', 'evo-card-head');
      if (t.version) head.appendChild(el('span', 'evo-version', t.version));
      head.appendChild(el('span', 'evo-status', stage.status));
      card.appendChild(head);

      card.appendChild(el('h3', null, t.name));
      if (stage.summary) card.appendChild(el('p', 'evo-summary', stage.summary));

      if (stage.lessonLearned) {
        const lesson = el('div', 'evo-lesson');
        lesson.appendChild(el('strong', null, key === 'production' || key === 'breakthrough' ? 'Result' : 'Lesson Learned'));
        lesson.appendChild(el('span', null, stage.lessonLearned));
        card.appendChild(lesson);
      }

      const mediaGrid = el('div', 'evo-media-grid');
      (stage.media || []).forEach((m) => {
        const lbIdx = lbGroups.evolution.length;
        const isPhoto = m.type === 'real_photo';
        const src = ASSETS + m.file;
        lbGroups.evolution.push({
          src: src,
          alt: m.caption || t.name,
          caption: (t.version ? t.version + ' \u00b7 ' : '') + (isPhoto ? 'Real Print \u2014 ' : 'CAD \u2014 ') + (m.caption || '')
        });

        const btn = el('button', 'evo-media');
        btn.type = 'button';
        btn.setAttribute('data-type', isPhoto ? 'real_photo' : 'cad_render');
        btn.setAttribute('aria-label', 'Enlarge: ' + (m.caption || t.name));
        btn.addEventListener('click', () => openLightbox('evolution', lbIdx));

        const imgWrap = el('span', 'evo-media-img');
        const img = el('img');
        img.src = src;
        img.alt = m.caption || t.name;
        img.loading = 'lazy';
        imgWrap.appendChild(img);
        imgWrap.appendChild(el('span', 'evo-media-tag', isPhoto ? 'Real P2S Print' : 'Fusion CAD'));
        btn.appendChild(imgWrap);
        btn.appendChild(el('span', 'evo-media-cap', m.caption || ''));

        mediaGrid.appendChild(btn);
      });
      card.appendChild(mediaGrid);

      li.appendChild(card);
      timeline.appendChild(li);
    });
  }

  fetch(ASSETS + 'catalog.json?v=8')
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (!data) return;
      if (Array.isArray(data.mirrors)) {
        renderMirrorCards(data.mirrors);
        renderFinishedPrints(data.mirrors);
      }
      renderEvolution(data.processDocumentation);
    })
    .catch(() => {
      grid.textContent = 'Could not load mirror catalog.';
    });
})();
