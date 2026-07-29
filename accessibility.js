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

    // Daltonismo
    this.colorblindSelect = document.getElementById('colorblindSelect');
    this.colorblindDesc = document.getElementById('colorblindDesc');

    this.fontSmallBtn = document.getElementById('fontSmall');
    this.fontMediumBtn = document.getElementById('fontMedium');
    this.fontLargeBtn = document.getElementById('fontLarge');

    // Primeiro cria os filtros
    this.createColorblindFilters();

    // Depois carrega as configurações
    this.loadSettings();

    // Por último configura os eventos
    this.initEventListeners();
  }

  // ── INICIALIZAR EVENT LISTENERS ──────────────────────────
  initEventListeners() {
    // Abrir/Fechar modal
    this.btn.addEventListener('click', () => this.openModal());

    this.closeBtn.addEventListener('click', () => this.closeModal());

    this.modal.addEventListener('click', (e) => {
      if (e.target === this.modal) {
        this.closeModal();
      }
    });

    // Áudio Descrição
    this.audioDescToggle.addEventListener('click', () => {
      this.toggleAudioDesc();
    });

    // Tema
    this.themeToggle.addEventListener('click', () => {
      this.toggleTheme();
    });

    // Daltonismo
    this.colorblindSelect.addEventListener('change', (e) => {
      this.setColorblindMode(e.target.value);
    });

    // Tamanho da Fonte
    this.fontSmallBtn.addEventListener('click', () => {
      this.setFontSize('small');
    });

    this.fontMediumBtn.addEventListener('click', () => {
      this.setFontSize('medium');
    });

    this.fontLargeBtn.addEventListener('click', () => {
      this.setFontSize('large');
    });

    // Fechar com ESC
    document.addEventListener('keydown', (e) => {
      if (
        e.key === 'Escape' &&
        this.modal.classList.contains('open')
      ) {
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

    this.audioDescToggle.querySelector(
      '.accessibility-toggle__label'
    ).textContent = newState === 'on'
      ? 'Ativado'
      : 'Desativado';

    this.audioDescToggle.setAttribute(
      'aria-pressed',
      newState === 'on'
    );

    this.audioDescToggle.setAttribute(
      'aria-label',
      newState === 'on'
        ? 'Desativar leitor de tela'
        : 'Ativar leitor de tela'
    );

    localStorage.setItem(
      'screenReader',
      newState
    );

    if (newState === 'on') {
      this.speakText(
        'Leitor de tela ativado. Use a tecla Tab para navegar pelos elementos da página.'
      );

      this.enableScreenReader();
    } else {
      this.stopSpeech();
      this.disableScreenReader();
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

  enableScreenReader() {
    this.screenReaderElements =
      document.querySelectorAll(
        'button, a, input, select, textarea, [tabindex="0"]'
      );

    this.screenReaderElements.forEach((element) => {
      element.addEventListener(
        'focus',
        this.handleFocus
      );
    });
  }

  disableScreenReader() {
    if (!this.screenReaderElements) {
      return;
    }

    this.screenReaderElements.forEach((element) => {
      element.removeEventListener(
        'focus',
        this.handleFocus
      );
    });
  }

  handleFocus = (event) => {
    const element = event.target;

    const description =
      this.getElementDescription(element);

    if (description) {
      this.speakText(description);
    }
  };

  getElementDescription(element) {

    // Botões
    if (element.tagName === 'BUTTON') {

      const ariaLabel =
        element.getAttribute('aria-label');

      if (ariaLabel) {
        return `Botão. ${ariaLabel}`;
      }

      const text =
        element.textContent.trim();

      if (text) {
        return `Botão. ${text}`;
      }
    }

    // Links
    if (element.tagName === 'A') {

      const text =
        element.textContent.trim();

      if (text) {
        return `Link. ${text}`;
      }
    }

    // Campos de formulário
    if (
      element.tagName === 'INPUT' ||
      element.tagName === 'TEXTAREA' ||
      element.tagName === 'SELECT'
    ) {

      const label =
        element.getAttribute('aria-label');

      if (label) {
        return `Campo. ${label}`;
      }

      const placeholder =
        element.getAttribute('placeholder');

      if (placeholder) {
        return `Campo. ${placeholder}`;
      }
    }

    // Imagens
    if (element.tagName === 'IMG') {

      const alt =
        element.getAttribute('alt');

      if (alt) {
        return `Imagem. ${alt}`;
      }
    }

    // Outros elementos
    const text =
      element.textContent.trim();

    if (text) {
      return text;
    }

    return '';
  }

  stopSpeech() {
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
    }
  }

  // ── TEMA ─────────────────────────────────────────────────
  toggleTheme() {
    const currentTheme = this.themeToggle.dataset.state;

    const newTheme =
      currentTheme === 'dark'
        ? 'light'
        : 'dark';

    this.themeToggle.dataset.state = newTheme;

    this.themeToggle.querySelector(
      '.accessibility-toggle__label'
    ).textContent = newTheme === 'dark'
      ? 'Escuro'
      : 'Claro';

    const themeDesc = document.getElementById('themeDesc');

    themeDesc.textContent = newTheme === 'dark'
      ? 'Modo escuro ativo'
      : 'Modo claro ativo';

    if (newTheme === 'light') {
      document.body.classList.add('light-theme');
    } else {
      document.body.classList.remove('light-theme');
    }

    localStorage.setItem('theme', newTheme);
  }

  // ── DALTONISMO ───────────────────────────────────────────
  setColorblindMode(mode) {

    // Remove todos os filtros anteriores
    const mainContent = document.querySelector('.main-content');

    mainContent.classList.remove(
      'colorblind-protanopia',
      'colorblind-deuteranopia',
      'colorblind-tritanopia'
    );

    // Aplica o filtro selecionado
    switch (mode) {

      case 'protanopia':
        mainContent.classList.add(
          'colorblind-protanopia'
        );
        break;

      case 'deuteranopia':
        mainContent.classList.add(
          'colorblind-deuteranopia'
        );
        break;

      case 'tritanopia':
        mainContent.classList.add(
          'colorblind-tritanopia'
        );
        break;

      case 'none':
      default:
        // Sem filtro
        break;
    }

    // Nomes exibidos na descrição
    const modeNames = {
      none: 'Sem filtro',
      protanopia: 'Protanopia',
      deuteranopia: 'Deuteranopia',
      tritanopia: 'Tritanopia'
    };

    // Atualiza descrição apenas se o elemento existir
    if (this.colorblindDesc) {
      this.colorblindDesc.textContent =
        modeNames[mode] || 'Sem filtro';
    }

    // Atualiza o select
    if (this.colorblindSelect) {
      this.colorblindSelect.value = mode;
    }

    // Salva preferência
    localStorage.setItem(
      'colorblindMode',
      mode
    );
  }

  // ── TAMANHO DA FONTE ─────────────────────────────────────
  setFontSize(size) {

    document.body.classList.remove(
      'font-small',
      'font-large'
    );

    if (size !== 'medium') {
      document.body.classList.add(
        `font-${size}`
      );
    }

    this.fontSmallBtn.classList.toggle(
      'active',
      size === 'small'
    );

    this.fontMediumBtn.classList.toggle(
      'active',
      size === 'medium'
    );

    this.fontLargeBtn.classList.toggle(
      'active',
      size === 'large'
    );

    localStorage.setItem(
      'fontSize',
      size
    );
  }

  // ── CRIAR FILTROS SVG PARA DALTONISMO ────────────────────
  createColorblindFilters() {

    // Evita criar o SVG mais de uma vez
    if (document.getElementById('colorblindFilters')) {
      return;
    }

    const svg = document.createElementNS(
      'http://www.w3.org/2000/svg',
      'svg'
    );

    svg.setAttribute(
      'id',
      'colorblindFilters'
    );

    svg.setAttribute(
      'style',
      'display:none;'
    );

    svg.innerHTML = `
      <defs>

        <!-- Protanopia -->
        <filter id="protanopia-filter">
          <feColorMatrix
            type="matrix"
            values="
              0.567 0.433 0.000 0 0
              0.558 0.442 0.000 0 0
              0.000 0.242 0.758 0 0
              0.000 0.000 0.000 1 0
            "
          />
        </filter>

        <!-- Deuteranopia -->
        <filter id="deuteranopia-filter">
          <feColorMatrix
            type="matrix"
            values="
              0.625 0.375 0.000 0 0
              0.700 0.300 0.000 0 0
              0.000 0.300 0.700 0 0
              0.000 0.000 0.000 1 0
            "
          />
        </filter>

        <!-- Tritanopia -->
        <filter id="tritanopia-filter">
          <feColorMatrix
            type="matrix"
            values="
              0.950 0.050 0.000 0 0
              0.000 0.433 0.567 0 0
              0.000 0.475 0.525 0 0
              0.000 0.000 0.000 1 0
            "
          />
        </filter>

      </defs>
    `;

    document.body.appendChild(svg);
  }

  // ── CARREGAR CONFIGURAÇÕES ───────────────────────────────
  loadSettings() {

    // Áudio Descrição
    const audioDesc =
      localStorage.getItem('audioDesc') || 'off';

    this.audioDescToggle.dataset.state =
      audioDesc;

    this.audioDescToggle.querySelector(
      '.accessibility-toggle__label'
    ).textContent =
      audioDesc === 'on'
        ? 'Ativado'
        : 'Desativado';


    // Tema
    const theme =
      localStorage.getItem('theme') || 'dark';

    this.themeToggle.dataset.state =
      theme;

    this.themeToggle.querySelector(
      '.accessibility-toggle__label'
    ).textContent =
      theme === 'dark'
        ? 'Escuro'
        : 'Claro';

    const themeDesc =
      document.getElementById('themeDesc');

    themeDesc.textContent =
      theme === 'dark'
        ? 'Modo escuro ativo'
        : 'Modo claro ativo';

    if (theme === 'light') {
      document.body.classList.add(
        'light-theme'
      );
    }


    // Daltonismo
    const colorblindMode =
      localStorage.getItem('colorblindMode') ||
      'none';

    this.setColorblindMode(
      colorblindMode
    );


    // Tamanho da Fonte
    const fontSize =
      localStorage.getItem('fontSize') ||
      'medium';

    this.setFontSize(
      fontSize
    );
  }
}


// ── INICIALIZAR AO CARREGAR ──────────────────────────────
document.addEventListener(
  'DOMContentLoaded',
  () => {
    new AccessibilityManager();
  }
);