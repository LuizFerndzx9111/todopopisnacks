// ============================================================================
// Configuración rápida (puedes conectar aquí tu feed vivo de Instagram y Supabase)
// ============================================================================
const TODOPOPI_CONFIG = {
  // Opcional: pega aquí una URL JSON de Behold.so o un JSON propio con tus posts de Instagram
  // para que cada foto nueva que subas a @todopopisnacks aparezca automáticamente.
  instagramFeedUrl: '',

  // Opcional: ruta de un archivo MP3 propio (ej. 'assets/audio/ambient.mp3').
  // Si no existe, se reproduce automáticamente la música ambiente integrada vía Web Audio API.
  customAudioUrl: 'assets/audio/ambient.mp3',

  // Contador global automático en la nube (funciona en cualquier teléfono o modo incógnito)
  globalCounterNamespace: 'todopopisnacks-rd-v1',

  // Opcional: conecta Supabase (gratis) para guardar también la tabla detallada de IP/teléfono de todos los visitantes.
  supabaseUrl: '',
  supabaseAnonKey: '',
  supabaseTable: 'page_visits',
};

const DEFAULT_IG_POSTS = [
  {
    id: 1,
    image: 'assets/img/post-1.jpg',
    category: 'sorpresas',
    categoryLabel: 'Sorpresas y Bandejas',
    type: 'Carrusel',
    caption: '🎂❤️ ¡Feliz cumpleaños, querida Doña Lila! ❤️ Bandeja personalizada con globo, lazos y picaderas de TodoPopiSnacks ❤️',
  },
  {
    id: 2,
    image: 'assets/img/post-2.jpg',
    category: 'eventos',
    categoryLabel: 'Eventos y Villas',
    type: 'Carrusel',
    caption: '✨ Así vivimos nuestra semana del 20 de octubre en TodoPopiSnacks 🥳🍽️ #TodoPopiSnacks #PicaderasConAmor #SaborYCalidad #PicaderasRD 🇩🇴',
  },
  {
    id: 3,
    image: 'assets/img/post-3.jpg',
    category: 'picaderas',
    categoryLabel: 'Picaderas',
    type: 'Reel',
    caption: '🤤🍽️ ¡Una picadera deliciosa, preparada con amor y ese sabor que nos caracteriza! Empanadillas, quipes, croquetas y sándwiches ❤️✨ #SaborQueEnamora',
  },
  {
    id: 4,
    image: 'assets/img/post-4.jpg',
    category: 'eventos',
    categoryLabel: 'Eventos y Villas',
    type: 'Carrusel',
    caption: '🍗😍 ¡Un pasadía con mucho sabor gracias a TodoPopiSnacks! ❤️ #Picaderas #PollosHorneados #PasadíaEnVilla',
  },
  {
    id: 5,
    image: 'assets/img/post-5.jpg',
    category: 'sorpresas',
    categoryLabel: 'Sorpresas y Bandejas',
    type: 'Carrusel',
    caption: '😂🎉 ¡CAÍSTE! 🤣🎁❤️ ¡En TodoPopiSnacks no solo hacemos detalles, creamos emociones y recuerdos inolvidables! 🎀',
  },
  {
    id: 6,
    image: 'assets/img/post-6.jpg',
    category: 'sorpresas',
    categoryLabel: 'Sorpresas y Bandejas',
    type: 'Carrusel',
    caption: '🎉🎁 ¡DE LA BROMA A LA SORPRESA MÁS HERMOSA! 😱💖🎂 #SorpresaDeCumpleaños #AmorDeMadre #BandejasPersonalizadas #MomentosInolvidables',
  },
  {
    id: 7,
    image: 'assets/img/post-7.jpg',
    category: 'picaderas',
    categoryLabel: 'Picaderas',
    type: 'Carrusel',
    caption: '✨ ¡Seguimos llevando sabor y calidad a cada pedido! 😍🤤 TodoPopiSnacks, sabor y calidad en cada bocado.',
  },
  {
    id: 8,
    image: 'assets/img/post-8.jpg',
    category: 'picaderas',
    categoryLabel: 'Picaderas y Dulces',
    type: 'Carrusel',
    caption: '💕✨ EL AMOR TAMBIÉN CRUZA FRONTERAS ✨💕 TodoPopiSnacks, creando sabores y detalles dulces que forman parte de tus mejores recuerdos. 💕',
  },
  {
    id: 9,
    image: 'assets/img/post-9.jpg',
    category: 'sorpresas',
    categoryLabel: 'Sorpresas y Bandejas',
    type: 'Carrusel',
    caption: 'Hay regalos que alimentan el corazón mucho más que el estómago. 🥹❤️✨ Y mamás que merecen todo y más.',
  },
];

let activePosts = [...DEFAULT_IG_POSTS];
let currentGalleryFilter = 'all';

