/* =========================================================
   CENTRAL CONFIGURATION — EDIT ALL BIRTHDAY DETAILS HERE
   Replace sample values marked [SAMPLE] before publishing!
   ========================================================= */
const INVITE_CONFIG = {
  // [SAMPLE] Baby & Family Details
  babyName: 'Aarav Sharma',
  birthdayAge: 1,
  ageWord: 'ONE',
  parentsNames: 'Priya & Rohan Sharma',

  // [SAMPLE] Event Date & Time (Asia/Kolkata +05:30)
  timezone: 'Asia/Kolkata',
  eventStartISO: '2027-01-23T10:00:00+05:30',
  eventEndISO: '2027-01-23T14:00:00+05:30',
  eventDateDisplay: 'Saturday, January 23, 2027',
  eventTimeDisplay: '10:00 AM IST',
  eventTimeRange: '10:00 AM – 2:00 PM IST',

  // [SAMPLE] Venue & Directions
  venueName: 'The Royal Sapphire Banquet Hall',
  venueAddress: '42 Celebration Avenue, Indiranagar, Bengaluru 560038',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Indiranagar+Bengaluru',

  // [SAMPLE] WhatsApp RSVP Number (country code + digits only, no '+' or spaces)
  whatsappPhone: '919876543210',

  // [OPTIONAL] Leave empty ('') to hide the gift registry button, or paste a valid URL
  giftRegistryUrl: '',

  // [SAMPLE] Audio Path (replace with your own MP3/WAV anytime)
  musicPath: 'assets/audio/birthday-music.wav',

  // [SAMPLE] 6 Real-Life Baby Milestone Photos (swap with your baby's own photos!)
  gallery: [
    {
      src: 'assets/images/baby-photo-1.jpg',
      caption: 'Little Gentleman',
      alt: 'Smiling baby boy wearing a white shirt and tiny navy bow tie'
    },
    {
      src: 'assets/images/baby-photo-2.jpg',
      caption: 'Sweetest Giggles',
      alt: 'Happy baby boy laughing on a cozy white rug in a sunlit nursery'
    },
    {
      src: 'assets/images/baby-photo-3.jpg',
      caption: 'Playtime Adventures',
      alt: 'Baby boy in denim overalls playing with wooden blocks and a blue teddy bear'
    },
    {
      src: 'assets/images/baby-photo-4.jpg',
      caption: 'On the Move',
      alt: 'Baby boy in a navy vest crawling happily with pastel blue balloons behind him'
    },
    {
      src: 'assets/images/baby-photo-5.jpg',
      caption: 'Tiny Steps, Big Dreams',
      alt: 'Baby boy standing in tiny blue sneakers wearing a golden birthday crown'
    },
    {
      src: 'assets/images/baby-photo-6.jpg',
      caption: 'Officially Turning One',
      alt: 'Smiling 1-year-old baby boy beside a blue and white birthday cake with a gold candle'
    }
  ],

  // [SAMPLE] Party Schedule ("The Boss's Meeting Agenda")
  schedule: [
    {
      time: '10:00 AM',
      title: 'Welcome to Baby Corp.',
      description: 'Guests arrive and enjoy welcome drinks.',
      icon: 'briefcase'
    },
    {
      time: '10:30 AM',
      title: 'Playtime Conference',
      description: 'Fun games, activities and entertainment.',
      icon: 'toys'
    },
    {
      time: '11:30 AM',
      title: 'Official Cake Cutting Ceremony',
      description: 'The most important business of the day.',
      icon: 'cake'
    },
    {
      time: '12:30 PM',
      title: 'Executive Lunch',
      description: 'Enjoy delicious food, photographs and happy memories.',
      icon: 'lunch'
    }
  ]
};

/* =========================================================
   INLINE SVG ICONS FOR AGENDA
   ========================================================= */
const AGENDA_ICONS = {
  briefcase: `
    <svg class="agenda-anim-svg icon-briefcase-anim" viewBox="0 0 38 36" width="34" height="32" aria-hidden="true">
      <g class="brief-lid">
        <rect x="13" y="3" width="12" height="7" rx="3" fill="none" stroke="#102A43" stroke-width="2.5"/>
        <rect x="3" y="9" width="32" height="8" rx="3" fill="#1677BC" stroke="#102A43" stroke-width="2"/>
      </g>
      <rect x="4" y="15" width="30" height="17" rx="4" fill="#102A43"/>
      <rect x="10" y="15" width="3" height="17" fill="#D4AF37"/>
      <rect x="25" y="15" width="3" height="17" fill="#D4AF37"/>
      <rect x="16" y="17" width="6" height="4.5" rx="1" fill="#F5D77F"/>
    </svg>`,
  toys: `
    <svg class="agenda-anim-svg icon-teddy-anim" viewBox="0 0 38 40" width="34" height="36" aria-hidden="true">
      <circle cx="10" cy="11" r="4.5" fill="#C69C6D" stroke="#102A43" stroke-width="1.8"/>
      <circle cx="28" cy="11" r="4.5" fill="#C69C6D" stroke="#102A43" stroke-width="1.8"/>
      <circle cx="19" cy="18" r="9.5" fill="#D9B382" stroke="#102A43" stroke-width="2"/>
      <ellipse cx="19" cy="21" rx="4.2" ry="3.2" fill="#FFF3E0"/>
      <circle cx="19" cy="20" r="1.4" fill="#102A43"/>
      <circle cx="15.8" cy="16" r="1.4" fill="#102A43"/>
      <circle cx="22.2" cy="16" r="1.4" fill="#102A43"/>
      <rect x="12" y="27" width="14" height="10" rx="5" fill="#1677BC" stroke="#102A43" stroke-width="1.8"/>
      <circle cx="9.5" cy="30" r="3" fill="#D9B382" stroke="#102A43" stroke-width="1.5"/>
      <circle cx="28.5" cy="28" r="3" fill="#D9B382" stroke="#102A43" stroke-width="1.5"/>
    </svg>`,
  cake: `
    <svg class="agenda-anim-svg icon-cake-anim" viewBox="0 0 38 40" width="34" height="36" aria-hidden="true">
      <rect x="5" y="22" width="28" height="12" rx="3.5" fill="#87CEEB" stroke="#102A43" stroke-width="2"/>
      <rect x="9" y="14" width="20" height="9" rx="2.5" fill="#1677BC" stroke="#102A43" stroke-width="2"/>
      <path d="M5 25 Q10 28 15 25 Q19 28 24 25 Q29 28 33 25" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
      <rect x="13" y="8" width="2.5" height="6" fill="#D4AF37"/>
      <rect x="22.5" y="8" width="2.5" height="6" fill="#D4AF37"/>
      <circle class="cake-flame-1" cx="14.2" cy="5.5" r="2.3" fill="#FFB703"/>
      <circle class="cake-flame-2" cx="23.7" cy="5.5" r="2.3" fill="#FF922B"/>
    </svg>`,
  lunch: `
    <svg class="agenda-anim-svg icon-plate-anim" viewBox="0 0 38 40" width="34" height="36" aria-hidden="true">
      <path class="plate-steam ps-1" d="M14 10 Q12 6 15 3" fill="none" stroke="#D4AF37" stroke-width="2" stroke-linecap="round"/>
      <path class="plate-steam ps-2" d="M23 10 Q25 6 22 3" fill="none" stroke="#1677BC" stroke-width="2" stroke-linecap="round"/>
      <circle cx="19" cy="24" r="11" fill="#FFFFFF" stroke="#102A43" stroke-width="2"/>
      <circle cx="19" cy="24" r="7" fill="none" stroke="#87CEEB" stroke-width="2"/>
      <circle cx="19" cy="24" r="3.5" fill="#F5D77F"/>
      <line x1="4" y1="15" x2="4" y2="33" stroke="#102A43" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="34" y1="15" x2="34" y2="33" stroke="#D4AF37" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`
};

