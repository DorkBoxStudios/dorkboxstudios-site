/* ==========================================================================
   DorkBox Studios — /mirrors/ Gallery Loader (XSS-safe DOM rendering)
   ========================================================================== */
(function initMirrorGallery() {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const grid = document.getElementById('mirror-gallery-grid');
  if (!grid) return;

  fetch('../assets/mirrors/catalog.json?v=3')
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (!data || !Array.isArray(data.mirrors)) return;
      while (grid.firstChild) grid.removeChild(grid.firstChild);

      data.mirrors.forEach((m) => {
        const card = document.createElement('article');
        card.className = 'mirror-card';

        const mediaLink = document.createElement('a');
        mediaLink.className = 'mirror-card-media';
        mediaLink.href = './' + m.slug + '/';
        mediaLink.setAttribute('aria-label', 'Open ' + m.name + ' 3D color configurator');

        const img = document.createElement('img');
        img.src = '../assets/mirrors/' + m.preview;
        img.alt = m.name + ' 3D-printed mirror frame preview';
        img.loading = 'eager';
        mediaLink.appendChild(img);

        const pill = document.createElement('span');
        pill.className = 'mirror-style-pill';
        pill.textContent = m.style;
        mediaLink.appendChild(pill);
        card.appendChild(mediaLink);

        const body = document.createElement('div');
        body.className = 'mirror-card-body';

        const h2 = document.createElement('h2');
        h2.textContent = m.name;
        body.appendChild(h2);

        const tag = document.createElement('p');
        tag.className = 'mirror-card-tagline';
        tag.textContent = m.tagline;
        body.appendChild(tag);

        const meta = document.createElement('div');
        meta.className = 'mirror-meta-row';
        const d = m.dimensionsMm || [224, 224, 14.4];
        [d[0] + '×' + d[1] + '×' + d[2] + ' mm', '45° Dovetail Slide-Rail', '4 AMS Color Slots'].forEach((t) => {
          const s = document.createElement('span');
          s.textContent = t;
          meta.appendChild(s);
        });
        body.appendChild(meta);

        const dots = document.createElement('div');
        dots.className = 'default-dots';
        (m.slots || []).forEach((slot) => {
          const chip = document.createElement('span');
          chip.className = 'default-dot-chip';
          const dot = document.createElement('span');
          dot.className = 'dot-swatch';
          dot.style.backgroundColor = slot.defaultHex;
          const lbl = document.createElement('span');
          lbl.textContent = 'S' + slot.slotIndex + ': ' + slot.defaultColorName;
          chip.appendChild(dot);
          chip.appendChild(lbl);
          dots.appendChild(chip);
        });
        body.appendChild(dots);

        const actions = document.createElement('div');
        actions.className = 'mirror-card-actions';
        const cta = document.createElement('a');
        cta.className = 'btn btn-primary';
        cta.href = './' + m.slug + '/';
        cta.textContent = 'Customize ' + m.name + ' in 3D →';
        actions.appendChild(cta);
        body.appendChild(actions);

        card.appendChild(body);
        grid.appendChild(card);
      });

      // Render Behind-the-Scenes Prototype Photos from catalog.json -> processDocumentation
      const proc = data.processDocumentation;
      const summaryEl = document.getElementById('process-summary');
      const photosGrid = document.getElementById('process-photos-grid');
      if (proc && summaryEl && proc.summary) {
        summaryEl.textContent = proc.summary;
      }
      if (proc && photosGrid && Array.isArray(proc.photos)) {
        while (photosGrid.firstChild) photosGrid.removeChild(photosGrid.firstChild);
        proc.photos.forEach((p, idx) => {
          const fig = document.createElement('figure');
          fig.className = 'process-photo-card';

          const imgWrap = document.createElement('div');
          imgWrap.className = 'process-photo-wrap';

          const img = document.createElement('img');
          img.src = '../assets/mirrors/' + p.file;
          img.alt = p.caption || ('Dovetail slide-rail prototype photo ' + (idx + 1));
          img.loading = 'lazy';
          imgWrap.appendChild(img);
          fig.appendChild(imgWrap);

          const cap = document.createElement('figcaption');
          cap.textContent = p.caption || '';
          fig.appendChild(cap);

          photosGrid.appendChild(fig);
        });
      }
    })
    .catch(() => {
      grid.textContent = 'Could not load mirror catalog.';
    });
})();