function shuffleArray(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Navegación móvil
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');

navToggle?.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

mainNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Galería y filtros
const igGrid = document.getElementById('igGrid');
const filterBtns = document.querySelectorAll('.filter-btn');

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxTag = document.getElementById('lightboxTag');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxBackdrop = document.getElementById('lightboxBackdrop');

function openLightbox(post) {
  lightboxImg.src = post.image;
  lightboxImg.alt = post.caption;
  lightboxTag.textContent = `${post.categoryLabel} · ${post.type}`;
  lightboxCaption.textContent = post.caption;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

lightboxClose?.addEventListener('click', closeLightbox);
lightboxBackdrop?.addEventListener('click', closeLightbox);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && lightbox.classList.contains('open')) {
    closeLightbox();
  }
});

function renderGallery(filter = currentGalleryFilter) {
  currentGalleryFilter = filter;
  const items = filter === 'all' ? activePosts : activePosts.filter((p) => p.category === filter);
  igGrid.innerHTML = '';

  items.forEach((post) => {
    const card = document.createElement('article');
    card.className = 'ig-card';
    card.tabIndex = 0;
    card.innerHTML = `
      <div class="ig-thumb">
        <img src="${post.image}" alt="${post.caption.replace(/"/g, '&quot;')}" loading="lazy" />
        <span class="ig-type">${post.type}</span>
      </div>
      <div class="ig-content">
        <span class="ig-cat">${post.categoryLabel}</span>
        <p>${post.caption}</p>
      </div>
    `;
    card.addEventListener('click', () => openLightbox(post));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(post);
      }
    });
    igGrid.appendChild(card);
  });
}

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    renderGallery(btn.dataset.filter);
  });
});

// ============================================================================
// Rotación automática de fotos de Instagram en cada visita + Sync opcional
// ============================================================================
function applyDynamicPhotosToShowcase(posts) {
  if (!posts.length) return;
  const heroImgs = document.querySelectorAll('.hero-visual .collage-card img');
  const cardImgs = document.querySelectorAll('.cards-grid .feature-img-wrap img');
  const splitImgs = document.querySelectorAll('.split-media .split-frame img');

  let cursor = 0;
  const pickNext = () => {
    const item = posts[cursor % posts.length];
    cursor += 1;
    return item;
  };

  heroImgs.forEach((img) => {
    const item = pickNext();
    img.src = item.image;
    img.alt = item.caption;
  });

  cardImgs.forEach((img) => {
    const item = pickNext();
    img.src = item.image;
    img.alt = item.caption;
  });

  splitImgs.forEach((img) => {
    const item = pickNext();
    img.src = item.image;
    img.alt = item.caption;
  });

  // Rotar suavemente las fotos del collage principal cada 6 segundos
  if (heroImgs.length && posts.length > 1) {
    let tick = 0;
    setInterval(() => {
      tick += 1;
      heroImgs.forEach((img, idx) => {
        const post = posts[(tick + idx) % posts.length];
        img.src = post.image;
        img.alt = post.caption;
      });
    }, 6000);
  }
}

function normalizeRemoteIgPost(raw, index) {
  const caption = raw.caption || raw.prunedCaption || 'Publicación reciente de @todopopisnacks';
  const lower = caption.toLowerCase();
  let category = 'picaderas';
  let categoryLabel = 'Picaderas';

  if (lower.includes('cumple') || lower.includes('sorpresa') || lower.includes('bandeja') || lower.includes('madre')) {
    category = 'sorpresas';
    categoryLabel = 'Sorpresas y Bandejas';
  } else if (lower.includes('pasadía') || lower.includes('villa') || lower.includes('evento') || lower.includes('pollo')) {
    category = 'eventos';
    categoryLabel = 'Eventos y Villas';
  }

  return {
    id: raw.id || `remote-${index}`,
    image: raw.mediaUrl || raw.media_url || raw.thumbnailUrl || raw.image,
    category,
    categoryLabel,
    type: raw.mediaType === 'VIDEO' || raw.media_type === 'VIDEO' ? 'Reel' : 'Instagram',
    caption,
  };
}

async function initDynamicInstagramPhotos() {
  activePosts = shuffleArray(DEFAULT_IG_POSTS);

  if (TODOPOPI_CONFIG.instagramFeedUrl) {
    try {
      const res = await fetch(TODOPOPI_CONFIG.instagramFeedUrl, { cache: 'no-store' });
      if (res.ok) {
        const payload = await res.json();
        const rawPosts = Array.isArray(payload) ? payload : payload.posts || payload.data || [];
        const mapped = rawPosts
          .map(normalizeRemoteIgPost)
          .filter((item) => Boolean(item.image));
        if (mapped.length > 0) {
          activePosts = shuffleArray(mapped);
        }
      }
    } catch {
      // Mantiene las fotos locales barajadas si no hay feed remoto disponible
    }
  }

  applyDynamicPhotosToShowcase(activePosts);
  renderGallery('all');
}