const POLAROID_STICKERS = [
  `<svg class="polaroid-sticker" viewBox="0 0 32 32" width="30" height="30"><path d="M16 2 L19.5 11.5 L29.5 12 L21.5 18.5 L24 28.5 L16 23 L8 28.5 L10.5 18.5 L2.5 12 L12.5 11.5 Z" fill="#F5D77F" stroke="#102A43" stroke-width="2"/></svg>`,
  `<svg class="polaroid-sticker" viewBox="0 0 32 32" width="30" height="30"><path d="M16 26 C16 26 4 18 4 10.5 C4 6.5 7.5 4 11 4 C13.5 4 15 5.5 16 7 C17 5.5 18.5 4 21 4 C24.5 4 28 6.5 28 10.5 C28 18 16 26 16 26 Z" fill="#87CEEB" stroke="#102A43" stroke-width="2"/></svg>`,
  `<svg class="polaroid-sticker" viewBox="0 0 36 28" width="34" height="26"><ellipse cx="17" cy="18" rx="11" ry="7" fill="#F5D77F" stroke="#102A43" stroke-width="1.8"/><circle cx="24" cy="10" r="6" fill="#F5D77F" stroke="#102A43" stroke-width="1.8"/><polygon points="29,9 34,11 29,13" fill="#FF922B"/></svg>`,
  `<svg class="polaroid-sticker" viewBox="0 0 36 24" width="34" height="24"><polygon points="18,12 3,3 3,21" fill="#1677BC" stroke="#102A43" stroke-width="1.8"/><polygon points="18,12 33,3 33,21" fill="#1677BC" stroke="#102A43" stroke-width="1.8"/><circle cx="18" cy="12" r="4" fill="#D4AF37" stroke="#102A43" stroke-width="1.5"/></svg>`,
  `<svg class="polaroid-sticker" viewBox="0 0 36 28" width="34" height="26"><path d="M4 22 L8 8 L15 16 L18 5 L21 16 L28 8 L32 22 Z" fill="#D4AF37" stroke="#102A43" stroke-width="2" stroke-linejoin="round"/><rect x="4" y="21" width="28" height="4.5" rx="2" fill="#F5D77F" stroke="#102A43" stroke-width="1.5"/></svg>`,
  `<svg class="polaroid-sticker" viewBox="0 0 32 32" width="30" height="30"><circle cx="16" cy="16" r="13" fill="#102A43" stroke="#D4AF37" stroke-width="2.5"/><text x="16" y="21" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#F5D77F">#1</text></svg>`
];

const prefersReducedMotion = () =>
  window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* =========================================================
   1. OPENING LOADER — THE BOSS'S SECRET BRIEFCASE
   ========================================================= */
function spawnConfettiBurst(container, count = 24, originX = '50%', originY = '50%') {
  if (!container || prefersReducedMotion()) return;
  const colors = ['#1677BC', '#87CEEB', '#D4AF37', '#DCE4EC', '#F5D77F', '#102A43'];

  for (let i = 0; i < count; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
    const distance = 52 + Math.random() * 105;
    const tx = `${Math.cos(angle) * distance}px`;
    const ty = `${Math.sin(angle) * distance - 18}px`;
    const rot = `${Math.round((Math.random() - 0.5) * 360)}deg`;
    const size = 7 + Math.round(Math.random() * 4);

    piece.style.left = originX;
    piece.style.top = originY;
    piece.style.width = `${size}px`;
    piece.style.height = `${size}px`;
    piece.style.borderRadius = i % 3 === 0 ? '50%' : '2px';
    piece.style.backgroundColor = colors[i % colors.length];
    piece.style.setProperty('--tx', tx);
    piece.style.setProperty('--ty', ty);
    piece.style.setProperty('--rot', rot);
    container.appendChild(piece);

    setTimeout(() => piece.remove(), 950);
  }
}

function initLoader() {
  const loader = document.getElementById('boss-loader');
  const tapBtn = document.getElementById('loader-tap-btn');
  const actionWrap = document.getElementById('loader-action-wrap');
  const suitcaseBtn = document.getElementById('suitcase-trigger');
  const progressTrack = document.getElementById('loader-progress-track');
  const progressFill = document.getElementById('loader-progress-fill');
  const titleEl = document.getElementById('loader-title');
  const subtitleEl = document.getElementById('loader-subtitle');
  const confettiBox = document.getElementById('loader-confetti');

  if (!loader) {
    document.body.classList.add('hero-ready');
    return;
  }

  document.body.classList.add('loader-active');

  let started = false;
  let dismissed = false;

  const finishLoader = () => {
    if (dismissed) return;
    dismissed = true;
    loader.classList.add('is-fading');
    document.body.classList.remove('loader-active');
    document.body.classList.add('hero-ready');
    window.dispatchEvent(new CustomEvent('hero-ready-start'));
    setTimeout(() => {
      loader.remove();
    }, 500);
  };

  const startLoaderSequence = () => {
    if (started) return;
    started = true;

    if (actionWrap) actionWrap.hidden = true;
    if (progressTrack) progressTrack.hidden = false;
    if (titleEl) titleEl.textContent = 'The Boss is getting ready...';
    if (subtitleEl) subtitleEl.textContent = 'Preparing your top-secret invitation';

    if (prefersReducedMotion()) {
      if (progressFill) progressFill.style.width = '100%';
      finishLoader();
      return;
    }

    loader.classList.add('is-started');

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (progressFill) progressFill.style.width = '100%';
      });
    });

    setTimeout(() => loader.classList.add('is-unlocking'), 450);
    setTimeout(() => {
      loader.classList.add('is-opening');
      spawnConfettiBurst(confettiBox, 42);
    }, 850);

    setTimeout(finishLoader, 2250);

    // Hard fallback guarantee so the loader can never hang after tap
    setTimeout(finishLoader, 2900);
  };

  loader.addEventListener('click', startLoaderSequence);
}

/* =========================================================
   2. HYDRATE CONTENT FROM CENTRAL CONFIG
   ========================================================= */
