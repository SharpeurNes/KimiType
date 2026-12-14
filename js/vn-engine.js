/* ==========================================================================
   KimiType — Visual Novel Engine (15-Scene Multi-Character Edition)
   Handles scene progression, character swaps, typewriter effect, choices & weights
   ========================================================================== */

window.KimiType = window.KimiType || {};

window.KimiType.VNEngine = (function () {
  const TYPE_SPEED_MS = 18;
  const IMPACT_DELAY_MS = 280;
  const CHOICE_COLORS = ['#5ce1e6', '#ff6b9d', '#ffd166', '#a78bfa'];

  let els = {};
  let callbacks = {};
  let state = createInitialState();
  let typingTimer = null;
  let impactTimer = null;

  function createInitialState() {
    return {
      active: false,
      sceneIndex: 0,
      lineIndex: 0,
      lastChoiceIndex: null,
      currentCharacterId: 'sora',
      currentExpression: 'neutral',
      phase: 'idle', // 'idle' | 'intro' | 'choosing' | 'reaction' | 'done'
      fullText: '',
      charIndex: 0,
      isTyping: false,
      scores: {
        strategy: 0,
        chaos: 0,
        empathy: 0,
        composure: 0,
        mystery: 0
      }
    };
  }

  function t(key) {
    return window.KimiType.I18N ? window.KimiType.I18N.t(key) : '';
  }

  function getScene(index) {
    const raw = window.KimiType.STORY[index];
    return window.KimiType.I18N ? window.KimiType.I18N.getLocalizedScene(raw) : raw;
  }

  function init(domElements, hooks) {
    els = domElements;
    callbacks = hooks || {};

    window.KimiType.CharacterSVG.mount(els.characterContainer, 'sora');

    // Click/tap anywhere on the VN screen (empty space, character, or dialogue box) advances text!
    const clickRoot = els.vnScreen || els.dialogueBox;
    if (clickRoot) {
      clickRoot.addEventListener('click', function (event) {
        if (!state.active) return;
        if (
          event.target &&
          typeof event.target.closest === 'function' &&
          event.target.closest('button, .vn-hud, .lang-switcher, .choice-btn')
        ) {
          return;
        }
        if (state.phase === 'intro' || state.phase === 'reaction') {
          if (typeof event.clientX === 'number' && typeof event.clientY === 'number' && (event.clientX || event.clientY)) {
            spawnTapRipple(event.clientX, event.clientY);
          }
          handleDialogueAdvance();
        }
      });
    }
  }

  function clearTypingTimer() {
    if (typingTimer !== null) {
      clearTimeout(typingTimer);
      typingTimer = null;
    }
  }

  function clearImpactTimer() {
    if (impactTimer !== null) {
      clearTimeout(impactTimer);
      impactTimer = null;
    }
  }

  function spawnTapRipple(x, y) {
    if (!els.fxLayer) return;
    const ripple = document.createElement('span');
    ripple.className = 'tap-ripple';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    els.fxLayer.appendChild(ripple);
    setTimeout(function () {
      if (ripple.parentNode) ripple.parentNode.removeChild(ripple);
    }, 460);
  }

  function spawnChoiceImpact(btnEl, colorIdx, event) {
    const color = CHOICE_COLORS[colorIdx % CHOICE_COLORS.length];

    // 1. Colored radial aura flash across screen
    if (els.impactFlash) {
      els.impactFlash.style.setProperty('--impact-color', color);
      els.impactFlash.classList.remove('is-flashing');
      void els.impactFlash.offsetWidth;
      els.impactFlash.classList.add('is-flashing');
    }

    // 2. Subtle stage impact thump
    if (els.stage) {
      els.stage.classList.remove('is-impact');
      void els.stage.offsetWidth;
      els.stage.classList.add('is-impact');
    }

    // 3. Radial spark burst from click point or button center
    if (!els.fxLayer) return;
    let cx = window.innerWidth ? window.innerWidth / 2 : 300;
    let cy = window.innerHeight ? window.innerHeight * 0.45 : 300;

    if (event && typeof event.clientX === 'number' && event.clientX > 0) {
      cx = event.clientX;
      cy = event.clientY;
    } else if (btnEl && typeof btnEl.getBoundingClientRect === 'function') {
      const rect = btnEl.getBoundingClientRect();
      cx = rect.left + rect.width / 2;
      cy = rect.top + rect.height / 2;
    }

    // Expanding shockwave ring
    const ring = document.createElement('span');
    ring.className = 'impact-ring';
    ring.style.left = cx + 'px';
    ring.style.top = cy + 'px';
    ring.style.setProperty('--spark-color', color);
    els.fxLayer.appendChild(ring);
    setTimeout(function () {
      if (ring.parentNode) ring.parentNode.removeChild(ring);
    }, 520);

    // 14 crisp energy sparks flying outward
    const sparkCount = 14;
    for (let i = 0; i < sparkCount; i += 1) {
      const spark = document.createElement('span');
      spark.className = 'impact-spark';
      const angle = (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.35;
      const dist = 46 + Math.random() * 68;
      const dx = (Math.cos(angle) * dist).toFixed(1);
      const dy = (Math.sin(angle) * dist).toFixed(1);
      const size = (4 + Math.random() * 4.5).toFixed(1);

      spark.style.left = cx + 'px';
      spark.style.top = cy + 'px';
      spark.style.width = size + 'px';
      spark.style.height = size + 'px';
      spark.style.setProperty('--dx', dx + 'px');
      spark.style.setProperty('--dy', dy + 'px');
      spark.style.setProperty('--spark-color', i % 3 === 0 ? '#ffffff' : color);
      els.fxLayer.appendChild(spark);

      setTimeout(function () {
        if (spark.parentNode) spark.parentNode.removeChild(spark);
      }, 560);
    }
  }

  function applyCharacterMeta(charId) {
    const meta = window.KimiType.CharacterSVG.getCharacterMeta(charId);
    state.currentCharacterId = meta.id;
    window.KimiType.CharacterSVG.mount(els.characterContainer, meta.id);

    if (els.speakerName) els.speakerName.textContent = meta.name;
    if (els.speakerRole) {
      els.speakerRole.textContent = window.KimiType.I18N
        ? window.KimiType.I18N.getCharacterRole(meta.id, meta.role)
        : meta.role;
    }
    if (els.nameplate) {
      els.nameplate.style.setProperty('--speaker-accent', meta.accent);
      els.nameplate.style.setProperty('--speaker-accent-bg', meta.accentBg);
    }
  }

  function reset() {
    clearTypingTimer();
    clearImpactTimer();
    state = createInitialState();
    hideChoices();
    window.KimiType.CharacterSVG.resetMount();
    if (els.dialogueText) els.dialogueText.textContent = '';
    if (els.advanceIndicator) els.advanceIndicator.classList.remove('is-visible');
    if (els.dialogueBox) els.dialogueBox.classList.remove('is-waiting-choice');
    if (els.vnScreen) els.vnScreen.classList.remove('can-advance');
    applyCharacterMeta('sora');
    window.KimiType.CharacterSVG.setExpression(
      els.characterContainer,
      els.expressionBadge,
      'neutral',
      false
    );
  }

  function start() {
    reset();
    state.active = true;
    loadScene(0);
  }

  function loadScene(index) {
    const story = window.KimiType.STORY;
    if (index >= story.length) {
      finishRoute();
      return;
    }

    const scene = getScene(index);
    state.sceneIndex = index;
    state.lineIndex = 0;
    state.lastChoiceIndex = null;
    state.phase = 'intro';

    // Update HUD & Atmospheric Mood
    const total = story.length;
    const currentNum = index + 1;
    if (els.location) els.location.textContent = scene.location;
    if (els.progressText) els.progressText.textContent = (t('sceneLabel') || 'Scene') + ' ' + currentNum + ' / ' + total;
    if (els.progressFill) {
      els.progressFill.style.width = ((currentNum / total) * 100) + '%';
    }
    if (els.progressBar) {
      els.progressBar.setAttribute('aria-valuemax', String(total));
      els.progressBar.setAttribute('aria-valuenow', String(currentNum));
    }
    if (els.backdrop) {
      els.backdrop.setAttribute('data-mood', scene.mood || 'twilight');
    }

    // Mount active character for this scene
    applyCharacterMeta(scene.character || 'sora');

    hideChoices();
    showIntroLine(0);
  }

  function showIntroLine(lineIdx) {
    const scene = getScene(state.sceneIndex);
    const line = scene.intro[lineIdx];
    if (!line) return;

    state.lineIndex = lineIdx;
    state.phase = 'intro';
    state.currentExpression = line.expression;
    if (els.dialogueBox) els.dialogueBox.classList.remove('is-waiting-choice');
    if (els.vnScreen) els.vnScreen.classList.add('can-advance');

    if (line.character) {
      applyCharacterMeta(line.character);
    }

    window.KimiType.CharacterSVG.setExpression(
      els.characterContainer,
      els.expressionBadge,
      line.expression,
      lineIdx > 0
    );

    startTypewriter(line.text);
  }

  function startTypewriter(text) {
    clearTypingTimer();
    state.fullText = text;
    state.charIndex = 0;
    state.isTyping = true;

    if (els.dialogueText) els.dialogueText.textContent = '';
    if (els.advanceIndicator) els.advanceIndicator.classList.remove('is-visible');
    if (els.dialogueHint) els.dialogueHint.textContent = t('hintTyping') || 'Tap to complete';

    function step() {
      if (!state.active) return;
      state.charIndex += 1;
      if (els.dialogueText) {
        els.dialogueText.textContent = state.fullText.slice(0, state.charIndex);
      }

      if (state.charIndex < state.fullText.length) {
        typingTimer = setTimeout(step, TYPE_SPEED_MS);
      } else {
        finishCurrentLine();
      }
    }

    typingTimer = setTimeout(step, TYPE_SPEED_MS);
  }

  function completeCurrentLineImmediately() {
    clearTypingTimer();
    state.charIndex = state.fullText.length;
    if (els.dialogueText) {
      els.dialogueText.textContent = state.fullText;
    }
    finishCurrentLine();
  }

  function finishCurrentLine() {
    clearTypingTimer();
    state.isTyping = false;

    const scene = getScene(state.sceneIndex);

    if (state.phase === 'intro' && state.lineIndex === scene.intro.length - 1) {
      presentChoices(scene.choices);
      return;
    }

    if (els.advanceIndicator) els.advanceIndicator.classList.add('is-visible');
    if (els.dialogueHint) {
      if (state.phase === 'reaction' && state.sceneIndex === window.KimiType.STORY.length - 1) {
        els.dialogueHint.textContent = t('hintReveal') || 'Tap to reveal your KimiType';
      } else {
        els.dialogueHint.textContent = t('hintContinue') || 'Tap to continue';
      }
    }
  }

  function presentChoices(choices) {
    state.phase = 'choosing';
    if (els.dialogueBox) els.dialogueBox.classList.add('is-waiting-choice');
    if (els.vnScreen) els.vnScreen.classList.remove('can-advance');
    if (els.advanceIndicator) els.advanceIndicator.classList.remove('is-visible');
    if (els.dialogueHint) els.dialogueHint.textContent = t('hintChoose') || 'Choose your answer';

    if (!els.choicesContainer) return;
    els.choicesContainer.innerHTML = '';

    choices.forEach(function (choice, idx) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      btn.style.animationDelay = (idx * 55) + 'ms';
      btn.setAttribute('data-choice-index', String(idx));
      btn.setAttribute('data-color-idx', String(idx % 4));

      const keyBadge = document.createElement('span');
      keyBadge.className = 'choice-key';
      keyBadge.textContent = String(idx + 1);

      const labelSpan = document.createElement('span');
      labelSpan.className = 'choice-label';
      labelSpan.textContent = choice.text;

      btn.appendChild(keyBadge);
      btn.appendChild(labelSpan);

      btn.addEventListener('click', function (ev) {
        selectChoice(idx, ev);
      });

      els.choicesContainer.appendChild(btn);
    });

    els.choicesContainer.classList.add('is-visible');
  }

  function hideChoices() {
    if (!els.choicesContainer) return;
    els.choicesContainer.classList.remove('is-visible');
    els.choicesContainer.innerHTML = '';
  }

  function selectChoice(choiceIndex, clickEvent) {
    if (!state.active || state.phase !== 'choosing') return;

    const scene = getScene(state.sceneIndex);
    const choice = scene.choices[choiceIndex];
    if (!choice) return;

    state.lastChoiceIndex = choiceIndex;
    state.currentExpression = choice.reaction.expression;
    state.phase = 'impact';

    if (document.activeElement && typeof document.activeElement.blur === 'function') {
      document.activeElement.blur();
    }

    // Apply weighted personality points immediately
    const weights = choice.weights || {};
    Object.keys(weights).forEach(function (axis) {
      if (Object.prototype.hasOwnProperty.call(state.scores, axis)) {
        state.scores[axis] += weights[axis];
      }
    });

    // Visual impact juice on chosen button + dismiss others
    let selectedBtn = null;
    if (els.choicesContainer && els.choicesContainer.children) {
      const btns = els.choicesContainer.children;
      for (let i = 0; i < btns.length; i += 1) {
        if (i === choiceIndex) {
          selectedBtn = btns[i];
          btns[i].classList.add('is-selected');
        } else {
          btns[i].classList.add('is-dismissed');
        }
      }
    }

    spawnChoiceImpact(selectedBtn, choiceIndex, clickEvent);

    // Brief juicy impact beat before revealing the character's reaction
    clearImpactTimer();
    impactTimer = setTimeout(function () {
      impactTimer = null;
      if (!state.active) return;

      hideChoices();
      state.phase = 'reaction';
      if (els.dialogueBox) els.dialogueBox.classList.remove('is-waiting-choice');
      if (els.vnScreen) els.vnScreen.classList.add('can-advance');

      const freshScene = getScene(state.sceneIndex);
      const freshChoice = freshScene && freshScene.choices[choiceIndex];
      const reaction = freshChoice ? freshChoice.reaction : choice.reaction;

      window.KimiType.CharacterSVG.setExpression(
        els.characterContainer,
        els.expressionBadge,
        reaction.expression,
        true
      );

      startTypewriter(reaction.text);
    }, IMPACT_DELAY_MS);
  }

  function handleDialogueAdvance() {
    if (!state.active) return;

    if (state.isTyping) {
      completeCurrentLineImmediately();
      return;
    }

    if (state.phase === 'choosing') {
      return;
    }

    const scene = getScene(state.sceneIndex);

    if (state.phase === 'intro') {
      if (state.lineIndex + 1 < scene.intro.length) {
        showIntroLine(state.lineIndex + 1);
      } else {
        presentChoices(scene.choices);
      }
      return;
    }

    if (state.phase === 'reaction') {
      if (state.sceneIndex + 1 < window.KimiType.STORY.length) {
        loadScene(state.sceneIndex + 1);
      } else {
        finishRoute();
      }
    }
  }

  function handleKeyDown(event) {
    if (!state.active) return;

    if (state.phase === 'choosing') {
      const num = parseInt(event.key, 10);
      const scene = window.KimiType.STORY[state.sceneIndex];
      if (!isNaN(num) && num >= 1 && num <= scene.choices.length) {
        event.preventDefault();
        selectChoice(num - 1);
      }
      return;
    }

    if (event.code === 'Space' || event.code === 'Enter') {
      if (document.activeElement && document.activeElement.tagName === 'BUTTON') {
        return;
      }
      event.preventDefault();
      handleDialogueAdvance();
    }
  }

  function finishRoute() {
    clearTypingTimer();
    state.active = false;
    state.phase = 'done';

    if (typeof callbacks.onComplete === 'function') {
      callbacks.onComplete(Object.assign({}, state.scores));
    }
  }

  function refreshLanguage() {
    if (!state.active) return;

    const story = window.KimiType.STORY;
    const scene = getScene(state.sceneIndex);
    if (!scene) return;

    // Refresh HUD, role & expression badge
    const currentNum = state.sceneIndex + 1;
    if (els.location) els.location.textContent = scene.location;
    if (els.progressText) {
      els.progressText.textContent = (t('sceneLabel') || 'Scene') + ' ' + currentNum + ' / ' + story.length;
    }

    const meta = window.KimiType.CharacterSVG.getCharacterMeta(state.currentCharacterId);
    if (els.speakerRole) {
      els.speakerRole.textContent = window.KimiType.I18N
        ? window.KimiType.I18N.getCharacterRole(meta.id, meta.role)
        : meta.role;
    }
    if (els.expressionBadge && window.KimiType.I18N) {
      els.expressionBadge.textContent = window.KimiType.I18N.getExpressionLabel(state.currentExpression);
    }

    // Refresh current dialogue text & choice buttons seamlessly in place
    if (state.phase === 'intro' || state.phase === 'choosing') {
      const line = scene.intro[state.lineIndex];
      if (line) {
        state.fullText = line.text;
        if (state.isTyping) {
          clearTypingTimer();
          state.charIndex = line.text.length;
          if (els.dialogueText) els.dialogueText.textContent = line.text;
          finishCurrentLine();
        } else if (els.dialogueText) {
          els.dialogueText.textContent = line.text;
        }
      }
      if (state.phase === 'choosing') {
        if (els.dialogueHint) els.dialogueHint.textContent = t('hintChoose') || 'Pick a choice';
        if (els.choicesContainer) {
          const btns = els.choicesContainer.children;
          for (let i = 0; i < btns.length; i += 1) {
            const labelEl = btns[i].children && btns[i].children[1];
            if (labelEl && scene.choices[i]) {
              labelEl.textContent = scene.choices[i].text;
            }
          }
        }
      }
    } else if (state.phase === 'reaction' && state.lastChoiceIndex !== null) {
      const choice = scene.choices[state.lastChoiceIndex];
      if (choice && choice.reaction) {
        state.fullText = choice.reaction.text;
        if (state.isTyping) {
          clearTypingTimer();
          state.charIndex = choice.reaction.text.length;
          if (els.dialogueText) els.dialogueText.textContent = choice.reaction.text;
          finishCurrentLine();
        } else {
          if (els.dialogueText) els.dialogueText.textContent = choice.reaction.text;
          if (els.dialogueHint) {
            els.dialogueHint.textContent =
              state.sceneIndex === story.length - 1
                ? (t('hintReveal') || 'Tap to reveal your KimiType')
                : (t('hintContinue') || 'Tap to continue');
          }
        }
      }
    }
  }

  function getScores() {
    return Object.assign({}, state.scores);
  }

  return {
    init: init,
    start: start,
    reset: reset,
    refreshLanguage: refreshLanguage,
    handleKeyDown: handleKeyDown,
    getScores: getScores
  };
})();
