const IG_POSTS = [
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

function renderGallery(filter = 'all') {
  const items = filter === 'all' ? IG_POSTS : IG_POSTS.filter((p) => p.category === filter);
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

renderGallery('all');

// Cotizador interactivo de WhatsApp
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

// Presets desde las tarjetas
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