initDynamicInstagramPhotos();

// ============================================================================
// Cotizador interactivo de WhatsApp
// ============================================================================
const orderForm = document.getElementById('orderForm');
const customerName = document.getElementById('customerName');
const occasionSelect = document.getElementById('occasionSelect');
const eventDate = document.getElementById('eventDate');
const guestsCount = document.getElementById('guestsCount');
const customNote = document.getElementById('customNote');
const whatsappLine = document.getElementById('whatsappLine');
const messagePreview = document.getElementById('messagePreview');
const copyMsgBtn = document.getElementById('copyMsgBtn');
const itemCheckboxes = document.querySelectorAll('#itemsChips input[type="checkbox"]');

function buildWhatsAppMessage() {
  const name = customerName.value.trim() || 'Cliente';
  const occasion = occasionSelect.value;
  const date = eventDate.value ? eventDate.value : 'Por definir';
  const guests = guestsCount.value;
  const selected = Array.from(itemCheckboxes)
    .filter((cb) => cb.checked)
    .map((cb) => `• ${cb.value}`);

  const itemsText = selected.length > 0 ? selected.join('\n') : '• Asesoría para armar el combo';
  const note = customNote.value.trim();

  let msg = `¡Hola TodoPopiSnacks! 👋🍽️\n`;
  msg += `Soy *${name}* y me gustaría cotizar un pedido:\n\n`;
  msg += `🎉 *Ocasión:* ${occasion}\n`;
  msg += `📅 *Fecha:* ${date}\n`;
  msg += `👥 *Cantidad:* ${guests}\n\n`;
  msg += `✨ *Me interesa incluir:*\n${itemsText}`;
  if (note) {
    msg += `\n\n📝 *Detalles / Dedicatoria:* ${note}`;
  }
  msg += `\n\n¿Me confirman disponibilidad y cotización? ¡Gracias!`;
  return msg;
}

function updatePreview() {
  messagePreview.textContent = buildWhatsAppMessage();
}

[customerName, occasionSelect, eventDate, guestsCount, customNote, whatsappLine].forEach((el) => {
  el?.addEventListener('input', updatePreview);
  el?.addEventListener('change', updatePreview);
});

itemCheckboxes.forEach((cb) => cb.addEventListener('change', updatePreview));

const PRESET_CHECKBOXES = {
  'Picaderas para Evento': ['Empanadillas / Pastelitos', 'Quipes', 'Croquetas', 'Mini Sándwiches / Sliders'],
  'Bandeja Personalizada': ['Empanadillas / Pastelitos', 'Mini Brownies', 'Globo y Lazo Personalizado', 'Tarjeta con Dedicatoria'],
  'Pasadía en Villa': ['Empanadillas / Pastelitos', 'Quipes', 'Croquetas', 'Pollos Horneados'],
  'Detalles Dulces': ['Mini Brownies', 'Tarjeta con Dedicatoria'],
  'Sorpresa desde el Extranjero': ['Empanadillas / Pastelitos', 'Mini Brownies', 'Globo y Lazo Personalizado', 'Tarjeta con Dedicatoria'],
};

document.querySelectorAll('[data-preset]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const preset = btn.dataset.preset;
    occasionSelect.value = preset;
    const targets = PRESET_CHECKBOXES[preset] || [];
    itemCheckboxes.forEach((cb) => {
      cb.checked = targets.includes(cb.value);
    });
    if (preset === 'Bandeja Personalizada' || preset === 'Sorpresa desde el Extranjero') {
      guestsCount.value = '1 a 4 personas (Bandeja personal/pareja)';
    }
    updatePreview();
    document.getElementById('cotizador')?.scrollIntoView({ behavior: 'smooth' });
  });
});

copyMsgBtn?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(buildWhatsAppMessage());
    const prev = copyMsgBtn.textContent;
    copyMsgBtn.textContent = '¡Copiado!';
    setTimeout(() => {
      copyMsgBtn.textContent = prev;
    }, 1800);
  } catch {
    copyMsgBtn.textContent = 'Selecciona y copia';
  }
});

orderForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const phone = whatsappLine.value;
  const text = encodeURIComponent(buildWhatsAppMessage());
  window.open(`https://wa.me/${phone}?text=${text}`, '_blank', 'noopener,noreferrer');
});

updatePreview();

// ============================================================================
// Música de fondo modo ambiente (Play / Stop + Auto-inicio al abrir)
// ============================================================================
const ambientWidget = document.getElementById('ambientWidget');
const ambientPlayBtn = document.getElementById('ambientPlayBtn');
const ambientStopBtn = document.getElementById('ambientStopBtn');
const ambientStatus = document.getElementById('ambientStatus');
const ambientVolume = document.getElementById('ambientVolume');

