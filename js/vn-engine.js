/* ==========================================================================
   KimiType — Visual Novel Engine (15-Scene Multi-Character Edition)
   Handles scene progression, character swaps, typewriter effect, choices & weights
   ========================================================================== */

window.KimiType = window.KimiType || {};

window.KimiType.VNEngine = (function () {
  const TYPE_SPEED_MS = 18;

  let els = {};
  let callbacks = {};
  let state = createInitialState();
  let typingTimer = null;

  function createInitialState() {
    return {
      active: false,
      sceneIndex: 0,
      lineIndex: 0,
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

  function init(domElements, hooks) {
    els = domElements;
    callbacks = hooks || {};

    window.KimiType.CharacterSVG.mount(els.characterContainer, 'sora');

    if (els.dialogueBox) {
      els.dialogueBox.addEventListener('click', handleDialogueAdvance);
    }
  }

  function clearTypingTimer() {
    if (typingTimer !== null) {
      clearTimeout(typingTimer);
      typingTimer = null;
    }
  }

  function applyCharacterMeta(charId) {
    const meta = window.KimiType.CharacterSVG.getCharacterMeta(charId);
    window.KimiType.CharacterSVG.mount(els.characterContainer, meta.id);

    if (els.speakerName) els.speakerName.textContent = meta.name;
    if (els.speakerRole) els.speakerRole.textContent = meta.role;
    if (els.nameplate) {
      els.nameplate.style.setProperty('--speaker-accent', meta.accent);
      els.nameplate.style.setProperty('--speaker-accent-bg', meta.accentBg);
    }
  }

  function reset() {
    clearTypingTimer();
    state = createInitialState();
    hideChoices();
    window.KimiType.CharacterSVG.resetMount();
    if (els.dialogueText) els.dialogueText.textContent = '';
    if (els.advanceIndicator) els.advanceIndicator.classList.remove('is-visible');
    if (els.dialogueBox) els.dialogueBox.classList.remove('is-waiting-choice');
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

    const scene = story[index];
    state.sceneIndex = index;
    state.lineIndex = 0;
    state.phase = 'intro';

    // Update HUD & Atmospheric Mood
    const total = story.length;
    const currentNum = index + 1;
    if (els.location) els.location.textContent = scene.location;
    if (els.progressText) els.progressText.textContent = 'Scene ' + currentNum + ' / ' + total;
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
    const scene = window.KimiType.STORY[state.sceneIndex];
    const line = scene.intro[lineIdx];
    if (!line) return;

    state.lineIndex = lineIdx;
    state.phase = 'intro';
    if (els.dialogueBox) els.dialogueBox.classList.remove('is-waiting-choice');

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
    if (els.dialogueHint) els.dialogueHint.textContent = 'Tap to complete';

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

    const scene = window.KimiType.STORY[state.sceneIndex];

    if (state.phase === 'intro' && state.lineIndex === scene.intro.length - 1) {
      presentChoices(scene.choices);
      return;
    }

    if (els.advanceIndicator) els.advanceIndicator.classList.add('is-visible');
    if (els.dialogueHint) {
      if (state.phase === 'reaction' && state.sceneIndex === window.KimiType.STORY.length - 1) {
        els.dialogueHint.textContent = 'Tap to reveal your KimiType';
      } else {
        els.dialogueHint.textContent = 'Tap to continue';
      }
    }
  }

  function presentChoices(choices) {
    state.phase = 'choosing';
    if (els.dialogueBox) els.dialogueBox.classList.add('is-waiting-choice');
    if (els.advanceIndicator) els.advanceIndicator.classList.remove('is-visible');
    if (els.dialogueHint) els.dialogueHint.textContent = 'Pick a choice';

    if (!els.choicesContainer) return;
    els.choicesContainer.innerHTML = '';

    choices.forEach(function (choice, idx) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      btn.style.animationDelay = (idx * 50) + 'ms';
      btn.setAttribute('data-choice-index', String(idx));

      const keyBadge = document.createElement('span');
      keyBadge.className = 'choice-key';
      keyBadge.textContent = String(idx + 1);

      const labelSpan = document.createElement('span');
      labelSpan.textContent = choice.text;

      btn.appendChild(keyBadge);
      btn.appendChild(labelSpan);

      btn.addEventListener('click', function () {
        selectChoice(idx);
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

  function selectChoice(choiceIndex) {
    if (!state.active || state.phase !== 'choosing') return;

    const scene = window.KimiType.STORY[state.sceneIndex];
    const choice = scene.choices[choiceIndex];
    if (!choice) return;

    if (document.activeElement && typeof document.activeElement.blur === 'function') {
      document.activeElement.blur();
    }

    const weights = choice.weights || {};
    Object.keys(weights).forEach(function (axis) {
      if (Object.prototype.hasOwnProperty.call(state.scores, axis)) {
        state.scores[axis] += weights[axis];
      }
    });

    hideChoices();
    state.phase = 'reaction';
    if (els.dialogueBox) els.dialogueBox.classList.remove('is-waiting-choice');

    window.KimiType.CharacterSVG.setExpression(
      els.characterContainer,
      els.expressionBadge,
      choice.reaction.expression,
      true
    );

    startTypewriter(choice.reaction.text);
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

    const scene = window.KimiType.STORY[state.sceneIndex];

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

  function getScores() {
    return Object.assign({}, state.scores);
  }

  return {
    init: init,
    start: start,
    reset: reset,
    handleKeyDown: handleKeyDown,
    getScores: getScores
  };
})();
