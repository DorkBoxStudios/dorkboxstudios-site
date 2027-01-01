/* ==========================================================================
   DorkBox Studios — /3d/ Projects Hub Loader
   Data-driven from ../assets/3d/projects.json (zero innerHTML, XSS-safe).
   ========================================================================== */
(function init3DHub() {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const filtersEl = document.getElementById('hub-filters');
  const projectsEl = document.getElementById('hub-projects');
  if (!projectsEl) return;

  let activeCat = 'all';
  let allProjects = [];

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function clear(node) {
    while (node && node.firstChild) node.removeChild(node.firstChild);
  }

  function renderProjects() {
    clear(projectsEl);
    const list = activeCat === 'all'
      ? allProjects
      : allProjects.filter((p) => p.category === activeCat);

    list.forEach((proj) => {
      const card = el('article', 'hub-project-card');

      const head = el('div', 'hub-card-head');
      const titleGroup = el('div', 'hub-card-title-group');
      const badges = el('div', 'badge-row');
      badges.appendChild(el('span', 'badge ' + (proj.statusType === 'live' ? 'badge-live' : 'badge-neutral'), proj.status || 'Live'));
      titleGroup.appendChild(badges);
      titleGroup.appendChild(el('h2', null, proj.title));
      titleGroup.appendChild(el('p', 'hub-card-tagline', proj.tagline));
      head.appendChild(titleGroup);

      const actions = el('div', 'hub-card-actions');
      if (proj.href) {
        const primary = el('a', 'btn btn-primary btn-sm', proj.primaryCta || 'Open Project →');
        primary.href = proj.href;
        actions.appendChild(primary);
      }
      if (proj.secondaryHref) {
        const secondary = el('a', 'btn btn-secondary btn-sm', proj.secondaryCta || 'Engineering Story');
        secondary.href = proj.secondaryHref;
        actions.appendChild(secondary);
      }
      head.appendChild(actions);
      card.appendChild(head);

      if (Array.isArray(proj.items) && proj.items.length) {
        const itemsGrid = el('div', 'hub-items-grid');
        proj.items.forEach((item) => {
          const tile = el('a', 'hub-item-tile');
          tile.href = item.href || proj.href || '#';

          const imgWrap = el('div', 'hub-item-img' + (item.isPhoto ? ' is-photo' : ''));
          const img = el('img');
          img.src = item.image;
          img.alt = item.name;
          img.loading = 'lazy';
          imgWrap.appendChild(img);
          tile.appendChild(imgWrap);

          const foot = el('div', 'hub-item-foot');
          foot.appendChild(el('strong', null, item.name));
          foot.appendChild(el('span', null, item.style || 'Open in 3D →'));
          tile.appendChild(foot);

          itemsGrid.appendChild(tile);
        });
        card.appendChild(itemsGrid);
      }

      if (Array.isArray(proj.specs) && proj.specs.length) {
        const specsRow = el('div', 'skill-tags');
        proj.specs.forEach((s) => specsRow.appendChild(el('span', null, s)));
        card.appendChild(specsRow);
      }

      projectsEl.appendChild(card);
    });
  }

  function renderFilters(categories) {
    if (!filtersEl) return;
    clear(filtersEl);
    if (!Array.isArray(categories) || categories.length <= 1) {
      filtersEl.hidden = true;
      return;
    }
    filtersEl.hidden = false;
    categories.forEach((cat) => {
      const btn = el('button', 'filter-btn' + (cat.id === activeCat ? ' is-active' : ''), cat.label);
      btn.type = 'button';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(cat.id === activeCat));
      btn.addEventListener('click', () => {
        activeCat = cat.id;
        renderFilters(categories);
        renderProjects();
      });
      filtersEl.appendChild(btn);
    });
  }

  fetch('../assets/3d/projects.json?v=1')
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (!data) return;
      const titleEl = document.getElementById('hub-title');
      const subEl = document.getElementById('hub-subtitle');
      if (titleEl && data.hubTitle) titleEl.textContent = data.hubTitle;
      if (subEl && data.hubSubtitle) subEl.textContent = data.hubSubtitle;
      allProjects = Array.isArray(data.projects) ? data.projects : [];
      renderFilters(data.categories || []);
      renderProjects();
    })
    .catch(() => {
      projectsEl.textContent = 'Could not load 3D projects manifest.';
    });
})();