const AmbientPlayer = (() => {
  let ctx = null;
  let masterGain = null;
  let loopTimer = null;
  let customAudio = null;
  let useCustomAudio = false;
  let isPlaying = false;
  let userStopped = localStorage.getItem('todopopi_audio_muted') === '1';
  let volumeLevel = Number(localStorage.getItem('todopopi_audio_vol') || '35') / 100;

  if (ambientVolume) {
    ambientVolume.value = String(Math.round(volumeLevel * 100));
  }

  // Progresión cálida de acordes ambiente (Cmaj7 -> Am9 -> Fmaj7 -> G6)
  const CHORDS = [
    [261.63, 329.63, 392.0, 493.88],
    [220.0, 261.63, 329.63, 493.88],
    [174.61, 220.0, 261.63, 329.63],
    [196.0, 246.94, 293.66, 329.63],
  ];
  let chordStep = 0;

  function playChordPad() {
    if (!ctx || !masterGain || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    const notes = CHORDS[chordStep % CHORDS.length];
    chordStep += 1;

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const noteGain = ctx.createGain();

      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(680, now);

      const peak = 0.08 / notes.length;
      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.linearRampToValueAtTime(peak, now + 1.2);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 4.3);

      osc.connect(filter);
      filter.connect(noteGain);
      noteGain.connect(masterGain);

      osc.start(now + idx * 0.06);
      osc.stop(now + 4.4);
    });
  }

  function updateUI(waitingTouch = false) {
    if (ambientWidget) ambientWidget.classList.toggle('is-playing', isPlaying);
    if (ambientPlayBtn) ambientPlayBtn.classList.toggle('active', isPlaying);
    if (ambientStopBtn) ambientStopBtn.classList.toggle('active', !isPlaying);
    if (ambientStatus) {
      ambientStatus.textContent = isPlaying
        ? 'Sonando'
        : waitingTouch
          ? 'Toca para sonar'
          : 'Detenido';
    }
  }

  async function tryCustomAudio() {
    if (!TODOPOPI_CONFIG.customAudioUrl) return false;
    try {
      const check = await fetch(TODOPOPI_CONFIG.customAudioUrl, { method: 'HEAD' });
      if (!check.ok) return false;
      customAudio = new Audio(TODOPOPI_CONFIG.customAudioUrl);
      customAudio.loop = true;
      customAudio.volume = volumeLevel;
      useCustomAudio = true;
      return true;
    } catch {
      return false;
    }
  }

  async function start() {
    if (isPlaying) return true;
    if (!useCustomAudio && !customAudio) {
      await tryCustomAudio();
    }

    if (useCustomAudio && customAudio) {
      try {
        customAudio.volume = volumeLevel;
        await customAudio.play();
        isPlaying = true;
        updateUI();
        return true;
      } catch {
        return false;
      }
    }

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    if (!ctx) {
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.value = volumeLevel;
      masterGain.connect(ctx.destination);
    }

    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        return false;
      }
    }

    if (ctx.state !== 'running') return false;

    isPlaying = true;
    playChordPad();
    if (!loopTimer) {
      loopTimer = setInterval(playChordPad, 3800);
    }
    updateUI();
    return true;
  }

  function stop() {
    isPlaying = false;
    if (customAudio) {
      customAudio.pause();
      customAudio.currentTime = 0;
    }
    if (loopTimer) {
      clearInterval(loopTimer);
      loopTimer = null;
    }
    chordStep = 0;
    if (ctx && ctx.state === 'running') {
      ctx.suspend().catch(() => {});
    }
    updateUI(false);
  }

  function setVolume(val) {
    volumeLevel = Math.max(0, Math.min(1, val));
    localStorage.setItem('todopopi_audio_vol', String(Math.round(volumeLevel * 100)));
    if (customAudio) customAudio.volume = volumeLevel;
    if (masterGain && ctx) {
      masterGain.gain.setTargetAtTime(volumeLevel, ctx.currentTime, 0.05);
    }
  }

  async function init() {
    updateUI(false);
    if (userStopped) return;

    const started = await start();
    if (!started) {
      updateUI(true);
      const unlockEvents = ['pointerdown', 'touchstart', 'keydown', 'click'];
      const unlock = async () => {
        if (userStopped) return;
        const ok = await start();
        if (ok) {
          unlockEvents.forEach((evt) => document.removeEventListener(evt, unlock));
        }
      };
      unlockEvents.forEach((evt) => document.addEventListener(evt, unlock, { passive: true }));
    }
  }

  ambientPlayBtn?.addEventListener('click', async () => {
    userStopped = false;
    localStorage.setItem('todopopi_audio_muted', '0');
    await start();
  });

  ambientStopBtn?.addEventListener('click', () => {
    userStopped = true;
    localStorage.setItem('todopopi_audio_muted', '1');
    stop();
  });

  ambientVolume?.addEventListener('input', (e) => {
    setVolume(Number(e.target.value) / 100);
  });

  return { init };
})();