function applyConfig() {
  const textSlots = document.querySelectorAll('[data-config]');
  textSlots.forEach((el) => {
    const key = el.getAttribute('data-config');
    if (key === 'parentsNames') {
      el.textContent = `(Proudly hosted by ${INVITE_CONFIG.parentsNames})`;
    } else if (INVITE_CONFIG[key] !== undefined) {
      el.textContent = INVITE_CONFIG[key];
    }
  });

  // Update page title
  document.title = `${INVITE_CONFIG.babyName}'s ${INVITE_CONFIG.ageWord} Birthday — Baby Boss`;

  // Google Maps Directions Link
  const directionsBtn = document.getElementById('get-directions-btn');
  if (directionsBtn) {
    directionsBtn.href = INVITE_CONFIG.mapsUrl;
  }

  // Optional Gift Registry Button (only shown when a valid URL is configured)
  const registryWrap = document.getElementById('registry-btn-wrap');
  const registryBtn = document.getElementById('gift-registry-btn');
  const rawUrl = (INVITE_CONFIG.giftRegistryUrl || '').trim();
  if (registryWrap && registryBtn && /^https?:\/\//i.test(rawUrl)) {
    registryBtn.href = rawUrl;
    registryWrap.hidden = false;
  }

  // Render Gallery Single-Photo Slider + Dots
  const galleryGrid = document.getElementById('gallery-grid');
  const sliderDots = document.getElementById('slider-dots');
  if (galleryGrid) {
    galleryGrid.innerHTML = '';
    if (sliderDots) sliderDots.innerHTML = '';

    INVITE_CONFIG.gallery.forEach((item, index) => {
      const card = document.createElement('article');
      const tiltCls = index % 2 === 0 ? 'tilt-left' : 'tilt-right';
      card.className = `polaroid-card ${tiltCls}${index === 0 ? ' is-active-slide' : ''}`;
      card.setAttribute('role', 'listitem');
      card.innerHTML = `
        <span class="polaroid-tape polaroid-tape-left" aria-hidden="true"></span>
        <span class="polaroid-tape polaroid-tape-right" aria-hidden="true"></span>
        <svg class="polaroid-clip" viewBox="0 0 24 32" aria-hidden="true">
          <path d="M8 22 V8 a4 4 0 0 1 8 0 V24 a6 6 0 0 1 -12 0 V10" fill="none" stroke="#1677BC" stroke-width="2.4" stroke-linecap="round"/>
        </svg>
        <div class="polaroid-sticker-corner" aria-hidden="true">${POLAROID_STICKERS[index % POLAROID_STICKERS.length]}</div>
        <button type="button" class="polaroid-btn" data-gallery-index="${index}" aria-label="View photo: ${item.caption}">
          <div class="polaroid-photo-wrap">
            <img src="${item.src}" alt="${item.alt}" width="480" height="360" loading="${index === 0 ? 'eager' : 'lazy'}">
          </div>
          <span class="polaroid-caption">${item.caption}</span>
          <span class="polaroid-file-no">MOMENT #0${index + 1} OF 0${INVITE_CONFIG.gallery.length}</span>
        </button>
      `;
      galleryGrid.appendChild(card);

      if (sliderDots) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = `slider-dot${index === 0 ? ' is-active' : ''}`;
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
        dot.setAttribute('aria-label', `Show photo ${index + 1}: ${item.caption}`);
        dot.dataset.slideIndex = String(index);
        sliderDots.appendChild(dot);
      }
    });
  }

  // Render Meeting Agenda Timeline + Crawling Baby & Footprints
  const timeline = document.getElementById('agenda-timeline');
  if (timeline) {
    timeline.innerHTML = `
      <div id="agenda-progress-line" class="agenda-progress-line" aria-hidden="true"></div>
      <div id="timeline-footprints" class="timeline-footprints" aria-hidden="true"></div>
      <div id="timeline-crawler" class="timeline-crawler" aria-hidden="true">
        <svg class="crawler-baby-svg" viewBox="0 0 72 52" width="60" height="44">
          <ellipse cx="36" cy="48" rx="22" ry="3.5" fill="rgba(16,42,67,0.18)"/>
          <!-- Crawling Back Leg & Shoe -->
          <g class="crawl-leg">
            <rect x="10" y="29" width="16" height="9" rx="4" fill="#102A43"/>
            <ellipse cx="8" cy="36" rx="5.5" ry="3.5" fill="#102A43"/>
          </g>
          <!-- Black Business Suit Torso + Tiny Tie -->
          <rect x="18" y="20" width="26" height="16" rx="7" fill="#102A43" stroke="#FFFFFF" stroke-width="1.4"/>
          <polygon points="34,35 31,42 37,42" fill="#1677BC"/>
          <!-- Front Crawling Arm -->
          <g class="crawl-arm">
            <rect x="38" y="28" width="9" height="14" rx="4" fill="#102A43"/>
            <circle cx="43" cy="43" r="4" fill="#FFD6BA" stroke="#102A43" stroke-width="1.3"/>
          </g>
          <!-- Cute Baby Head -->
          <circle cx="49" cy="18" r="13.5" fill="#FFD6BA" stroke="#102A43" stroke-width="2"/>
          <path d="M44 6 Q50 1 56 6" fill="#D9A066"/>
          <circle cx="53.5" cy="16.5" r="1.8" fill="#102A43"/>
          <circle cx="53" cy="21" r="2.2" fill="#F7A1A1" opacity="0.6"/>
          <path d="M51 23 Q55 26 58 23" fill="none" stroke="#102A43" stroke-width="1.6" stroke-linecap="round"/>
        </svg>
      </div>
    `;

    INVITE_CONFIG.schedule.forEach((slot, index) => {
      const stepNum = `0${index + 1}`;
      const isCake = slot.icon === 'cake';
      const item = document.createElement('div');
      item.className = `agenda-item ${index % 2 === 0 ? 'agenda-left' : 'agenda-right'}${isCake ? ' is-cake-slot' : ''}`;
      item.style.transitionDelay = `${index * 100}ms`;
      item.setAttribute('role', 'listitem');
      item.innerHTML = `
        <span class="agenda-dot" aria-hidden="true">${stepNum}</span>
        ${isCake ? `<div id="agenda-cake-bubble" class="boss-speech-bubble agenda-cake-bubble" role="note"><span>&ldquo;Emergency meeting: It&rsquo;s cake time!&rdquo;</span></div>` : ''}
        <article class="agenda-card">
          <div class="agenda-card-bar">
            <span class="agenda-time">${slot.time}</span>
            <span class="agenda-step-tag">AGENDA ${stepNum}</span>
          </div>
          <div class="agenda-card-body">
            <div class="agenda-icon-box">${AGENDA_ICONS[slot.icon] || AGENDA_ICONS.briefcase}</div>
            <div class="agenda-text">
              <h3 class="agenda-title">${slot.title}</h3>
              <p class="agenda-desc">${slot.description}</p>
            </div>
            <span class="agenda-watermark" aria-hidden="true">${stepNum}</span>
          </div>
        </article>
      `;
      timeline.appendChild(item);
    });
  }
}

/* =========================================================
   3. LIVE COUNTDOWN — FLIP-CLOCK & EXCITED BOSS
   ========================================================= */
