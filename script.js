/* ==========================================================================
   DorkBox Studios — Portfolio & Resume Interactive Controls
   Zero external dependencies, XSS-safe DOM construction (no innerHTML).
   ========================================================================== */

// Optional links you can fill in anytime — empty strings stay cleanly hidden.
const SITE_CONFIG = {
  hevygotchiLiveUrl: 'https://hevygotchi.onrender.com',
  connectLinks: [
    { label: 'dorkboxstudios@gmail.com', url: 'mailto:dorkboxstudios@gmail.com' }
    // Add any extra social links anytime:
    // { label: 'GitHub', url: 'https://github.com/your-username' },
    // { label: 'LinkedIn', url: 'https://linkedin.com/in/your-profile' },
  ]
};

const GALLERIES = {
  hevygotchi: [
    {
      src: 'assets/hevygotchi/desktop-hero.webp',
      alt: 'Hevygotchi desktop showcase',
      caption: 'Hevygotchi Desktop — Atomic Purple shell, Works with Hevy badge, Demo Splits & Active Pet Diagnostics'
    },
    {
      src: 'assets/hevygotchi/card-chicken-leg.webp',
      alt: 'Chicken-Leg Titan Collector Card PNG',
      caption: 'Exported 640×848 Collector Card — Chicken-Leg Titan (14% Symmetry · Skip Leg Day · Atomic Purple)'
    },
    {
      src: 'assets/hevygotchi/card-symmetric-legend.webp',
      alt: 'Symmetric Legend Collector Card PNG',
      caption: 'Exported 640×848 Collector Card — Symmetric Legend (95% Symmetry · Hevy Legend Crown · Iron Slate)'
    },
    {
      src: 'assets/hevygotchi/mobile-portrait.webp',
      alt: 'Hevygotchi mobile portrait view',
      caption: 'Mobile Portrait UX (390×844) — Sculpted handheld, thumb buttons & Connect Hevy CTA above the fold'
    },
    {
      src: 'assets/hevygotchi/logo.png',
      alt: 'Hevygotchi pixel-art logo',
      caption: 'Hevygotchi 512×512 Transparent Pixel-Art App Icon'
    }
  ],
  'winged-racers': [
    {
      src: 'assets/winged-racers/grid-2x2.webp',
      alt: 'Winged Roblox Racers 2x2 live gameplay and mobile UI grid',
      caption: '2×2 Live Gameplay & Mobile UI — 3D Pillars + UFO Cow, Confetti Storm 2X, Top Flyers Leaderboard & Revive Modal'
    },
    {
      src: 'assets/winged-racers/hd-action.webp',
      alt: 'Winged Roblox Racers HD gameplay action',
      caption: 'Live HD Action — Volumetric brushed-metal neon sky-gates & animated avatar wings'
    },
    {
      src: 'assets/winged-racers/ufo-events.webp',
      alt: 'Winged Roblox Racers live SkyEvents UFO cow abduction',
      caption: 'Live SkyEvents Engine — Parallax UFO abducting a spinning cow in a green tractor beam'
    },
    {
      src: 'assets/winged-racers/mobile-ui.webp',
      alt: 'Winged Roblox Racers mobile Top Flyers leaderboard',
      caption: 'Unified DorkBox Studios UIStyle Kit — Clean padded scroll frames & mobile portrait ergonomics'
    },
    {
      src: 'assets/winged-racers/thumb-progression.webp',
      alt: 'Winged Roblox Racers wing progression thumbnail',
      caption: 'Front-Page Art — Cardboard Box to Cosmic Rainbow Wing Progression'
    },
    {
      src: 'assets/winged-racers/thumb-wildskies.webp',
      alt: 'Winged Roblox Racers Wild Skies comedy thumbnail',
      caption: 'Front-Page Comedy Art — Wild Skies featuring banner plane, sky dragon & UFO cow'
    },
    {
      src: 'assets/winged-racers/ad-galaxy.webp',
      alt: 'Winged Roblox Racers Galaxy ad creative',
      caption: 'Ads Manager Creative — Cosmic Galaxy biome high-CTR variant'
    },
    {
      src: 'assets/winged-racers/ad-cardboard.webp',
      alt: 'Winged Roblox Racers Cardboard to Rainbow ad creative',
      caption: 'Ads Manager Creative — Cardboard-to-Rainbow progression hook'
    }
  ],
  'toy-snatchers': [
    {
      src: 'assets/toy-snatchers/grid-2x2.webp',
      alt: 'Toy Snatchers 2x2 live gameplay and collectibles grid',
      caption: '2×2 Live Gameplay & Collectibles — Kitchen Chase, Basement Stealth, Legendary Pets & Legendary Toys'
    },
    {
      src: 'assets/toy-snatchers/kitchen-chase.webp',
      alt: 'Toy Snatchers Kitchen Chase live gameplay',
      caption: 'Live Gameplay — Kitchen Chase giant room stealth run'
    },
    {
      src: 'assets/toy-snatchers/basement.webp',
      alt: 'Toy Snatchers Basement stealth room',
      caption: 'Live Gameplay — Basement Explorer room & milestone badge area'
    },
    {
      src: 'assets/toy-snatchers/pets-lineup.webp',
      alt: 'Toy Snatchers Legendary Pets lineup',
      caption: 'Collectibles Showcase — Hatchable Legendary Pets lineup'
    },
    {
      src: 'assets/toy-snatchers/toys-lineup.webp',
      alt: 'Toy Snatchers Legendary Toys lineup',
      caption: 'Collectibles Showcase — Rare, Legendary & Secret Toys lineup'
    },
    {
      src: 'assets/toy-snatchers/ad-creative.webp',
      alt: 'Toy Snatchers 16:9 Ads Manager creative',
      caption: 'Go-Live Launch Kit — High-CTR 1920×1080 Ads Manager creative'
    }
  ]
};