AmbientPlayer.init();

// ============================================================================
// Menú oculto en el Logo + Analítica global de visitas, IP, Sector y Teléfono
// ============================================================================
const brandMenuWrap = document.getElementById('brandMenuWrap');
const brandLogoBtn = document.getElementById('brandLogoBtn');
const logoStatsPopover = document.getElementById('logoStatsPopover');
const openFullStatsFromLogo = document.getElementById('openFullStatsFromLogo');
const miniVisitCount = document.getElementById('miniVisitCount');

const closeAnalyticsBtn = document.getElementById('closeAnalyticsBtn');
const analyticsModal = document.getElementById('analyticsModal');
const analyticsBackdrop = document.getElementById('analyticsBackdrop');
const kpiTotalVisits = document.getElementById('kpiTotalVisits');
const kpiUniqueVisitors = document.getElementById('kpiUniqueVisitors');
const kpiCurrentIp = document.getElementById('kpiCurrentIp');
const kpiCurrentLocation = document.getElementById('kpiCurrentLocation');
const analyticsModeNote = document.getElementById('analyticsModeNote');
const visitsTableBody = document.getElementById('visitsTableBody');
const requestGpsBtn = document.getElementById('requestGpsBtn');
const exportCsvBtn = document.getElementById('exportCsvBtn');

const LOCAL_VISITS_KEY = 'todopopi_visits_v1';
const VISITOR_ID_KEY = 'todopopi_visitor_id';
const UNIQUE_COUNTED_KEY = 'todopopi_unique_counted_v1';
let currentVisitRecord = null;
let cachedVisits = [];
let globalTotalVisits = null;
let globalUniqueVisits = null;

function setLogoPopoverOpen(isOpen) {
  if (!logoStatsPopover || !brandLogoBtn) return;
  logoStatsPopover.classList.toggle('open', isOpen);
  logoStatsPopover.setAttribute('aria-hidden', String(!isOpen));
  brandLogoBtn.setAttribute('aria-expanded', String(isOpen));
}

brandLogoBtn?.addEventListener('click', (e) => {
  e.preventDefault();
  const willOpen = !logoStatsPopover?.classList.contains('open');
  setLogoPopoverOpen(willOpen);
});

openFullStatsFromLogo?.addEventListener('click', () => {
  setLogoPopoverOpen(false);
  openAnalyticsModal();
});

document.addEventListener('click', (e) => {
  if (brandMenuWrap && !brandMenuWrap.contains(e.target)) {
    setLogoPopoverOpen(false);
  }
});

function getVisitorId() {
  let id = localStorage.getItem(VISITOR_ID_KEY);
  if (!id) {
    id = `v-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
    localStorage.setItem(VISITOR_ID_KEY, id);
  }
  return id;
}

function detectBrowserName(ua) {
  if (/Instagram/i.test(ua)) return 'App Instagram';
  if (/FBAN|FBAV/i.test(ua)) return 'App Facebook';
  if (/Edg\//i.test(ua)) return 'Edge';
  if (/OPR|Opera/i.test(ua)) return 'Opera';
  if (/Chrome|CriOS/i.test(ua)) return 'Chrome';
  if (/Safari/i.test(ua) && !/Chrome/i.test(ua)) return 'Safari';
  if (/Firefox|FxiOS/i.test(ua)) return 'Firefox';
  return 'Navegador';
}

async function getDetailedDeviceInfo() {
  const ua = navigator.userAgent || '';
  const browser = detectBrowserName(ua);
  const screenInfo = `${window.screen.width}x${window.screen.height}`;
  const net = navigator.connection?.effectiveType ? ` · ${navigator.connection.effectiveType.toUpperCase()}` : '';

  let osOrPhone = '';
  if (navigator.userAgentData?.getHighEntropyValues) {
    try {
      const hints = await navigator.userAgentData.getHighEntropyValues(['model', 'platform', 'platformVersion']);
      const plat = hints.platform || '';
      const ver = hints.platformVersion ? ` ${hints.platformVersion.split('.')[0]}` : '';
      const model = hints.model ? ` · ${hints.model}` : '';
      if (plat || model) {
        osOrPhone = `${plat}${ver}${model}`;
      }
    } catch {
      // Usa respaldo del userAgent
    }
  }

  if (!osOrPhone) {
    if (/iPhone/i.test(ua)) {
      const iosVer = ua.match(/OS (\d+[_.\d]*)/)?.[1]?.replace(/_/g, '.') || '';
      osOrPhone = `iPhone (iOS ${iosVer})`.trim();
    } else if (/iPad/i.test(ua)) {
      osOrPhone = 'iPad';
    } else if (/Android/i.test(ua)) {
      const andVer = ua.match(/Android\s([\d.]+)/)?.[1] || '';
      const modelMatch = ua.match(/Android\s[\d.]+;\s([^;)]+)/)?.[1]?.trim() || '';
      const cleanModel = modelMatch && !/^K$/i.test(modelMatch) ? ` · ${modelMatch}` : '';
      osOrPhone = `Android ${andVer}${cleanModel}`.trim();
    } else if (/Windows/i.test(ua)) {
      osOrPhone = 'Windows PC';
    } else if (/Mac OS X/i.test(ua)) {
      osOrPhone = 'Mac';
    } else {
      osOrPhone = navigator.platform || 'Dispositivo';
    }
  }

  return `${osOrPhone} · ${browser} (${screenInfo}${net})`;
}

async function syncGlobalAbacusCounters() {
  const ns = encodeURIComponent(TODOPOPI_CONFIG.globalCounterNamespace || 'todopopisnacks-rd-v1');
  try {
    const hitRes = await fetch(`https://abacus.jasoncameron.dev/hit/${ns}/visits`, { cache: 'no-store' });
    if (hitRes.ok) {
      const hitData = await hitRes.json();
      if (typeof hitData.value === 'number') {
        globalTotalVisits = hitData.value;
      }
    }

    const alreadyUnique = localStorage.getItem(UNIQUE_COUNTED_KEY) === '1';
    const uniqueAction = alreadyUnique ? 'get' : 'hit';
    const uniqRes = await fetch(`https://abacus.jasoncameron.dev/${uniqueAction}/${ns}/unique`, { cache: 'no-store' });
    if (uniqRes.ok) {
      const uniqData = await uniqRes.json();
      if (typeof uniqData.value === 'number') {
        globalUniqueVisits = uniqData.value;
        if (!alreadyUnique) localStorage.setItem(UNIQUE_COUNTED_KEY, '1');
      }
    }
  } catch {
    // Si está sin conexión usa el conteo local
  }
}

