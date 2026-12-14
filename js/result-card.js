/* ==========================================================================
   KimiType — Result Calculator, Jikan v4 API + Fallback Portrait & PNG Card Export
   ========================================================================== */

window.KimiType = window.KimiType || {};

window.KimiType.ResultCard = (function () {
  const CACHE_PREFIX = 'kimitype_jikan_v1_';
  const CACHE_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days
  const FETCH_TIMEOUT_MS = 4500;

  const AXIS_GRADIENTS = {
    strategy:  ['#60a5fa', '#5ce1e6'],
    chaos:     ['#ff6b9d', '#fb923c'],
    empathy:   ['#f472b6', '#ffd166'],
    composure: ['#34d399', '#5ce1e6'],
    mystery:   ['#a78bfa', '#c084fc']
  };

  let els = {};
  let currentResult = null;
  let currentPortraitUrl = null;
  let renderToken = 0;
  let toastTimer = null;

  /* ------------------------------------------------------------------------
     Score Normalization & Archetype Matching (Cosine Similarity)
     ------------------------------------------------------------------------ */

  function computeTheoreticalMaxByAxis() {
    const maxMap = {};
    window.KimiType.AXES.forEach(function (axis) {
      maxMap[axis.key] = 0;
    });

    window.KimiType.STORY.forEach(function (scene) {
      const sceneMax = {};
      window.KimiType.AXES.forEach(function (axis) {
        sceneMax[axis.key] = 0;
      });
      scene.choices.forEach(function (choice) {
        const w = choice.weights || {};
        Object.keys(w).forEach(function (k) {
          if (w[k] > (sceneMax[k] || 0)) {
            sceneMax[k] = w[k];
          }
        });
      });
      Object.keys(sceneMax).forEach(function (k) {
        maxMap[k] += sceneMax[k];
      });
    });

    return maxMap;
  }

  function calculateResult(rawScores) {
    const axes = window.KimiType.AXES;
    const archetypes = window.KimiType.ARCHETYPES;
    const maxMap = computeTheoreticalMaxByAxis();

    const normVector = {};
    const percentages = {};

    axes.forEach(function (axis) {
      const raw = Math.max(0, Number(rawScores[axis.key] || 0));
      const maxVal = maxMap[axis.key] || 20;
      const ratio = Math.min(1, raw / maxVal);
      normVector[axis.key] = ratio;
      percentages[axis.key] = raw === 0 ? 8 : Math.min(98, Math.max(12, Math.round(ratio * 100)));
    });

    let bestArchetype = archetypes[0];
    let bestScore = -1;

    archetypes.forEach(function (arch) {
      let dot = 0;
      let magPlayer = 0;
      let magArch = 0;

      axes.forEach(function (axis) {
        const p = normVector[axis.key];
        const a = arch.profile[axis.key] || 0;
        dot += p * a;
        magPlayer += p * p;
        magArch += a * a;
      });

      const denom = Math.sqrt(magPlayer) * Math.sqrt(magArch);
      const similarity = denom > 0 ? dot / denom : 0;

      if (similarity > bestScore) {
        bestScore = similarity;
        bestArchetype = arch;
      }
    });

    return {
      archetype: bestArchetype,
      rawScores: Object.assign({}, rawScores),
      percentages: percentages,
      similarity: bestScore
    };
  }

  /* ------------------------------------------------------------------------
     Built-In SVG/CSS Fallback Portrait (Offline / Rate-Limit Safe)
     ------------------------------------------------------------------------ */

  function getEmblemPath(emblem) {
    switch (emblem) {
      case 'chess':
        return '<path d="M120 76 L132 102 L156 96 L146 130 L158 186 L172 198 L68 198 L82 186 L94 130 L84 96 L108 102 Z" fill="currentColor" opacity="0.9"/><circle cx="120" cy="64" r="10" fill="currentColor"/>';
      case 'spark':
        return '<path d="M120 52 L136 106 L190 122 L136 138 L120 192 L104 138 L50 122 L104 106 Z" fill="currentColor" opacity="0.92"/><circle cx="166" cy="76" r="7" fill="currentColor" opacity="0.7"/><circle cx="76" cy="170" r="5" fill="currentColor" opacity="0.7"/>';
      case 'ribbon':
        return '<path d="M120 124 C92 92, 58 102, 66 132 C74 154, 102 146, 120 132 C138 146, 166 154, 174 132 C182 102, 148 92, 120 124 Z" fill="currentColor" opacity="0.9"/><path d="M114 132 L86 192 L104 184 L120 138 L136 184 L154 192 L126 132 Z" fill="currentColor" opacity="0.78"/>';
      case 'crescent':
        return '<path d="M142 66 C104 70, 76 102, 80 140 C84 176, 118 202, 156 196 C128 190, 110 166, 110 134 C110 102, 124 80, 142 66 Z" fill="currentColor" opacity="0.92"/><path d="M156 98 L161 112 L175 117 L161 122 L156 136 L151 122 L137 117 L151 112 Z" fill="currentColor"/>';
      case 'shield':
        return '<path d="M120 58 L174 80 L170 134 C166 168, 144 188, 120 202 C96 188, 74 168, 70 134 L66 80 Z" fill="currentColor" opacity="0.88"/><path d="M120 82 L120 176 M88 122 L152 122" stroke="#0b0d22" stroke-width="7" stroke-linecap="round"/>';
      case 'blade':
        return '<path d="M168 62 L176 70 L98 158 L112 170 L102 180 L88 168 L70 190 L60 180 L82 162 L70 148 L80 138 L92 150 Z" fill="currentColor" opacity="0.92"/><path d="M74 68 L172 176" stroke="currentColor" stroke-width="5" stroke-linecap="round" opacity="0.45"/>';
      case 'butterfly':
        return '<path d="M120 126 C92 78, 52 88, 62 126 C68 148, 94 146, 116 136 C90 148, 74 176, 94 188 C110 196, 118 172, 120 144 C122 172, 130 196, 146 188 C166 176, 150 148, 124 136 C146 146, 172 148, 178 126 C188 88, 148 78, 120 126 Z" fill="currentColor" opacity="0.9"/>';
      case 'mask':
      default:
        return '<path d="M62 108 C88 92, 152 92, 178 108 C176 146, 154 166, 120 160 C86 166, 64 146, 62 108 Z" fill="currentColor" opacity="0.92"/><ellipse cx="96" cy="126" rx="14" ry="8" fill="#0b0d22"/><ellipse cx="144" cy="126" rx="14" ry="8" fill="#0b0d22"/><path d="M104 178 Q120 190 136 178" stroke="currentColor" stroke-width="4" stroke-linecap="round" fill="none"/>';
    }
  }

  function t(key) {
    return window.KimiType.I18N ? window.KimiType.I18N.t(key) : '';
  }

  function locArch(arch) {
    return window.KimiType.I18N ? window.KimiType.I18N.getLocalizedArchetype(arch) : arch;
  }

  function axisLabel(key) {
    return window.KimiType.I18N ? window.KimiType.I18N.getAxisLabel(key) : key;
  }

  function buildFallbackPortraitHTML(archetype) {
    const c1 = archetype.colors[0];
    const c2 = archetype.colors[1];
    const emblemSvg = getEmblemPath(archetype.character.emblem);
    const initials = archetype.character.name
      .split(' ')
      .map(function (w) { return w[0]; })
      .join('')
      .slice(0, 2)
      .toUpperCase();
    const archiveStamp = t('astralArchive') || 'ASTRAL ARCHIVE';
    const crestTag = t('astralCrest') || 'Astral Crest';

    return `
      <div class="portrait-fallback">
        <svg viewBox="0 0 240 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${archetype.title}">
          <defs>
            <linearGradient id="fbBg-${archetype.id}" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#141335" />
              <stop offset="50%" stop-color="${c1}" stop-opacity="0.34" />
              <stop offset="100%" stop-color="#090a1c" />
            </linearGradient>
            <radialGradient id="fbGlow-${archetype.id}" cx="50%" cy="42%" r="48%">
              <stop offset="0%" stop-color="${c2}" stop-opacity="0.45" />
              <stop offset="100%" stop-color="${c1}" stop-opacity="0" />
            </radialGradient>
          </defs>
          <rect width="240" height="320" fill="url(#fbBg-${archetype.id})" />
          <circle cx="120" cy="134" r="96" fill="url(#fbGlow-${archetype.id})" />
          <rect x="12" y="12" width="216" height="296" rx="14" fill="none" stroke="${c1}" stroke-opacity="0.45" stroke-width="1.5" />
          <circle cx="120" cy="132" r="76" fill="none" stroke="${c2}" stroke-opacity="0.32" stroke-width="1.2" stroke-dasharray="4 5" />
          <circle cx="120" cy="132" r="64" fill="rgba(9, 10, 26, 0.45)" stroke="${c1}" stroke-opacity="0.5" stroke-width="1.2" />
          <g style="color: ${c2}">
            ${emblemSvg}
          </g>
          <text x="120" y="254" text-anchor="middle" fill="#f4f3ff" font-family="Cinzel, Georgia, serif" font-size="22" font-weight="700" letter-spacing="4">${initials}</text>
          <text x="120" y="278" text-anchor="middle" fill="${c2}" font-family="JetBrains Mono, monospace" font-size="10" letter-spacing="2">${archetype.code} // ${archiveStamp}</text>
        </svg>
        <span class="portrait-source-tag">${crestTag}</span>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     Jikan v4 API Integration with localStorage Caching
     ------------------------------------------------------------------------ */

  function readCachedPortrait(archetypeId) {
    try {
      const raw = window.localStorage.getItem(CACHE_PREFIX + archetypeId);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.imageUrl) return null;
      if (Date.now() - (parsed.cachedAt || 0) > CACHE_TTL_MS) return null;
      return parsed;
    } catch (_err) {
      return null;
    }
  }

  function writeCachedPortrait(archetypeId, payload) {
    try {
      window.localStorage.setItem(
        CACHE_PREFIX + archetypeId,
        JSON.stringify({
          imageUrl: payload.imageUrl,
          cachedAt: Date.now()
        })
      );
    } catch (_err) {
      // Ignore quota / private browsing errors gracefully
    }
  }

  function mountPortraitImageIfValid(imageUrl, altText, token) {
    return new Promise(function (resolve) {
      const img = new Image();
      img.referrerPolicy = 'no-referrer';
      img.alt = altText;

      img.onload = function () {
        if (token !== renderToken || !els.portraitFrame) {
          resolve(false);
          return;
        }
        currentPortraitUrl = imageUrl;
        els.portraitFrame.innerHTML = '';
        els.portraitFrame.appendChild(img);

        const tag = document.createElement('span');
        tag.className = 'portrait-source-tag';
        tag.textContent = 'Jikan v4';
        els.portraitFrame.appendChild(tag);
        resolve(true);
      };

      img.onerror = function () {
        resolve(false);
      };

      img.src = imageUrl;
    });
  }

  function fetchAndDisplayPortrait(archetype, token) {
    currentPortraitUrl = null;
    if (els.portraitFrame) {
      els.portraitFrame.innerHTML = buildFallbackPortraitHTML(archetype);
    }

    const altText = archetype.character.name + ' (' + archetype.character.series + ')';
    const cached = readCachedPortrait(archetype.id);
    if (cached && cached.imageUrl) {
      mountPortraitImageIfValid(cached.imageUrl, altText, token);
      return;
    }

    if (typeof window.fetch !== 'function') return;

    const controller = typeof window.AbortController === 'function' ? new AbortController() : null;
    const timeoutId = controller
      ? setTimeout(function () { controller.abort(); }, FETCH_TIMEOUT_MS)
      : null;

    const query = encodeURIComponent(archetype.character.jikanQuery);
    const url = 'https://api.jikan.moe/v4/characters?q=' + query + '&order_by=favorites&sort=desc&limit=1';

    fetch(url, controller ? { signal: controller.signal } : {})
      .then(function (response) {
        if (!response.ok) throw new Error('Jikan HTTP ' + response.status);
        return response.json();
      })
      .then(function (json) {
        if (token !== renderToken) return;
        const first = json && Array.isArray(json.data) ? json.data[0] : null;
        const imageUrl =
          first &&
          first.images &&
          ((first.images.webp && first.images.webp.image_url) ||
            (first.images.jpg && first.images.jpg.image_url));

        if (!imageUrl) return;

        writeCachedPortrait(archetype.id, { imageUrl: imageUrl });
        return mountPortraitImageIfValid(imageUrl, altText, token);
      })
      .catch(function () {
        // Offline or rate-limited — clean built-in SVG portrait remains active
      })
      .finally(function () {
        if (timeoutId !== null) clearTimeout(timeoutId);
      });
  }

  /* ------------------------------------------------------------------------
     Render KimiType Profile Card DOM
     ------------------------------------------------------------------------ */

  function populateCardText(result) {
    const arch = locArch(result.archetype);

    if (els.card) {
      els.card.style.setProperty('--card-accent', arch.colors[0]);
      els.card.style.setProperty('--card-accent-2', arch.colors[1]);
    }

    if (els.verdictQuote) els.verdictQuote.textContent = arch.verdictQuote;
    if (els.code) els.code.textContent = arch.code;
    if (els.badge) els.badge.textContent = arch.badge;
    if (els.title) els.title.textContent = arch.title;
    if (els.tagline) els.tagline.textContent = arch.tagline;
    if (els.description) els.description.textContent = arch.description;

    if (els.characterName) els.characterName.textContent = arch.character.name;
    if (els.characterSeries) els.characterSeries.textContent = arch.character.series;

    if (els.duoName) els.duoName.textContent = arch.duo.title;
    if (els.duoNote) els.duoNote.textContent = arch.duo.note;
    if (els.nemesisName) els.nemesisName.textContent = arch.nemesis.title;
    if (els.nemesisNote) els.nemesisNote.textContent = arch.nemesis.note;
  }

  function spawnResultCelebration(c1, c2) {
    if (!els.fxLayer) return;
    const palette = [c1, c2, '#ffd166', '#ffffff'];
    const cx = window.innerWidth ? window.innerWidth / 2 : 500;
    const cy = window.innerHeight ? window.innerHeight * 0.32 : 240;

    for (let i = 0; i < 32; i += 1) {
      const piece = document.createElement('span');
      piece.className = 'celebration-piece';
      const angle = (Math.PI * 2 * i) / 32 + (Math.random() - 0.5) * 0.3;
      const dist = 110 + Math.random() * 260;
      const dx = (Math.cos(angle) * dist).toFixed(1);
      const dy = (Math.sin(angle) * dist - 75).toFixed(1);
      const w = (5 + Math.random() * 6).toFixed(1);
      const h = (5 + Math.random() * 6).toFixed(1);
      const dur = (1.1 + Math.random() * 0.85).toFixed(2);
      const delay = (Math.random() * 0.18).toFixed(2);
      const rot = Math.round((Math.random() - 0.5) * 900);

      piece.style.left = cx + 'px';
      piece.style.top = cy + 'px';
      piece.style.width = w + 'px';
      piece.style.height = h + 'px';
      piece.style.setProperty('--cx', dx + 'px');
      piece.style.setProperty('--cy', dy + 'px');
      piece.style.setProperty('--dur', dur + 's');
      piece.style.setProperty('--delay', delay + 's');
      piece.style.setProperty('--rot', rot + 'deg');
      piece.style.setProperty('--piece-color', palette[i % palette.length]);

      els.fxLayer.appendChild(piece);
      setTimeout(function () {
        if (piece.parentNode) piece.parentNode.removeChild(piece);
      }, 2200);
    }
  }

  function render(rawScores) {
    renderToken += 1;
    const token = renderToken;

    const result = calculateResult(rawScores);
    currentResult = result;
    const localized = locArch(result.archetype);

    // Tint the backdrop aura to match the player's archetype
    if (els.backdrop) {
      els.backdrop.style.setProperty('--reveal-accent', localized.colors[0]);
      els.backdrop.style.setProperty('--reveal-accent-2', localized.colors[1]);
    }

    // Trigger dramatic reveal pop + prismatic holographic sweep
    if (els.card) {
      els.card.classList.remove('is-revealing');
      void els.card.offsetWidth;
      els.card.classList.add('is-revealing');
    }

    populateCardText(result);
    renderStatBars(result.percentages, true);
    fetchAndDisplayPortrait(localized, token);
    spawnResultCelebration(localized.colors[0], localized.colors[1]);

    return result;
  }

  function refreshLanguage() {
    if (!currentResult) return;
    populateCardText(currentResult);
    renderStatBars(currentResult.percentages, false);
    if (!currentPortraitUrl && els.portraitFrame) {
      els.portraitFrame.innerHTML = buildFallbackPortraitHTML(locArch(currentResult.archetype));
    }
  }

  function renderStatBars(percentages, animate) {
    if (!els.statsList) return;
    els.statsList.innerHTML = '';

    const fillsToAnimate = [];

    window.KimiType.AXES.forEach(function (axis) {
      const pct = percentages[axis.key] || 0;

      const row = document.createElement('div');
      row.className = 'stat-row';

      const label = document.createElement('span');
      label.className = 'stat-name';
      label.textContent = axisLabel(axis.key);

      const track = document.createElement('div');
      track.className = 'stat-track';

      const fill = document.createElement('div');
      fill.className = 'stat-fill';
      fill.setAttribute('data-axis', axis.key);
      fill.style.width = animate ? '0%' : pct + '%';
      track.appendChild(fill);

      const val = document.createElement('span');
      val.className = 'stat-value';
      val.textContent = pct + '%';

      row.appendChild(label);
      row.appendChild(track);
      row.appendChild(val);
      els.statsList.appendChild(row);

      if (animate) {
        fillsToAnimate.push({ el: fill, target: pct });
      }
    });

    if (animate) {
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          fillsToAnimate.forEach(function (item) {
            item.el.style.width = item.target + '%';
          });
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     High-DPI HTML5 Canvas PNG Profile Card Generator & Download
     ------------------------------------------------------------------------ */

  function drawRoundRect(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function drawWrappedText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
    const words = String(text || '').split(/\s+/);
    let line = '';
    let curY = y;
    let linesDrawn = 0;

    for (let i = 0; i < words.length; i += 1) {
      const testLine = line ? line + ' ' + words[i] : words[i];
      if (ctx.measureText(testLine).width > maxWidth && line) {
        linesDrawn += 1;
        if (maxLines && linesDrawn >= maxLines) {
          ctx.fillText(line + '…', x, curY);
          return curY + lineHeight;
        }
        ctx.fillText(line, x, curY);
        line = words[i];
        curY += lineHeight;
      } else {
        line = testLine;
      }
    }

    if (line) {
      ctx.fillText(line, x, curY);
      curY += lineHeight;
    }
    return curY;
  }

  function loadCORSImage(url) {
    return new Promise(function (resolve) {
      if (!url) {
        resolve(null);
        return;
      }
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.referrerPolicy = 'no-referrer';
      const timer = setTimeout(function () { resolve(null); }, 2500);

      img.onload = function () {
        clearTimeout(timer);
        // Verify canvas won't be tainted by CORS
        try {
          const probe = document.createElement('canvas');
          probe.width = 4;
          probe.height = 4;
          const pctx = probe.getContext('2d');
          pctx.drawImage(img, 0, 0, 4, 4);
          probe.toDataURL('image/png');
          resolve(img);
        } catch (_err) {
          resolve(null);
        }
      };

      img.onerror = function () {
        clearTimeout(timer);
        resolve(null);
      };

      img.src = url;
    });
  }

  function drawCanvasAstralPortrait(ctx, arch, x, y, w, h) {
    const c1 = arch.colors[0];
    const c2 = arch.colors[1];

    // Background gradient
    const bg = ctx.createLinearGradient(x, y, x + w, y + h);
    bg.addColorStop(0, '#17153d');
    bg.addColorStop(0.5, '#1d1c4d');
    bg.addColorStop(1, '#090a1d');
    ctx.fillStyle = bg;
    ctx.fillRect(x, y, w, h);

    // Glowing radial halo
    const cx = x + w / 2;
    const cy = y + h * 0.43;
    const glow = ctx.createRadialGradient(cx, cy, 10, cx, cy, w * 0.56);
    glow.addColorStop(0, c2);
    glow.addColorStop(0.55, c1);
    glow.addColorStop(1, 'rgba(9, 10, 29, 0)');
    ctx.save();
    ctx.globalAlpha = 0.34;
    ctx.fillStyle = glow;
    ctx.fillRect(x, y, w, h);
    ctx.restore();

    // Inner Tarot Border
    ctx.strokeStyle = c1;
    ctx.globalAlpha = 0.5;
    ctx.lineWidth = 2;
    drawRoundRect(ctx, x + 16, y + 16, w - 32, h - 32, 16);
    ctx.stroke();

    // Dashed Astral Orbit Ring
    ctx.save();
    ctx.setLineDash([6, 7]);
    ctx.strokeStyle = c2;
    ctx.globalAlpha = 0.45;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, 92, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Inner Crest Circle
    ctx.globalAlpha = 1;
    ctx.fillStyle = 'rgba(9, 10, 28, 0.55)';
    ctx.strokeStyle = c1;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(cx, cy, 74, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Central 4-Point Astral Star Emblem
    ctx.fillStyle = c2;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 48);
    ctx.lineTo(cx + 13, cy - 13);
    ctx.lineTo(cx + 48, cy);
    ctx.lineTo(cx + 13, cy + 13);
    ctx.lineTo(cx, cy + 48);
    ctx.lineTo(cx - 13, cy + 13);
    ctx.lineTo(cx - 48, cy);
    ctx.lineTo(cx - 13, cy - 13);
    ctx.closePath();
    ctx.fill();

    // Center diamond highlight
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(cx, cy, 7, 0, Math.PI * 2);
    ctx.fill();

    // Character Monogram & Code Stamp
    const initials = arch.character.name
      .split(' ')
      .map(function (word) { return word[0]; })
      .join('')
      .slice(0, 2)
      .toUpperCase();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#f4f3ff';
    ctx.font = '700 32px Cinzel, Georgia, serif';
    ctx.fillText(initials, cx, y + h - 82);

    ctx.fillStyle = c2;
    ctx.font = '600 13px "JetBrains Mono", monospace';
    ctx.fillText(arch.code + ' // ' + (t('astralArchive') || 'ASTRAL ARCHIVE'), cx, y + h - 46);
    ctx.textAlign = 'left';
  }

  function generateCardCanvas(result, portraitImg) {
    const W = 1200;
    const H = 760;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    const arch = locArch(result.archetype);
    const c1 = arch.colors[0];
    const c2 = arch.colors[1];

    // 1. Deep Twilight Canvas Background
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, '#08091a');
    bgGrad.addColorStop(0.5, '#131130');
    bgGrad.addColorStop(1, '#090a1d');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Subtle Accent Glows
    ctx.save();
    ctx.globalAlpha = 0.24;
    const g1 = ctx.createRadialGradient(160, 80, 20, 160, 80, 440);
    g1.addColorStop(0, c1);
    g1.addColorStop(1, 'transparent');
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, W, H);

    const g2 = ctx.createRadialGradient(W - 140, H - 80, 20, W - 140, H - 80, 460);
    g2.addColorStop(0, c2);
    g2.addColorStop(1, 'transparent');
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();

    // Decorative Star Dots
    const stars = [
      [84, 52, 2], [290, 44, 1.5], [640, 38, 2], [960, 56, 1.8],
      [1130, 140, 2], [1148, 520, 1.5], [58, 660, 2], [540, 725, 1.8]
    ];
    ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
    stars.forEach(function (st) {
      ctx.beginPath();
      ctx.arc(st[0], st[1], st[2], 0, Math.PI * 2);
      ctx.fill();
    });

    // 2. Main Glassmorphic Card Frame
    drawRoundRect(ctx, 28, 28, W - 56, H - 56, 28);
    ctx.fillStyle = 'rgba(13, 15, 36, 0.88)';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.stroke();

    // Top Header Bar
    ctx.fillStyle = '#c4c1e0';
    ctx.font = '700 16px Cinzel, Georgia, serif';
    ctx.fillText(t('cardBrandUpper') || 'KIMITYPE PROFILE CARD', 66, 78);

    // Code Pill
    drawRoundRect(ctx, W - 156, 54, 90, 32, 8);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.fillStyle = c2;
    ctx.font = '600 14px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(arch.code, W - 111, 75);
    ctx.textAlign = 'left';

    // Divider Line
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(66, 102);
    ctx.lineTo(W - 66, 102);
    ctx.stroke();

    // 3. Left Portrait Box
    const px = 66;
    const py = 128;
    const pw = 310;
    const ph = 414;

    ctx.save();
    drawRoundRect(ctx, px, py, pw, ph, 20);
    ctx.clip();

    if (portraitImg && portraitImg.naturalWidth > 0) {
      // Object-fit cover (top aligned)
      const imgRatio = portraitImg.naturalWidth / portraitImg.naturalHeight;
      const boxRatio = pw / ph;
      let drawW = pw;
      let drawH = ph;
      let drawX = px;
      let drawY = py;
      if (imgRatio > boxRatio) {
        drawH = ph;
        drawW = ph * imgRatio;
        drawX = px - (drawW - pw) / 2;
      } else {
        drawW = pw;
        drawH = pw / imgRatio;
      }
      ctx.drawImage(portraitImg, drawX, drawY, drawW, drawH);
    } else {
      drawCanvasAstralPortrait(ctx, arch, px, py, pw, ph);
    }
    ctx.restore();

    // Portrait Border
    drawRoundRect(ctx, px, py, pw, ph, 20);
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = c1;
    ctx.stroke();

    // Character Resonance Caption Box Below Portrait
    const mx = 66;
    const my = 560;
    const mw = 310;
    const mh = 114;
    drawRoundRect(ctx, mx, my, mw, mh, 14);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = '#8b86b0';
    ctx.font = '600 12px "JetBrains Mono", monospace';
    ctx.fillText(t('iconicResonanceUpper') || 'ICONIC RESONANCE', mx + 18, my + 28);

    ctx.fillStyle = '#ffffff';
    ctx.font = '700 20px Outfit, sans-serif';
    ctx.fillText(arch.character.name, mx + 18, my + 60);

    ctx.fillStyle = '#c4c1e0';
    ctx.font = '400 15px Outfit, sans-serif';
    drawWrappedText(ctx, arch.character.series, mx + 18, my + 86, mw - 36, 20, 1);

    // 4. Right Column: Archetype Details, Stat Bars & Affinities
    const rx = 416;
    const rw = W - rx - 66;

    // Archetype Badge Pill
    ctx.font = '700 13px "JetBrains Mono", monospace';
    const badgeText = arch.badge.toUpperCase();
    const badgeW = ctx.measureText(badgeText).width + 32;
    drawRoundRect(ctx, rx, 128, badgeW, 30, 15);
    const badgeGrad = ctx.createLinearGradient(rx, 128, rx + badgeW, 158);
    badgeGrad.addColorStop(0, c1);
    badgeGrad.addColorStop(1, c2);
    ctx.fillStyle = badgeGrad;
    ctx.fill();
    ctx.fillStyle = '#09081a';
    ctx.fillText(badgeText, rx + 16, 148);

    // Archetype Title (Hero Spotlight on PNG too!)
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 46px Cinzel, Georgia, serif';
    ctx.fillText(arch.title, rx, 210);

    // Tagline
    ctx.fillStyle = c2;
    ctx.font = '600 19px Outfit, sans-serif';
    ctx.fillText(arch.tagline, rx, 242);

    // Concise 1-sentence Description
    ctx.fillStyle = '#c4c1e0';
    ctx.font = '400 16px Outfit, sans-serif';
    const afterDescY = drawWrappedText(ctx, arch.description, rx, 278, rw, 25, 3);

    // Stat Bars Section
    const statsStartY = Math.max(384, afterDescY + 14);
    ctx.fillStyle = '#8b86b0';
    ctx.font = '600 13px "JetBrains Mono", monospace';
    ctx.fillText(t('statsTitleUpper') || 'SOUL RESONANCE BREAKDOWN', rx, statsStartY);

    window.KimiType.AXES.forEach(function (axis, idx) {
      const rowY = statsStartY + 26 + idx * 32;
      const pct = result.percentages[axis.key] || 0;

      ctx.fillStyle = '#f4f3ff';
      ctx.font = '600 15px Outfit, sans-serif';
      ctx.fillText(axisLabel(axis.key), rx, rowY + 11);

      const trackX = rx + 112;
      const trackW = rw - 172;
      const trackH = 12;

      drawRoundRect(ctx, trackX, rowY, trackW, trackH, 6);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.09)';
      ctx.fill();

      const fillW = Math.max(12, Math.round((pct / 100) * trackW));
      const barColors = AXIS_GRADIENTS[axis.key] || [c1, c2];
      const barGrad = ctx.createLinearGradient(trackX, rowY, trackX + fillW, rowY);
      barGrad.addColorStop(0, barColors[0]);
      barGrad.addColorStop(1, barColors[1]);
      drawRoundRect(ctx, trackX, rowY, fillW, trackH, 6);
      ctx.fillStyle = barGrad;
      ctx.fill();

      ctx.fillStyle = '#c4c1e0';
      ctx.font = '600 14px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(pct + '%', rx + rw, rowY + 11);
      ctx.textAlign = 'left';
    });

    // Bottom Affinity Boxes (Best Duo Match & Natural Nemesis)
    const affY = 584;
    const affGap = 16;
    const affW = (rw - affGap) / 2;
    const affH = 90;

    // Duo Box
    drawRoundRect(ctx, rx, affY, affW, affH, 14);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.045)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(94, 234, 212, 0.35)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.fillStyle = '#5eead4';
    ctx.font = '600 12px "JetBrains Mono", monospace';
    ctx.fillText(t('duoLabelUpper') || '✦ BEST DUO MATCH', rx + 16, affY + 24);
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 17px Outfit, sans-serif';
    ctx.fillText(arch.duo.title, rx + 16, affY + 49);
    ctx.fillStyle = '#b7b3d6';
    ctx.font = '400 12.5px Outfit, sans-serif';
    drawWrappedText(ctx, arch.duo.note, rx + 16, affY + 70, affW - 32, 16, 1);

    // Nemesis Box
    const nx = rx + affW + affGap;
    drawRoundRect(ctx, nx, affY, affW, affH, 14);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.045)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 107, 157, 0.35)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.fillStyle = '#ff6b9d';
    ctx.font = '600 12px "JetBrains Mono", monospace';
    ctx.fillText(t('nemesisLabelUpper') || '⚡ NATURAL NEMESIS', nx + 16, affY + 24);
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 17px Outfit, sans-serif';
    ctx.fillText(arch.nemesis.title, nx + 16, affY + 49);
    ctx.fillStyle = '#b7b3d6';
    ctx.font = '400 12.5px Outfit, sans-serif';
    drawWrappedText(ctx, arch.nemesis.note, nx + 16, affY + 70, affW - 32, 16, 1);

    // Subtle Footer Stamp
    ctx.fillStyle = 'rgba(196, 193, 224, 0.45)';
    ctx.font = '500 12px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText(t('cardFooter') || 'KimiType • Visual Novel Personality Quiz', W - 66, H - 46);
    ctx.textAlign = 'left';

    return canvas;
  }

  function triggerDownload(canvas, filename) {
    return new Promise(function (resolve) {
      function downloadDataUrl(url) {
        const link = document.createElement('a');
        link.download = filename;
        link.href = url;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        resolve(true);
      }

      if (typeof canvas.toBlob === 'function' && window.URL && typeof window.URL.createObjectURL === 'function') {
        canvas.toBlob(function (blob) {
          if (!blob) {
            downloadDataUrl(canvas.toDataURL('image/png'));
            return;
          }
          const objectUrl = window.URL.createObjectURL(blob);
          downloadDataUrl(objectUrl);
          setTimeout(function () {
            window.URL.revokeObjectURL(objectUrl);
          }, 1500);
        }, 'image/png');
      } else {
        downloadDataUrl(canvas.toDataURL('image/png'));
      }
    });
  }

  function downloadProfileCardImage() {
    if (!currentResult) return Promise.resolve(false);
    const resultSnapshot = currentResult;
    const langSuffix = window.KimiType.I18N && window.KimiType.I18N.getLang() === 'fr' ? '-fr' : '';
    const filename = 'kimitype-' + resultSnapshot.archetype.id + langSuffix + '.png';

    showToast(t('toastGenerating') || 'Generating your Profile Card PNG...');

    return loadCORSImage(currentPortraitUrl)
      .then(function (safeImg) {
        const canvas = generateCardCanvas(resultSnapshot, safeImg);
        return triggerDownload(canvas, filename);
      })
      .then(function () {
        showToast(t('toastSaved') || 'Profile Card saved as PNG!');
        return true;
      })
      .catch(function () {
        showToast(t('toastError') || 'Could not export card image—please try again.');
        return false;
      });
  }

  function showToast(message) {
    if (!els.toast) return;
    if (toastTimer !== null) clearTimeout(toastTimer);
    els.toast.textContent = message;
    els.toast.classList.add('is-visible');
    toastTimer = setTimeout(function () {
      els.toast.classList.remove('is-visible');
      toastTimer = null;
    }, 2800);
  }

  /* ------------------------------------------------------------------------
     Subtle 3D Hover Tilt Effect
     ------------------------------------------------------------------------ */

  function bindTiltEffect() {
    if (!els.cardWrapper || !els.card) return;
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const MAX_TILT = 6.5;

    els.cardWrapper.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      const rect = els.card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;

      const rotateY = (x - 0.5) * (MAX_TILT * 2);
      const rotateX = (0.5 - y) * (MAX_TILT * 2);

      els.card.classList.add('is-tilting');
      els.card.style.setProperty('--glare-x', (x * 100).toFixed(1) + '%');
      els.card.style.setProperty('--glare-y', (y * 100).toFixed(1) + '%');
      els.card.style.transform =
        'rotateX(' + rotateX.toFixed(2) + 'deg) rotateY(' + rotateY.toFixed(2) + 'deg)';
    });

    els.cardWrapper.addEventListener('pointerleave', function () {
      els.card.classList.remove('is-tilting');
      els.card.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
  }

  function reset() {
    renderToken += 1;
    currentResult = null;
    currentPortraitUrl = null;
    if (els.card) {
      els.card.classList.remove('is-tilting');
      els.card.style.transform = 'rotateX(0deg) rotateY(0deg)';
    }
    if (els.statsList) els.statsList.innerHTML = '';
    if (els.portraitFrame) els.portraitFrame.innerHTML = '';
  }

  function init(domElements) {
    els = domElements;
    bindTiltEffect();
  }

  return {
    init: init,
    render: render,
    refreshLanguage: refreshLanguage,
    reset: reset,
    calculateResult: calculateResult,
    generateCardCanvas: generateCardCanvas,
    downloadProfileCardImage: downloadProfileCardImage,
    showToast: showToast,
    getCurrentResult: function () { return currentResult; }
  };
})();