function initCountdown() {
  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minsEl = document.getElementById('cd-minutes');
  const secsEl = document.getElementById('cd-seconds');
  const gridEl = document.getElementById('countdown-grid');
  const arrivedEl = document.getElementById('countdown-arrived');
  const sectionEl = document.getElementById('countdown');
  const mascotEl = document.getElementById('countdown-boss-mascot');
  const confettiLayer = document.getElementById('celebration-confetti');

  if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

  // Build split-flap panels around each flip-clock unit while preserving accessible span IDs
  const units = {};
  [daysEl, hoursEl, minsEl, secsEl].forEach((liveSpan) => {
    const unitWrap = liveSpan.closest('.flip-clock-unit');
    if (!unitWrap) return;

    liveSpan.classList.add('sr-only-val');
    const flipCard = document.createElement('div');
    flipCard.className = 'flip-card';
    flipCard.setAttribute('aria-hidden', 'true');
    flipCard.innerHTML = `
      <div class="flip-half flip-top"><span>00</span></div>
      <div class="flip-half flip-bottom"><span>00</span></div>
      <div class="flip-half flip-flap-top"><span>00</span></div>
      <div class="flip-half flip-flap-bottom"><span>00</span></div>
      <span class="flip-hinge"></span>
    `;
    unitWrap.appendChild(flipCard);
    units[liveSpan.id] = {
      liveSpan,
      flipCard,
      top: flipCard.querySelector('.flip-top span'),
      bottom: flipCard.querySelector('.flip-bottom span'),
      flapTop: flipCard.querySelector('.flip-flap-top span'),
      flapBottom: flipCard.querySelector('.flip-flap-bottom span'),
      value: '00',
      initialized: false
    };
  });

  const targetTime = new Date(INVITE_CONFIG.eventStartISO).getTime();
  const pad = (n) => String(Math.max(0, n)).padStart(2, '0');
  let celebratedZero = false;

  const setVal = (el, next) => {
    const u = units[el.id];
    if (!u) {
      el.textContent = next;
      return;
    }

    if (!u.initialized || prefersReducedMotion()) {
      u.initialized = true;
      u.value = next;
      u.liveSpan.textContent = next;
      u.top.textContent = next;
      u.bottom.textContent = next;
      u.flapTop.textContent = next;
      u.flapBottom.textContent = next;
      return;
    }

    if (u.value === next) return;

    const prev = u.value;
    u.value = next;
    u.liveSpan.textContent = next;

    u.flapTop.textContent = prev;
    u.flapBottom.textContent = next;
    u.top.textContent = next;
    u.bottom.textContent = prev;

    u.flipCard.classList.remove('is-flipping');
    void u.flipCard.offsetWidth;
    u.flipCard.classList.add('is-flipping');

    setTimeout(() => {
      u.bottom.textContent = next;
      u.flapTop.textContent = next;
      u.flipCard.classList.remove('is-flipping');
    }, 460);
  };

  // Baby Boss occasionally peeks/glances toward the countdown clock
  if (mascotEl && !prefersReducedMotion()) {
    setInterval(() => {
      mascotEl.classList.add('is-peeking');
      setTimeout(() => mascotEl.classList.remove('is-peeking'), 1200);
    }, 4600);
  }

  const update = () => {
    const diff = targetTime - Date.now();
    if (Number.isNaN(targetTime) || diff <= 0) {
      setVal(daysEl, '00');
      setVal(hoursEl, '00');
      setVal(minsEl, '00');
      setVal(secsEl, '00');
      if (gridEl) gridEl.hidden = true;
      if (arrivedEl) arrivedEl.hidden = false;
      if (sectionEl) sectionEl.classList.add('is-celebrating');
      if (!celebratedZero && confettiLayer) {
        celebratedZero = true;
        spawnConfettiBurst(confettiLayer, 48, '50%', '45%');
      }
      return false;
    }

    const totalSec = Math.floor(diff / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;

    setVal(daysEl, pad(days));
    setVal(hoursEl, pad(hours));
    setVal(minsEl, pad(mins));
    setVal(secsEl, pad(secs));
    return true;
  };

  if (update()) {
    const timer = setInterval(() => {
      if (!update()) clearInterval(timer);
    }, 1000);
  }
}

/* =========================================================
   4. SCROLL ANIMATIONS (INTERSECTION OBSERVER)
   ========================================================= */
function initScrollAnimations() {
  const targets = document.querySelectorAll(
    '.reveal-up, .reveal-scale, .reveal-3d, .agenda-item, .gallery-deco-row, .vip-ticket-stub'
  );

  if (!('IntersectionObserver' in window) || prefersReducedMotion()) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  targets.forEach((el) => observer.observe(el));
}

/* =========================================================
   5. PHOTO LIGHTBOX MODAL
   ========================================================= */
function initLightbox() {
  const modal = document.getElementById('photo-lightbox');
  const backdrop = document.getElementById('lightbox-backdrop');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');
  const imgEl = document.getElementById('lightbox-img');
  const captionEl = document.getElementById('lightbox-caption');
  const galleryGrid = document.getElementById('gallery-grid');

  if (!modal || !galleryGrid) return;

  let currentIndex = 0;
  let lastFocusedEl = null;

  const renderSlide = (idx) => {
    const total = INVITE_CONFIG.gallery.length;
    currentIndex = ((idx % total) + total) % total;
    const item = INVITE_CONFIG.gallery[currentIndex];
    imgEl.src = item.src;
    imgEl.alt = item.alt;
    captionEl.textContent = `${item.caption} (${currentIndex + 1}/${total})`;
  };

  const openModal = (idx) => {
    lastFocusedEl = document.activeElement;
    renderSlide(idx);
    modal.hidden = false;
    document.body.dataset.lightboxOpen = 'true';
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    delete document.body.dataset.lightboxOpen;
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  };

  galleryGrid.addEventListener('click', (e) => {
    if (document.body.dataset.sliderDragged === 'true') {
      delete document.body.dataset.sliderDragged;
      return;
    }
    const btn = e.target.closest('[data-gallery-index]');
    if (!btn) return;
    openModal(Number(btn.getAttribute('data-gallery-index')));
  });

  closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', closeModal);
  prevBtn.addEventListener('click', () => renderSlide(currentIndex - 1));
  nextBtn.addEventListener('click', () => renderSlide(currentIndex + 1));

  document.addEventListener('keydown', (e) => {
    if (modal.hidden) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft') renderSlide(currentIndex - 1);
    if (e.key === 'ArrowRight') renderSlide(currentIndex + 1);
  });
}

/* =========================================================
   6. SAVE THE DATE (.ICS CALENDAR DOWNLOAD)
   ========================================================= */
function formatICSDateUTC(isoString) {
  const date = new Date(isoString);
  const pad = (n) => String(n).padStart(2, '0');
  return (
    date.getUTCFullYear() +
    pad(date.getUTCMonth() + 1) +
    pad(date.getUTCDate()) +
    'T' +
    pad(date.getUTCHours()) +
    pad(date.getUTCMinutes()) +
    pad(date.getUTCSeconds()) +
    'Z'
  );
}

function escapeICSText(text) {
  return String(text)
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\n/g, '\\n');
}

