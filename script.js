/* ==========================================================================
   THE WORLD IN MY EYES — Pure Vanilla JavaScript
   Iteration 1: All 49 JPG series works (incl. night-09.jpg & night-15.jpg),
                Index Grid toggle, Ambient Mode, Selection Tray,
                Manual Focus, Scroll Progress, Develop Reveal, VF Cursor
   ========================================================================== */

(() => {
  'use strict';

  const CATEGORY_LABELS = {
    all: '全部',
    night: '夜色光影',
    people: '街頭過客',
    space: '空間日常',
  };

  const STORAGE_KEYS = {
    ambient: 'twime_ambient_mode',
    pocket: 'twime_pocket_film_roll',
    trail: 'twime_trail_enabled',
  };

  /* 10 real works featured on the infinite  gallery-reel marquee */
  const MARQUEE_IDS = [
    'night-03', 'night-12', 'people-04', 'space-15', 'space-01',
    'night-09', 'night-05', 'space-16', 'people-01', 'night-15',
  ];

  /*
   * Full verified set of 49 Series JPG works scanned from images/
   * (hero-cover.jpg & about-portrait.jpg are used in Hero & Statement).
   */
  const WORKS = [
    // 夜色光影 (17 JPGs)
    { id: 'night-01', file: 'images/night-01.jpg', code: 'N-01', title: '青綠散景・雨後微光', category: 'night' },
    { id: 'night-02', file: 'images/night-02.jpg', code: 'N-02', title: '夜色序列 II', category: 'night' },
    { id: 'night-03', file: 'images/night-03.jpg', code: 'N-03', title: '軌道與紅線', caption: '慢門旋拍燈條 · 扇形白光與左上細紅軌跡', category: 'night', contain: true },
    { id: 'night-04', file: 'images/night-04.jpg', code: 'N-04', title: '浮空的光頁', caption: '慢門旋拍燈條 · 冷白與暖米錯落層次', category: 'night', contain: true },
    { id: 'night-05', file: 'images/night-05.jpg', code: 'N-05', title: '呼吸的摺翼', caption: '慢門旋拍燈條 · 暖光暈與邊緣細紅弧', category: 'night', contain: true },
    { id: 'night-06', file: 'images/night-06.jpg', code: 'N-06', title: '黑洞迴旋', caption: '慢門旋拍燈條 · 環狀高對比白光漩渦', category: 'night', contain: true },
    { id: 'night-07', file: 'images/night-07.jpg', code: 'N-07', title: '夜色序列 VII', category: 'night' },
    { id: 'night-08', file: 'images/night-08.jpg', code: 'N-08', title: '夜色序列 VIII', category: 'night' },
    { id: 'night-09', file: 'images/night-09.jpg', code: 'N-09', title: '舞台燈陣・暗處對稱', category: 'night' },
    { id: 'night-10', file: 'images/night-10.jpg', code: 'N-10', title: '夜色序列 X', category: 'night' },
    { id: 'night-11', file: 'images/night-11.jpg', code: 'N-11', title: '暗空間的點狀星群', category: 'night' },
    { id: 'night-12', file: 'images/night-12.jpg', code: 'N-12', title: '雨窗霓虹・行進光束', category: 'night' },
    { id: 'night-13', file: 'images/night-13.jpg', code: 'N-13', title: '夜色序列 XIII', category: 'night' },
    { id: 'night-14', file: 'images/night-14.jpg', code: 'N-14', title: '夜色序列 XIV', category: 'night' },
    { id: 'night-15', file: 'images/night-15.jpg', code: 'N-15', title: '黑網與暖黃光球散景', category: 'night' },
    { id: 'night-16', file: 'images/night-16.jpg', code: 'N-16', title: '洗石子上的落花與光斑', category: 'night' },
    { id: 'night-17', file: 'images/night-17.jpg', code: 'N-17', title: '夜色序列 XVII', category: 'night' },

    // 街頭過客 (7 JPGs)
    { id: 'people-01', file: 'images/people-01.jpg', code: 'P-01', title: '市場窄光中的凝神', category: 'people' },
    { id: 'people-02', file: 'images/people-02.jpg', code: 'P-02', title: '街頭過客 II', category: 'people' },
    { id: 'people-03', file: 'images/people-03.jpg', code: 'P-03', title: '街頭過客 III', category: 'people' },
    { id: 'people-04', file: 'images/people-04.jpg', code: 'P-04', title: '彩虹斑馬線・流逝速度', category: 'people' },
    { id: 'people-05', file: 'images/people-05.jpg', code: 'P-05', title: '街頭過客 V', category: 'people' },
    { id: 'people-06', file: 'images/people-06.jpg', code: 'P-06', title: '街頭過客 VI', category: 'people' },
    { id: 'people-07', file: 'images/people-07.jpg', code: 'P-07', title: '街頭過客 VII', category: 'people' },

    // 空間日常 (25 JPGs)
    { id: 'space-01', file: 'images/space-01.jpg', code: 'S-01', title: '蔚藍海岸與孤傘', category: 'space' },
    { id: 'space-02', file: 'images/space-02.jpg', code: 'S-02', title: '仰望樹冠・微風與光', category: 'space' },
    { id: 'space-03', file: 'images/space-03.jpg', code: 'S-03', title: '空間日常 III', category: 'space' },
    { id: 'space-04', file: 'images/space-04.jpg', code: 'S-04', title: '空間日常 IV', category: 'space' },
    { id: 'space-05', file: 'images/space-05.jpg', code: 'S-05', title: '空間日常 V', category: 'space' },
    { id: 'space-06', file: 'images/space-06.jpg', code: 'S-06', title: '空間日常 VI', category: 'space' },
    { id: 'space-07', file: 'images/space-07.jpg', code: 'S-07', title: '空間日常 VII', category: 'space' },
    { id: 'space-08', file: 'images/space-08.jpg', code: 'S-08', title: '空間日常 VIII', category: 'space' },
    { id: 'space-09', file: 'images/space-09.jpg', code: 'S-09', title: '空間日常 IX', category: 'space' },
    { id: 'space-10', file: 'images/space-10.jpg', code: 'S-10', title: '空間日常 X', category: 'space' },
    { id: 'space-11', file: 'images/space-11.jpg', code: 'S-11', title: 'J312 教室窗影', category: 'space' },
    { id: 'space-12', file: 'images/space-12.jpg', code: 'S-12', title: '空間日常 XII', category: 'space' },
    { id: 'space-13', file: 'images/space-13.jpg', code: 'S-13', title: '空間日常 XIII', category: 'space' },
    { id: 'space-14', file: 'images/space-14.jpg', code: 'S-14', title: '暮色街燈與歸途', category: 'space' },
    { id: 'space-15', file: 'images/space-15.jpg', code: 'S-15', title: '阿公的老房子・月曆與藤椅', category: 'space' },
    { id: 'space-16', file: 'images/space-16.jpg', code: 'S-16', title: '阿公的老房子・紅磚廊影', category: 'space' },
    { id: 'space-17', file: 'images/space-17.jpg', code: 'S-17', title: '黑白長椅・重複的節奏', category: 'space' },
    { id: 'space-18', file: 'images/space-18.jpg', code: 'S-18', title: '空間日常 XVIII', category: 'space' },
    { id: 'space-19', file: 'images/space-19.jpg', code: 'S-19', title: '空間日常 XIX', category: 'space' },
    { id: 'space-20', file: 'images/space-20.jpg', code: 'S-20', title: '空間日常 XX', category: 'space' },
    { id: 'space-21', file: 'images/space-21.jpg', code: 'S-21', title: '空間日常 XXI', category: 'space' },
    { id: 'space-22', file: 'images/space-22.jpg', code: 'S-22', title: '空間日常 XXII', category: 'space' },
    { id: 'space-23', file: 'images/space-23.jpg', code: 'S-23', title: '空間日常 XXIII', category: 'space' },
    { id: 'space-24', file: 'images/space-24.jpg', code: 'S-24', title: '空間日常 XXIV', category: 'space' },
    { id: 'space-25', file: 'images/space-25.jpg', code: 'S-25', title: '仰望藍調立面與陽台幾何', category: 'space' },
  ];

  /*
   * 4 Published Field Notes (V3 final story copy).
   */
  const FIELD_NOTES = [
    {
      id: 'note-01',
      num: 'NOTE 01',
      tag: 'EXHIBITION · 慢門旋拍',
      title: '《宇宙寫生》：把單純的燈條，旋成會呼吸的光軌',
      rangeLabel: '夜色光影 · 4 張',
      cover: 'images/night-03.jpg',
      coverAlt: '慢門旋拍燈條所形成的扇形白光與左上細紅軌跡',
      coverContain: true,
      excerpt: '放慢快門旋轉相機，把展場裡靜止的燈條拉成扇形、摺翼與迴旋的光影軌跡。',
      relatedIds: ['night-03', 'night-04', 'night-05', 'night-06'],
      metaLine: '《宇宙寫生—豪華朗機工個展》系列 · 4 張',
      paragraphs: [
        '走進《宇宙寫生—豪華朗機工個展》時，眼前的主體其實只是單純的燈條。但比起照實拍下它們靜止的模樣，我更想用自己的節奏和光線玩一次——於是放慢快門，在按下快門的那一刻旋轉相機，把筆直的光線拉成一連串意料之外的軌跡。',
        '每次轉動的角度與力道不同，留在畫面裡的形狀也完全不一樣：有時像沿著對角線層層錯落的半透明光頁，有時像展開又收攏的白色摺翼，有時則在黑暗中繞成一圈銳利的幾何迴旋。在光線層層交疊的地方，暈出了一層溫柔的暖光，畫面邊緣偶爾還劃過不小心闖入的細紅線。',
        '這組照片提醒我攝影最迷人的地方在於不設限——哪怕眼前只是一條簡單的燈條，只要換一種看它、拍它的方式，也能變成只屬於自己的閃閃發光宇宙。',
      ],
    },
    {
      id: 'note-02',
      num: 'NOTE 02',
      tag: 'MEMORY · 家族記憶',
      title: '阿公的老房子：屋子慢慢變舊了，我們也長大了',
      rangeLabel: '空間日常 · 2 張',
      cover: 'images/space-15.jpg',
      coverAlt: '斜射陽光灑落在老宅壁面月曆與舊藤椅上',
      coverContain: true,
      excerpt: '午後斜切過牆面與舊藤椅的金光，留住那些曾經無憂無慮玩耍的童年時光。',
      relatedIds: ['space-15', 'space-16'],
      metaLine: '阿公的老房子 · 空間日常 · 2 張',
      paragraphs: [
        '這裡是阿公的家。嚴格說起來，我並不是在這裡長大的，但每到回去的日子，這座房子總塞滿了我們跑來跑去、肆意玩耍的童年記憶。小時候總覺得空間好大、時間很慢，好像每次推開門，所有熟悉的人事物都會用同一個樣子等著我們。',
        '這天午後的金色陽光斜斜切過掛著舊月曆的牆面，落在藤椅與散落的衣物上，把安靜的角落照得特別溫柔。屋子慢慢留下歲月的痕跡，而我們也長大了，再也不會在同一個角落打轉玩鬧。',
        '這兩張照片對我而言不只是紀錄一棟變老的房子，更像是趁著光線還落在那裡的時候，幫過去那個無憂無慮的自己，留下一張回得去的門票。',
      ],
    },
    {
      id: 'note-03',
      num: 'NOTE 03',
      tag: 'DAILY · 城市節奏',
      title: '微風與好天氣：不急著按下快門的午後',
      rangeLabel: '空間日常 · 2 張',
      cover: 'images/space-01.jpg',
      coverAlt: '晴朗藍天與海邊沙灘上的單支橘色陽傘',
      coverContain: false,
      excerpt: '把放空的呼吸感留在街道與樹影裡，提醒路過這裡的你慢一點看風景。',
      relatedIds: ['space-01', 'space-02'],
      metaLine: '午後戶外光影 · 空間日常 · 2 張',
      paragraphs: [
        '我很喜歡在天氣剛好、有風吹過來的時候，什麼也不急著做，就坐在戶外發一會兒呆。平常的日子總有很多事情推著我們往前跑，但只要風一吹、天空亮起來，腦袋就會突然空出一個很舒服的位置，沒有壓力，也沒有非拍到不可的目標。',
        '很多我最喜歡的城市照片，其實就是在這種完全放空的狀態下遇見的——斜斜切過轉角的影子、路邊被風掀動的一角，或是單純讓人覺得「今天真不錯」的天色。',
        '我想讓這組照片保留這種鬆鬆的空氣感，提醒自己，也提醒走進這個網站的你：慢一點，風景其實一直都在。',
      ],
    },
    {
      id: 'note-04',
      num: 'NOTE 04',
      tag: 'PHILOSOPHY · 城市視角',
      title: '把那些閃閃發光的瞬間，好好留給路過這裡的你',
      rangeLabel: '夜色與街頭 · 2 張',
      cover: 'images/night-12.jpg',
      coverAlt: '隔著沾滿雨滴的玻璃窗拍攝的夜晚車道光束與倒影',
      coverContain: false,
      excerpt: '不給拍攝設限，只負責把藏在日常縫隙裡的溫柔與光亮好好收集起來。',
      relatedIds: ['night-12', 'people-04'],
      metaLine: '城市夜色與街頭光影 · 2 張',
      paragraphs: [
        '每次拿起相機走在城市裡，我都覺得自己像在收集藏在日常縫隙裡的寶物。我不喜歡給自己設限，只要某個畫面讓人心頭一亮——不管是夜色裡突然折射的燈光、人群擦肩而過的片刻溫度，還是某條走過一百次卻剛好看起來不一樣的街道——我都想立刻把它留下來。',
        '我一直希望，照片不只是紀錄「我曾經站在這裡」，更能讓看見它的人也感覺到一點開心與溫柔，像是突然想起生活裡還有這麼多閃閃發光的細節。',
        '這也是《The World In My Eyes》想做的事：把我看見的美好交到你手上，剩下的，就由你用自己的眼睛繼續看下去。',
      ],
    },
  ];

  /* Lookup & State */
  const workById = new Map(WORKS.map((w) => [w.id, w]));
  let currentFilter = 'all';
  let currentView = 'wall'; // 'wall' | 'index'
  let savedIds = loadPocketIds();
  let lightboxItems = WORKS.slice();
  let lightboxIndex = 0;
  let lightboxContextLabel = 'SERIES';
  let lastFocusedEl = null;
  let developObserver = null;

  /* Safe localStorage helpers */
  function loadPocketIds() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.pocket);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter((id) => workById.has(id)) : [];
    } catch {
      return [];
    }
  }

  function savePocketIds() {
    try {
      localStorage.setItem(STORAGE_KEYS.pocket, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }

  /* DOM References */
  const header = document.getElementById('site-header');
  const scrollProgress = document.getElementById('scroll-progress');
  const ambientToggle = document.getElementById('ambient-toggle');
  const trailToggle = document.getElementById('trail-toggle');
  const trailCanvas = document.getElementById('trail-canvas');
  const shutterPreloader = document.getElementById('shutter-preloader');
  const shutterCount = document.getElementById('shutter-count');
  const galleryReelViewport = document.getElementById('gallery-reel-viewport');
  const galleryReelTrack = document.getElementById('gallery-reel-track');
  const heroSection = document.getElementById('hero');
  const heroMedia = document.getElementById('hero-media');
  const heroContent = document.getElementById('hero-content');
  const heroSpotlight = document.getElementById('hero-spotlight');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const galleryGrid = document.getElementById('gallery-grid');
  const visibleCountEl = document.getElementById('visible-count');
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const viewBtns = Array.from(document.querySelectorAll('.view-btn'));
  const notesGrid = document.getElementById('notes-grid');
  const heroPlateCount = document.getElementById('hero-plate-count');

  // Hero manual focus
  const heroImage = document.getElementById('hero-image');
  const heroFocusRange = document.getElementById('hero-focus-range');
  const focusReadout = document.getElementById('focus-readout');
  const focusAfBtn = document.getElementById('focus-af-btn');

  // Selection tray
  const pocketTray = document.getElementById('pocket-tray');
  const pocketCount = document.getElementById('pocket-count');
  const pocketThumbs = document.getElementById('pocket-thumbs');
  const pocketModal = document.getElementById('pocket-modal');
  const pocketModalBackdrop = document.getElementById('pocket-modal-backdrop');
  const pocketModalClose = document.getElementById('pocket-modal-close');
  const pocketModalSub = document.getElementById('pocket-modal-sub');
  const pocketModalBody = document.getElementById('pocket-modal-body');
  const pocketClearBtn = document.getElementById('pocket-clear-btn');

  // Drawer
  const drawer = document.getElementById('note-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const drawerClose = document.getElementById('drawer-close');
  const drawerKicker = document.getElementById('drawer-kicker');
  const drawerTitle = document.getElementById('drawer-title');
  const drawerBody = document.getElementById('drawer-body');

  // Lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxStage = document.getElementById('lightbox-stage');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxContext = document.getElementById('lightbox-context');
  const lightboxCode = document.getElementById('lightbox-code');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxNote = document.getElementById('lightbox-note');
  const lightboxCat = document.getElementById('lightbox-cat');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  // Postcard contact form
  const postcardToggle = document.getElementById('postcard-toggle');
  const postcardPanel = document.getElementById('postcard-panel');
  const postcardForm = document.getElementById('postcard-form');
  const postcardCancel = document.getElementById('postcard-cancel');
  const postcardReceipt = document.getElementById('postcard-receipt');
  const receiptText = document.getElementById('receipt-text');
  const postcardReset = document.getElementById('postcard-reset');

  // Viewfinder cursor
  const vfCursor = document.getElementById('vf-cursor');
  const vfCore = document.getElementById('vf-core');

  /* Utility */
  const pad2 = (n) => String(n).padStart(2, '0');

  function getCounts() {
    const counts = { all: WORKS.length, night: 0, people: 0, space: 0 };
    WORKS.forEach((w) => {
      if (counts[w.category] !== undefined) counts[w.category] += 1;
    });
    return counts;
  }

  function syncCounts() {
    const counts = getCounts();
    if (heroPlateCount) {
      heroPlateCount.textContent = `IMAGE 01 — ${pad2(counts.all)}`;
    }
    document.querySelectorAll('[data-filter-count]').forEach((el) => {
      const key = el.getAttribute('data-filter-count');
      if (counts[key] !== undefined) el.textContent = counts[key];
    });
    document.querySelectorAll('[data-count-for]').forEach((el) => {
      const key = el.getAttribute('data-count-for');
      if (counts[key] !== undefined) el.textContent = `${pad2(counts[key])} WORKS`;
    });
  }

  /* ========================================================================
     Ambient Mode
     ======================================================================== */
  let ambientStage = 0;
  function setAmbient(stage) {
    ambientStage = ((stage % 3) + 3) % 3;
    const root = document.documentElement;
    root.classList.toggle('ambient-warm', ambientStage === 1);
    root.classList.toggle('ambient-red', ambientStage === 2);
    const labels = ['AMBIENT · 5600K', 'AMBIENT · 3200K', 'AMBIENT · RED'];
    if (ambientToggle) {
      ambientToggle.setAttribute('aria-pressed', String(ambientStage !== 0));
      ambientToggle.setAttribute('aria-label', `觀展環境：${labels[ambientStage]}，點擊切換`);
      const label = ambientToggle.querySelector('.ambient-label');
      if (label) label.textContent = labels[ambientStage];
    }
    try { localStorage.setItem(STORAGE_KEYS.ambient, String(ambientStage)); } catch {}
  }

  function initAmbient() {
    let saved = 0;
    try { saved = Number(localStorage.getItem(STORAGE_KEYS.ambient)) || 0; } catch {}
    setAmbient(saved);
    if (ambientToggle) ambientToggle.addEventListener('click', () => setAmbient(ambientStage + 1));
  }

  /* ========================================================================
     Hero Manual Focus Control
     ======================================================================== */
  function applyHeroFocus(value) {
    if (!heroImage || !focusReadout) return;
    const v = Math.max(0, Math.min(100, Number(value)));
    const ratio = (100 - v) / 100; // 0 = sharp, 1 = defocused
    const blurPx = (ratio * 10.5).toFixed(2);
    const scale = (1.01 + ratio * 0.065).toFixed(3);
    const brightness = (0.88 - ratio * 0.14).toFixed(2);

    heroImage.style.setProperty('--focus-blur', `${blurPx}px`);
    heroImage.style.setProperty('--focus-scale', scale);
    heroImage.style.setProperty('--focus-brightness', brightness);

    if (v >= 96) {
      focusReadout.textContent = '∞ SHARP';
    } else if (v >= 70) {
      focusReadout.textContent = `${(2.0 + ((v - 70) / 26) * 6).toFixed(1)}m`;
    } else if (v >= 35) {
      focusReadout.textContent = `${(0.9 + ((v - 35) / 35) * 1.1).toFixed(1)}m`;
    } else {
      focusReadout.textContent = `${(0.4 + (v / 35) * 0.5).toFixed(1)}m SOFT`;
    }
  }

  function initHeroFocus() {
    if (!heroFocusRange || !heroImage) return;

    // Gentle rack-focus pull from slight bokeh to sharp on arrival
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced) {
      heroFocusRange.value = '58';
      applyHeroFocus(58);
      setTimeout(() => {
        heroFocusRange.value = '100';
        applyHeroFocus(100);
      }, 280);
    } else {
      applyHeroFocus(100);
    }

    heroFocusRange.addEventListener('input', (e) => {
      applyHeroFocus(e.target.value);
    });

    if (focusAfBtn) {
      focusAfBtn.addEventListener('click', () => {
        heroFocusRange.value = '100';
        applyHeroFocus(100);
      });
    }
  }

  /* ========================================================================
     Develop-to-Focus IntersectionObserver (generous rootMargin to prevent flash)
     ======================================================================== */
  function createDevelopObserver() {
    if (!('IntersectionObserver' in window)) return null;
    return new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-developed');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '240px 0px' }
    );
  }

  function observeDevelopEl(el) {
    if (developObserver) {
      developObserver.observe(el);
    } else {
      el.classList.add('is-developed');
    }
  }

  /* ========================================================================
     Selection Tray (localStorage curated mini exhibition)
     ======================================================================== */
  function togglePocketWork(id) {
    const idx = savedIds.indexOf(id);
    const added = idx === -1;
    if (added) {
      savedIds.push(id);
    } else {
      savedIds.splice(idx, 1);
    }
    savePocketIds();
    syncPocketButtons();
    renderPocketTray();
    if (!pocketModal.hidden) {
      renderPocketModal();
    }
  }

  function syncPocketButtons() {
    const set = new Set(savedIds);
    document.querySelectorAll('[data-collect-id]').forEach((btn) => {
      const id = btn.getAttribute('data-collect-id');
      const isSaved = set.has(id);
      btn.classList.toggle('is-collected', isSaved);
      btn.setAttribute('aria-pressed', String(isSaved));
      btn.setAttribute('aria-label', isSaved ? `移除收藏 ${id}` : `收藏 ${id} 至我的選片夾`);
      btn.title = isSaved ? '已收入選片夾（點擊移除）' : '收入我的選片夾';
      btn.textContent = isSaved ? '✓' : '+';
    });
  }

  function renderPocketTray() {
    if (!pocketTray) return;
    const count = savedIds.length;
    pocketTray.classList.toggle('is-visible', count > 0);
    pocketTray.setAttribute('aria-hidden', String(count === 0));
    if (pocketCount) pocketCount.textContent = `${count} 張`;

    if (pocketThumbs) {
      pocketThumbs.innerHTML = '';
      savedIds
        .slice(-4)
        .map((id) => workById.get(id))
        .filter(Boolean)
        .forEach((w) => {
          const img = document.createElement('img');
          img.src = w.file;
          img.alt = '';
          pocketThumbs.appendChild(img);
        });
    }
  }

  function renderPocketModal() {
    const items = savedIds.map((id) => workById.get(id)).filter(Boolean);
    pocketModalSub.textContent = `已收藏 ${items.length} 張作品 · 暫存於此裝置瀏覽器中`;
    pocketClearBtn.disabled = items.length === 0;
    pocketClearBtn.style.opacity = items.length === 0 ? '0.4' : '1';

    if (!items.length) {
      pocketModalBody.innerHTML = `
        <div class="pocket-empty">
          目前口袋選片夾還是空的。<br>回到「攝影展間」點擊任一張照片右上角的 <strong>+</strong>，就能編排專屬你的城市小展。
        </div>
      `;
      return;
    }

    const grid = document.createElement('div');
    grid.className = 'pocket-grid';

    items.forEach((w, idx) => {
      const card = document.createElement('div');
      card.className = 'pocket-item';

      const viewBtn = document.createElement('button');
      viewBtn.type = 'button';
      viewBtn.className = `pocket-item-view${w.contain ? ' is-contain-thumb' : ''}`;
      viewBtn.dataset.cursor = 'VIEW';
      viewBtn.innerHTML = `<img src="${w.file}" alt="${w.title}" loading="lazy" decoding="async">`;
      viewBtn.addEventListener('click', () => {
        openLightbox(items, idx, 'SELECTION · 專屬你的城市小展');
      });

      const info = document.createElement('div');
      info.className = 'pocket-item-info';
      info.innerHTML = `
        <div class="pocket-item-meta">
          <span class="pocket-item-code">${w.code} · ${CATEGORY_LABELS[w.category]}</span>
          <span class="pocket-item-title">${w.title}</span>
        </div>
      `;

      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'pocket-remove-btn';
      removeBtn.textContent = '移除';
      removeBtn.setAttribute('aria-label', `從選片夾移除 ${w.code} ${w.title}`);
      removeBtn.addEventListener('click', () => togglePocketWork(w.id));

      info.appendChild(removeBtn);
      card.appendChild(viewBtn);
      card.appendChild(info);
      grid.appendChild(card);
    });

    pocketModalBody.innerHTML = '';
    pocketModalBody.appendChild(grid);
  }

  function openPocketModal() {
    lastFocusedEl = document.activeElement;
    renderPocketModal();
    pocketModal.hidden = false;
    document.body.classList.add('no-scroll');
    requestAnimationFrame(() => {
      pocketModal.classList.add('is-open');
      pocketModalClose.focus();
    });
  }

  function closePocketModal() {
    if (pocketModal.hidden) return;
    pocketModal.classList.remove('is-open');
    if (lightbox.hidden && drawer.getAttribute('aria-hidden') === 'true') {
      document.body.classList.remove('no-scroll');
    }
    setTimeout(() => {
      pocketModal.hidden = true;
    }, 320);
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  /* ========================================================================
     Render Gallery (Gallery Wall &  Index Grid)
     ======================================================================== */
  function setViewMode(mode) {
    currentView = mode;
    galleryGrid.classList.toggle('is-index-grid', mode === 'index');
    viewBtns.forEach((btn) => {
      const isMatch = btn.getAttribute('data-view') === mode;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });
  }

  function renderGallery(filter) {
    currentFilter = filter;
    const filtered = filter === 'all' ? WORKS : WORKS.filter((w) => w.category === filter);

    if (visibleCountEl) visibleCountEl.textContent = filtered.length;

    galleryGrid.innerHTML = '';
    const fragment = document.createDocumentFragment();

    filtered.forEach((work, idx) => {
      const frameNum = `${pad2(idx + 1)}A`;
      const isSaved = savedIds.includes(work.id);

      const figure = document.createElement('figure');
      figure.className = `gallery-card develop-media${work.contain ? ' is-contain-plate' : ''}`;
      figure.dataset.category = work.category;

      // Top  index metadata (visible only in Index Grid mode)
      const topEdge = document.createElement('div');
      topEdge.className = 'gallery-index-edge-edge';
      topEdge.setAttribute('aria-hidden', 'true');
      topEdge.innerHTML = `
        <span class="plate-code">TWIME · DIGITAL</span>
        <span class="plate-code">${work.code}</span>
      `;

      // Collect circle button (+ / ✓)
      const collectBtn = document.createElement('button');
      collectBtn.type = 'button';
      collectBtn.className = `collect-btn${isSaved ? ' is-collected' : ''}`;
      collectBtn.dataset.collectId = work.id;
      collectBtn.dataset.cursor = 'MARK';
      collectBtn.setAttribute('aria-pressed', String(isSaved));
      collectBtn.setAttribute('aria-label', isSaved ? `移除收藏 ${work.id}` : `收藏 ${work.id} 至我的選片夾`);
      collectBtn.title = isSaved ? '已收入選片夾（點擊移除）' : '收入我的選片夾';
      collectBtn.textContent = isSaved ? '✓' : '+';
      collectBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        togglePocketWork(work.id);
      });

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'gallery-trigger';
      btn.dataset.cursor = 'VIEW';
      btn.setAttribute('aria-label', `放大檢視 ${work.code} ${work.title}`);
      btn.addEventListener('click', () => {
        openLightbox(
          filtered,
          idx,
          filter === 'all' ? 'SERIES · 全部作品' : `SERIES · ${CATEGORY_LABELS[filter]}`
        );
      });

      const frame = document.createElement('div');
      frame.className = 'gallery-frame';

      const img = document.createElement('img');
      img.src = work.file;
      img.alt = `${work.title}（${CATEGORY_LABELS[work.category]}）`;
      img.loading = idx < 6 ? 'eager' : 'lazy';
      img.decoding = 'async';
      frame.appendChild(img);

      const caption = document.createElement('figcaption');
      caption.className = 'plate-caption';
      const descHtml = work.caption ? `<span class="plate-desc">${work.caption}</span>` : '';
      caption.innerHTML = `
        <span class="plate-code">${currentView === 'index' ? frameNum : work.code}</span>
        <span class="plate-title">${work.title}</span>
        <span class="plate-cat">${CATEGORY_LABELS[work.category]}</span>
        ${descHtml}
      `;

      // Bottom  index metadata with 01A / 02A frame number
      const bottomEdge = document.createElement('div');
      bottomEdge.className = 'gallery-index-edge-edge';
      bottomEdge.setAttribute('aria-hidden', 'true');
      bottomEdge.innerHTML = `
        <span class="plate-code">${frameNum}</span>
        <span class="plate-code">▶ ${frameNum}</span>
      `;

      btn.appendChild(frame);
      btn.appendChild(caption);

      figure.appendChild(topEdge);
      figure.appendChild(collectBtn);
      figure.appendChild(btn);
      figure.appendChild(bottomEdge);

      fragment.appendChild(figure);
    });

    galleryGrid.appendChild(fragment);

    // Staggered reveal + develop-to-focus observation
    const cards = Array.from(galleryGrid.querySelectorAll('.gallery-card'));
    requestAnimationFrame(() => {
      cards.forEach((card, idx) => {
        const delay = Math.min(idx * 24, 340);
        setTimeout(() => card.classList.add('is-shown'), delay);
        observeDevelopEl(card);
      });
    });

    // Update active filter button states
    filterBtns.forEach((btn) => {
      const isMatch = btn.getAttribute('data-filter') === filter;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-selected', String(isMatch));
    });
  }

  /* Update caption codes when switching Gallery Wall <-> Index Grid without destroying scroll */
  function syncIndexCodes() {
    const cards = Array.from(galleryGrid.querySelectorAll('.gallery-card'));
    const filtered = currentFilter === 'all' ? WORKS : WORKS.filter((w) => w.category === currentFilter);
    cards.forEach((card, idx) => {
      const codeEl = card.querySelector('.plate-code');
      if (!codeEl || !filtered[idx]) return;
      codeEl.textContent = currentView === 'index' ? `${pad2(idx + 1)}A` : filtered[idx].code;
    });
  }

  /* Render Field Notes Cards */
  function renderNotes() {
    if (!notesGrid) return;
    const fragment = document.createDocumentFragment();

    FIELD_NOTES.forEach((note) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'note-card reveal develop-media';
      card.dataset.cursor = 'READ';
      card.setAttribute('aria-label', `閱讀筆記：${note.title}`);
      card.addEventListener('click', () => openDrawer(note));

      const mediaHtml = note.coverContain
        ? `<img src="${note.cover}" alt="" class="note-cover-bg" aria-hidden="true" loading="lazy" decoding="async">
           <img src="${note.cover}" alt="${note.coverAlt}" class="note-cover-fg" loading="lazy" decoding="async">`
        : `<img src="${note.cover}" alt="${note.coverAlt}" loading="lazy" decoding="async">`;

      card.innerHTML = `
        <div class="note-media">
          ${mediaHtml}
          <span class="note-badge">${note.tag}</span>
        </div>
        <div class="note-body">
          <div class="note-meta">
            <span>${note.num}</span>
            <span>${note.rangeLabel}</span>
          </div>
          <h3 class="note-title">${note.title}</h3>
          <p class="note-excerpt">${note.excerpt}</p>
          <div class="note-footer">
            <span>閱讀完整筆記</span>
            <span class="note-arrow" aria-hidden="true">→</span>
          </div>
        </div>
      `;

      fragment.appendChild(card);
    });

    notesGrid.appendChild(fragment);
  }

  /* Field Notes Side Reading Drawer */
  function openDrawer(note) {
    lastFocusedEl = document.activeElement;
    drawerKicker.textContent = `${note.num} · ${note.tag}`;
    drawerTitle.textContent = note.title;

    const paragraphsHtml = note.paragraphs
      .map((text) => `<p>${text}</p>`)
      .join('');

    const relatedWorks = note.relatedIds.map((id) => workById.get(id)).filter(Boolean);

    const platesHtml = relatedWorks
      .map(
        (w, i) => `
          <button type="button" class="drawer-plate-btn${w.contain ? ' is-contain-thumb' : ''}" data-cursor="VIEW" data-note-plate-idx="${i}">
            <img src="${w.file}" alt="${w.title}" loading="lazy" decoding="async">
            <div class="drawer-plate-meta">
              <span>${w.code} · ${w.title}</span>
              <span>${CATEGORY_LABELS[w.category]}</span>
            </div>
            ${w.caption ? `<p class="drawer-plate-desc">${w.caption}</p>` : ''}
          </button>
        `
      )
      .join('');

    drawerBody.innerHTML = `
      <p class="drawer-meta-line">${note.metaLine}</p>
      <article class="drawer-article">
        ${paragraphsHtml}
      </article>
      <div class="drawer-plates">
        <h4 class="drawer-section-label">對應影像（點擊放大檢視）</h4>
        <div class="drawer-plates-grid">
          ${platesHtml}
        </div>
      </div>
    `;

    drawerBody.querySelectorAll('[data-note-plate-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-note-plate-idx'));
        openLightbox(relatedWorks, idx, `${note.num} · ${note.title}`);
      });
    });

    drawerBody.scrollTop = 0;
    drawerBackdrop.hidden = false;
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');

    requestAnimationFrame(() => {
      drawerBackdrop.classList.add('is-open');
      drawer.classList.add('is-open');
      drawerClose.focus();
    });
  }

  function closeDrawer() {
    if (drawer.getAttribute('aria-hidden') === 'true') return;
    drawerBackdrop.classList.remove('is-open');
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    if (lightbox.hidden && pocketModal.hidden) {
      document.body.classList.remove('no-scroll');
    }
    setTimeout(() => {
      drawerBackdrop.hidden = true;
    }, 380);
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  /* Full-Screen Lightbox */
  function updateLightboxView(animate = false) {
    const item = lightboxItems[lightboxIndex];
    if (!item) return;

    const applyContent = () => {
      lightboxImg.src = item.file;
      lightboxImg.alt = `${item.title}（${CATEGORY_LABELS[item.category]}）`;
      lightboxCounter.textContent = `${lightboxIndex + 1} / ${lightboxItems.length}`;
      lightboxContext.textContent = lightboxContextLabel;
      lightboxCode.textContent = item.code;
      lightboxTitle.textContent = item.title;
      if (lightboxNote) {
        lightboxNote.textContent = item.caption || '';
        lightboxNote.hidden = !item.caption;
      }
      lightboxCat.textContent = CATEGORY_LABELS[item.category];
      lightboxImg.classList.remove('is-switching');
    };

    if (animate) {
      lightboxImg.classList.add('is-switching');
      setTimeout(applyContent, 120);
    } else {
      applyContent();
    }

    const showNav = lightboxItems.length > 1;
    lightboxPrev.style.visibility = showNav ? 'visible' : 'hidden';
    lightboxNext.style.visibility = showNav ? 'visible' : 'hidden';
  }

  function openLightbox(items, startIndex, contextLabel) {
    if (!items || !items.length) return;
    if (drawer.getAttribute('aria-hidden') === 'true' && pocketModal.hidden) {
      lastFocusedEl = document.activeElement;
    }
    lightboxItems = items;
    lightboxIndex = startIndex;
    lightboxContextLabel = contextLabel;

    updateLightboxView(false);
    lightbox.hidden = false;
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');

    requestAnimationFrame(() => {
      lightbox.classList.add('is-open');
      lightboxClose.focus();
    });
  }

  function closeLightbox() {
    if (lightbox.hidden) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    if (drawer.getAttribute('aria-hidden') === 'true' && pocketModal.hidden) {
      document.body.classList.remove('no-scroll');
    }
    setTimeout(() => {
      lightbox.hidden = true;
      lightboxImg.src = '';
    }, 300);
    if (
      drawer.getAttribute('aria-hidden') === 'true' &&
      pocketModal.hidden &&
      lastFocusedEl &&
      typeof lastFocusedEl.focus === 'function'
    ) {
      lastFocusedEl.focus();
    }
  }

  function stepLightbox(delta) {
    if (lightboxItems.length <= 1) return;
    lightboxIndex = (lightboxIndex + delta + lightboxItems.length) % lightboxItems.length;
    updateLightboxView(true);
  }

  /* Touch Swipe Support for Lightbox */
  let touchStartX = 0;
  let touchStartY = 0;

  if (lightboxStage) {
    lightboxStage.addEventListener(
      'touchstart',
      (e) => {
        touchStartX = e.changedTouches[0].clientX;
        touchStartY = e.changedTouches[0].clientY;
      },
      { passive: true }
    );

    lightboxStage.addEventListener(
      'touchend',
      (e) => {
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
          stepLightbox(dx < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );
  }

  /* ========================================================================
     Desktop Viewfinder Cursor [ + ] (pointer: fine only)
     ======================================================================== */
  function initViewfinderCursor() {
    if (!vfCursor || !vfCore) return;
    const isFinePointer = window.matchMedia('(pointer: fine) and (hover: hover)').matches;
    if (!isFinePointer) return;

    let targetX = -100;
    let targetY = -100;
    let currX = -100;
    let currY = -100;
    let visible = false;
    let rafId = null;

    const tick = () => {
      currX += (targetX - currX) * 0.22;
      currY += (targetY - currY) * 0.22;
      vfCursor.style.transform = `translate3d(${currX.toFixed(1)}px, ${currY.toFixed(1)}px, 0) translate(-50%, -50%)`;
      rafId = requestAnimationFrame(tick);
    };

    document.addEventListener(
      'pointermove',
      (e) => {
        if (e.pointerType !== 'mouse') return;
        targetX = e.clientX;
        targetY = e.clientY;
        if (!visible) {
          currX = targetX;
          currY = targetY;
          visible = true;
          vfCursor.classList.add('is-visible');
          if (!rafId) rafId = requestAnimationFrame(tick);
        }

        const tagged = e.target.closest('[data-cursor]');
        if (tagged) {
          const label = tagged.getAttribute('data-cursor');
          vfCore.textContent = label;
          vfCursor.classList.add('is-active');
        } else {
          vfCore.textContent = '+';
          vfCursor.classList.remove('is-active');
        }
      },
      { passive: true }
    );

    document.addEventListener('pointerleave', () => {
      visible = false;
      vfCursor.classList.remove('is-visible', 'is-active');
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    });
  }

  /* ========================================================================
     V4 Cinematic Modules
     ======================================================================== */

  /* 1.2s Shutter Aperture Preloader with hard 1.8s failsafe */
  function initShutterPreloader() {
    if (!shutterPreloader) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      shutterPreloader.classList.add('is-done');
      shutterPreloader.hidden = true;
      return;
    }

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      shutterPreloader.classList.add('is-opening');
      setTimeout(() => {
        shutterPreloader.classList.add('is-done');
        shutterPreloader.hidden = true;
      }, 740);
    };

    // Rapid counter 001 -> 049
    const start = performance.now();
    const duration = 680;
    const step = (now) => {
      if (finished) return;
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const n = Math.max(1, Math.round(1 + eased * (WORKS.length - 1)));
      if (shutterCount) shutterCount.textContent = String(n).padStart(3, '0');
      if (t < 1) {
        requestAnimationFrame(step);
      } else {
        setTimeout(finish, 180);
      }
    };
    requestAnimationFrame(step);

    // Hard failsafe: never trap the user even if RAF stalls
    setTimeout(() => {
      shutterPreloader.classList.add('is-opening', 'is-done');
      shutterPreloader.hidden = true;
    }, 1800);
  }

  /* Draggable Infinite  Gallery Reel Marquee (single rAF + inertia + wheel + touch) */
  function renderGalleryReel() {
    if (!galleryReelTrack || !galleryReelViewport) return;
    const items = MARQUEE_IDS.map((id) => workById.get(id)).filter(Boolean);
    if (!items.length) return;

    const doubled = items.concat(items);
    const fragment = document.createDocumentFragment();
    let dragMoved = false;

    doubled.forEach((w, i) => {
      const realIdx = i % items.length;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `gallery-reel-item${w.contain ? ' is-contain' : ''}`;
      btn.dataset.cursor = 'VIEW';
      btn.setAttribute('aria-label', `從作品滑軌開啟 ${w.code} ${w.title}`);
      // Preload marquee frames eagerly to avoid blank flashes while gliding
      btn.innerHTML = `
        <img src="${w.file}" alt="${w.title}" loading="eager" decoding="async" draggable="false">
        <span class="gallery-reel-item-code">${w.code}</span>
      `;
      btn.addEventListener('click', (e) => {
        if (dragMoved) {
          e.preventDefault();
          e.stopPropagation();
          return;
        }
        openLightbox(items, realIdx, 'GALLERY REEL · 精選作品');
      });
      fragment.appendChild(btn);
    });

    galleryReelTrack.innerHTML = '';
    galleryReelTrack.appendChild(fragment);

    // Smooth single requestAnimationFrame physics loop
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const autoSpeed = reduced ? 0 : 38; // px per second moving left
    let offset = 0; // kept wrapped within (-halfWidth, 0]
    let velocity = -autoSpeed;
    let isDragging = false;
    let isHovering = false;
    let pointerId = null;
    let startX = 0;
    let lastX = 0;
    let lastMoveTime = 0;
    let idleUntil = 0;
    let lastFrameTime = performance.now();

    const getHalfWidth = () => {
      const w = galleryReelTrack.scrollWidth || 0;
      return w > 0 ? w / 2 : 0;
    };

    const wrapOffset = () => {
      const half = getHalfWidth();
      if (half <= 0) return;
      while (offset <= -half) offset += half;
      while (offset > 0) offset -= half;
    };

    const tick = (now) => {
      const rawDt = (now - lastFrameTime) / 1000;
      lastFrameTime = now;
      // Clamp dt to prevent jumps after tab switches
      const dt = Math.min(Math.max(rawDt, 0), 0.05);

      if (!isDragging) {
        if (now < idleUntil) {
          // Gentle inertia deceleration after manual drag or wheel
          offset += velocity * dt;
          velocity *= Math.pow(0.94, dt * 60);
          if (Math.abs(velocity) < 1) velocity = 0;
        } else if (!isHovering && autoSpeed > 0) {
          // Smoothly blend back to gentle auto-scroll
          const target = -autoSpeed;
          velocity += (target - velocity) * Math.min(1, dt * 2.4);
          offset += velocity * dt;
        } else {
          velocity *= Math.pow(0.85, dt * 60);
          offset += velocity * dt;
        }
        wrapOffset();
      }

      galleryReelTrack.style.transform = `translate3d(${offset.toFixed(2)}px, 0, 0)`;
      requestAnimationFrame(tick);
    };

    galleryReelViewport.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse') isHovering = true;
    });
    galleryReelViewport.addEventListener('pointerleave', () => {
      isHovering = false;
    });

    galleryReelViewport.addEventListener('pointerdown', (e) => {
      // Only handle primary button / touch
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      isDragging = true;
      dragMoved = false;
      pointerId = e.pointerId;
      startX = e.clientX;
      lastX = e.clientX;
      lastMoveTime = performance.now();
      velocity = 0;
      galleryReelViewport.classList.add('is-dragging');
    });

    galleryReelViewport.addEventListener('pointermove', (e) => {
      if (!isDragging || e.pointerId !== pointerId) return;
      const dx = e.clientX - lastX;
      const totalDx = Math.abs(e.clientX - startX);
      if (totalDx > 6 && !dragMoved) {
        dragMoved = true;
        // Capture only after passing drag threshold so quick clicks still hit child buttons cleanly
        if (typeof galleryReelViewport.setPointerCapture === 'function') {
          try {
            galleryReelViewport.setPointerCapture(pointerId);
          } catch {
            // Ignore capture errors on synthetic events
          }
        }
      }

      const now = performance.now();
      const dt = Math.max((now - lastMoveTime) / 1000, 0.008);
      offset += dx;
      velocity = (dx / dt) * 0.72 + velocity * 0.28;
      // Clamp fling velocity for calm editorial feel
      velocity = Math.max(-1400, Math.min(1400, velocity));
      wrapOffset();

      lastX = e.clientX;
      lastMoveTime = now;
    });

    const endDrag = (e) => {
      if (!isDragging || (e && e.pointerId !== pointerId)) return;
      isDragging = false;
      galleryReelViewport.classList.remove('is-dragging');
      idleUntil = performance.now() + 1500;
      if (typeof galleryReelViewport.releasePointerCapture === 'function' && pointerId !== null) {
        try {
          galleryReelViewport.releasePointerCapture(pointerId);
        } catch {
          // Ignore release errors
        }
      }
      pointerId = null;
      // Reset drag flag right after click phase completes
      setTimeout(() => {
        dragMoved = false;
      }, 60);
    };

    galleryReelViewport.addEventListener('pointerup', endDrag);
    galleryReelViewport.addEventListener('pointercancel', endDrag);

    // Trackpad horizontal swipe / mouse wheel deltaX
    galleryReelViewport.addEventListener(
      'wheel',
      (e) => {
        if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
        e.preventDefault();
        offset -= e.deltaX;
        velocity = Math.max(-1200, Math.min(1200, -e.deltaX * 14));
        idleUntil = performance.now() + 1500;
        wrapOffset();
      },
      { passive: false }
    );

    requestAnimationFrame(tick);
  }

  /* Slow-Shutter Mouse Trail Canvas (desktop pointer: fine only) */
  function initTrailCanvas() {
    if (!trailCanvas || !trailCanvas.getContext) return;
    const isFine = window.matchMedia('(pointer: fine) and (hover: hover)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFine || reduced) return;

    let enabled = true;
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.trail);
      if (saved === '0') enabled = false;
    } catch {
      enabled = true;
    }

    const syncTrailToggle = () => {
      trailCanvas.classList.toggle('is-disabled', !enabled);
      if (trailToggle) {
        trailToggle.setAttribute('aria-pressed', String(enabled));
        trailToggle.setAttribute('aria-label', enabled ? '關閉慢門滑鼠光軌' : '開啟慢門滑鼠光軌');
      }
    };
    syncTrailToggle();

    if (trailToggle) {
      trailToggle.addEventListener('click', () => {
        enabled = !enabled;
        syncTrailToggle();
        try {
          localStorage.setItem(STORAGE_KEYS.trail, enabled ? '1' : '0');
        } catch {
          // Ignore storage errors
        }
        if (!enabled) ctx.clearRect(0, 0, width, height);
      });
    }

    const ctx = trailCanvas.getContext('2d');
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      trailCanvas.width = Math.floor(width * dpr);
      trailCanvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const points = [];
    const maxPoints = 26;
    let pointerActive = false;
    let rafId = null;

    const render = () => {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0, 0, 0, 0.14)';
      ctx.fillRect(0, 0, width, height);

      if (enabled && points.length > 2) {
        const isSafe = document.documentElement.classList.contains('ambient-red');
        ctx.globalCompositeOperation = 'screen';

        const strands = isSafe
          ? [
              { offset: 0, color: 'rgba(201, 91, 74, 0.48)', width: 1.8 },
              { offset: 4.5, color: 'rgba(235, 130, 112, 0.24)', width: 0.9 },
              { offset: -3.5, color: 'rgba(165, 52, 42, 0.26)', width: 0.7 },
            ]
          : [
              { offset: 0, color: 'rgba(245, 245, 242, 0.36)', width: 1.4 },
              { offset: 4.5, color: 'rgba(216, 212, 204, 0.20)', width: 0.8 },
              { offset: -3.5, color: 'rgba(255, 255, 255, 0.16)', width: 0.6 },
            ];

        strands.forEach((s) => {
          ctx.beginPath();
          ctx.strokeStyle = s.color;
          ctx.lineWidth = s.width;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          for (let i = 1; i < points.length - 1; i += 1) {
            const p0 = points[i];
            const p1 = points[i + 1];
            const mx = (p0.x + p1.x) * 0.5 + s.offset * Math.sin(i * 0.45);
            const my = (p0.y + p1.y) * 0.5 + s.offset * Math.cos(i * 0.45);
            if (i === 1) ctx.moveTo(p0.x, p0.y);
            else ctx.quadraticCurveTo(p0.x, p0.y, mx, my);
          }
          ctx.stroke();
        });
      }

      // Gently shrink oldest point when idle
      if (points.length > 0 && performance.now() - points[points.length - 1].t > 38) {
        points.shift();
      }

      if (points.length > 0 || pointerActive) {
        rafId = requestAnimationFrame(render);
      } else {
        ctx.clearRect(0, 0, width, height);
        rafId = null;
      }
    };

    document.addEventListener(
      'pointermove',
      (e) => {
        if (!enabled || e.pointerType !== 'mouse') return;
        pointerActive = true;
        points.push({ x: e.clientX, y: e.clientY, t: performance.now() });
        if (points.length > maxPoints) points.shift();
        if (!rafId) rafId = requestAnimationFrame(render);
      },
      { passive: true }
    );

    document.addEventListener('pointerleave', () => {
      pointerActive = false;
    });
  }

  /* 3D Tilt + Glossy Glare on Series cards (desktop pointer: fine only) */
  function initGalleryTilt() {
    if (!galleryGrid) return;
    const isFine = window.matchMedia('(pointer: fine) and (hover: hover)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFine || reduced) return;

    let activeCard = null;

    const resetCard = (card) => {
      if (!card) return;
      card.classList.remove('is-tilting');
      const frame = card.querySelector('.gallery-frame');
      if (frame) {
        frame.style.setProperty('--tilt-x', '0deg');
        frame.style.setProperty('--tilt-y', '0deg');
        frame.style.setProperty('--tilt-z', '0px');
      }
    };

    galleryGrid.addEventListener(
      'pointermove',
      (e) => {
        if (e.pointerType !== 'mouse') return;
        const card = e.target.closest('.gallery-card');
        if (!card) {
          resetCard(activeCard);
          activeCard = null;
          return;
        }
        if (activeCard && activeCard !== card) resetCard(activeCard);
        activeCard = card;

        const frame = card.querySelector('.gallery-frame');
        if (!frame) return;
        const rect = frame.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        const nx = (e.clientX - rect.left) / rect.width;
        const ny = (e.clientY - rect.top) / rect.height;
        const tiltY = ((nx - 0.5) * 6).toFixed(2);
        const tiltX = ((0.5 - ny) * 5).toFixed(2);

        card.classList.add('is-tilting');
        frame.style.setProperty('--tilt-x', `${tiltX}deg`);
        frame.style.setProperty('--tilt-y', `${tiltY}deg`);
        frame.style.setProperty('--tilt-z', '6px');
        frame.style.setProperty('--glare-x', `${(nx * 100).toFixed(1)}%`);
        frame.style.setProperty('--glare-y', `${(ny * 100).toFixed(1)}%`);
      },
      { passive: true }
    );

    galleryGrid.addEventListener('pointerleave', () => {
      resetCard(activeCard);
      activeCard = null;
    });
  }

  /* Hero Mouse Parallax + Darkroom Spotlight (desktop pointer: fine only) */
  function initHeroParallax() {
    if (!heroSection || !heroMedia || !heroContent) return;
    const isFine = window.matchMedia('(pointer: fine) and (hover: hover)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFine || reduced) return;

    heroSection.addEventListener(
      'pointermove',
      (e) => {
        if (e.pointerType !== 'mouse') return;
        const rect = heroSection.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;

        heroMedia.style.transform = `translate3d(${(nx * -24).toFixed(1)}px, ${(ny * -24).toFixed(1)}px, 0)`;
        heroContent.style.transform = `translate3d(${(nx * 16).toFixed(1)}px, ${(ny * 14).toFixed(1)}px, 0)`;

        if (heroSpotlight) {
          heroSpotlight.style.setProperty('--spot-x', `${(e.clientX - rect.left).toFixed(0)}px`);
          heroSpotlight.style.setProperty('--spot-y', `${(e.clientY - rect.top).toFixed(0)}px`);
        }
      },
      { passive: true }
    );

    heroSection.addEventListener('pointerleave', () => {
      heroMedia.style.transform = 'translate3d(0, 0, 0)';
      heroContent.style.transform = 'translate3d(0, 0, 0)';
    });
  }

  /* Background Watermark Parallax */
  const watermarkEls = Array.from(document.querySelectorAll('.bg-watermark'));

  function updateWatermarkAndMarquee() {
    const sy = window.scrollY;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced) {
      watermarkEls.forEach((el) => {
        const dir = Number(el.getAttribute('data-watermark-dir') || -1);
        const sectionTop = el.parentElement ? el.parentElement.offsetTop : 0;
        const shift = (sy - sectionTop) * 0.14 * dir;
        el.style.transform = `translate3d(${shift.toFixed(1)}px, 0, 0)`;
      });
    }
  }

  /* Scroll Progress Bar + Header state */
  function updateScrollUI() {
    const scrollTop = window.scrollY;
    header.classList.toggle('is-scrolled', scrollTop > 40);

    if (scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      scrollProgress.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    updateWatermarkAndMarquee();
  }

  /* Mobile Menu */
  function setMobileMenu(open) {
    menuToggle.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? '關閉導覽選單' : '開啟導覽選單');
    mobileNav.classList.toggle('is-open', open);
    mobileNav.setAttribute('aria-hidden', String(!open));
  }

  /* Postcard Contact Panel */
  function setPostcardOpen(open) {
    postcardPanel.classList.toggle('is-open', open);
    postcardPanel.setAttribute('aria-hidden', String(!open));
    postcardToggle.setAttribute('aria-expanded', String(open));
    if (open) {
      setTimeout(() => {
        const nameInput = document.getElementById('sender-name');
        if (nameInput && !postcardForm.hidden) {
          nameInput.focus({ preventScroll: true });
        }
      }, 360);
    }
  }

  function setFieldError(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const errorEl = document.getElementById(errorId);
    const group = input ? input.closest('.form-group') : null;
    if (errorEl) errorEl.textContent = message;
    if (group) group.classList.toggle('has-error', Boolean(message));
  }

  function validatePostcard() {
    const nameVal = document.getElementById('sender-name').value.trim();
    const emailVal = document.getElementById('sender-email').value.trim();
    const msgVal = document.getElementById('sender-message').value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    let valid = true;

    if (!nameVal) {
      setFieldError('sender-name', 'error-name', '請填寫你的姓名或稱呼。');
      valid = false;
    } else {
      setFieldError('sender-name', 'error-name', '');
    }

    if (!emailVal) {
      setFieldError('sender-email', 'error-email', '請填寫聯絡用的 Email。');
      valid = false;
    } else if (!emailPattern.test(emailVal)) {
      setFieldError('sender-email', 'error-email', 'Email 格式似乎不太正確，請再確認一次。');
      valid = false;
    } else {
      setFieldError('sender-email', 'error-email', '');
    }

    if (!msgVal) {
      setFieldError('sender-message', 'error-message', '請留下想分享的短訊或觀展感想。');
      valid = false;
    } else if (msgVal.length < 4) {
      setFieldError('sender-message', 'error-message', '訊息至少需要 4 個字元。');
      valid = false;
    } else {
      setFieldError('sender-message', 'error-message', '');
    }

    return valid ? { nameVal, emailVal, msgVal } : null;
  }

  /* IntersectionObserver for Scroll Reveals & Active Nav */
  function initObservers() {
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.01, rootMargin: '240px 0px' }
      );
      revealEls.forEach((el) => revealObserver.observe(el));

      document.querySelectorAll('.develop-media').forEach((el) => observeDevelopEl(el));

      const sections = ['statement', 'series', 'notes', 'contact']
        .map((id) => document.getElementById(id))
        .filter(Boolean);
      const navLinks = Array.from(document.querySelectorAll('.nav-link'));

      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              navLinks.forEach((link) => {
                link.classList.toggle('is-active', link.getAttribute('data-nav') === id);
              });
            }
          });
        },
        { rootMargin: '-38% 0px -52% 0px' }
      );
      sections.forEach((sec) => navObserver.observe(sec));
    } else {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      document.querySelectorAll('.develop-media').forEach((el) => el.classList.add('is-developed'));
    }
  }

  /* Bind Events */
  function bindEvents() {
    window.addEventListener('scroll', updateScrollUI, { passive: true });
    window.addEventListener('resize', updateScrollUI, { passive: true });

    menuToggle.addEventListener('click', () => {
      const isOpen = mobileNav.classList.contains('is-open');
      setMobileMenu(!isOpen);
    });

    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => setMobileMenu(false));
    });

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextFilter = btn.getAttribute('data-filter');
        if (nextFilter !== currentFilter) {
          renderGallery(nextFilter);
        }
      });
    });

    viewBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-view');
        if (mode !== currentView) {
          setViewMode(mode);
          syncIndexCodes();
        }
      });
    });

    document.querySelectorAll('[data-jump-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetFilter = btn.getAttribute('data-jump-filter');
        renderGallery(targetFilter);
        const seriesSection = document.getElementById('series');
        if (seriesSection) {
          seriesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    // Selection Tray events
    if (pocketTray) pocketTray.addEventListener('click', openPocketModal);
    if (pocketModalClose) pocketModalClose.addEventListener('click', closePocketModal);
    if (pocketModalBackdrop) pocketModalBackdrop.addEventListener('click', closePocketModal);
    if (pocketClearBtn) {
      pocketClearBtn.addEventListener('click', () => {
        if (!savedIds.length) return;
        savedIds = [];
        savePocketIds();
        syncPocketButtons();
        renderPocketTray();
        renderPocketModal();
      });
    }

    // Drawer events
    drawerClose.addEventListener('click', closeDrawer);
    drawerBackdrop.addEventListener('click', closeDrawer);

    // Lightbox events
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', () => stepLightbox(-1));
    lightboxNext.addEventListener('click', () => stepLightbox(1));
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox || e.target === lightboxStage) {
        closeLightbox();
      }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (!lightbox.hidden) {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') stepLightbox(-1);
        if (e.key === 'ArrowRight') stepLightbox(1);
        return;
      }
      if (!pocketModal.hidden && e.key === 'Escape') {
        closePocketModal();
        return;
      }
      if (drawer.getAttribute('aria-hidden') === 'false' && e.key === 'Escape') {
        closeDrawer();
      }
      if (mobileNav.classList.contains('is-open') && e.key === 'Escape') {
        setMobileMenu(false);
      }
    });

    // Postcard form events
    postcardToggle.addEventListener('click', () => {
      const isOpen = postcardPanel.classList.contains('is-open');
      setPostcardOpen(!isOpen);
    });

    postcardCancel.addEventListener('click', () => setPostcardOpen(false));

    ['sender-name', 'sender-email', 'sender-message'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', () => {
          const errId = id.replace('sender-', 'error-');
          setFieldError(id, errId, '');
        });
      }
    });

    const postcardSubmit = document.getElementById('postcard-submit');
    const postcardStatus = document.getElementById('postcard-status');
    const postcardFallback = document.getElementById('postcard-fallback');
    const senderReplyTo = document.getElementById('sender-replyto');
    const FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/b0965316813@gmail.com';

    const showPostcardStatus = (msg) => {
      if (!postcardStatus) return;
      if (!msg) {
        postcardStatus.textContent = '';
        postcardStatus.hidden = true;
      } else {
        postcardStatus.textContent = msg;
        postcardStatus.hidden = false;
      }
    };

    postcardForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      showPostcardStatus('');
      if (postcardFallback) postcardFallback.hidden = true;
      const result = validatePostcard();
      if (!result) return;

      const originalLabel = postcardSubmit ? postcardSubmit.textContent : '蓋章寄出';
      if (postcardSubmit) {
        postcardSubmit.disabled = true;
        postcardSubmit.textContent = '蓋章寄送中…';
      }

      try {
        if (senderReplyTo) senderReplyTo.value = result.emailVal;
        const res = await fetch(FORMSUBMIT_ENDPOINT, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: new FormData(postcardForm),
        });

        const raw = await res.text();
        let data;
        try {
          data = JSON.parse(raw);
        } catch {
          data = null;
        }

        const responseReason = String(data?.message || data?.error || raw || `HTTP ${res.status}`).trim();
        const needsActivation = /activate|activation|confirm|verify/i.test(responseReason);
        const isSuccess = res.ok && data !== null && data.success !== false && data.success !== 'false' && !needsActivation;

        if (isSuccess) {
          receiptText.textContent = `寄件人：${result.nameVal}（${result.emailVal}）\n\n「${result.msgVal}」`;
          postcardForm.reset();
          postcardForm.hidden = true;
          postcardReceipt.hidden = false;
        } else if (needsActivation) {
          showPostcardStatus(
            '已觸發首次啟用流程！請至 b0965316813@gmail.com（含垃圾郵件夾）點擊 FormSubmit 的 Activate Form 確認信後再試一次。'
          );
        } else {
          showPostcardStatus(`明信片尚未寄出（HTTP ${res.status}）：${responseReason}`);
        }
      } catch (error) {
        const reason = error instanceof Error ? error.message : String(error);
        showPostcardStatus(`AJAX 送出失敗：${reason || '未知錯誤'}。輸入內容已保留，可使用下方傳統方式送出。`);
        if (postcardFallback) postcardFallback.hidden = false;
      } finally {
        if (postcardSubmit) {
          postcardSubmit.disabled = false;
          postcardSubmit.textContent = originalLabel;
        }
      }
    });

    postcardFallback?.addEventListener('click', () => {
      if (senderReplyTo) senderReplyTo.value = document.getElementById('sender-email').value.trim();
      HTMLFormElement.prototype.submit.call(postcardForm);
    });

    postcardReset.addEventListener('click', () => {
      postcardForm.reset();
      showPostcardStatus('');
      postcardReceipt.hidden = true;
      postcardForm.hidden = false;
      document.getElementById('sender-name').focus();
    });
  }

  /* Initialize */
  developObserver = createDevelopObserver();
  initAmbient();
  syncCounts();
  renderGalleryReel();
  renderGallery('all');
  renderNotes();
  renderPocketTray();
  initHeroFocus();
  initHeroParallax();
  initGalleryTilt();
  initTrailCanvas();
  initViewfinderCursor();
  bindEvents();
  initObservers();
  updateScrollUI();
  initShutterPreloader();
})();