async function fetchIpLocation() {
  const providers = [
    async () => {
      const r = await fetch('https://api.db-ip.com/v2/free/self');
      if (!r.ok) throw new Error('db-ip failed');
      const d = await r.json();
      return {
        ip: d.ipAddress || 'No disponible',
        country: d.countryName || 'Desconocido',
        region: d.stateProv || '—',
        city: d.city || '—',
        sector: d.city || d.stateProv || 'Nivel Ciudad (IP)',
        accuracyType: 'IP aproximada (~5–25 km)',
        accuracyMeters: null,
        lat: null,
        lon: null,
      };
    },
    async () => {
      const r = await fetch('https://ipwho.is/');
      if (!r.ok) throw new Error('ipwho failed');
      const d = await r.json();
      if (d.success === false) throw new Error('ipwho error');
      return {
        ip: d.ip || 'No disponible',
        country: d.country || 'Desconocido',
        region: d.region || '—',
        city: d.city || '—',
        sector: d.city || d.region || 'Nivel Ciudad (IP)',
        accuracyType: 'IP aproximada (~5–25 km)',
        accuracyMeters: null,
        lat: d.latitude || null,
        lon: d.longitude || null,
      };
    },
    async () => {
      const r = await fetch('https://ipapi.co/json/');
      if (!r.ok) throw new Error('ipapi failed');
      const d = await r.json();
      return {
        ip: d.ip || 'No disponible',
        country: d.country_name || 'Desconocido',
        region: d.region || '—',
        city: d.city || '—',
        sector: d.city || d.region || 'Nivel Ciudad (IP)',
        accuracyType: 'IP aproximada (~5–25 km)',
        accuracyMeters: null,
        lat: d.latitude || null,
        lon: d.longitude || null,
      };
    },
  ];

  for (const fn of providers) {
    try {
      return await fn();
    } catch {
      // Prueba el siguiente proveedor
    }
  }

  return {
    ip: 'No detectada (bloqueador o sin red)',
    country: Intl.DateTimeFormat().resolvedOptions().timeZone || 'Desconocido',
    region: '—',
    city: '—',
    sector: 'Solo zona horaria del navegador',
    accuracyType: 'Sin acceso a IP',
    accuracyMeters: null,
    lat: null,
    lon: null,
  };
}

function isSupabaseConfigured() {
  return Boolean(TODOPOPI_CONFIG.supabaseUrl && TODOPOPI_CONFIG.supabaseAnonKey);
}

async function saveVisitRemote(record) {
  const base = TODOPOPI_CONFIG.supabaseUrl.replace(/\/$/, '');
  const url = `${base}/rest/v1/${TODOPOPI_CONFIG.supabaseTable}`;
  await fetch(url, {
    method: 'POST',
    headers: {
      apikey: TODOPOPI_CONFIG.supabaseAnonKey,
      Authorization: `Bearer ${TODOPOPI_CONFIG.supabaseAnonKey}`,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    },
    body: JSON.stringify(record),
  });
}