function initCalendarDownload() {
  const saveBtn = document.getElementById('save-date-btn');
  if (!saveBtn) return;

  saveBtn.addEventListener('click', () => {
    const dtStart = formatICSDateUTC(INVITE_CONFIG.eventStartISO);
    const dtEnd = formatICSDateUTC(INVITE_CONFIG.eventEndISO);
    const dtStamp = formatICSDateUTC(new Date().toISOString());
    const summary = `${INVITE_CONFIG.babyName}'s ${INVITE_CONFIG.birthdayAge}st Birthday — Baby Boss Celebration`;
    const location = `${INVITE_CONFIG.venueName}, ${INVITE_CONFIG.venueAddress}`;
    const description = `Small Boss. Big Celebration! Join ${INVITE_CONFIG.parentsNames} to celebrate ${INVITE_CONFIG.babyName}'s birthday at Baby Corp. Headquarters.`;

    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Baby Corp//Baby Boss Birthday//EN',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      `UID:baby-boss-${dtStart}@babycorp.local`,
      `DTSTAMP:${dtStamp}`,
      `DTSTART:${dtStart}`,
      `DTEND:${dtEnd}`,
      `SUMMARY:${escapeICSText(summary)}`,
      `LOCATION:${escapeICSText(location)}`,
      `DESCRIPTION:${escapeICSText(description)}`,
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'baby-boss-birthday.ics';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
}

/* =========================================================
   7. WHATSAPP RSVP FORM
   ========================================================= */
function initRsvpForm() {
  const form = document.getElementById('rsvp-form');
  const nameInput = document.getElementById('rsvp-name');
  const countsWrap = document.getElementById('guest-counts-wrap');
  const adultsSelect = document.getElementById('rsvp-adults');
  const childrenSelect = document.getElementById('rsvp-children');
  const wishesInput = document.getElementById('rsvp-wishes');
  const errName = document.getElementById('err-name');
  const errAttendance = document.getElementById('err-attendance');
  const notice = document.getElementById('rsvp-whatsapp-notice');

  if (!form) return;

  const getAttendance = () => {
    const checked = form.querySelector('input[name="attendance"]:checked');
    return checked ? checked.value : '';
  };

  form.addEventListener('change', (e) => {
    if (e.target.name === 'attendance') {
      const attending = e.target.value === 'Absolutely, Boss!';
      countsWrap.hidden = !attending;
      errAttendance.hidden = true;
    }
  });

  nameInput.addEventListener('input', () => {
    if (nameInput.value.trim()) errName.hidden = true;
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const fullName = nameInput.value.trim();
    const attendance = getAttendance();
    let hasError = false;

    if (!fullName) {
      errName.textContent = 'Please enter your full name so the Little Boss knows who is replying.';
      errName.hidden = false;
      hasError = true;
    } else {
      errName.hidden = true;
    }

    if (!attendance) {
      errAttendance.textContent = 'Please let the Boss know whether you will be attending.';
      errAttendance.hidden = false;
      hasError = true;
    } else {
      errAttendance.hidden = true;
    }

    if (hasError) {
      form.classList.remove('is-invalid-shake');
      void form.offsetWidth;
      form.classList.add('is-invalid-shake');
      if (!fullName) {
        nameInput.closest('.form-group')?.classList.add('has-error');
        nameInput.focus();
      }
      return;
    }

    nameInput.closest('.form-group')?.classList.remove('has-error');

    const isAttending = attendance === 'Absolutely, Boss!';
    const adults = isAttending ? adultsSelect.value : '0';
    const children = isAttending ? childrenSelect.value : '0';
    const wishes = wishesInput.value.trim() || 'Wishing the Little Boss a very happy birthday!';

    const message = [
      `Hello! Here is my RSVP for ${INVITE_CONFIG.babyName}'s birthday celebration.`,
      '',
      `Name: ${fullName}`,
      `Attendance: ${attendance}`,
      `Adults: ${adults}`,
      `Children: ${children}`,
      `Birthday Wishes: ${wishes}`
    ].join('\n');

    const cleanPhone = String(INVITE_CONFIG.whatsappPhone).replace(/\D/g, '');
    const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;

    // Animate Boss Assistant celebrating + Golden Approval Stamp + Confetti
    const assistantCol = document.getElementById('rsvp-assistant-col');
    const bossBubble = document.getElementById('rsvp-boss-bubble');
    const stampEl = document.getElementById('rsvp-approved-stamp');
    const confettiLayer = document.getElementById('celebration-confetti');

    if (assistantCol) assistantCol.classList.add('is-approved');
    if (stampEl) stampEl.hidden = false;
    if (bossBubble) {
      bossBubble.innerHTML = '<span>&ldquo;Your attendance has been approved by the CEO!&rdquo;</span>';
      bossBubble.classList.remove('is-pop-refresh');
      void bossBubble.offsetWidth;
      bossBubble.classList.add('is-pop-refresh');
    }
    if (confettiLayer && assistantCol) {
      const rect = assistantCol.getBoundingClientRect();
      spawnConfettiBurst(confettiLayer, 38, `${rect.left + rect.width / 2}px`, `${rect.top + rect.height / 2}px`);
    }

    if (notice) notice.hidden = false;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  });
}

/* =========================================================
   8. BACKGROUND MUSIC PLAYER (USER-INITIATED)
   ========================================================= */
function initMusicPlayer() {
  const btn = document.getElementById('music-toggle-btn');
  const audio = document.getElementById('bg-music');
  const iconPlay = document.getElementById('music-icon-play');
  const iconPause = document.getElementById('music-icon-pause');

  if (!btn || !audio) return;

  audio.src = INVITE_CONFIG.musicPath;
  let isPlaying = false;

  const setUI = (playing) => {
    isPlaying = playing;
    btn.classList.toggle('is-playing', playing);
    btn.setAttribute('aria-pressed', String(playing));
    btn.setAttribute('aria-label', playing ? 'Turn off birthday music' : 'Play birthday music (currently off)');
    btn.setAttribute('title', playing ? 'Music is playing — tap to turn off' : 'Music is off — tap to play');
    if (iconPlay) iconPlay.toggleAttribute('hidden', playing);
    if (iconPause) iconPause.toggleAttribute('hidden', !playing);
  };

  btn.addEventListener('click', async () => {
    if (!isPlaying) {
      try {
        await audio.play();
        setUI(true);
      } catch (_err) {
        setUI(false);
      }
    } else {
      audio.pause();
      setUI(false);
    }
  });

  audio.addEventListener('error', () => {
    setUI(false);
  });
}

/* =========================================================
   9. HERO CTA CONFETTI + SMOOTH NAVIGATION
   ========================================================= */
function initNavigationButtons() {
  const acceptBtn = document.getElementById('accept-invite-btn');
  const countdownSec = document.getElementById('countdown');
  const topBtn = document.getElementById('back-to-top-btn');

  if (acceptBtn && countdownSec) {
    acceptBtn.addEventListener('click', () => {
      const confettiLayer = document.getElementById('celebration-confetti');
      if (confettiLayer) {
        const rect = acceptBtn.getBoundingClientRect();
        spawnConfettiBurst(confettiLayer, 34, `${rect.left + rect.width / 2}px`, `${rect.top + rect.height / 2}px`);
      }
      countdownSec.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth'
      });
    });
  }

  if (topBtn) {
    topBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion() ? 'auto' : 'smooth'
      });
    });
  }
}

/* =========================================================
   9B. GLOBAL CLICK / TAP CONFETTI BURST ACROSS WEBSITE
   ========================================================= */
function initGlobalClickBurst() {
  const confettiLayer = document.getElementById('celebration-confetti');
  if (!confettiLayer) return;

  document.addEventListener('click', (e) => {
    if (document.body.dataset.sliderDragged === 'true') return;

    let originX = e.clientX;
    let originY = e.clientY;

    // Fallback for keyboard-activated clicks (Enter/Space)
    if (originX === 0 && originY === 0 && e.target && typeof e.target.getBoundingClientRect === 'function') {
      const rect = e.target.getBoundingClientRect();
      originX = rect.left + rect.width / 2;
      originY = rect.top + rect.height / 2;
    }

    const isActionControl = Boolean(e.target && e.target.closest('button, a'));
    spawnConfettiBurst(
      confettiLayer,
      isActionControl ? 26 : 16,
      `${originX}px`,
      `${originY}px`
    );
  });
}

/* =========================================================
   5B. SINGLE-PHOTO AUTO-SCROLL + MOUSE/TOUCH DRAG SLIDER
   ========================================================= */
