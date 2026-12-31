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
      src: 'assets/hevygotchi/desktop-hero.webp?v=5',
      alt: 'Hevygotchi desktop showcase',
      caption: 'Hevygotchi Desktop — Atomic Purple shell, Front/Back View toggle, Works with Hevy badge & 8 Demo Splits'
    },
    {
      src: 'assets/hevygotchi/card-chicken-leg.webp?v=5',
      alt: 'Chicken-Leg Titan Collector Card PNG',
      caption: 'Exported 640×848 Collector Card — Chicken-Leg Titan (14% Symmetry · Skip Leg Day · Atomic Purple)'
    },
    {
      src: 'assets/hevygotchi/card-symmetric-legend.webp?v=5',
      alt: 'Symmetric Legend Collector Card PNG',
      caption: 'Exported 640×848 Collector Card — Symmetric Legend (95% Symmetry · Hevy Legend Crown · Iron Slate)'
    },
    {
      src: 'assets/hevygotchi/mobile-portrait.webp?v=5',
      alt: 'Hevygotchi mobile portrait view',
      caption: 'Mobile Portrait UX (390×844) — Sculpted handheld, Front/Back View toggle & Connect Hevy CTA above the fold'
    },
    {
      src: 'assets/hevygotchi/logo.png',
      alt: 'Hevygotchi pixel-art logo',
      caption: 'Hevygotchi 512×512 Transparent Pixel-Art App Icon'
    }
  ],
  'cat-train': [
    {
      src: 'assets/cat-train/grid-2x2.webp',
      alt: 'Cat Train 2x2 live gameplay, boss, lobby, and shop grid',
      caption: '2×2 Live Showcase — 100-Cat Rival Chase, King Chonk Boss Fight, Modern Bento Lobby & Cat Coats Shop'
    },
    {
      src: 'assets/cat-train/live-rival-chase.webp',
      alt: 'Cat Train live 100-cat rival chase gameplay',
      caption: 'Live Gameplay (Locked 60 FPS) — 100-cat pooled spline rival chase with minimap, Zoomies & live rankings'
    },
    {
      src: 'assets/cat-train/live-king-chonk.webp',
      alt: 'Cat Train live King Chonk 30-cat arena boss fight',
      caption: 'Live Arena Event — King Chonk 30-cat boss encounter'
    },
    {
      src: 'assets/cat-train/live-lobby.webp',
      alt: 'Cat Train modernized glossy Bento lobby UI',
      caption: 'Modernized UIStyle Kit — Desktop Bento lobby with Daily Quests, Free Spin & Playtime Gifts'
    },
    {
      src: 'assets/cat-train/boss-art.webp',
      alt: 'Cat Train King Chonk Boss front-page key art',
      caption: 'Front-Page Key Art — King Chonk Boss event showcase'
    },
    {
      src: 'assets/cat-train/shop-ui.webp',
      alt: 'Cat Train Cat Coats and Trails shop modal',
      caption: 'UI Showcase — 12 Natural & Rare Cat Coats & Trails customization modal'
    },
    {
      src: 'assets/cat-train/boosts-ui.webp',
      alt: 'Cat Train VIP Passes and Boosts store modal',
      caption: 'Monetization UI — VIP Passes, Regional Pricing & idempotent ProcessReceipt boosts store (7 live SKUs)'
    },
    {
      src: 'assets/cat-train/gifts-ui.webp',
      alt: 'Cat Train Free Playtime Gifts modal',
      caption: 'Retention Loop — 6 UTC-persisted Free Playtime Gifts modal'
    },
    {
      src: 'assets/cat-train/poof-summary.webp',
      alt: 'Cat Train modern POOF match summary screen',
      caption: 'Match Loop — Modern POOF! run summary with Rewarded Video Ad / 9 Lives Revive CTA'
    },
    {
      src: 'assets/cat-train/ad-poof.webp',
      alt: 'Cat Train POOF Rivals sponsored ad creative',
      caption: 'Ads Manager Creative #1 — POOF Rivals high-CTR widescreen variant'
    },
    {
      src: 'assets/cat-train/ad-100cats.webp',
      alt: 'Cat Train Grow 100-Cat Train sponsored ad creative',
      caption: 'Ads Manager Creative #2 — Grow a 100-Cat Train widescreen variant'
    }
  ],
  'twisted-tower': [
    {
      src: 'assets/twisted-tower/grid-2x2.webp',
      alt: 'Twisted Tower 2x2 live gameplay and UI grid',
      caption: '2×2 Live Gameplay & UI — Cyber Spiral, Zone 3 Solar Surge, Neon Speed Trails Modal & Responsive HUD'
    },
    {
      src: 'assets/twisted-tower/zone3-solar.webp',
      alt: 'Twisted Tower Zone 3 Solar Surge live gameplay',
      caption: 'Zone 3: Solar Surge (1.3× Speed) — Outside-in orbital camera & smoked-glass laser barriers'
    },
    {
      src: 'assets/twisted-tower/cyber-spiral.webp',
      alt: 'Twisted Tower Zone 1 Cyber Spiral live gameplay',
      caption: 'Zone 1: Cyber Spiral — Parametric 3D helix track with AI rival bots (NOVA, SPARK, VORTEX)'
    },
    {
      src: 'assets/twisted-tower/trails-modal.webp',
      alt: 'Twisted Tower Neon Speed Trails shop modal',
      caption: 'Unified DorkBox UIStyle Kit — Neon Speed Trails progression modal'
    },
    {
      src: 'assets/twisted-tower/thumb-race.webp',
      alt: 'Twisted Tower Jump or Duck Race front-page thumbnail',
      caption: 'Front-Page Art — Jump or Duck Race multiplayer sprint'
    },
    {
      src: 'assets/twisted-tower/thumb-survive2x.webp',
      alt: 'Twisted Tower Survive 2x Speed front-page thumbnail',
      caption: 'Front-Page Art — Survive 2.0× Speed Plasma Surge escalation'
    },
    {
      src: 'assets/twisted-tower/desktop-ready.webp',
      alt: 'Twisted Tower desktop HUD audit screenshot',
      caption: 'Desktop UI Audit — Clean ready screen, mission bar & keybind cues'
    },
    {
      src: 'assets/twisted-tower/mobile-hud.webp',
      alt: 'Twisted Tower mobile HUD audit screenshot',
      caption: 'Mobile Portrait/Landscape HUD Audit — Zero clipping & thumb-zone Jump/Duck ergonomics'
    },
    {
      src: 'assets/twisted-tower/instant-revive-icon.webp',
      alt: 'Twisted Tower procedural .NET vector Instant Revive icon',
      caption: 'Procedural .NET System.Drawing 512×512 Vector Icon — 10 R$ Instant Revive Developer Product'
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
  ],
  'suno-showcase': [
    {
      src: 'assets/music/hero-grid.webp',
      alt: 'DorkBox Studios 7-Track AI Music and Cover Art Showcase Grid',
      caption: 'DorkBox Studios — 7 Original AI-Native Music Releases & Bespoke 1:1 Cover Art'
    },
    {
      src: 'assets/music/suno-profile.webp',
      alt: 'Live Suno profile for @dorkboxstudios',
      caption: 'Live Release Proof — suno.com/@dorkboxstudios (7 Published Tracks)'
    }
  ],
  'mirror-process': [
    {
      src: 'assets/mirrors/process_evolution/stage1_v1_straight_pins_back.webp',
      alt: 'v1 solid 5.5 mm rear mirror tray with straight corner pegs',
      caption: 'v1 (Retired) · CAD — Original solid 5.5 mm rear mirror tray (~211 cm³) with 4 straight corner alignment pegs'
    },
    {
      src: 'assets/mirrors/process_evolution/stage1_v1_straight_holes_front.webp',
      alt: 'v1 front frame underside with straight cylindrical corner sockets',
      caption: 'v1 (Retired) · CAD — Underside of v1 front frame showing straight cylindrical sockets (required super glue)'
    },
    {
      src: 'assets/mirrors/process_evolution/stage1_v1_glue_broken_peg_closeup.jpg',
      alt: 'Close-up of snapped v1 straight corner peg and super-glue residue',
      caption: 'v1 (Retired) · Real Print — Close-up of snapped straight corner peg surrounded by heavy super-glue residue'
    },
    {
      src: 'assets/mirrors/process_evolution/stage1_v1_glue_residue_wide.jpg',
      alt: 'Wide shot of retired v1 solid back tray covered in super-glue residue',
      caption: 'v1 (Retired) · Real Print — Wide view of solid 5.5 mm back tray & front underside showing messy super-glue blooming'
    },
    {
      src: 'assets/mirrors/process_evolution/stage2_snapfit_proto_pins_iso.webp',
      alt: 'v2 mini snap-fit test prototype back with 4 split-cantilever pins',
      caption: 'v2 (Tested & Retired) · CAD — Mini 68 mm snap-fit test prototype back with 4 split-cantilever vertical pins'
    },
    {
      src: 'assets/mirrors/process_evolution/stage2_snapfit_proto_sockets_iso.webp',
      alt: 'v2 front test plate with 45-degree self-supporting undercut sockets',
      caption: 'v2 (Tested & Retired) · CAD — Matching front test plate with 45° self-supporting undercut sockets'
    },
    {
      src: 'assets/mirrors/process_evolution/stage2_snapfit_pin_closeup.webp',
      alt: 'v2 close-up of split-cantilever pin geometry and flex slot',
      caption: 'v2 (Tested & Retired) · CAD — Close-up of split-cantilever pin (failed at 224 mm scale due to Z-layer shear)'
    },
    {
      src: 'assets/mirrors/process_evolution/stage2_snapfit_mated_section.webp',
      alt: 'v2 CAD cross-section showing mated undercut catch geometry',
      caption: 'v2 (Tested & Retired) · CAD — Cross-section showing mated undercut catch geometry'
    },
    {
      src: 'assets/mirrors/process_evolution/stage2_v2_broken_pins_full.jpg',
      alt: 'Full view of printed v2 vertical snap-fit test with sheared split-cantilever pins',
      caption: 'v2 (Tested & Retired) · Real P2S Print — All 4 vertical split-cantilever pins sheared cleanly at the Z-layer base'
    },
    {
      src: 'assets/mirrors/process_evolution/stage2_v2_broken_pins_detail.jpg',
      alt: 'Side-by-side detail of sheared vertical split-pin next to blind undercut sockets',
      caption: 'v2 (Tested & Retired) · Real P2S Print — Side-by-side detail of sheared vertical split-pin next to blind undercut sockets'
    },
    {
      src: 'assets/mirrors/process_evolution/stage2_v2_broken_pin_macro.jpg',
      alt: 'Macro close-up of snapped split-pin root showing Z-layer shear',
      caption: 'v2 (Tested & Retired) · Real P2S Print — Macro close-up of snapped pin root showing why vertical Z-layer PLA posts shear under load'
    },
    {
      src: 'assets/mirrors/process_evolution/stage3_sliderail_cad_rails.webp',
      alt: 'v3 CAD model of 45-degree dovetail slide-rail test back',
      caption: 'v3 (Breakthrough) · CAD — Horizontal 45° dovetail slide-rail test back printed flat along strong XY layer lines'
    },
    {
      src: 'assets/mirrors/process_evolution/stage3_sliderail_cad_grooves.webp',
      alt: 'v3 CAD model of front underside with funnel entries and solid stop wall',
      caption: 'v3 (Breakthrough) · CAD — Front underside showing left open funnel entries and solid 8 mm right stop wall'
    },
    {
      src: 'assets/mirrors/process_evolution/stage3_sliderail_cad_endview.webp',
      alt: 'v3 end-view cross-section showing 0.30 mm flank clearance and 45-degree dovetail',
      caption: 'v3 (Breakthrough) · CAD — End-view cross-section showing uniform 0.30 mm flank clearance & 45° dovetail interlock'
    },
    {
      src: 'assets/mirrors/process_evolution/stage3_sliderail_printed_photo_1.jpg',
      alt: 'Real Bambu Lab P2S print of 45-degree dovetail slide-rail prototype',
      caption: 'v3 (Breakthrough) · Real P2S Print — Crisp zero-support 45° dovetail rails right off the PEI plate'
    },
    {
      src: 'assets/mirrors/process_evolution/stage3_sliderail_printed_photo_2.jpg',
      alt: 'Wide view of 2-piece physical slide-rail prototype test pair',
      caption: 'v3 (Breakthrough) · Real P2S Print — Full 2-piece test pair that validated tool-free, glue-free glide'
    },
    {
      src: 'assets/mirrors/process_evolution/stage4_final_skeleton_back.webp',
      alt: 'v4 final 4.2 mm skeletonized back panel with dovetail rails and mirror pocket',
      caption: 'v4 (Final Production) · CAD — 4.2 mm skeletonized back (~44–47% less filament) with 45° rails & rear keyholes'
    },
    {
      src: 'assets/mirrors/process_evolution/stage4_final_front_grooves.webp',
      alt: 'v4 final front frame underside with full-length horizontal dovetail channels',
      caption: 'v4 (Final Production) · CAD — Final front frame underside with full-length 45° dovetail channels & right stop wall'
    },
    {
      src: 'assets/mirrors/finished_photos/floppy-disk-y2k/floppy_finished_2_back_rails_clean.jpg',
      alt: 'Finished skeletonized slide-rail back panel on Floppy Disk Y2K mirror',
      caption: 'v4 (Final Production) · Real Print — Finished skeletonized slide-rail back panel on Floppy Disk Y2K (flush edges, keyhole hangers, ~44% less filament)'
    },
    {
      src: 'assets/mirrors/finished_photos/floppy-disk-y2k/floppy_finished_1_front.jpg',
      alt: 'Completed Floppy Disk Y2K mirror frame assembled with zero glue',
      caption: 'v4 (Final Production) · Real Print — Completed Floppy Disk Y2K mirror frame assembled with zero glue and zero hardware'
    },
    {
      src: 'assets/mirrors/finished_photos/groovy-garden-stars/groovy_finished_1_front.jpg',
      alt: 'Completed Groovy Garden Stars mirror frame in Hot Pink, Purple, Cyan, and Yellow PLA',
      caption: 'v4 (Final Production) · Real Print — Completed Groovy Garden Stars mirror frame printed in custom Hot Pink / Purple / Cyan / Yellow AMS colorway'
    }
  ],
  'mirror-finished': [
    {
      src: 'assets/mirrors/finished_photos/floppy-disk-y2k/floppy_finished_1_front.jpg',
      alt: 'Finished 4-color Floppy Disk Y2K mirror frame front',
      caption: 'Floppy Disk Y2K — Finished 4-color print (Electric Cyan, Hot Pink, Dual-Color Silk Purple/Blue)'
    },
    {
      src: 'assets/mirrors/finished_photos/floppy-disk-y2k/floppy_finished_2_back_rails_clean.jpg',
      alt: 'Finished Floppy Disk Y2K rear skeletonized slide-rail back',
      caption: 'Floppy Disk Y2K — Rear view of finished skeletonized horizontal slide-rail back panel slid flush home with keyhole hangers'
    },
    {
      src: 'assets/mirrors/finished_photos/floppy-disk-y2k/floppy_finished_3_front_alt.jpg',
      alt: 'Floppy Disk Y2K front studio shot with metallic silk shutter',
      caption: 'Floppy Disk Y2K — Front studio shot showing metallic silk shutter and recessed 5.9" × 5.9" glass mirror'
    },
    {
      src: 'assets/mirrors/finished_photos/floppy-disk-y2k/floppy_finished_4_angle_detail.jpg',
      alt: 'Floppy Disk Y2K angled close-up detail',
      caption: 'Floppy Disk Y2K — Angled close-up highlighting stepped pink bezel, shutter depth & crisp mirror seating'
    },
    {
      src: 'assets/mirrors/finished_photos/groovy-garden-stars/groovy_finished_1_front.jpg',
      alt: 'Finished 4-color Groovy Garden Stars mirror frame front',
      caption: 'Groovy Garden Stars — Finished 4-color print in custom Hot Pink, Electric Purple, Cyan & Sunny Yellow PLA'
    },
    {
      src: 'assets/mirrors/finished_photos/groovy-garden-stars/groovy_finished_2_angle.jpg',
      alt: 'Finished Groovy Garden Stars angled 3D relief view',
      caption: 'Groovy Garden Stars — Angled view showcasing 3D layered relief of wide smiley daisies, peace signs & stars'
    },
    {
      src: 'assets/mirrors/finished_photos/groovy-garden-stars/groovy_finished_3_detail_left.jpg',
      alt: 'Groovy Garden Stars macro detail left',
      caption: 'Groovy Garden Stars — Close-up of crisp purple petal color showing through smiley eyes and mouths'
    },
    {
      src: 'assets/mirrors/finished_photos/groovy-garden-stars/groovy_finished_4_detail_right.jpg',
      alt: 'Groovy Garden Stars macro detail right',
      caption: 'Groovy Garden Stars — Close-up of top-center cyan hero flower, mirrored stars, peace sign & stepped bezel'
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

  // 5b. Suno music interactive view switcher
  const sunoTabs = document.querySelectorAll('[data-suno-view]');
  const sunoPanels = document.querySelectorAll('[data-suno-panel]');
  sunoTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const view = tab.getAttribute('data-suno-view');
      sunoTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      sunoPanels.forEach((panel) => {
        panel.classList.toggle('is-active', panel.getAttribute('data-suno-panel') === view);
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
  let activeTracks = [];
  let activeTrackMode = false;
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
    activeTrackMode = false;
    activeGroup = group;
    activeIndex = Math.max(0, Math.min(index || 0, GALLERIES[group].length - 1));
    renderGalleryItem();
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (modalClose) modalClose.focus();
  }

  function renderTrackDetail() {
    const track = activeTracks[activeIndex];
    if (!track || !modalContent) return;
    clearModalContent();

    const wrap = document.createElement('div');
    wrap.className = 'track-detail-view';

    const img = document.createElement('img');
    img.className = 'track-detail-art';
    img.src = track.assets.primaryCover;
    img.alt = track.title + ' full-resolution 1:1 album cover';
    wrap.appendChild(img);

    const meta = document.createElement('div');
    meta.className = 'track-detail-meta';

    const title = document.createElement('h3');
    title.textContent = track.title;
    meta.appendChild(title);

    const genre = document.createElement('p');
    genre.className = 'track-detail-genre';
    genre.textContent = track.primaryGenre;
    meta.appendChild(genre);

    if (track.lyricHook) {
      const quote = document.createElement('blockquote');
      quote.className = 'track-detail-quote';
      quote.textContent = '"' + track.lyricHook + '"';
      meta.appendChild(quote);
    }

    if (track.artDirection) {
      const artLabel = document.createElement('p');
      artLabel.className = 'track-detail-section-label';
      artLabel.textContent = 'Visual Art Direction';
      meta.appendChild(artLabel);

      const artNote = document.createElement('p');
      artNote.className = 'track-detail-art-note';
      artNote.textContent = track.artDirection;
      meta.appendChild(artNote);
    }

    if (Array.isArray(track.styleTags) && track.styleTags.length) {
      const tagLabel = document.createElement('p');
      tagLabel.className = 'track-detail-section-label';
      tagLabel.textContent = 'Profiled Sound Tags (' + track.styleTags.length + ')';
      meta.appendChild(tagLabel);

      const tagsWrap = document.createElement('div');
      tagsWrap.className = 'skill-tags';
      track.styleTags.forEach((tag) => {
        const span = document.createElement('span');
        span.textContent = tag;
        tagsWrap.appendChild(span);
      });
      meta.appendChild(tagsWrap);
    }

    const actions = document.createElement('div');
    actions.className = 'track-detail-actions';

    const sunoBtn = document.createElement('a');
    sunoBtn.className = 'btn btn-primary btn-sm';
    sunoBtn.href = track.sunoUrl;
    sunoBtn.target = '_blank';
    sunoBtn.rel = 'noopener noreferrer';
    sunoBtn.textContent = 'Listen on Suno ↗';
    actions.appendChild(sunoBtn);

    if (track.assets && track.assets.alternateCover) {
      let showingAlt = false;
      const altBtn = document.createElement('button');
      altBtn.type = 'button';
      altBtn.className = 'btn btn-secondary btn-sm';
      altBtn.textContent = 'Toggle Alternate Cover';
      altBtn.addEventListener('click', () => {
        showingAlt = !showingAlt;
        img.src = showingAlt ? track.assets.alternateCover : track.assets.primaryCover;
        altBtn.textContent = showingAlt ? 'Show Final Cover' : 'Toggle Alternate Cover';
      });
      actions.appendChild(altBtn);
    }

    meta.appendChild(actions);
    wrap.appendChild(meta);
    modalContent.appendChild(wrap);

    if (modalCaption) modalCaption.textContent = track.title + ' — ' + track.primaryGenre;
    if (modalCounter) modalCounter.textContent = 'TRACK ' + (activeIndex + 1) + ' / ' + activeTracks.length;
    const showNav = activeTracks.length > 1;
    if (modalPrev) modalPrev.hidden = !showNav;
    if (modalNext) modalNext.hidden = !showNav;
  }

  function openTrackDetail(index) {
    if (!activeTracks.length || !modal) return;
    lastFocused = document.activeElement;
    activeGroup = null;
    activeTrackMode = true;
    activeIndex = Math.max(0, Math.min(index || 0, activeTracks.length - 1));
    renderTrackDetail();
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (modalClose) modalClose.focus();
  }

  function openVideo(src, title, poster) {
    if (!modal || !modalContent) return;
    lastFocused = document.activeElement;
    activeGroup = null;
    activeTrackMode = false;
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
    activeTrackMode = false;
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  function stepGallery(delta) {
    if (activeTrackMode && activeTracks.length) {
      activeIndex = (activeIndex + delta + activeTracks.length) % activeTracks.length;
      renderTrackDetail();
      return;
    }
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
    else if (e.key === 'ArrowLeft' && (activeGroup || activeTrackMode)) stepGallery(-1);
    else if (e.key === 'ArrowRight' && (activeGroup || activeTrackMode)) stepGallery(1);
  });

  // 7b. Load & render Suno discography + embedded player + alternate cover explorations from tracks.json
  function getSunoSongId(url) {
    if (!url) return '';
    const match = url.match(/\/song\/([a-zA-Z0-9-]+)/);
    return match ? match[1] : '';
  }

  let playingTrackIndex = 0;

  function loadTrackInDock(idx, scrollToPlayer) {
    const track = activeTracks[idx];
    if (!track) return;
    playingTrackIndex = idx;
    const songId = getSunoSongId(track.sunoUrl);
    const frame = document.getElementById('suno-embed-frame');
    const titleEl = document.getElementById('suno-now-title');
    const genreEl = document.getElementById('suno-now-genre');
    const linkEl = document.getElementById('suno-now-link');
    const dockEl = document.getElementById('suno-player-dock');

    if (frame && songId) {
      const embedUrl = 'https://suno.com/embed/' + songId;
      if (frame.src !== embedUrl) {
        frame.src = embedUrl;
      }
      frame.title = 'Suno player: ' + track.title;
    }
    if (titleEl) titleEl.textContent = track.title;
    if (genreEl) genreEl.textContent = track.primaryGenre;
    if (linkEl) linkEl.href = track.sunoUrl;

    document.querySelectorAll('#suno-discography-grid .track-card').forEach((cardEl, cardIdx) => {
      const active = cardIdx === idx;
      cardEl.classList.toggle('is-playing', active);
      const btn = cardEl.querySelector('.track-play-btn');
      if (btn) btn.textContent = active ? '♪ Loaded' : '▶ Play Track';
    });

    if (scrollToPlayer && dockEl) {
      dockEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  function renderSunoUI(tracks) {
    activeTracks = tracks;
    const grid = document.getElementById('suno-discography-grid');
    const altGrid = document.getElementById('suno-alt-grid');

    if (grid) {
      while (grid.firstChild) grid.removeChild(grid.firstChild);
      tracks.forEach((track, idx) => {
        const card = document.createElement('div');
        card.className = 'track-card' + (idx === playingTrackIndex ? ' is-playing' : '');

        const coverBtn = document.createElement('button');
        coverBtn.type = 'button';
        coverBtn.className = 'track-cover-btn';
        coverBtn.setAttribute('aria-label', 'Inspect ' + track.title + ' artwork and details');
        coverBtn.addEventListener('click', () => openTrackDetail(idx));

        const img = document.createElement('img');
        img.src = track.assets.thumb;
        img.alt = track.title + ' album cover art';
        img.loading = 'lazy';
        coverBtn.appendChild(img);

        if (track.assets.alternateCover) {
          const badge = document.createElement('span');
          badge.className = 'track-cover-badge';
          badge.textContent = '+ Alt Art';
          coverBtn.appendChild(badge);
        }
        card.appendChild(coverBtn);

        const body = document.createElement('div');
        body.className = 'track-body';

        const title = document.createElement('h4');
        title.className = 'track-title';
        title.textContent = track.title;
        body.appendChild(title);

        const genre = document.createElement('p');
        genre.className = 'track-genre';
        genre.textContent = track.primaryGenre;
        body.appendChild(genre);

        if (track.lyricHook) {
          const lyric = document.createElement('p');
          lyric.className = 'track-lyric';
          lyric.textContent = '"' + track.lyricHook + '"';
          body.appendChild(lyric);
        }

        if (Array.isArray(track.styleTags) && track.styleTags.length) {
          const tags = document.createElement('div');
          tags.className = 'track-tags';
          track.styleTags.slice(0, 3).forEach((tag) => {
            const s = document.createElement('span');
            s.textContent = tag;
            tags.appendChild(s);
          });
          if (track.styleTags.length > 3) {
            const more = document.createElement('span');
            more.textContent = '+' + (track.styleTags.length - 3);
            tags.appendChild(more);
          }
          body.appendChild(tags);
        }

        const footer = document.createElement('div');
        footer.className = 'track-footer';

        const playBtn = document.createElement('button');
        playBtn.type = 'button';
        playBtn.className = 'track-play-btn';
        playBtn.textContent = idx === playingTrackIndex ? '♪ Loaded' : '▶ Play Track';
        playBtn.addEventListener('click', () => loadTrackInDock(idx, true));
        footer.appendChild(playBtn);

        const infoBtn = document.createElement('button');
        infoBtn.type = 'button';
        infoBtn.className = 'track-info-btn';
        infoBtn.textContent = 'Details';
        infoBtn.addEventListener('click', () => openTrackDetail(idx));
        footer.appendChild(infoBtn);

        body.appendChild(footer);
        card.appendChild(body);
        grid.appendChild(card);
      });
    }

    if (altGrid) {
      while (altGrid.firstChild) altGrid.removeChild(altGrid.firstChild);
      const altGroup = [];
      tracks.forEach((track, idx) => {
        if (!track.assets || !track.assets.alternateCover) return;
        const finalIdx = altGroup.length;
        altGroup.push({
          src: track.assets.primaryCover,
          alt: track.title + ' final release cover',
          caption: track.title + ' — Final Selected Release Cover'
        });
        const altIdx = altGroup.length;
        altGroup.push({
          src: track.assets.alternateCover,
          alt: track.title + ' alternate concept cover',
          caption: track.title + ' — Alternate Art Direction Concept'
        });

        const pair = document.createElement('div');
        pair.className = 'alt-pair-card';

        const head = document.createElement('div');
        head.className = 'alt-pair-head';
        const h4 = document.createElement('h4');
        h4.textContent = track.title;
        const sub = document.createElement('span');
        sub.textContent = track.primaryGenre;
        head.appendChild(h4);
        head.appendChild(sub);
        pair.appendChild(head);

        const imgs = document.createElement('div');
        imgs.className = 'alt-pair-images';

        const finalBtn = document.createElement('button');
        finalBtn.type = 'button';
        finalBtn.className = 'alt-img-btn';
        finalBtn.setAttribute('aria-label', 'Zoom final cover for ' + track.title);
        finalBtn.addEventListener('click', () => openGallery('suno-alternates', finalIdx));
        const finalImg = document.createElement('img');
        finalImg.src = track.assets.thumb;
        finalImg.alt = track.title + ' final cover';
        finalImg.loading = 'lazy';
        const finalLbl = document.createElement('span');
        finalLbl.className = 'alt-img-label alt-img-label-final';
        finalLbl.textContent = 'Final Release';
        finalBtn.appendChild(finalImg);
        finalBtn.appendChild(finalLbl);

        const altBtn = document.createElement('button');
        altBtn.type = 'button';
        altBtn.className = 'alt-img-btn';
        altBtn.setAttribute('aria-label', 'Zoom alternate cover for ' + track.title);
        altBtn.addEventListener('click', () => openGallery('suno-alternates', altIdx));
        const altImg = document.createElement('img');
        altImg.src = track.assets.alternateCover;
        altImg.alt = track.title + ' alternate concept';
        altImg.loading = 'lazy';
        const altLbl = document.createElement('span');
        altLbl.className = 'alt-img-label';
        altLbl.textContent = 'Alt Concept';
        altBtn.appendChild(altImg);
        altBtn.appendChild(altLbl);

        imgs.appendChild(finalBtn);
        imgs.appendChild(altBtn);
        pair.appendChild(imgs);

        if (track.artDirection) {
          const note = document.createElement('p');
          note.className = 'alt-pair-note';
          note.textContent = track.artDirection;
          pair.appendChild(note);
        }

        altGrid.appendChild(pair);
      });
      GALLERIES['suno-alternates'] = altGroup;
    }
  }

  fetch('assets/music/tracks.json?v=3')
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      if (data && Array.isArray(data.featuredTracks)) {
        renderSunoUI(data.featuredTracks);
      }
    })
    .catch(() => {
      // Silent fallback if opened offline without a local HTTP server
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
