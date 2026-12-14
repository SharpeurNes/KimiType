/* ==========================================================================
   KimiType — Multi-Character Layered Anime SVG Cast
   5 Distinct Archetype Characters x 5 Dynamic Expressions
   Characters: sora (Guide), milo (Smug Blond Brat), akane (Tsundere),
               yuki (Kuudere Mage), hana (Warm Onee-san)
   ========================================================================== */

window.KimiType = window.KimiType || {};

window.KimiType.CharacterSVG = (function () {
  const EXPRESSION_LABELS = {
    neutral: 'Composed',
    happy: 'Delighted',
    surprised: 'Startled',
    teasing: 'Smug',
    serious: 'Focused'
  };

  const CHARACTERS = {
    sora: {
      id: 'sora',
      name: 'Sora',
      role: 'Astralveil Archivist',
      accent: '#ff6b9d',
      accentBg: 'rgba(255, 107, 157, 0.2)',
      aura: ['#a78bfa', '#5ce1e6'],
      skin: ['#ffede6', '#fbdccf', '#efc3b5'],
      hair: ['#3b3186', '#241e5c', '#141038'],
      hairHighlight: ['#a78bfa', '#5ce1e6'],
      brow: '#29215c',
      eye: ['#281b6e', '#6f4cff', '#5ce1e6'],
      blushOpacity: 0.24
    },
    milo: {
      id: 'milo',
      name: 'Milo',
      role: 'Smug Honor Rival',
      accent: '#fbbf24',
      accentBg: 'rgba(251, 191, 36, 0.2)',
      aura: ['#fbbf24', '#f97316'],
      skin: ['#ffece2', '#f9d9c8', '#eabba7'],
      hair: ['#fde047', '#eab308', '#a16207'],
      hairHighlight: ['#fef9c3', '#fde047'],
      brow: '#92600a',
      eye: ['#7c2d12', '#ea580c', '#fde047'],
      blushOpacity: 0.16
    },
    akane: {
      id: 'akane',
      name: 'Akane',
      role: 'Tsundere Prefect',
      accent: '#fb7185',
      accentBg: 'rgba(251, 113, 133, 0.22)',
      aura: ['#fb7185', '#f43f5e'],
      skin: ['#fff0ea', '#fde0d6', '#f2c7bb'],
      hair: ['#f43f5e', '#be123c', '#6e0b27'],
      hairHighlight: ['#fda4af', '#fb7185'],
      brow: '#7f1d32',
      eye: ['#6e0d25', '#e11d48', '#fda4af'],
      blushOpacity: 0.34
    },
    yuki: {
      id: 'yuki',
      name: 'Yuki',
      role: 'Kuudere Librarian',
      accent: '#5ce1e6',
      accentBg: 'rgba(92, 225, 230, 0.2)',
      aura: ['#5ce1e6', '#818cf8'],
      skin: ['#fff4f2', '#f7e5e2', '#e4cdd0'],
      hair: ['#e2e8f0', '#b8c4e0', '#6d7ba3'],
      hairHighlight: ['#ffffff', '#93c5fd'],
      brow: '#58668c',
      eye: ['#1e3a8a', '#38bdf8', '#cffafe'],
      blushOpacity: 0.15
    },
    hana: {
      id: 'hana',
      name: 'Hana',
      role: 'Conservatory Senpai',
      accent: '#34d399',
      accentBg: 'rgba(52, 211, 153, 0.2)',
      aura: ['#34d399', '#fbbf24'],
      skin: ['#ffefe7', '#fce0d3', '#efc6b7'],
      hair: ['#fdba74', '#ea8950', '#9a4a24'],
      hairHighlight: ['#ffedd5', '#fed7aa'],
      brow: '#8b4523',
      eye: ['#065f46', '#10b981', '#a7f3d0'],
      blushOpacity: 0.28
    }
  };

  function buildBackHair(id) {
    switch (id) {
      case 'milo':
        // Spiky tousled golden-blond short back hair
        return `
          <path d="M108 175 L82 146 L104 128 L88 94 L124 88 L138 56 L176 62 L205 42 L226 66 L264 62 L258 96 L292 104 L272 134 L294 156 L266 184 L254 234 L126 234 Z" fill="url(#hairBack-${id})" stroke="#2a1c06" stroke-width="2.4" stroke-linejoin="round" />
        `;
      case 'akane':
        // Iconic long flared tsundere twin-tails with black-gold ribbons
        return `
          <!-- Left Twin-Tail -->
          <path d="M114 148 C68 158, 36 226, 30 338 C46 312, 62 324, 68 372 C92 318, 98 258, 118 200 Z" fill="url(#hairBack-${id})" stroke="#380614" stroke-width="2.4" stroke-linejoin="round" />
          <!-- Right Twin-Tail -->
          <path d="M266 148 C312 158, 344 226, 350 338 C334 312, 318 324, 312 372 C288 318, 282 258, 262 200 Z" fill="url(#hairBack-${id})" stroke="#380614" stroke-width="2.4" stroke-linejoin="round" />
          <!-- Twin-Tail Ribbons -->
          <g transform="translate(104, 150) rotate(-18)">
            <ellipse cx="-14" cy="0" rx="14" ry="8" fill="#18182e" stroke="#ffd166" stroke-width="1.6" />
            <ellipse cx="14" cy="0" rx="14" ry="8" fill="#18182e" stroke="#ffd166" stroke-width="1.6" />
            <circle cx="0" cy="0" r="5" fill="#ffd166" />
          </g>
          <g transform="translate(276, 150) rotate(18)">
            <ellipse cx="-14" cy="0" rx="14" ry="8" fill="#18182e" stroke="#ffd166" stroke-width="1.6" />
            <ellipse cx="14" cy="0" rx="14" ry="8" fill="#18182e" stroke="#ffd166" stroke-width="1.6" />
            <circle cx="0" cy="0" r="5" fill="#ffd166" />
          </g>
          <!-- Center Back Hair Base -->
          <path d="M108 148 C108 82, 144 48, 190 48 C236 48, 272 82, 272 148 L266 260 L114 260 Z" fill="url(#hairBack-${id})" stroke="#380614" stroke-width="2.4" />
        `;
      case 'yuki':
        // Long flowing silver-white straight mage hair
        return `
          <path d="M96 150 C88 242, 82 342, 74 446 C106 424, 126 436, 138 456 L242 456 C254 436, 274 424, 306 446 C298 342, 292 242, 284 150 C276 80, 238 46, 190 46 C142 46, 104 80, 96 150 Z" fill="url(#hairBack-${id})" stroke="#364166" stroke-width="2.2" />
          <path d="M96 340 L90 426 M284 340 L290 426" stroke="#ffffff" stroke-opacity="0.35" stroke-width="2.5" stroke-linecap="round" />
        `;
      case 'hana':
        // Soft wavy warm honey-peach hair with lush side ponytail
        return `
          <!-- Lush Side Ponytail -->
          <path d="M254 166 C306 186, 336 254, 314 334 C302 372, 286 408, 306 440 C274 422, 258 386, 260 338 C262 292, 250 248, 246 210 Z" fill="url(#hairBack-${id})" stroke="#4c220e" stroke-width="2.4" />
          <path d="M100 156 C86 220, 88 292, 104 352 C122 338, 134 344, 142 366 L248 366 C266 310, 278 232, 276 156 C268 82, 234 46, 190 46 C146 46, 110 82, 100 156 Z" fill="url(#hairBack-${id})" stroke="#4c220e" stroke-width="2.4" />
        `;
      case 'sora':
      default:
        return `
          <path d="M98 158 C82 225, 76 312, 92 384 C112 364, 126 370, 134 398 L246 398 C254 370, 268 364, 288 384 C304 312, 298 225, 282 158 C272 86, 236 46, 190 46 C144 46, 108 86, 98 158 Z" fill="url(#hairBack-${id})" stroke="#110e2b" stroke-width="2.5" />
          <path d="M98 340 C106 355, 118 360, 128 378" stroke="#5ce1e6" stroke-opacity="0.32" stroke-width="3" stroke-linecap="round" />
          <path d="M282 340 C274 355, 262 360, 252 378" stroke="#ff6b9d" stroke-opacity="0.32" stroke-width="3" stroke-linecap="round" />
        `;
    }
  }

  function buildTorso(id) {
    switch (id) {
      case 'milo':
        // Cocky crimson-gold royal vest, popped crisp shirt collar, loose diagonal gold-red tie
        return `
          <g>
            <!-- White Dress Shirt Sleeves & Base -->
            <path d="M72 480 C76 390, 102 326, 152 310 L228 310 C278 326, 304 390, 308 480 Z" fill="#f7f5ff" stroke="#1f1833" stroke-width="2.4" />
            <!-- Crimson Royal Vest -->
            <path d="M114 334 L154 314 L190 388 L226 314 L266 334 L276 480 L104 480 Z" fill="#7f1d2e" stroke="#f59e0b" stroke-width="2.2" stroke-linejoin="round" />
            <!-- Gold Vest Trim & Buttons -->
            <path d="M154 314 L190 388 L226 314" stroke="#fde047" stroke-width="2.5" fill="none" />
            <circle cx="190" cy="414" r="4" fill="#fde047" />
            <circle cx="190" cy="444" r="4" fill="#fde047" />
            <!-- Popped Shirt Collar -->
            <path d="M154 300 L190 342 L138 328 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.6" />
            <path d="M226 300 L190 342 L242 328 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.6" />
            <!-- Loosened Cocky Tie -->
            <path d="M182 336 L198 336 L203 350 L190 358 L177 350 Z" fill="#1e1b4b" stroke="#fbbf24" stroke-width="1.4" />
            <path d="M184 354 L196 354 L208 424 L192 438 L178 424 Z" fill="#1e1b4b" stroke="#fbbf24" stroke-width="1.4" />
            <path d="M182 374 L199 366 M180 396 L202 386 M180 416 L204 406" stroke="#fbbf24" stroke-width="2.2" />
            <!-- Gold Shoulder Epaulette Pins -->
            <rect x="112" y="330" width="24" height="7" rx="3" fill="#fbbf24" stroke="#78350f" stroke-width="1.2" transform="rotate(-14 124 333)" />
            <rect x="244" y="330" width="24" height="7" rx="3" fill="#fbbf24" stroke="#78350f" stroke-width="1.2" transform="rotate(14 256 333)" />
          </g>
        `;
      case 'akane':
        // Crisp white-and-black prefect uniform with dark capelet & crimson armband
        return `
          <g>
            <!-- White Uniform Base -->
            <path d="M76 480 C82 392, 108 326, 154 312 L226 312 C272 326, 298 392, 304 480 Z" fill="#f8fafc" stroke="#1e1b38" stroke-width="2.4" />
            <!-- Dark Prefect Capelet -->
            <path d="M84 410 C92 356, 118 322, 154 312 L190 356 L226 312 C262 322, 288 356, 296 410 C252 392, 224 412, 190 416 C156 412, 128 392, 84 410 Z" fill="#1c1936" stroke="#ffd166" stroke-width="2" stroke-linejoin="round" />
            <!-- Center Crimson Scarf-Bow -->
            <path d="M190 344 L164 388 L184 382 L190 356 L196 382 L216 388 Z" fill="#e11d48" stroke="#881337" stroke-width="1.4" />
            <path d="M190 342 C172 328, 156 336, 160 350 C164 360, 180 356, 190 347 C200 356, 216 360, 220 350 C224 336, 208 328, 190 342 Z" fill="#f43f5e" stroke="#881337" stroke-width="1.5" />
            <circle cx="190" cy="346" r="5.5" fill="#ffd166" />
            <!-- Red Prefect Armband on Left Sleeve -->
            <path d="M88 424 L120 430 L118 452 L84 446 Z" fill="#e11d48" stroke="#ffd166" stroke-width="1.6" />
          </g>
        `;
      case 'yuki':
        // Starlight arcane librarian shawl & crescent silver clasp
        return `
          <g>
            <!-- Inner Dark Tunic -->
            <path d="M74 480 C78 390, 106 324, 154 310 L226 310 C274 324, 302 390, 306 480 Z" fill="#131633" stroke="#2d346b" stroke-width="2.4" />
            <!-- Flowing Arcane Shawl -->
            <path d="M82 436 C88 358, 114 316, 156 306 L190 336 L224 306 C266 316, 292 358, 298 436 C258 456, 222 444, 190 462 C158 444, 122 456, 82 436 Z" fill="#1e224f" stroke="#5ce1e6" stroke-opacity="0.7" stroke-width="2" />
            <!-- Subtle Star Constellation Accents on Shawl -->
            <circle cx="132" cy="396" r="2.2" fill="#5ce1e6" opacity="0.8" />
            <circle cx="146" cy="412" r="1.6" fill="#ffd166" opacity="0.8" />
            <circle cx="246" cy="392" r="2.2" fill="#5ce1e6" opacity="0.8" />
            <circle cx="234" cy="414" r="1.6" fill="#a78bfa" opacity="0.8" />
            <!-- Silver Crescent Clasp -->
            <g transform="translate(190, 344)">
              <circle cx="0" cy="0" r="13" fill="#0f122e" stroke="#93c5fd" stroke-width="2" />
              <path d="M4 -7 C-4 -6, -8 0, -4 6 C0 10, 6 8, 8 4 C3 6, -1 3, -1 -1 C-1 -4, 1 -6, 4 -7 Z" fill="#5ce1e6" />
            </g>
          </g>
        `;
      case 'hana':
        // Cozy cream knit cardigan over pastel blouse + emerald ribbon
        return `
          <g>
            <!-- Soft Cream Cardigan -->
            <path d="M74 480 C80 392, 108 326, 154 312 L226 312 C272 326, 300 392, 306 480 Z" fill="#f3eadc" stroke="#8a6e54" stroke-width="2.4" />
            <!-- Inner Crisp Blouse V -->
            <path d="M154 312 L190 420 L226 312 Z" fill="#ffffff" />
            <!-- Cardigan Trim Border -->
            <path d="M152 312 L188 424 L188 480 M228 312 L192 424 L192 480" stroke="#d9c6ad" stroke-width="5" stroke-linecap="round" />
            <!-- Soft Round Collar -->
            <path d="M154 308 C154 334, 174 344, 190 338 C176 326, 166 314, 154 308 Z" fill="#ffffff" stroke="#d5c9bc" stroke-width="1.5" />
            <path d="M226 308 C226 334, 206 344, 190 338 C204 326, 214 314, 226 308 Z" fill="#ffffff" stroke="#d5c9bc" stroke-width="1.5" />
            <!-- Emerald Ribbon Bow -->
            <g transform="translate(190, 344)">
              <path d="M-3 4 L-20 38 L-8 34 L-1 8 Z" fill="#10b981" stroke="#065f46" stroke-width="1.2" />
              <path d="M3 4 L20 38 L8 34 L1 8 Z" fill="#10b981" stroke="#065f46" stroke-width="1.2" />
              <path d="M0 0 C-16 -12, -32 -6, -28 8 C-24 18, -10 14, 0 4 Z" fill="#34d399" stroke="#065f46" stroke-width="1.3" />
              <path d="M0 0 C16 -12, 32 -6, 28 8 C24 18, 10 14, 0 4 Z" fill="#34d399" stroke="#065f46" stroke-width="1.3" />
              <circle cx="0" cy="3" r="5.5" fill="#ffd166" stroke="#92400e" stroke-width="1.2" />
            </g>
          </g>
        `;
      case 'sora':
      default:
        return `
          <g>
            <path d="M74 480 C78 392, 104 328, 152 312 L228 312 C276 328, 302 392, 306 480 Z" fill="#191a3d" stroke="#11102a" stroke-width="2.5" />
            <path d="M154 312 L190 412 L226 312 Z" fill="#f3f2ff" />
            <path d="M156 304 L190 344 L144 334 Z" fill="#ffffff" stroke="#d5d3ee" stroke-width="1.5" />
            <path d="M224 304 L190 344 L236 334 Z" fill="#ffffff" stroke="#d5d3ee" stroke-width="1.5" />
            <path d="M152 312 L128 344 L145 362 L132 378 L190 432 L154 312 Z" fill="#252654" stroke="#ffd166" stroke-width="2" stroke-linejoin="round" />
            <path d="M228 312 L252 344 L235 362 L248 378 L190 432 L226 312 Z" fill="#252654" stroke="#ffd166" stroke-width="2" stroke-linejoin="round" />
            <g transform="translate(190, 344)">
              <path d="M-4 4 L-26 42 L-10 38 L-2 10 Z" fill="url(#ribbonSora)" stroke="#7b2f60" stroke-width="1.2" />
              <path d="M4 4 L26 42 L10 38 L2 10 Z" fill="url(#ribbonSora)" stroke="#7b2f60" stroke-width="1.2" />
              <path d="M0 0 C-18 -14, -36 -8, -32 8 C-28 20, -12 16, 0 5 Z" fill="url(#ribbonSora)" stroke="#7b2f60" stroke-width="1.4" />
              <path d="M0 0 C18 -14, 36 -8, 32 8 C28 20, 12 16, 0 5 Z" fill="url(#ribbonSora)" stroke="#7b2f60" stroke-width="1.4" />
              <circle cx="0" cy="3" r="6.5" fill="#ffd166" stroke="#b97b1e" stroke-width="1.4" />
            </g>
            <g transform="translate(242, 398)">
              <circle cx="0" cy="0" r="11" fill="#141535" stroke="#ffd166" stroke-width="1.8" />
              <path d="M0 -7 L2 -2 L7 0 L2 2 L0 7 L-2 2 L-7 0 L-2 -2 Z" fill="#5ce1e6" />
            </g>
          </g>
        `;
    }
  }

  function buildFrontHair(id) {
    switch (id) {
      case 'milo':
        // Spiky smug blond swept bangs + ear stud
        return `
          <g>
            <!-- Gold Ear Stud on Left Ear -->
            <circle cx="112" cy="212" r="4" fill="#fde047" stroke="#92400e" stroke-width="1.2" />
            <!-- Spiky Crown & Swept Bangs -->
            <path d="M104 166 C98 112, 130 56, 190 52 C250 56, 282 112, 276 166 L264 218 L254 162 L242 126 L224 176 L212 124 L184 178 L174 122 L148 168 L138 124 L124 162 L116 214 Z" fill="url(#hairMain-${id})" stroke="#3b2607" stroke-width="2.4" stroke-linejoin="round" />
            <!-- Sweeping Cocky Cowlick -->
            <path d="M178 54 C194 26, 232 22, 248 44 C224 40, 206 48, 196 62" fill="url(#hairMain-${id})" stroke="#3b2607" stroke-width="2.2" stroke-linejoin="round" />
            <path d="M128 112 C154 96, 226 96, 252 112" stroke="url(#hairHighlight-${id})" stroke-width="8" stroke-linecap="round" />
          </g>
        `;
      case 'akane':
        // Sharp crimson parted bangs + side locks framing face
        return `
          <g>
            <path d="M102 166 C96 110, 128 52, 190 50 C252 52, 284 110, 278 166 C274 224, 268 278, 254 328 C246 286, 252 242, 258 198 C260 166, 258 140, 246 122 L232 168 L216 120 L194 172 L182 118 L160 170 L146 122 L132 166 C122 142, 120 168, 122 198 C128 242, 134 286, 126 328 C112 278, 106 224, 102 166 Z" fill="url(#hairMain-${id})" stroke="#380614" stroke-width="2.4" stroke-linejoin="round" />
            <path d="M126 116 C152 100, 228 100, 254 116" stroke="url(#hairHighlight-${id})" stroke-width="8" stroke-linecap="round" />
            <!-- Sharp Gold Hair Clip -->
            <rect x="128" y="130" width="22" height="5" rx="2.5" fill="#ffd166" stroke="#78350f" stroke-width="1" transform="rotate(-16 139 132)" />
          </g>
        `;
      case 'yuki':
        // Sleek hime-cut silver bangs & straight cheek-length side locks
        return `
          <g>
            <path d="M100 164 C96 108, 130 48, 190 48 C250 48, 284 108, 280 164 L274 294 L250 294 L256 174 C256 148, 252 132, 244 124 L238 164 L218 164 L212 126 L202 166 L176 166 L166 126 L158 164 L140 164 L136 124 C128 132, 124 148, 124 174 L130 294 L106 294 Z" fill="url(#hairMain-${id})" stroke="#364166" stroke-width="2.2" stroke-linejoin="round" />
            <path d="M124 116 C152 102, 228 102, 256 116" stroke="url(#hairHighlight-${id})" stroke-width="9" stroke-linecap="round" />
            <!-- Mini Silver Crescent Hairpin -->
            <g transform="translate(244, 126) rotate(12)">
              <path d="M4 -8 C-4 -7, -8 0, -4 7 C0 11, 7 9, 9 4 C4 6, -1 3, -1 -1 C-1 -5, 1 -7, 4 -8 Z" fill="#5ce1e6" stroke="#1e3a8a" stroke-width="1.2" />
            </g>
          </g>
        `;
      case 'hana':
        // Soft parted warm honey-peach bangs + sakura blossom hairclip
        return `
          <g>
            <path d="M100 168 C94 110, 128 50, 190 48 C252 50, 286 110, 280 168 C276 218, 268 272, 254 316 C248 278, 254 238, 258 196 C260 164, 254 138, 242 124 C224 148, 210 156, 196 122 C180 156, 162 152, 142 124 C128 140, 120 166, 122 196 C126 238, 132 278, 126 316 C112 272, 104 218, 100 168 Z" fill="url(#hairMain-${id})" stroke="#4c220e" stroke-width="2.3" stroke-linejoin="round" />
            <path d="M128 114 C154 100, 226 100, 252 114" stroke="url(#hairHighlight-${id})" stroke-width="8" stroke-linecap="round" />
            <!-- Glowing Sakura Hair Clip -->
            <g transform="translate(248, 134)">
              <circle cx="0" cy="-8" r="6" fill="#fda4af" stroke="#be123c" stroke-width="1" />
              <circle cx="8" cy="-2" r="6" fill="#fda4af" stroke="#be123c" stroke-width="1" />
              <circle cx="5" cy="7" r="6" fill="#fda4af" stroke="#be123c" stroke-width="1" />
              <circle cx="-5" cy="7" r="6" fill="#fda4af" stroke="#be123c" stroke-width="1" />
              <circle cx="-8" cy="-2" r="6" fill="#fda4af" stroke="#be123c" stroke-width="1" />
              <circle cx="0" cy="0" r="4" fill="#ffd166" />
            </g>
          </g>
        `;
      case 'sora':
      default:
        return `
          <g>
            <path d="M100 168 C94 112, 128 50, 190 48 C252 50, 286 112, 280 168 C275 215, 272 268, 256 320 C248 286, 252 246, 258 205 C262 174, 260 144, 248 124 L236 164 L224 122 L202 168 L190 120 L172 170 L156 124 L142 166 L132 126 C120 146, 118 176, 122 205 C128 246, 132 286, 124 320 C108 268, 105 215, 100 168 Z" fill="url(#hairMain-${id})" stroke="#110e2b" stroke-width="2.4" stroke-linejoin="round" />
            <path d="M190 48 C186 24, 208 16, 222 28 C206 28, 198 36, 195 50" fill="url(#hairMain-${id})" stroke="#110e2b" stroke-width="2" stroke-linecap="round" />
            <path d="M126 116 C150 100, 230 100, 254 116" stroke="url(#hairHighlight-${id})" stroke-width="9" stroke-linecap="round" />
            <g transform="translate(245, 128) rotate(14)">
              <rect x="-14" y="-3" width="24" height="5" rx="2.5" fill="#ffd166" stroke="#9a6416" stroke-width="1" />
              <path d="M10 -12 L13 -3 L22 0 L13 3 L10 12 L7 3 L-2 0 L7 -3 Z" fill="#ffd166" stroke="#a66f19" stroke-width="1.2" />
              <circle cx="10" cy="0" r="2.6" fill="#5ce1e6" />
            </g>
          </g>
        `;
    }
  }

  function buildSVG(charId) {
    const c = CHARACTERS[charId] || CHARACTERS.sora;
    const id = c.id;
    const isBoy = id === 'milo';
    const lashStroke = isBoy ? 4.2 : 4.8;

    return `
      <svg viewBox="0 0 380 480" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${c.name}, ${c.role}">
        <defs>
          <radialGradient id="aura-${id}" cx="50%" cy="45%" r="50%">
            <stop offset="0%" stop-color="${c.aura[0]}" stop-opacity="0.34" />
            <stop offset="55%" stop-color="${c.aura[1]}" stop-opacity="0.14" />
            <stop offset="100%" stop-color="${c.aura[1]}" stop-opacity="0" />
          </radialGradient>

          <linearGradient id="hairMain-${id}" x1="190" y1="45" x2="190" y2="330" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="${c.hair[0]}" />
            <stop offset="52%" stop-color="${c.hair[1]}" />
            <stop offset="100%" stop-color="${c.hair[2]}" />
          </linearGradient>
          <linearGradient id="hairBack-${id}" x1="190" y1="60" x2="190" y2="420" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="${c.hair[1]}" />
            <stop offset="65%" stop-color="${c.hair[2]}" />
            <stop offset="100%" stop-color="${c.hair[1]}" />
          </linearGradient>
          <linearGradient id="hairHighlight-${id}" x1="120" y1="115" x2="260" y2="115" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="${c.hairHighlight[0]}" stop-opacity="0" />
            <stop offset="35%" stop-color="${c.hairHighlight[0]}" stop-opacity="0.6" />
            <stop offset="65%" stop-color="${c.hairHighlight[1]}" stop-opacity="0.52" />
            <stop offset="100%" stop-color="${c.hairHighlight[1]}" stop-opacity="0" />
          </linearGradient>

          <linearGradient id="skin-${id}" x1="190" y1="100" x2="190" y2="295" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="${c.skin[0]}" />
            <stop offset="76%" stop-color="${c.skin[1]}" />
            <stop offset="100%" stop-color="${c.skin[2]}" />
          </linearGradient>

          <linearGradient id="eye-${id}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${c.eye[0]}" />
            <stop offset="50%" stop-color="${c.eye[1]}" />
            <stop offset="100%" stop-color="${c.eye[2]}" />
          </linearGradient>

          <linearGradient id="ribbonSora" x1="150" y1="315" x2="230" y2="385" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#ff6b9d" />
            <stop offset="100%" stop-color="#a78bfa" />
          </linearGradient>
        </defs>

        <!-- Ambient Character Halo -->
        <ellipse cx="190" cy="230" rx="168" ry="188" fill="url(#aura-${id})" />

        <!-- Back Hair -->
        ${buildBackHair(id)}

        <!-- Outfit / Torso -->
        ${buildTorso(id)}

        <!-- Neck & Subtle Chin Shadow -->
        <path d="M168 258 L168 318 C168 326, 212 326, 212 318 L212 258 Z" fill="url(#skin-${id})" />
        <path d="M168 262 C180 280, 200 280, 212 262 L212 282 C198 292, 182 292, 168 282 Z" fill="${c.skin[2]}" opacity="0.6" />

        <!-- Ears -->
        <ellipse cx="114" cy="202" rx="10" ry="15" fill="${c.skin[1]}" stroke="${c.skin[2]}" stroke-width="1.5" />
        <ellipse cx="266" cy="202" rx="10" ry="15" fill="${c.skin[1]}" stroke="${c.skin[2]}" stroke-width="1.5" />

        <!-- Sculpted Anime Face -->
        <path d="M116 154 C116 105, 148 80, 190 80 C232 80, 264 105, 264 154 C264 205, 250 242, 224 264 C208 278, 198 282, 190 282 C182 282, 172 278, 156 264 C130 242, 116 205, 116 154 Z" fill="url(#skin-${id})" stroke="${c.skin[2]}" stroke-width="1.8" />

        <!-- Delicate Anime Nose -->
        <path d="M189 213 L187 220 L191 221" stroke="#cf9a8f" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />

        <!-- Soft Base Cheek Blush -->
        <ellipse cx="144" cy="222" rx="16" ry="8" fill="#ff6b9d" opacity="${c.blushOpacity}" />
        <ellipse cx="236" cy="222" rx="16" ry="8" fill="#ff6b9d" opacity="${c.blushOpacity}" />

        <!-- ================= 5 DYNAMIC FACIAL EXPRESSIONS ================= -->

        <!-- 1. NEUTRAL -->
        <g class="expr-group expr-neutral">
          <path d="M135 167 Q154 162 172 167" stroke="${c.brow}" stroke-width="3.1" stroke-linecap="round" />
          <path d="M208 167 Q226 162 245 167" stroke="${c.brow}" stroke-width="3.1" stroke-linecap="round" />
          <g transform="translate(154, 196)">
            <ellipse cx="0" cy="0" rx="17" ry="${isBoy ? 14.5 : 17.5}" fill="#ffffff" />
            <ellipse cx="1" cy="2" rx="11.5" ry="${isBoy ? 12 : 14}" fill="url(#eye-${id})" />
            <ellipse cx="1" cy="3" rx="5.5" ry="7" fill="#140f2d" />
            <circle cx="-5" cy="-5" r="4" fill="#ffffff" />
            <circle cx="5" cy="7" r="2" fill="#ffffff" opacity="0.9" />
            <path d="M-20 -5 C-12 -20, 10 -20, 19 -4" stroke="#161233" stroke-width="${lashStroke}" stroke-linecap="round" />
          </g>
          <g transform="translate(226, 196)">
            <ellipse cx="0" cy="0" rx="17" ry="${isBoy ? 14.5 : 17.5}" fill="#ffffff" />
            <ellipse cx="-1" cy="2" rx="11.5" ry="${isBoy ? 12 : 14}" fill="url(#eye-${id})" />
            <ellipse cx="-1" cy="3" rx="5.5" ry="7" fill="#140f2d" />
            <circle cx="-5" cy="-5" r="4" fill="#ffffff" />
            <circle cx="5" cy="7" r="2" fill="#ffffff" opacity="0.9" />
            <path d="M-19 -4 C-10 -20, 12 -20, 20 -5" stroke="#161233" stroke-width="${lashStroke}" stroke-linecap="round" />
          </g>
          <path d="${id === 'yuki' ? 'M180 246 Q190 247 200 246' : 'M177 244 Q190 253 203 244'}" stroke="#9e5964" stroke-width="2.6" stroke-linecap="round" />
        </g>

        <!-- 2. HAPPY -->
        <g class="expr-group expr-happy">
          <ellipse cx="143" cy="221" rx="20" ry="10" fill="#ff6b9d" opacity="0.38" />
          <ellipse cx="237" cy="221" rx="20" ry="10" fill="#ff6b9d" opacity="0.38" />
          <path d="M135 161 Q154 153 172 161" stroke="${c.brow}" stroke-width="3.1" stroke-linecap="round" />
          <path d="M208 161 Q226 153 245 161" stroke="${c.brow}" stroke-width="3.1" stroke-linecap="round" />
          <path d="M135 198 Q154 176 173 198" stroke="#161233" stroke-width="4.8" stroke-linecap="round" />
          <path d="M207 198 Q226 176 245 198" stroke="#161233" stroke-width="4.8" stroke-linecap="round" />
          <path d="M173 240 Q190 244 207 240 Q204 261 190 261 Q176 261 173 240 Z" fill="#e86f86" stroke="#8f4253" stroke-width="2" />
          <path d="M178 242 Q190 245 202 242" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" />
          <path d="M286 146 L290 156 L300 160 L290 164 L286 174 L282 164 L272 160 L282 156 Z" fill="#ffd166" />
          <path d="M92 172 L95 179 L102 182 L95 185 L92 192 L89 185 L82 182 L89 179 Z" fill="#5ce1e6" />
        </g>

        <!-- 3. SURPRISED -->
        <g class="expr-group expr-surprised">
          <ellipse cx="143" cy="222" rx="19" ry="9" fill="#ff6b9d" opacity="${id === 'akane' ? 0.52 : 0.28}" />
          <ellipse cx="237" cy="222" rx="19" ry="9" fill="#ff6b9d" opacity="${id === 'akane' ? 0.52 : 0.28}" />
          <path d="M134 155 Q154 145 172 157" stroke="${c.brow}" stroke-width="3.1" stroke-linecap="round" />
          <path d="M208 157 Q226 145 246 155" stroke="${c.brow}" stroke-width="3.1" stroke-linecap="round" />
          <g transform="translate(154, 195)">
            <ellipse cx="0" cy="0" rx="18" ry="19.5" fill="#ffffff" />
            <ellipse cx="0" cy="1" rx="10" ry="12" fill="url(#eye-${id})" />
            <ellipse cx="0" cy="2" rx="4.2" ry="5.2" fill="#140f2d" />
            <circle cx="-5" cy="-6" r="4" fill="#ffffff" />
            <circle cx="5" cy="7" r="2" fill="#ffffff" />
            <path d="M-20 -7 C-12 -24, 11 -24, 19 -6" stroke="#161233" stroke-width="4.5" stroke-linecap="round" />
          </g>
          <g transform="translate(226, 195)">
            <ellipse cx="0" cy="0" rx="18" ry="19.5" fill="#ffffff" />
            <ellipse cx="0" cy="1" rx="10" ry="12" fill="url(#eye-${id})" />
            <ellipse cx="0" cy="2" rx="4.2" ry="5.2" fill="#140f2d" />
            <circle cx="-5" cy="-6" r="4" fill="#ffffff" />
            <circle cx="5" cy="7" r="2" fill="#ffffff" />
            <path d="M-19 -6 C-11 -24, 12 -24, 20 -7" stroke="#161233" stroke-width="4.5" stroke-linecap="round" />
          </g>
          <ellipse cx="190" cy="248" rx="7.5" ry="9.5" fill="#e86f86" stroke="#8f4253" stroke-width="2" />
          <path d="M286 124 L298 112" stroke="#ffd166" stroke-width="3.2" stroke-linecap="round" />
          <path d="M294 140 L310 135" stroke="#ff6b9d" stroke-width="3.2" stroke-linecap="round" />
          <path d="M292 156 L306 160" stroke="#5ce1e6" stroke-width="2.8" stroke-linecap="round" />
        </g>

        <!-- 4. TEASING / SMUG -->
        <g class="expr-group expr-teasing">
          <ellipse cx="143" cy="222" rx="18" ry="9" fill="#ff6b9d" opacity="0.32" />
          <ellipse cx="237" cy="222" rx="18" ry="9" fill="#ff6b9d" opacity="0.32" />
          <!-- Cocky Asymmetric Brows -->
          <path d="M134 166 Q154 156 174 168" stroke="${c.brow}" stroke-width="3.2" stroke-linecap="round" />
          <path d="M208 171 Q226 164 247 156" stroke="${c.brow}" stroke-width="3.2" stroke-linecap="round" />
          <!-- Half-lidded Sly Left Eye -->
          <g transform="translate(154, 197)">
            <ellipse cx="0" cy="2" rx="17" ry="13.5" fill="#ffffff" />
            <ellipse cx="2" cy="3" rx="11" ry="11.5" fill="url(#eye-${id})" />
            <ellipse cx="2" cy="4" rx="5.2" ry="6" fill="#140f2d" />
            <circle cx="-4" cy="-2" r="3.6" fill="#ffffff" />
            <path d="M-20 -6 Q0 -11 19 -3" stroke="#161233" stroke-width="5" stroke-linecap="round" />
          </g>
          ${isBoy ? `
          <!-- Milo: Double Half-Lidded Smug Brat Gaze -->
          <g transform="translate(226, 197)">
            <ellipse cx="0" cy="2" rx="17" ry="13.5" fill="#ffffff" />
            <ellipse cx="2" cy="3" rx="11" ry="11.5" fill="url(#eye-${id})" />
            <ellipse cx="2" cy="4" rx="5.2" ry="6" fill="#140f2d" />
            <circle cx="-4" cy="-2" r="3.6" fill="#ffffff" />
            <path d="M-19 -3 Q0 -11 20 -6" stroke="#161233" stroke-width="5" stroke-linecap="round" />
          </g>
          <!-- Cocky Side Grin -->
          <path d="M174 247 Q192 254 209 239" stroke="#8e4a56" stroke-width="3" stroke-linecap="round" />
          <path d="M202 244 L206 248" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" />
          ` : `
          <!-- Playful Wink -->
          <path d="M207 195 Q226 184 244 198" stroke="#161233" stroke-width="4.8" stroke-linecap="round" />
          <path d="M242 197 L250 193" stroke="#161233" stroke-width="3" stroke-linecap="round" />
          <!-- Cat Smirk -->
          <path d="M174 244 Q182 252 190 245 Q198 253 207 242" stroke="#9e5964" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" />
          `}
          <path d="M284 166 L287 174 L295 177 L287 180 L284 188 L281 180 L273 177 L281 174 Z" fill="${c.accent}" />
        </g>

        <!-- 5. SERIOUS / TSUNDERE GLARE -->
        <g class="expr-group expr-serious">
          ${id === 'akane' ? `
          <ellipse cx="143" cy="222" rx="20" ry="10" fill="#ff6b9d" opacity="0.48" />
          <ellipse cx="237" cy="222" rx="20" ry="10" fill="#ff6b9d" opacity="0.48" />
          ` : ''}
          <path d="M118 145 Q190 162 262 145 L262 185 Q190 198 118 185 Z" fill="#2a1e5c" opacity="0.13" />
          <path d="M134 164 L173 174" stroke="${c.brow}" stroke-width="3.5" stroke-linecap="round" />
          <path d="M246 164 L207 174" stroke="${c.brow}" stroke-width="3.5" stroke-linecap="round" />
          <g transform="translate(154, 197)">
            <ellipse cx="0" cy="1" rx="16.5" ry="13.5" fill="#ffffff" />
            <ellipse cx="1" cy="2" rx="11" ry="11.5" fill="url(#eye-${id})" />
            <ellipse cx="1" cy="2" rx="5.2" ry="6" fill="#140e38" />
            <circle cx="-4" cy="-3" r="3.4" fill="#ffffff" />
            <path d="M-20 -7 Q0 -12 19 -4" stroke="#141030" stroke-width="5" stroke-linecap="round" />
          </g>
          <g transform="translate(226, 197)">
            <ellipse cx="0" cy="1" rx="16.5" ry="13.5" fill="#ffffff" />
            <ellipse cx="-1" cy="2" rx="11" ry="11.5" fill="url(#eye-${id})" />
            <ellipse cx="-1" cy="2" rx="5.2" ry="6" fill="#140e38" />
            <circle cx="-4" cy="-3" r="3.4" fill="#ffffff" />
            <path d="M-19 -4 Q0 -12 20 -7" stroke="#141030" stroke-width="5" stroke-linecap="round" />
          </g>
          <path d="${id === 'akane' ? 'M179 249 Q190 242 201 249' : 'M178 246 Q190 244 202 246'}" stroke="#8e4e5a" stroke-width="2.7" stroke-linecap="round" />
        </g>

        <!-- Front Hair & Signature Accessories -->
        ${buildFrontHair(id)}
      </svg>
    `;
  }

  let mountedCharacterId = null;

  function mount(container, characterId) {
    if (!container) return;
    const targetId = CHARACTERS[characterId] ? characterId : 'sora';
    if (mountedCharacterId === targetId && container.innerHTML.trim() !== '') {
      return;
    }
    mountedCharacterId = targetId;
    container.innerHTML = buildSVG(targetId);
    container.setAttribute('data-character', targetId);
    container.classList.remove('is-entering');
    void container.offsetWidth;
    container.classList.add('is-entering');
  }

  function resetMount() {
    mountedCharacterId = null;
  }

  function setExpression(container, badgeEl, expression, triggerBounce) {
    const valid = EXPRESSION_LABELS[expression] ? expression : 'neutral';
    if (container) {
      container.setAttribute('data-expression', valid);
      if (triggerBounce) {
        container.classList.remove('is-reacting');
        void container.offsetWidth;
        container.classList.add('is-reacting');
      }
    }
    if (badgeEl) {
      badgeEl.textContent = window.KimiType.I18N
        ? window.KimiType.I18N.getExpressionLabel(valid)
        : EXPRESSION_LABELS[valid];
    }
  }

  function getCharacterMeta(characterId) {
    return CHARACTERS[characterId] || CHARACTERS.sora;
  }

  return {
    mount: mount,
    resetMount: resetMount,
    setExpression: setExpression,
    getCharacterMeta: getCharacterMeta,
    CHARACTERS: CHARACTERS,
    EXPRESSION_LABELS: EXPRESSION_LABELS
  };
})();
