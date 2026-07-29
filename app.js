/* ============================================================
   StreamFlix — app.js
   ============================================================ */

// ── DADOS DOS FILMES / SÉRIES ────────────────────────────────
const COLORS = [
  ['#1a3a5c','#2d6a9f'],
  ['#1a1a4e','#3d3d8f'],
  ['#1e3a1e','#2d7a2d'],
  ['#3a1a1a','#8f2d2d'],
  ['#2d1a3a','#6b2d8f'],
  ['#1a2e3a','#2d6b8f'],
  ['#3a2d1a','#8f6b2d'],
  ['#1a3a2d','#2d8f6b'],
];

const POPULAR = [
  { id: 1,  title: 'Dark',              year: '2017', genre: 'Sci-Fi',   rating: '16+', seasons: '3 temp.' },
  { id: 2,  title: 'Peaky Blinders',    year: '2013', genre: 'Drama',    rating: '18+', seasons: '6 temp.' },
  { id: 3,  title: 'The Witcher',       year: '2019', genre: 'Fantasia', rating: '16+', seasons: '3 temp.' },
  { id: 4,  title: 'Squid Game',        year: '2021', genre: 'Thriller', rating: '18+', seasons: '2 temp.' },
  { id: 5,  title: 'Arcane',            year: '2021', genre: 'Animação', rating: '14+', seasons: '2 temp.' },
  { id: 6,  title: 'Wednesday',         year: '2022', genre: 'Terror',   rating: '14+', seasons: '2 temp.' },
  { id: 7,  title: 'Ozark',             year: '2017', genre: 'Crime',    rating: '18+', seasons: '4 temp.' },
  { id: 8,  title: 'Bridgerton',        year: '2020', genre: 'Romance',  rating: '16+', seasons: '3 temp.' },
];

const CONTINUE = [
  { id: 9,  title: 'Stranger Things',   year: '2016', genre: 'Sci-Fi',   rating: '16+', progress: 72 },
  { id: 10, title: 'Breaking Bad',      year: '2008', genre: 'Drama',    rating: '18+', progress: 45 },
  { id: 11, title: 'The Crown',         year: '2016', genre: 'Histórico',rating: '12+', progress: 88 },
  { id: 12, title: 'Money Heist',       year: '2017', genre: 'Ação',     rating: '16+', progress: 30 },
  { id: 13, title: 'Narcos',            year: '2015', genre: 'Crime',    rating: '18+', progress: 60 },
  { id: 14, title: 'The Last of Us',    year: '2023', genre: 'Ação',     rating: '18+', progress: 15 },
];

const NEW_TITLES = [
  { id: 15, title: 'Rebel Moon',        year: '2024', genre: 'Sci-Fi',   rating: '16+' },
  { id: 16, title: 'Avatar: Fire',      year: '2024', genre: 'Fantasia', rating: '12+' },
  { id: 17, title: 'Dune: Prophecy',    year: '2024', genre: 'Sci-Fi',   rating: '14+' },
  { id: 18, title: 'Fallout',           year: '2024', genre: 'Ação',     rating: '18+' },
  { id: 19, title: 'House of Dragon',   year: '2024', genre: 'Fantasia', rating: '18+' },
  { id: 20, title: 'Shogun',            year: '2024', genre: 'Histórico',rating: '16+' },
  { id: 21, title: 'The Penguin',       year: '2024', genre: 'Crime',    rating: '18+' },
];

// ── HERO CAROUSEL DATA ───────────────────────────────────────
const HERO_SLIDES = [
  {
    title: 'Vingadores: Ultimato',
    year: '2019',
    seasons: 'Filme',
    rating: '12+',
    desc: 'Após Thanos eliminar metade das criaturas vivas, os Vingadores têm de lidar com a perda de amigos e entes queridos. Com Tony Stark vagando perdido no espaço sem água e comida, Steve Rogers e Natasha Romanov lideram a resistência contra o titã louco.',
    bg: 'img/hero-bg.jpg',
    color: '#1a1a4e',
  },
  {
    title: 'Dark',
    year: '2020',
    seasons: '3 temporadas',
    rating: '16+',
    desc: 'Uma viagem no tempo conecta quatro familias de uma pequena cidade alema em um ciclo de conspiraces que se estende por varias geracoes.',
    bg: 'img/dark.jpg',
    color: '#0f2a0f',
  },
  {
    title: 'Peaky Blinders',
    year: '2022',
    seasons: '6 temporadas',
    rating: '18+',
    desc: 'A saga epica de uma familia de gangsteres de Birmingham que domina as ruas e os negocios ilegais da Inglaterra pos-Primeira Guerra Mundial.',
    bg: 'img/peakblinders.jpg',
    color: '#2a1a0a',
  },
  {
    title: 'Squid Game',
    year: '2021',
    seasons: '2 temporadas',
    rating: '18+',
    desc: 'Centenas de pessoas endividadas aceitam um estranho convite para competir em jogos infantis. A recompensa e enorme, mas as consequencias sao fatais.',
    bg: 'img/squidgame.jpg',
    color: '#2a0a0a',
  },
];