function initGallerySlider() {
  const slider = document.getElementById('gallery-slider');
  const viewport = document.getElementById('gallery-viewport');
  const track = document.getElementById('gallery-grid');
  const dotsWrap = document.getElementById('slider-dots');

  if (!slider || !viewport || !track) return;

  const total = INVITE_CONFIG.gallery.length;
  if (total <= 1) return;

  let currentSlide = 0;
  let autoTimer = null;
  let isDragging = false;
  let startX = 0;
  let deltaX = 0;

  const updateDots = () => {
    if (!dotsWrap) return;
    dotsWrap.querySelectorAll('.slider-dot').forEach((dot, i) => {
      const active = i === currentSlide;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  };

  const goToSlide = (idx) => {
    currentSlide = ((idx % total) + total) % total;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    track.querySelectorAll('.polaroid-card').forEach((card, i) => {
      card.classList.toggle('is-active-slide', i === currentSlide);
    });
    updateDots();
  };

  const stopAuto = () => {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
  };

  const startAuto = () => {
    stopAuto();
    if (prefersReducedMotion()) return;
    autoTimer = setInterval(() => {
      if (!isDragging && document.body.dataset.lightboxOpen !== 'true') {
        goToSlide(currentSlide + 1);
      }
    }, 3500);
  };

  const manualStep = (idx) => {
    goToSlide(idx);
    startAuto();
  };

  if (dotsWrap) {
    dotsWrap.addEventListener('click', (e) => {
      const dot = e.target.closest('[data-slide-index]');
      if (!dot) return;
      manualStep(Number(dot.dataset.slideIndex));
    });
  }

  // Unified mouse + touch drag support (without breaking child click targets)
  viewport.addEventListener('pointerdown', (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    isDragging = true;
    startX = e.clientX;
    deltaX = 0;
    viewport.classList.add('is-dragging');
  });

  window.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    deltaX = e.clientX - startX;
    const width = viewport.clientWidth || 1;
    const offsetPct = (deltaX / width) * 100;
    track.style.transform = `translateX(calc(-${currentSlide * 100}% + ${offsetPct}%))`;
  });

  const endDrag = () => {
    if (!isDragging) return;
    isDragging = false;
    viewport.classList.remove('is-dragging');

    if (Math.abs(deltaX) > 10) {
      document.body.dataset.sliderDragged = 'true';
      setTimeout(() => delete document.body.dataset.sliderDragged, 80);
    }

    if (Math.abs(deltaX) > 45) {
      manualStep(deltaX < 0 ? currentSlide + 1 : currentSlide - 1);
    } else {
      goToSlide(currentSlide);
      startAuto();
    }
  };

  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

  startAuto();
}

/* =========================================================
   5C. ANIMATED SECTION BACKDROP PROPS (SECTIONS BELOW HERO)
   ========================================================= */