(function initPortfolio() {
  // 1. Apply optional SITE_CONFIG links safely
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  if (SITE_CONFIG.hevygotchiLiveUrl) {
    document.querySelectorAll('[data-config-link="hevygotchiLiveUrl"]').forEach((anchor) => {
      anchor.setAttribute('href', SITE_CONFIG.hevygotchiLiveUrl);
      anchor.hidden = false;
    });
    const footerHevyLink = document.getElementById('footer-hevy-link');
    if (footerHevyLink) {
      footerHevyLink.href = SITE_CONFIG.hevygotchiLiveUrl;
      footerHevyLink.target = '_blank';
      footerHevyLink.rel = 'noopener noreferrer';
      footerHevyLink.textContent = 'Hevygotchi Web App ↗';
    }
  }

  if (Array.isArray(SITE_CONFIG.connectLinks) && SITE_CONFIG.connectLinks.length > 0) {
    const col = document.getElementById('footer-connect-col');
    const list = document.getElementById('footer-connect-list');
    if (col && list) {
      SITE_CONFIG.connectLinks.forEach((item) => {
        if (!item || !item.url || !item.label) return;
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = item.url;
        a.textContent = item.label;
        if (!item.url.startsWith('mailto:')) {
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
        }
        li.appendChild(a);
        list.appendChild(li);
      });
      if (list.children.length > 0) col.hidden = false;
    }
  }

  // 2. Mobile navigation drawer
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const open = !mobileNav.hidden;
      mobileNav.hidden = open;
      menuToggle.setAttribute('aria-expanded', String(!open));
    });
    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.hidden = true;
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. Print / Save PDF Resume buttons
  const triggerPrint = () => window.print();
  const printBtn = document.getElementById('print-resume-btn');
  const mobilePrintBtn = document.getElementById('mobile-print-btn');
  if (printBtn) printBtn.addEventListener('click', triggerPrint);
  if (mobilePrintBtn) mobilePrintBtn.addEventListener('click', triggerPrint);

  // 4. Project category filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-filter');
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      projectCards.forEach((card) => {
        const cat = card.getAttribute('data-category');
        card.hidden = target !== 'all' && cat !== target;
      });
    });
  });

  // 5. Hevygotchi interactive view switcher (Desktop / Collector Cards / Mobile)
  const hevyTabs = document.querySelectorAll('[data-hevy-view]');
  const hevyPanels = document.querySelectorAll('[data-hevy-panel]');
  hevyTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const view = tab.getAttribute('data-hevy-view');
      hevyTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      hevyPanels.forEach((panel) => {
        panel.classList.toggle('is-active', panel.getAttribute('data-hevy-panel') === view);
      });
    });
  });

  // 6. Interactive Brand Palette Hex Copy + Toast
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2200);
  }

  document.querySelectorAll('[data-copy-hex]').forEach((swatch) => {
    swatch.addEventListener('click', async () => {
      const hex = swatch.getAttribute('data-copy-hex');
      if (!hex) return;
      try {
        await navigator.clipboard.writeText(hex);
        showToast('Copied ' + hex + ' to clipboard');
      } catch (_) {
        showToast('Brand Hex: ' + hex);
      }
    });
  });

  // 7. Lightbox & Video Modal
  const modal = document.getElementById('media-modal');
  const modalContent = document.getElementById('modal-content');
  const modalCaption = document.getElementById('modal-caption');
  const modalCounter = document.getElementById('modal-counter');
  const modalClose = document.getElementById('modal-close');
  const modalPrev = document.getElementById('modal-prev');
  const modalNext = document.getElementById('modal-next');

  let activeGroup = null;
  let activeIndex = 0;
  let lastFocused = null;

  function clearModalContent() {
    if (!modalContent) return;
    const vid = modalContent.querySelector('video');
    if (vid) {
      vid.pause();
      vid.removeAttribute('src');
      vid.load();
    }
    while (modalContent.firstChild) {
      modalContent.removeChild(modalContent.firstChild);
    }
  }

  function renderGalleryItem() {
    const items = GALLERIES[activeGroup];
    if (!items || !items.length || !modalContent) return;
    const item = items[activeIndex];
    clearModalContent();

    const img = document.createElement('img');
    img.src = item.src;
    img.alt = item.alt;
    modalContent.appendChild(img);

    if (modalCaption) modalCaption.textContent = item.caption;
    if (modalCounter) modalCounter.textContent = (activeIndex + 1) + ' / ' + items.length;
    const showNav = items.length > 1;
    if (modalPrev) modalPrev.hidden = !showNav;
    if (modalNext) modalNext.hidden = !showNav;
  }

  function openGallery(group, index) {
    if (!GALLERIES[group] || !modal) return;
    lastFocused = document.activeElement;
    activeGroup = group;
    activeIndex = Math.max(0, Math.min(index || 0, GALLERIES[group].length - 1));
    renderGalleryItem();
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (modalClose) modalClose.focus();
  }

  function openVideo(src, title, poster) {
    if (!modal || !modalContent) return;
    lastFocused = document.activeElement;
    activeGroup = null;
    clearModalContent();

    const video = document.createElement('video');
    video.src = src;
    if (poster) video.poster = poster;
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;
    video.preload = 'metadata';
    modalContent.appendChild(video);

    if (modalCaption) modalCaption.textContent = title || 'Gameplay Trailer';
    if (modalCounter) modalCounter.textContent = 'VIDEO';
    if (modalPrev) modalPrev.hidden = true;
    if (modalNext) modalNext.hidden = true;

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (modalClose) modalClose.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    clearModalContent();
    modal.hidden = true;
    document.body.style.overflow = '';
    activeGroup = null;
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  function stepGallery(delta) {
    if (!activeGroup || !GALLERIES[activeGroup]) return;
    const len = GALLERIES[activeGroup].length;
    activeIndex = (activeIndex + delta + len) % len;
    renderGalleryItem();
  }

  document.querySelectorAll('[data-lightbox-group]').forEach((el) => {
    el.addEventListener('click', () => {
      const group = el.getAttribute('data-lightbox-group');
      const idx = parseInt(el.getAttribute('data-lightbox-index') || '0', 10);
      openGallery(group, idx);
    });
  });

  document.querySelectorAll('[data-open-gallery]').forEach((el) => {
    el.addEventListener('click', () => {
      openGallery(el.getAttribute('data-open-gallery'), 0);
    });
  });

  document.querySelectorAll('[data-open-video]').forEach((el) => {
    el.addEventListener('click', () => {
      openVideo(
        el.getAttribute('data-open-video'),
        el.getAttribute('data-video-title'),
        el.getAttribute('data-video-poster')
      );
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalPrev) modalPrev.addEventListener('click', () => stepGallery(-1));
  if (modalNext) modalNext.addEventListener('click', () => stepGallery(1));

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!modal || modal.hidden) return;
    if (e.key === 'Escape') closeModal();
    else if (e.key === 'ArrowLeft' && activeGroup) stepGallery(-1);
    else if (e.key === 'ArrowRight' && activeGroup) stepGallery(1);
  });

  // 8. Scrollspy active nav state
  const sections = ['work', 'pipeline', 'brand', 'resume', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const navLinks = document.querySelectorAll('.nav-links a');

  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((a) => {
            a.classList.toggle('is-active', a.getAttribute('href') === '#' + id);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
  }
})();