// ── GERAR THUMBNAIL SVG ──────────────────────────────────────
function generateThumbnail(item, index) {
  const [c1, c2] = COLORS[index % COLORS.length];
  const initials = item.title.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="180" height="260" viewBox="0 0 180 260">
      <defs>
        <linearGradient id="g${item.id}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:${c1};stop-opacity:1" />
          <stop offset="100%" style="stop-color:${c2};stop-opacity:1" />
        </linearGradient>
        <filter id="blur${item.id}">
          <feGaussianBlur stdDeviation="2"/>
        </filter>
      </defs>
      <rect width="180" height="260" fill="url(#g${item.id})"/>
      <circle cx="150" cy="30" r="60" fill="rgba(255,255,255,0.05)" filter="url(#blur${item.id})"/>
      <circle cx="20" cy="220" r="80" fill="rgba(255,255,255,0.04)" filter="url(#blur${item.id})"/>
      <circle cx="90" cy="130" r="40" fill="rgba(255,255,255,0.03)"/>
      <text x="90" y="135" text-anchor="middle" dominant-baseline="middle"
        font-family="Inter, sans-serif" font-size="64" font-weight="900"
        fill="rgba(255,255,255,0.22)">${initials}</text>
    </svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

// ── CRIAR CARD ───────────────────────────────────────────────
function createCard(item, index, showProgress = false) {
  const card = document.createElement('div');
  card.className = 'card';
  card.setAttribute('data-id', item.id);

  const thumb = generateThumbnail(item, index);

  card.innerHTML = `
    <img class="card__thumb" src="${thumb}" alt="${item.title}" loading="lazy" />
    <div class="card__overlay">
      <div class="card__play-btn">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="white"><polygon points="5 3 19 12 5 21 5 3"/></svg>
      </div>
    </div>
    <div class="card__info">
      <div class="card__title">${item.title}</div>
      <div class="card__meta">
        <span>${item.year}</span>
        <span class="card__meta-dot"></span>
        <span>${item.seasons || item.genre || ''}</span>
      </div>
      ${showProgress ? `
        <div class="card__progress">
          <div class="card__progress-bar" style="width:${item.progress}%"></div>
        </div>` : ''}
    </div>`;

  card.addEventListener('click', () => openModal(item, index));
  return card;
}

// ── RENDERIZAR SEÇÕES ────────────────────────────────────────
function renderSection(containerId, items, showProgress = false) {
  const container = document.getElementById(containerId);
  if (!container) return;
  items.forEach((item, i) => {
    container.appendChild(createCard(item, i, showProgress));
  });
}

// ── MODAL ────────────────────────────────────────────────────
let modalBackdrop = null;

function createModal() {
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.innerHTML = `
    <div class="modal" role="dialog" aria-modal="true">
      <div class="modal__hero">
        <img id="modalImg" src="" alt="" />
        <div class="modal__hero-gradient"></div>
        <button class="modal__close" id="modalClose" aria-label="Fechar">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>
      <div class="modal__body">
        <h2 class="modal__title" id="modalTitle"></h2>
        <div class="modal__badges" id="modalBadges"></div>
        <p class="modal__desc" id="modalDesc"></p>
        <div class="modal__actions">
          <button class="btn btn--primary" onclick="showToast('Iniciando reprodução…')">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
            Assistir
          </button>
          <button class="btn btn--ghost" onclick="showToast('Adicionado à sua lista!')">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Minha Lista
          </button>
          <button class="btn btn--ghost" onclick="showToast('Compartilhado!')">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
            Compartilhar
          </button>
        </div>
      </div>
    </div>`;

  document.body.appendChild(backdrop);

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });
  backdrop.querySelector('#modalClose').addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  return backdrop;
}