function initSectionBackdrops() {
  if (prefersReducedMotion()) return;

  const propSvgs = {
    star: `<svg viewBox="0 0 28 28" width="28" height="28"><path d="M14 1 L17.2 10.8 L27 14 L17.2 17.2 L14 27 L10.8 17.2 L1 14 L10.8 10.8 Z" fill="#D4AF37"/></svg>`,
    tie: `<svg viewBox="0 0 26 42" width="26" height="42"><polygon points="8,1 18,1 15,10 11,10" fill="#102A43"/><polygon points="11,10 15,10 20,34 13,41 6,34" fill="#1677BC"/></svg>`,
    briefcase: `<svg viewBox="0 0 42 34" width="40" height="32"><rect x="14" y="2" width="14" height="8" rx="3" fill="none" stroke="#102A43" stroke-width="3"/><rect x="3" y="8" width="36" height="24" rx="5" fill="#102A43"/><rect x="10" y="8" width="3" height="24" fill="#D4AF37"/><rect x="29" y="8" width="3" height="24" fill="#D4AF37"/><rect x="18" y="17" width="6" height="4.5" rx="1" fill="#F5D77F"/></svg>`,
    crown: `<svg viewBox="0 0 44 30" width="40" height="28"><path d="M5 24 L10 8 L19 17 L22 4 L25 17 L34 8 L39 24 Z" fill="#D4AF37" stroke="#102A43" stroke-width="2" stroke-linejoin="round"/><rect x="5" y="22" width="34" height="5" rx="2.5" fill="#F5D77F" stroke="#102A43" stroke-width="1.8"/></svg>`,
    bottle: `<svg viewBox="0 0 32 50" width="28" height="44"><path d="M12 4 C12 1, 20 1, 20 4 L21 10 H11 Z" fill="#F5D77F" stroke="#102A43" stroke-width="1.8"/><rect x="9" y="10" width="14" height="5" rx="2" fill="#1677BC" stroke="#102A43" stroke-width="1.8"/><rect x="6" y="15" width="20" height="30" rx="6" fill="#FFFFFF" stroke="#102A43" stroke-width="1.8"/><rect x="8" y="26" width="16" height="17" rx="4" fill="#D8EDFC"/></svg>`,
    cloud: `<svg viewBox="0 0 96 46" width="88" height="42"><path d="M20 38 H76 C84 38, 89 32, 88 24 C87 17, 81 13, 74 14 C70 6, 61 2, 51 4 C43 5, 37 10, 35 16 C28 14, 21 17, 18 23 C12 24, 10 38, 20 38 Z" fill="#FFFFFF" stroke="#BFE2FA" stroke-width="2"/></svg>`,
    gift: `<svg viewBox="0 0 40 40" width="36" height="36"><rect x="7" y="14" width="26" height="8" rx="2.5" fill="#1677BC" stroke="#102A43" stroke-width="1.8"/><rect x="9" y="22" width="22" height="15" rx="2.5" fill="#87CEEB" stroke="#102A43" stroke-width="1.8"/><rect x="17" y="14" width="6" height="23" fill="#D4AF37"/></svg>`,
    camera: `<svg viewBox="0 0 44 36" width="38" height="32"><rect x="4" y="9" width="36" height="23" rx="5" fill="#102A43"/><path d="M14 9 L17 4 H27 L30 9 Z" fill="#1677BC"/><circle cx="22" cy="20" r="7.5" fill="#87CEEB" stroke="#FFFFFF" stroke-width="2"/><circle cx="22" cy="20" r="3" fill="#102A43"/><circle cx="33" cy="14" r="2" fill="#D4AF37"/></svg>`,
    balloon: `<svg viewBox="0 0 36 56" width="32" height="48"><path d="M18 35 Q15 46 21 55" fill="none" stroke="#1677BC" stroke-width="1.8"/><ellipse cx="18" cy="18" rx="13" ry="17" fill="#87CEEB" stroke="#1677BC" stroke-width="1.6"/><ellipse cx="14" cy="13" rx="3.5" ry="6" fill="#FFFFFF" opacity="0.65"/></svg>`,
    calendar: `<svg viewBox="0 0 38 38" width="34" height="34"><rect x="5" y="7" width="28" height="26" rx="5" fill="#FFFFFF" stroke="#102A43" stroke-width="2.2"/><rect x="5" y="7" width="28" height="9" rx="4" fill="#1677BC"/><text x="19" y="28" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#102A43">01</text></svg>`,
    clipboard: `<svg viewBox="0 0 36 44" width="32" height="38"><rect x="5" y="7" width="26" height="33" rx="4" fill="#F4F9FF" stroke="#102A43" stroke-width="2.2"/><rect x="12" y="3" width="12" height="7" rx="2" fill="#D4AF37" stroke="#102A43" stroke-width="1.8"/><line x1="10" y1="18" x2="26" y2="18" stroke="#1677BC" stroke-width="2.5" stroke-linecap="round"/><line x1="10" y1="25" x2="24" y2="25" stroke="#87CEEB" stroke-width="2.5" stroke-linecap="round"/><line x1="10" y1="32" x2="20" y2="32" stroke="#87CEEB" stroke-width="2.5" stroke-linecap="round"/></svg>`,
    cake: `<svg viewBox="0 0 40 40" width="36" height="36"><rect x="7" y="20" width="26" height="13" rx="4" fill="#87CEEB" stroke="#102A43" stroke-width="2"/><rect x="11" y="13" width="18" height="8" rx="3" fill="#1677BC" stroke="#102A43" stroke-width="2"/><rect x="18.5" y="6" width="3" height="7" fill="#D4AF37"/><circle cx="20" cy="4.5" r="2.2" fill="#FFB703"/></svg>`,
    footprints: `<svg viewBox="0 0 40 36" width="34" height="32"><ellipse cx="13" cy="21" rx="5.5" ry="8.5" fill="#87CEEB" stroke="#102A43" stroke-width="1.6" transform="rotate(-12 13 21)"/><circle cx="9" cy="10" r="2" fill="#1677BC"/><circle cx="14" cy="9" r="2" fill="#1677BC"/><ellipse cx="27" cy="23" rx="5.5" ry="8.5" fill="#87CEEB" stroke="#102A43" stroke-width="1.6" transform="rotate(12 27 23)"/><circle cx="26" cy="11" r="2" fill="#1677BC"/><circle cx="31" cy="12" r="2" fill="#1677BC"/></svg>`
  };

  const sectionFxMap = {
    countdown: [
      { type: 'star', style: 'top: 14%; left: 6%;', cls: 'is-twinkle' },
      { type: 'star', style: 'top: 18%; right: 6%;', cls: 'is-twinkle' },
      { type: 'tie', style: 'bottom: 14%; left: 8%;', cls: 'is-alt' },
      { type: 'crown', style: 'bottom: 14%; right: 7%;', cls: '' }
    ],
    gallery: [
      { type: 'camera', style: 'top: 12%; left: 5%;', cls: '' },
      { type: 'balloon', style: 'top: 16%; right: 5%;', cls: 'is-alt' },
      { type: 'star', style: 'bottom: 16%; left: 6%;', cls: 'is-twinkle' },
      { type: 'crown', style: 'bottom: 14%; right: 6%;', cls: 'is-alt' }
    ],
    schedule: [
      { type: 'calendar', style: 'top: 12%; left: 4%;', cls: '' },
      { type: 'clipboard', style: 'top: 18%; right: 4%;', cls: 'is-alt' },
      { type: 'cake', style: 'bottom: 18%; left: 4%;', cls: 'is-alt' },
      { type: 'tie', style: 'bottom: 14%; right: 5%;', cls: '' }
    ],
    'vip-pass': [
      { type: 'crown', style: 'top: 12%; left: 4%;', cls: '' },
      { type: 'briefcase', style: 'top: 18%; right: 4%;', cls: 'is-alt' },
      { type: 'star', style: 'bottom: 14%; left: 6%;', cls: 'is-twinkle' },
      { type: 'star', style: 'bottom: 14%; right: 6%;', cls: 'is-twinkle' }
    ],
    venue: [
      { type: 'cloud', style: 'top: 10%; left: 3%;', cls: '' },
      { type: 'cloud', style: 'top: 14%; right: 3%;', cls: 'is-alt' },
      { type: 'balloon', style: 'top: 42%; left: 4%;', cls: 'is-alt' },
      { type: 'balloon', style: 'top: 44%; right: 4%;', cls: '' }
    ],
    wishlist: [
      { type: 'gift', style: 'top: 16%; left: 4%;', cls: '' },
      { type: 'bottle', style: 'top: 20%; right: 5%;', cls: 'is-alt' },
      { type: 'footprints', style: 'bottom: 16%; left: 6%;', cls: 'is-alt' },
      { type: 'briefcase', style: 'bottom: 16%; right: 5%;', cls: '' }
    ],
    rsvp: [
      { type: 'star', style: 'top: 24%; left: 6%;', cls: 'is-twinkle' },
      { type: 'crown', style: 'bottom: 16%; left: 5%;', cls: 'is-alt' },
      { type: 'star', style: 'bottom: 18%; right: 6%;', cls: 'is-twinkle' }
    ]
  };

  Object.entries(sectionFxMap).forEach(([id, items]) => {
    const section = document.getElementById(id);
    if (!section) return;

    const fxLayer = document.createElement('div');
    fxLayer.className = 'section-bg-fx';
    fxLayer.setAttribute('aria-hidden', 'true');

    items.forEach((item, idx) => {
      const span = document.createElement('span');
      span.className = `bg-prop ${item.cls}`.trim();
      span.style.cssText = `${item.style} animation-delay: ${(idx * 0.65).toFixed(2)}s;`;
      span.innerHTML = propSvgs[item.type] || '';
      fxLayer.appendChild(span);
    });

    if (id === 'venue') {
      fxLayer.insertAdjacentHTML(
        'beforeend',
        `<svg class="bg-skyline" viewBox="0 0 1200 130" preserveAspectRatio="none">
          <path d="M0 130 V70 H55 V40 H110 V85 H155 V30 H215 V95 H265 V55 H310 V130 Z
                   M890 130 V50 H940 V88 H985 V25 H1045 V75 H1095 V45 H1150 V80 H1200 V130 Z"
                fill="#1677BC"/>
        </svg>`
      );
    }

    section.prepend(fxLayer);
  });
}

/* =========================================================
   5D. AGENDA SCROLL PROGRESS LINE + CRAWLING BABY + FOOTPRINTS
   ========================================================= */
function initAgendaProgressLine() {
  const timeline = document.getElementById('agenda-timeline');
  const line = document.getElementById('agenda-progress-line');
  const crawler = document.getElementById('timeline-crawler');
  const footprintsBox = document.getElementById('timeline-footprints');
  const cakeSlot = timeline ? timeline.querySelector('.is-cake-slot') : null;
  const cakeBubble = document.getElementById('agenda-cake-bubble');

  if (!timeline || !line) return;

  // Populate decorative footprint steps along timeline spine
  const footprintCount = 12;
  if (footprintsBox) {
    footprintsBox.innerHTML = '';
    for (let i = 0; i < footprintCount; i++) {
      const fp = document.createElement('span');
      fp.className = `timeline-fp ${i % 2 === 0 ? 'fp-left' : 'fp-right'}`;
      fp.style.top = `${6 + (i / (footprintCount - 1)) * 86}%`;
      fp.innerHTML = `<svg viewBox="0 0 18 24" width="14" height="18"><ellipse cx="9" cy="14" rx="5" ry="7.5" fill="#1677BC"/><circle cx="5" cy="4.5" r="1.8" fill="#D4AF37"/><circle cx="9.5" cy="3.5" r="1.8" fill="#D4AF37"/><circle cx="13.5" cy="5" r="1.6" fill="#D4AF37"/></svg>`;
      footprintsBox.appendChild(fp);
    }
  }

  if (prefersReducedMotion()) {
    line.style.height = 'calc(100% - 48px)';
    if (crawler) crawler.style.top = '16px';
    if (cakeSlot) cakeSlot.classList.add('is-cake-active');
    return;
  }

  let ticking = false;
  let crawlStopTimer = null;
  let lastProgress = -1;

  const updateLine = () => {
    ticking = false;
    const rect = timeline.getBoundingClientRect();
    const viewH = window.innerHeight || 800;
    const totalScrollable = rect.height;
    if (totalScrollable <= 0) return;

    const rawPassed = Math.min(Math.max((viewH * 0.62 - rect.top) / totalScrollable, 0), 1);

    // Subtle step-pause easing around event stop centers (~0.08, 0.34, 0.62, 0.88)
    const stops = [0.06, 0.33, 0.62, 0.88];
    let easedProgress = rawPassed;
    for (const s of stops) {
      const dist = rawPassed - s;
      if (Math.abs(dist) < 0.055) {
        easedProgress = s + dist * 0.25;
        break;
      }
    }

    line.style.height = `calc(${(easedProgress * 100).toFixed(1)}% - 24px)`;

    if (crawler) {
      const travelPx = Math.max(0, totalScrollable - 62);
      crawler.style.top = `${Math.round(easedProgress * travelPx)}px`;

      if (Math.abs(rawPassed - lastProgress) > 0.002) {
        crawler.classList.add('is-crawling');
        clearTimeout(crawlStopTimer);
        crawlStopTimer = setTimeout(() => crawler.classList.remove('is-crawling'), 220);
      }
    }

    if (footprintsBox) {
      const fps = footprintsBox.querySelectorAll('.timeline-fp');
      fps.forEach((fp, idx) => {
        const threshold = (idx + 0.5) / footprintCount;
        fp.classList.toggle('is-stepped', easedProgress >= threshold - 0.04);
      });
    }

    if (cakeSlot && cakeBubble) {
      const cakeRect = cakeSlot.getBoundingClientRect();
      const cakeReached = cakeRect.top < viewH * 0.72 && cakeRect.bottom > viewH * 0.14;
      cakeSlot.classList.toggle('is-cake-active', cakeReached);
    }

    lastProgress = rawPassed;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateLine);
    }
  }, { passive: true });
  updateLine();
}

