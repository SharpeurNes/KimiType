/* ==========================================================================
   KimiType — Main Application Controller
   Wires Title Screen, VN Engine, Result Reveal, PNG Card Download & Reset
   ========================================================================== */

(function () {
  function spawnAmbientParticles(container) {
    if (!container) return;
    const colors = ['#5ce1e6', '#ff6b9d', '#ffd166', '#a78bfa'];
    const count = 16;

    for (let i = 0; i < count; i += 1) {
      const dot = document.createElement('span');
      dot.className = 'particle';
      const size = (2.5 + Math.random() * 3.2).toFixed(1);
      const left = (Math.random() * 100).toFixed(1);
      const duration = (11 + Math.random() * 14).toFixed(1);
      const delay = (-Math.random() * 18).toFixed(1);
      const drift = ((Math.random() - 0.5) * 90).toFixed(0);
      const color = colors[i % colors.length];

      dot.style.width = size + 'px';
      dot.style.height = size + 'px';
      dot.style.left = left + '%';
      dot.style.background = color;
      dot.style.color = color;
      dot.style.animationDuration = duration + 's';
      dot.style.animationDelay = delay + 's';
      dot.style.setProperty('--drift', drift + 'px');

      container.appendChild(dot);
    }
  }

  function bootstrap() {
    const backdrop = document.getElementById('scene-backdrop');
    const particlesContainer = document.getElementById('ambient-particles');

    const screens = {
      title: document.getElementById('screen-title'),
      vn: document.getElementById('screen-vn'),
      result: document.getElementById('screen-result')
    };

    const btnStartRoute = document.getElementById('btn-start-route');
    const btnHudRestart = document.getElementById('btn-hud-restart');
    const btnDownloadCard = document.getElementById('btn-download-card');
    const btnPlayAgain = document.getElementById('btn-play-again');

    let activeScreen = 'title';

    function applyLanguage(lang) {
      if (!window.KimiType.I18N) return;
      const activeLang = window.KimiType.I18N.setLang(lang);
      document.title = window.KimiType.I18N.t('pageTitle');

      // Sync all flag switcher buttons across screens
      const langBtns = document.querySelectorAll('.lang-btn');
      for (let i = 0; i < langBtns.length; i += 1) {
        const btn = langBtns[i];
        const isSelected = btn.getAttribute('data-lang') === activeLang;
        btn.classList.toggle('is-active', isSelected);
        btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
      }

      // Translate static text nodes
      const textNodes = document.querySelectorAll('[data-i18n]');
      for (let i = 0; i < textNodes.length; i += 1) {
        const key = textNodes[i].getAttribute('data-i18n');
        textNodes[i].textContent = window.KimiType.I18N.t(key);
      }

      const htmlNodes = document.querySelectorAll('[data-i18n-html]');
      for (let i = 0; i < htmlNodes.length; i += 1) {
        const key = htmlNodes[i].getAttribute('data-i18n-html');
        htmlNodes[i].innerHTML = window.KimiType.I18N.t(key);
      }

      if (btnHudRestart) {
        const restartLabel = window.KimiType.I18N.t('restartTitle');
        btnHudRestart.setAttribute('title', restartLabel);
        btnHudRestart.setAttribute('aria-label', restartLabel);
      }

      // Refresh active VN scene & Result Card in real time!
      window.KimiType.VNEngine.refreshLanguage();
      window.KimiType.ResultCard.refreshLanguage();
    }

    function showScreen(name) {
      activeScreen = name;
      if (document.activeElement && typeof document.activeElement.blur === 'function') {
        document.activeElement.blur();
      }
      Object.keys(screens).forEach(function (key) {
        const el = screens[key];
        if (!el) return;
        const isTarget = key === name;
        el.classList.toggle('is-active', isTarget);
        el.setAttribute('aria-hidden', isTarget ? 'false' : 'true');
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Initialize VN Engine
    window.KimiType.VNEngine.init(
      {
        vnScreen: screens.vn,
        stage: document.querySelector('.vn-stage'),
        fxLayer: document.getElementById('fx-layer'),
        impactFlash: document.getElementById('impact-flash'),
        backdrop: backdrop,
        location: document.getElementById('vn-location'),
        progressText: document.getElementById('vn-progress-text'),
        progressBar: document.getElementById('vn-progress-bar'),
        progressFill: document.getElementById('vn-progress-fill'),
        characterContainer: document.getElementById('character-container'),
        choicesContainer: document.getElementById('vn-choices'),
        dialogueBox: document.getElementById('vn-dialogue-box'),
        nameplate: document.getElementById('vn-nameplate'),
        speakerName: document.getElementById('vn-speaker-name'),
        speakerRole: document.getElementById('vn-speaker-role'),
        expressionBadge: document.getElementById('vn-expression-badge'),
        dialogueText: document.getElementById('vn-dialogue-text'),
        dialogueHint: document.getElementById('vn-dialogue-hint'),
        advanceIndicator: document.getElementById('vn-advance-indicator')
      },
      {
        onComplete: function (finalScores) {
          if (backdrop) backdrop.setAttribute('data-mood', 'verdict');
          window.KimiType.ResultCard.render(finalScores);
          showScreen('result');
        }
      }
    );

    // Initialize Result Card
    window.KimiType.ResultCard.init({
      fxLayer: document.getElementById('fx-layer'),
      backdrop: backdrop,
      cardWrapper: document.getElementById('result-card-wrapper'),
      card: document.getElementById('result-card'),
      verdictQuote: document.getElementById('result-verdict-quote'),
      code: document.getElementById('result-code'),
      badge: document.getElementById('result-badge'),
      title: document.getElementById('result-title'),
      tagline: document.getElementById('result-tagline'),
      description: document.getElementById('result-description'),
      portraitFrame: document.getElementById('result-portrait-frame'),
      characterName: document.getElementById('result-character-name'),
      characterSeries: document.getElementById('result-character-series'),
      statsList: document.getElementById('result-stats-list'),
      duoName: document.getElementById('result-duo-name'),
      duoNote: document.getElementById('result-duo-note'),
      nemesisName: document.getElementById('result-nemesis-name'),
      nemesisNote: document.getElementById('result-nemesis-note'),
      toast: document.getElementById('toast')
    });

    spawnAmbientParticles(particlesContainer);

    // Wire Flag Language Switchers (Title, Mid-Game VN HUD, Result Screen)
    const langBtns = document.querySelectorAll('.lang-btn');
    for (let i = 0; i < langBtns.length; i += 1) {
      langBtns[i].addEventListener('click', function () {
        const targetLang = this.getAttribute('data-lang');
        applyLanguage(targetLang);
      });
    }

    // Apply default/persisted language on startup (default: English)
    if (window.KimiType.I18N) {
      applyLanguage(window.KimiType.I18N.init());
    }

    // Button Events
    if (btnStartRoute) {
      btnStartRoute.addEventListener('click', function () {
        window.KimiType.ResultCard.reset();
        showScreen('vn');
        window.KimiType.VNEngine.start();
      });
    }

    if (btnHudRestart) {
      btnHudRestart.addEventListener('click', function () {
        window.KimiType.VNEngine.reset();
        window.KimiType.ResultCard.reset();
        if (backdrop) backdrop.setAttribute('data-mood', 'twilight');
        showScreen('title');
      });
    }

    if (btnDownloadCard) {
      btnDownloadCard.addEventListener('click', function () {
        window.KimiType.ResultCard.downloadProfileCardImage();
      });
    }

    if (btnPlayAgain) {
      btnPlayAgain.addEventListener('click', function () {
        window.KimiType.VNEngine.reset();
        window.KimiType.ResultCard.reset();
        showScreen('vn');
        window.KimiType.VNEngine.start();
      });
    }

    // Keyboard Shortcuts
    document.addEventListener('keydown', function (event) {
      if (activeScreen === 'vn') {
        window.KimiType.VNEngine.handleKeyDown(event);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})();