function openModal(item, index) {
  if (!modalBackdrop) modalBackdrop = createModal();

  const thumb = generateThumbnail(item, index);
  modalBackdrop.querySelector('#modalImg').src = thumb;
  modalBackdrop.querySelector('#modalImg').alt = item.title;
  modalBackdrop.querySelector('#modalTitle').textContent = item.title;

  const badges = modalBackdrop.querySelector('#modalBadges');
  badges.innerHTML = `
    <span class="badge badge--rating">${item.rating}</span>
    <span style="font-size:0.8rem;color:var(--text-secondary)">${item.year}</span>
    ${item.seasons ? `<span style="font-size:0.8rem;color:var(--text-secondary)">${item.seasons}</span>` : ''}
    ${item.genre ? `<span style="font-size:0.8rem;color:var(--text-secondary)">${item.genre}</span>` : ''}`;

  const descriptions = {
    'Dark': 'Uma viagem no tempo conecta quatro famílias de uma pequena cidade alemã em um ciclo de conspirações que se estende por várias gerações.',
    'Peaky Blinders': 'A saga épica de uma família de gângsteres de Birmingham que domina as ruas e os negócios ilegais da Inglaterra pós-Primeira Guerra Mundial.',
    'The Witcher': 'Geralt de Rívia, um caçador de monstros solitário, luta para encontrar seu lugar em um mundo onde as pessoas frequentemente provam ser mais perversas que as bestas.',
    'Squid Game': 'Centenas de pessoas endividadas aceitam um estranho convite para competir em jogos infantis. A recompensa é enorme, mas as consequências são fatais.',
    'Arcane': 'Ambientada no universo de League of Legends, a série explora as origens de duas lendárias campeãs e a tensão entre as cidades de Piltover e Zaun.',
    'Wednesday': 'Wednesday Addams tenta dominar seus poderes psíquicos enquanto investiga uma série de assassinatos que aterrorizam a academia Nevermore.',
    'Ozark': 'Um consultor financeiro é forçado a lavar dinheiro para um cartel de drogas mexicano e muda sua família para o interior do Missouri.',
    'Bridgerton': 'A família Bridgerton navega pelo competitivo mercado matrimonial da alta sociedade londrina da era Regência.',
    'Stranger Things': 'Quando um garoto desaparece, uma pequena cidade descobre um mistério envolvendo experimentos secretos, forças sobrenaturais aterrorizantes e uma garota muito estranha.',
    'Breaking Bad': 'Um professor de química do ensino médio diagnosticado com câncer começa a produzir metanfetamina para garantir o futuro financeiro de sua família.',
    'The Crown': 'A história da vida da rainha Elizabeth II e dos eventos que moldaram a segunda metade do século XX.',
    'Money Heist': 'Um criminoso misterioso planeja o maior roubo da história da Espanha, reunindo uma equipe de ladrões para tomar o controle da Casa da Moeda.',
    'Narcos': 'A história verdadeira do crescimento e queda do cartel de cocaína de Pablo Escobar na Colômbia.',
    'The Last of Us': 'Após uma pandemia devastadora, um sobrevivente endurido é contratado para contrabandear uma jovem imune para fora de uma zona de quarentena.',
  };

  modalBackdrop.querySelector('#modalDesc').textContent =
    descriptions[item.title] || 'Uma produção imperdível que vai te prender do início ao fim com uma trama envolvente e personagens inesquecíveis.';

  requestAnimationFrame(() => {
    modalBackdrop.classList.add('open');
  });
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  if (!modalBackdrop) return;
  modalBackdrop.classList.remove('open');
  document.body.style.overflow = '';
}

// ── TOAST ────────────────────────────────────────────────────
let toastEl = null;
let toastTimer = null;

function showToast(msg) {
  if (!toastEl) {
    toastEl = document.createElement('div');
    toastEl.className = 'toast';
    document.body.appendChild(toastEl);
  }
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2800);
}

// ── HERO CAROUSEL ────────────────────────────────────────────
let currentSlide = 0;
let heroInterval = null;

function generateHeroBg(slide, index) {
  const [c1, c2] = COLORS[index % COLORS.length];
  const initials = slide.title.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="1920" height="820" viewBox="0 0 1920 820">
      <defs>
        <linearGradient id="hg${index}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:${c1};stop-opacity:1" />
          <stop offset="100%" style="stop-color:${c2};stop-opacity:1" />
        </linearGradient>
      </defs>
      <rect width="1920" height="820" fill="url(#hg${index})"/>
      <circle cx="1500" cy="200" r="400" fill="rgba(255,255,255,0.03)"/>
      <circle cx="200" cy="700" r="300" fill="rgba(255,255,255,0.02)"/>
      <circle cx="960" cy="410" r="600" fill="rgba(255,255,255,0.02)"/>
      <text x="960" y="450" text-anchor="middle" dominant-baseline="middle"
        font-family="Inter, sans-serif" font-size="260" font-weight="900"
        fill="rgba(255,255,255,0.06)">${initials}</text>
    </svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

function goToSlide(index) {
  const slides = HERO_SLIDES;
  const slide = slides[index];
  const bgImg = document.getElementById('heroBgImg');
  const heroTitle = document.querySelector('.hero__title');
  const heroDesc = document.querySelector('.hero__description');
  const heroYear = document.querySelector('.hero__year');
  const heroSeasons = document.querySelector('.hero__seasons');
  const heroBadge = document.querySelector('.badge--rating');
  const dots = document.querySelectorAll('.hero__dot');

  // Fade out
  bgImg.style.opacity = '0';
  setTimeout(() => {
    if (slide.bg) {
      bgImg.src = slide.bg;
    } else {
      bgImg.src = generateHeroBg(slide, index);
    }
    bgImg.style.opacity = '1';
  }, 300);

  heroTitle.textContent = slide.title;
  heroDesc.textContent = slide.desc;
  heroYear.textContent = slide.year;
  heroSeasons.textContent = slide.seasons;
  heroBadge.textContent = slide.rating;

  dots.forEach((d, i) => d.classList.toggle('active', i === index));
  currentSlide = index;
}

function startHeroCarousel() {
  heroInterval = setInterval(() => {
    const next = (currentSlide + 1) % HERO_SLIDES.length;
    goToSlide(next);
  }, 6000);
}

// ── NAVBAR SCROLL ────────────────────────────────────────────
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
}