/* =========================================================
   5F. HERO PARACHUTE LANDING + LETTER-BY-LETTER REVEAL
   ========================================================= */
function initHeroExperience() {
  const headline = document.getElementById('hero-headline');
  const rig = document.getElementById('hero-parachute-rig');
  const speech = document.getElementById('hero-speech-bubble');
  const heroWrap = rig ? rig.closest('.hero-mascot-wrap') : null;

  // Split headline characters into elastic animated spans while preserving <br> and age highlight
  if (headline && !headline.dataset.splitDone) {
    headline.dataset.splitDone = 'true';
    let idx = 0;

    const wrapTextNodes = (parent) => {
      const nodes = Array.from(parent.childNodes);
      nodes.forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE) {
          const text = node.textContent;
          if (!text || !text.trim()) return;
          const frag = document.createDocumentFragment();
          for (const ch of text) {
            if (ch === ' ' || ch === '\n' || ch === '\t') {
              frag.appendChild(document.createTextNode(ch === ' ' ? ' ' : ''));
            } else {
              const span = document.createElement('span');
              span.className = 'hero-letter';
              span.style.setProperty('--letter-idx', String(idx++));
              span.textContent = ch;
              frag.appendChild(span);
            }
          }
          node.replaceWith(frag);
        } else if (node.nodeType === Node.ELEMENT_NODE && node.tagName !== 'BR') {
          wrapTextNodes(node);
        }
      });
    };

    wrapTextNodes(headline);
  }

  const runArrivalSequence = () => {
    if (prefersReducedMotion()) {
      if (heroWrap) heroWrap.classList.add('has-landed');
      if (speech) speech.classList.add('is-shown');
      return;
    }

    // Parachute lands ~1.85s after hero-ready, triggers puff/sparkles, then speech bubble pops & fades out
    setTimeout(() => {
      if (heroWrap) heroWrap.classList.add('has-landed');
    }, 1800);

    setTimeout(() => {
      if (speech) speech.classList.add('is-shown');
    }, 2250);

    setTimeout(() => {
      if (speech) {
        speech.classList.remove('is-shown');
        speech.classList.add('is-dismissed');
      }
    }, 7600);
  };

  if (document.body.classList.contains('hero-ready')) {
    runArrivalSequence();
  } else {
    window.addEventListener('hero-ready-start', runArrivalSequence, { once: true });
  }
}

/* =========================================================
   5G. VIP TICKET 3D PERSPECTIVE TILT
   ========================================================= */
function initVipInteractions() {
  const ticket = document.getElementById('vip-ticket');
  const stage = document.getElementById('vip-ticket-stage');
  if (!ticket || !stage || prefersReducedMotion()) return;

  const canHover = window.matchMedia && window.matchMedia('(hover: hover) and (min-width: 900px)').matches;
  if (!canHover) return;

  stage.addEventListener('mousemove', (e) => {
    const rect = ticket.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    ticket.style.transform = `perspective(1100px) rotateY(${(x * 5).toFixed(2)}deg) rotateX(${(-y * 4).toFixed(2)}deg) translateY(-5px)`;
  });

  stage.addEventListener('mouseleave', () => {
    ticket.style.transform = '';
  });
}

/* =========================================================
   5H. INTERACTIVE SURPRISE GIFT BOXES (WISH LIST)
   ========================================================= */
function initInteractiveGifts() {
  const giftsRow = document.getElementById('interactive-gifts-row');
  const msgEl = document.getElementById('gift-reveal-msg');
  const confettiLayer = document.getElementById('celebration-confetti');
  if (!giftsRow || !msgEl) return;

  giftsRow.addEventListener('click', (e) => {
    const btn = e.target.closest('.surprise-gift-btn');
    if (!btn) return;

    btn.classList.remove('is-shaking');
    void btn.offsetWidth;
    btn.classList.add('is-shaking', 'is-opened');

    const note = btn.getAttribute('data-gift-note') || 'Surprise from the Little Boss!';
    msgEl.textContent = `“${note}”`;
    msgEl.hidden = false;
    msgEl.classList.remove('is-pop-refresh');
    void msgEl.offsetWidth;
    msgEl.classList.add('is-pop-refresh');

    if (confettiLayer) {
      const rect = btn.getBoundingClientRect();
      spawnConfettiBurst(confettiLayer, 28, `${rect.left + rect.width / 2}px`, `${rect.top + rect.height / 2}px`);
    }
  });
}

/* =========================================================
   5E. SUBTLE DESKTOP HERO PARALLAX
   ========================================================= */
function initDesktopParallax() {
  if (prefersReducedMotion()) return;
  const canHover = window.matchMedia && window.matchMedia('(hover: hover) and (min-width: 900px)').matches;
  const hero = document.getElementById('hero');
  if (!canHover || !hero) return;

  const targets = hero.querySelectorAll('[data-parallax]');
  if (!targets.length) return;

  let rafId = 0;
  let targetX = 0;
  let targetY = 0;

  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    if (!rafId) {
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        targets.forEach((el) => {
          const depth = Number(el.getAttribute('data-parallax')) || 10;
          el.style.transform = `translate3d(${(targetX * depth).toFixed(1)}px, ${(targetY * depth * 0.7).toFixed(1)}px, 0)`;
        });
      });
    }
  });

  hero.addEventListener('mouseleave', () => {
    targets.forEach((el) => {
      el.style.transform = 'translate3d(0, 0, 0)';
    });
  });
}

/* =========================================================
   INITIALIZE APPLICATION
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  applyConfig();
  initHeroExperience();
  initCountdown();
  initScrollAnimations();
  initLightbox();
  initGallerySlider();
  initSectionBackdrops();
  initAgendaProgressLine();
  initVipInteractions();
  initInteractiveGifts();
  initDesktopParallax();
  initCalendarDownload();
  initRsvpForm();
  initMusicPlayer();
  initNavigationButtons();
  initGlobalClickBurst();
  initLoader();
});
