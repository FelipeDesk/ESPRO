/* ============================================================
   ACESSIBILIDADE - accessibility.js
   ============================================================ */

class AccessibilityManager {
  constructor() {
    this.modal = document.getElementById('accessibilityModal');
    this.btn = document.getElementById('accessibilityBtn');
    this.closeBtn = document.getElementById('accessibilityClose');

    this.audioDescToggle = document.getElementById('audioDescToggle');
    this.themeToggle = document.getElementById('themeToggle');
    this.colorblindToggle = document.getElementById('colorblindToggle');
    this.fontSmallBtn = document.getElementById('fontSmall');
    this.fontMediumBtn = document.getElementById('fontMedium');
    this.fontLargeBtn = document.getElementById('fontLarge');

    this.loadSettings();
    this.initEventListeners();
    this.createColorblindFilters();
  }

  // ── INICIALIZAR EVENT LISTENERS ──────────────────────────
  initEventListeners() {
    // Abrir/Fechar modal
    this.btn.addEventListener('click', () => this.openModal());
    this.closeBtn.addEventListener('click', () => this.closeModal());
    this.modal.addEventListener('click', (e) => {
      if (e.target === this.modal) this.closeModal();
    });

    // Áudio Descrição
    this.audioDescToggle.addEventListener('click', () => this.toggleAudioDesc());

    // Tema
    this.themeToggle.addEventListener('click', () => this.toggleTheme());

    // Daltonismo
    this.colorblindToggle.addEventListener('click', () => this.toggleColorblind());

    // Tamanho da Fonte
    this.fontSmallBtn.addEventListener('click', () => this.setFontSize('small'));
    this.fontMediumBtn.addEventListener('click', () => this.setFontSize('medium'));
    this.fontLargeBtn.addEventListener('click', () => this.setFontSize('large'));

    // Fechar com ESC
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.modal.classList.contains('open')) {
        this.closeModal();
      }
    });
  }

  // ── ABRIR/FECHAR MODAL ───────────────────────────────────
  openModal() {
    this.modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  closeModal() {
    this.modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  // ── ÁUDIO DESCRIÇÃO ──────────────────────────────────────
  toggleAudioDesc() {
    const isOn = this.audioDescToggle.dataset.state === 'on';
    const newState = isOn ? 'off' : 'on';

    this.audioDescToggle.dataset.state = newState;
    this.audioDescToggle.querySelector('.accessibility-toggle__label').textContent =
      newState === 'on' ? 'Ativado' : 'Desativado';

    localStorage.setItem('audioDesc', newState);

    if (newState === 'on') {
      this.speakText('Áudio descrição ativado. Todos os elementos da página serão descritos em voz alta.');
    }
  }

  speakText(text) {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'pt-BR';
      utterance.rate = 0.9;
      speechSynthesis.cancel();
      speechSynthesis.speak(utterance);
    }
  }

  // ── TEMA ─────────────────────────────────────────────────
  toggleTheme() {
    const currentTheme = this.themeToggle.dataset.state;
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    this.themeToggle.dataset.state = newTheme;
    this.themeToggle.querySelector('.accessibility-toggle__label').textContent =
      newTheme === 'dark' ? 'Escuro' : 'Claro';

    const themeDesc = document.getElementById('themeDesc');
    themeDesc.textContent = newTheme === 'dark' ? 'Modo escuro ativo' : 'Modo claro ativo';

    if (newTheme === 'light') {
      document.body.classList.add('light-theme');
    } else {
      document.body.classList.remove('light-theme');
    }

    localStorage.setItem('theme', newTheme);
  }

  // ── DALTONISMO ───────────────────────────────────────────
  toggleColorblind() {
    const isOn = this.colorblindToggle.dataset.state === 'on';
    const newState = isOn ? 'off' : 'on';

    this.colorblindToggle.dataset.state = newState;
    this.colorblindToggle.querySelector('.accessibility-toggle__label').textContent =
      newState === 'on' ? 'Ativado' : 'Desativado';

    // Aplicar filtro apenas ao conteudo, nao ao body inteiro para evitar quebra de layout
    const mainContent = document.querySelector('main') || document.body;
    mainContent.classList.remove('colorblind-protanopia', 'colorblind-deuteranopia', 'colorblind-tritanopia');

    if (newState === 'on') {
      mainContent.classList.add('colorblind-protanopia');
      this.colorblindToggle.classList.add('active');
    } else {
      this.colorblindToggle.classList.remove('active');
    }

    localStorage.setItem('colorblind', newState);
  }

  // ── TAMANHO DA FONTE ─────────────────────────────────────
  setFontSize(size) {
    // Remove todas as classes de tamanho
    document.body.classList.remove('font-small', 'font-large');

    // Adiciona a nova classe se não for medium
    if (size !== 'medium') {
      document.body.classList.add(`font-${size}`);
    }

    // Atualiza botões ativos
    this.fontSmallBtn.classList.toggle('active', size === 'small');
    this.fontMediumBtn.classList.toggle('active', size === 'medium');
    this.fontLargeBtn.classList.toggle('active', size === 'large');

    localStorage.setItem('fontSize', size);
  }

  // ── CRIAR FILTROS SVG PARA DALTONISMO ────────────────────
  createColorblindFilters() {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('style', 'display:none;');
    svg.innerHTML = `
      <defs>
        <!-- Protanopia (Daltonismo Vermelho) -->
        <filter id="protanopia-filter">
          <feColorMatrix type="matrix" values="
            0.567, 0.433, 0.000, 0, 0
            0.558, 0.442, 0.000, 0, 0
            0.000, 0.242, 0.758, 0, 0
            0.000, 0.000, 0.000, 1, 0"/>
        </filter>

        <!-- Deuteranopia (Daltonismo Verde) -->
        <filter id="deuteranopia-filter">
          <feColorMatrix type="matrix" values="
            0.625, 0.375, 0.000, 0, 0
            0.700, 0.300, 0.000, 0, 0
            0.000, 0.300, 0.700, 0, 0
            0.000, 0.000, 0.000, 1, 0"/>
        </filter>

        <!-- Tritanopia (Daltonismo Azul-Amarelo) -->
        <filter id="tritanopia-filter">
          <feColorMatrix type="matrix" values="
            0.950, 0.050, 0.000, 0, 0
            0.000, 0.433, 0.567, 0, 0
            0.000, 0.475, 0.525, 0, 0
            0.000, 0.000, 0.000, 1, 0"/>
        </filter>
      </defs>
    `;
    document.body.appendChild(svg);
  }

  // ── CARREGAR CONFIGURAÇÕES ───────────────────────────────
  loadSettings() {
    // Áudio Descrição
    const audioDesc = localStorage.getItem('audioDesc') || 'off';
    this.audioDescToggle.dataset.state = audioDesc;
    this.audioDescToggle.querySelector('.accessibility-toggle__label').textContent =
      audioDesc === 'on' ? 'Ativado' : 'Desativado';

    // Tema
    const theme = localStorage.getItem('theme') || 'dark';
    this.themeToggle.dataset.state = theme;
    this.themeToggle.querySelector('.accessibility-toggle__label').textContent =
      theme === 'dark' ? 'Escuro' : 'Claro';
    const themeDesc = document.getElementById('themeDesc');
    themeDesc.textContent = theme === 'dark' ? 'Modo escuro ativo' : 'Modo claro ativo';

    if (theme === 'light') {
      document.body.classList.add('light-theme');
    }

    // Daltonismo
    const colorblind = localStorage.getItem('colorblind') || 'off';
    this.colorblindToggle.dataset.state = colorblind;
    this.colorblindToggle.querySelector('.accessibility-toggle__label').textContent =
      colorblind === 'on' ? 'Ativado' : 'Desativado';

    if (colorblind === 'on') {
      const mainContent = document.querySelector('main') || document.body;
      mainContent.classList.add('colorblind-protanopia');
      this.colorblindToggle.classList.add('active');
    }

    // Tamanho da Fonte
    const fontSize = localStorage.getItem('fontSize') || 'medium';
    this.setFontSize(fontSize);
  }
}

// ── INICIALIZAR AO CARREGAR ──────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  new AccessibilityManager();
});