// ── SEARCH TOGGLE ────────────────────────────────────────────
function initSearch() {
  const btn = document.getElementById('searchToggle');
  const box = document.getElementById('searchBox');
  const input = document.getElementById('searchInput');

  btn.addEventListener('click', () => {
    box.classList.toggle('open');
    if (box.classList.contains('open')) {
      setTimeout(() => input.focus(), 50);
    }
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      box.classList.remove('open');
    }
    if (e.key === 'Enter' && input.value.trim()) {
      showToast(`Buscando por "${input.value.trim()}"…`);
      input.value = '';
      box.classList.remove('open');
    }
  });
}

// ── DOTS CAROUSEL ────────────────────────────────────────────
function initDots() {
  document.querySelectorAll('.hero__dot').forEach((dot) => {
    dot.addEventListener('click', () => {
      clearInterval(heroInterval);
      goToSlide(parseInt(dot.dataset.index));
      startHeroCarousel();
    });
  });
}

// ── HERO BUTTONS ─────────────────────────────────────────────
function initHeroButtons() {
  document.querySelector('.btn--primary')?.addEventListener('click', () => {
    showToast('Iniciando reprodução de ' + HERO_SLIDES[currentSlide].title + '…');
  });

  document.querySelector('.btn--ghost')?.addEventListener('click', () => {
    openModal(
      {
        id: 0,
        title: HERO_SLIDES[currentSlide].title,
        year: HERO_SLIDES[currentSlide].year,
        seasons: HERO_SLIDES[currentSlide].seasons,
        rating: HERO_SLIDES[currentSlide].rating,
        genre: 'Sci-Fi',
      },
      currentSlide
    );
  });

  document.querySelector('.btn--icon')?.addEventListener('click', () => {
    showToast(HERO_SLIDES[currentSlide].title + ' adicionado à sua lista!');
  });
}

// ── INIT ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderSection('popularRow', POPULAR);
  renderSection('continueRow', CONTINUE, true);
  renderSection('newRow', NEW_TITLES);

  initNavbarScroll();
  initSearch();
  initDots();
  initHeroButtons();
  startHeroCarousel();

  // Login button
  document.querySelector('.navbar__btn-login')?.addEventListener('click', () => {
    showToast('Redirecionando para o login…');
  });
});

const watchButton =
  document.getElementById('watchButton');

const watchModal =
  document.getElementById('watchModal');

const watchModalClose =
  document.getElementById('watchModalClose');

const subtitleOption =
  document.getElementById('subtitleOption');

const librasOption =
  document.getElementById('librasOption');

const videoModal =
  document.getElementById('videoModal');

const videoModalClose =
  document.getElementById('videoModalClose');

const trailerVideo =
  document.getElementById('trailerVideo');


// Abrir opções
watchButton.addEventListener('click', () => {
  watchModal.classList.add('open');
});


// Fechar opções
watchModalClose.addEventListener('click', () => {
  watchModal.classList.remove('open');
});


// Trailer com legenda
subtitleOption.addEventListener('click', () => {
  openTrailer(
    'videos/trailer-legenda.mp4'
  );
});


// Trailer com Libras
librasOption.addEventListener('click', () => {
  openTrailer(
    'videos/trailer-libras.mp4'
  );
});


// Abrir vídeo
function openTrailer(videoPath) {

  watchModal.classList.remove('open');

  trailerVideo.src = videoPath;

  videoModal.classList.add('open');

  trailerVideo.play();
}


// Fechar vídeo
videoModalClose.addEventListener('click', () => {

  trailerVideo.pause();

  trailerVideo.currentTime = 0;

  trailerVideo.src = '';

  videoModal.classList.remove('open');
});