async function updateVisitRemote(record) {
  const base = TODOPOPI_CONFIG.supabaseUrl.replace(/\/$/, '');
  const url = `${base}/rest/v1/${TODOPOPI_CONFIG.supabaseTable}?visit_id=eq.${encodeURIComponent(record.visit_id)}`;
  await fetch(url, {
    method: 'PATCH',
    headers: {
      apikey: TODOPOPI_CONFIG.supabaseAnonKey,
      Authorization: `Bearer ${TODOPOPI_CONFIG.supabaseAnonKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      sector: record.sector,
      city: record.city,
      region: record.region,
      country: record.country,
      accuracy_type: record.accuracy_type,
      accuracy_meters: record.accuracy_meters,
      lat: record.lat,
      lon: record.lon,
    }),
  });
}

async function loadVisitsRemote() {
  const base = TODOPOPI_CONFIG.supabaseUrl.replace(/\/$/, '');
  const url = `${base}/rest/v1/${TODOPOPI_CONFIG.supabaseTable}?select=*&order=visited_at.desc&limit=100`;
  const res = await fetch(url, {
    headers: {
      apikey: TODOPOPI_CONFIG.supabaseAnonKey,
      Authorization: `Bearer ${TODOPOPI_CONFIG.supabaseAnonKey}`,
    },
  });
  if (!res.ok) throw new Error('Supabase read error');
  return res.json();
}

function loadVisitsLocal() {
  try {
    const raw = localStorage.getItem(LOCAL_VISITS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveVisitsLocal(list) {
  try {
    localStorage.setItem(LOCAL_VISITS_KEY, JSON.stringify(list.slice(0, 150)));
  } catch {
    // Ignora cuota llena
  }
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderAnalyticsUI() {
  const localTotal = cachedVisits.length;
  const total = typeof globalTotalVisits === 'number' ? Math.max(globalTotalVisits, localTotal) : localTotal;
  const localUnique = new Set(cachedVisits.map((v) => v.ip || v.visitor_id)).size;
  const uniqueCount = typeof globalUniqueVisits === 'number' ? Math.max(globalUniqueVisits, localUnique) : localUnique;

  if (miniVisitCount) miniVisitCount.textContent = String(total);
  if (kpiTotalVisits) kpiTotalVisits.textContent = String(total);
  if (kpiUniqueVisitors) kpiUniqueVisitors.textContent = String(uniqueCount);

  if (currentVisitRecord) {
    if (kpiCurrentIp) kpiCurrentIp.textContent = currentVisitRecord.ip;
    if (kpiCurrentLocation) {
      const acc = currentVisitRecord.accuracy_meters
        ? `±${Math.round(currentVisitRecord.accuracy_meters)} m (GPS)`
        : currentVisitRecord.accuracy_type;
      kpiCurrentLocation.textContent = `${currentVisitRecord.sector} · ${acc}`;
    }
  }

  if (analyticsModeNote) {
    if (isSupabaseConfigured()) {
      analyticsModeNote.textContent = 'Conectado a base global Supabase (conteo y tabla sincronizados en todos los teléfonos).';
    } else if (typeof globalTotalVisits === 'number') {
      analyticsModeNote.textContent = 'Conteo global activo en la nube (se suma desde cualquier teléfono o incógnito). Tabla inferior: historial de este navegador (conecta Supabase en app.js para sincronizar la tabla completa).';
    } else {
      analyticsModeNote.textContent = 'Modo local del navegador (sin conexión a internet para sincronizar el contador global).';
    }
  }

  if (!visitsTableBody) return;
  if (!cachedVisits.length) {
    visitsTableBody.innerHTML = '<tr><td colspan="6">Sin visitas registradas aún.</td></tr>';
    return;
  }

  visitsTableBody.innerHTML = cachedVisits
    .slice(0, 50)
    .map((v) => {
      const dateStr = new Date(v.visited_at).toLocaleString('es-DO', {
        dateStyle: 'short',
        timeStyle: 'short',
      });
      const isGps = Boolean(v.accuracy_meters);
      const accText = isGps ? `GPS ±${Math.round(v.accuracy_meters)} m` : v.accuracy_type;
      const mapHtml =
        v.lat && v.lon
          ? `<a class="map-link" href="https://maps.google.com/?q=${encodeURIComponent(`${v.lat},${v.lon}`)}" target="_blank" rel="noopener noreferrer">Ver mapa ↗</a>`
          : '';

      return `
        <tr>
          <td>${escapeHtml(dateStr)}</td>
          <td><code>${escapeHtml(v.ip)}</code></td>
          <td>${escapeHtml(v.country)} / ${escapeHtml(v.region)}</td>
          <td>${escapeHtml(v.sector)}${mapHtml ? `<br/>${mapHtml}` : ''}</td>
          <td><span class="accuracy-pill ${isGps ? 'gps' : ''}">${escapeHtml(accText)}</span></td>
          <td>${escapeHtml(v.device)}</td>
        </tr>
      `;
    })
    .join('');
}

async function initVisitorAnalytics() {
  const [geo, deviceSummary] = await Promise.all([
    fetchIpLocation(),
    getDetailedDeviceInfo(),
    syncGlobalAbacusCounters(),
  ]);

  currentVisitRecord = {
    visit_id: `vis-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    visitor_id: getVisitorId(),
    visited_at: new Date().toISOString(),
    ip: geo.ip,
    country: geo.country,
    region: geo.region,
    city: geo.city,
    sector: geo.sector,
    accuracy_type: geo.accuracyType,
    accuracy_meters: geo.accuracyMeters,
    lat: geo.lat,
    lon: geo.lon,
    device: deviceSummary,
  };

  if (isSupabaseConfigured()) {
    try {
      await saveVisitRemote(currentVisitRecord);
      cachedVisits = await loadVisitsRemote();
    } catch {
      cachedVisits = [currentVisitRecord, ...loadVisitsLocal()];
      saveVisitsLocal(cachedVisits);
    }
  } else {
    cachedVisits = [currentVisitRecord, ...loadVisitsLocal()];
    saveVisitsLocal(cachedVisits);
  }

  renderAnalyticsUI();
}

requestGpsBtn?.addEventListener('click', () => {
  if (!navigator.geolocation) {
    alert('Tu navegador no soporta geolocalización GPS.');
    return;
  }

  requestGpsBtn.disabled = true;
  requestGpsBtn.textContent = 'Obteniendo ubicación exacta...';

  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      const { latitude, longitude, accuracy } = pos.coords;
      let sectorName = `${latitude.toFixed(5)}, ${longitude.toFixed(5)}`;
      let city = currentVisitRecord?.city || '—';
      let region = currentVisitRecord?.region || '—';
      let country = currentVisitRecord?.country || '—';

      try {
        const rev = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}&accept-language=es`
        );
        if (rev.ok) {
          const data = await rev.json();
          const addr = data.address || {};
          const barrio = addr.neighbourhood || addr.suburb || addr.quarter || addr.residential || addr.road;
          city = addr.city || addr.town || addr.village || city;
          region = addr.state || addr.province || region;
          country = addr.country || country;
          if (barrio) {
            sectorName = city && barrio !== city ? `${barrio}, ${city}` : barrio;
          }
        }
      } catch {
        // Mantiene coordenadas si Nominatim no responde
      }

      if (currentVisitRecord) {
        currentVisitRecord.lat = latitude;
        currentVisitRecord.lon = longitude;
        currentVisitRecord.accuracy_meters = accuracy;
        currentVisitRecord.accuracy_type = `GPS ±${Math.round(accuracy)} m`;
        currentVisitRecord.sector = sectorName;
        currentVisitRecord.city = city;
        currentVisitRecord.region = region;
        currentVisitRecord.country = country;

        if (isSupabaseConfigured()) {
          updateVisitRemote(currentVisitRecord).catch(() => {});
        } else {
          saveVisitsLocal(cachedVisits);
        }
        renderAnalyticsUI();
      }

      requestGpsBtn.textContent = `✓ Exactitud actualizada (±${Math.round(accuracy)} m)`;
    },
    () => {
      requestGpsBtn.disabled = false;
      requestGpsBtn.textContent = '📍 Mejorar exactitud con GPS (opcional)';
      alert('No se autorizó el permiso de ubicación o no se pudo obtener señal GPS.');
    },
    { enableHighAccuracy: true, timeout: 12000, maximumAge: 0 }
  );
});

exportCsvBtn?.addEventListener('click', () => {
  const headers = ['Fecha', 'IP', 'Pais', 'Provincia', 'Sector', 'Exactitud', 'Latitud', 'Longitud', 'Dispositivo'];
  const rows = cachedVisits.map((v) => [
    v.visited_at,
    v.ip,
    v.country,
    v.region,
    v.sector,
    v.accuracy_meters ? `GPS +- ${Math.round(v.accuracy_meters)}m` : v.accuracy_type,
    v.lat ?? '',
    v.lon ?? '',
    v.device,
  ]);

  const csv = [headers, ...rows]
    .map((row) => row.map((cell) => `"${String(cell ?? '').replace(/"/g, '""')}"`).join(','))
    .join('\n');

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `visitas-todopopisnacks-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
});

function openAnalyticsModal() {
  analyticsModal.classList.add('open');
  analyticsModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeAnalyticsModal() {
  analyticsModal.classList.remove('open');
  analyticsModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

closeAnalyticsBtn?.addEventListener('click', closeAnalyticsModal);
analyticsBackdrop?.addEventListener('click', closeAnalyticsModal);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    setLogoPopoverOpen(false);
    if (analyticsModal?.classList.contains('open')) {
      closeAnalyticsModal();
    }
  }
});

initVisitorAnalytics();
