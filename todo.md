# KimiType — Build Checklist

## Milestone 1: Project Scaffold
- [x] Create `index.html` with semantic screens (Title, VN Stage, Result Reveal, Toast)
- [x] Create `styles.css` with twilight academy atmospheric backdrop, glassmorphic VN UI, animations, 3D tilt card, and responsive layout

## Milestone 2: Story & Archetype Data
- [x] Create `data/archetypes.js` with 8 distinct anime archetypes, 5-axis target vectors, Jikan character queries, fallback portrait palettes, Duo Match & Natural Nemesis data
- [x] Create `data/story.js` with 8 cohesive English visual novel scenes, 3–4 weighted choices per scene, and bespoke character reaction lines + expression changes

## Milestone 3: VN Engine & Character SVG
- [x] Create `js/character-svg.js` with layered anime-inspired guide character SVG ("Sora") and 5 dynamic facial expressions (`neutral`, `happy`, `surprised`, `teasing`, `serious`)
- [x] Create `js/vn-engine.js` with typewriter dialogue effect, click-to-complete, scene transitions, progress tracking (`Scene X / 8`), choice weighting, and reaction flow

## Milestone 4: Result Card & Jikan API + Fallback
- [x] Create `js/result-card.js` with archetype matching algorithm, Jikan v4 API fetch + `localStorage` caching, SVG/CSS fallback portrait, animated stat bars, 3D hover tilt, and Discord clipboard copy + toast
- [x] Create `js/main.js` wiring Title Screen, VN Engine, Result Reveal, keyboard shortcuts, and clean Play Again replay reset

## Milestone 5: Polish & Self-Verification
- [x] Verify all 8 scenes, choices, expressions, and stat-to-archetype calculations (including reachability of all 8 archetypes)
- [x] Verify zero console errors, broken paths, or dead UI states across desktop & mobile viewports
- [x] Verify Jikan API + offline fallback portrait, Discord clipboard copy toast, and replay reset
- [x] Mark all checklist items complete

## Phase 2: Cast Expansion, 15 Snappy Scenes, PNG Export & Mobile Polish
- [x] Upgrade `js/character-svg.js` with 5 detailed anime characters (Sora, Milo the smug blond brat, Akane the tsundere, Yuki the kuudere mage, Hana the warm onee-san), each supporting all 5 expressions
- [x] Rewrite `data/story.js` into 15 short, punchy multi-character scenes with concise questions, choices, and reactions
- [x] Lock VN dialogue box to a strict fixed height so the character never shifts, and optimize full mobile viewport layout in `styles.css` & `index.html`
- [x] Replace Discord copy with a high-DPI HTML5 Canvas PNG **Download Profile Card** generator in `js/result-card.js` & `js/main.js`
- [x] Run automated verification for all 15 scenes, 8-archetype reachability, character cast switching, PNG export logic, and mobile layout rules

## Phase 3: Bilingual EN/FR Support & Live Flag Switcher
- [x] Create `data/i18n.js` with full English (default) and witty natural French translations for UI, 5 cast roles, 8 archetypes, and all 15 scenes
- [x] Add crisp inline SVG UK & France flag switcher to `index.html` and `styles.css` (accessible on Title, mid-game VN HUD, and Result screen)
- [x] Wire live mid-game & result-card language switching (including localized PNG Profile Card export) across `vn-engine.js`, `result-card.js`, and `main.js`
- [x] Verify live EN/FR switching mid-scene, on choices, on reactions, on Result Card, and on PNG export

## Phase 4: Game Juice, Tap-Anywhere, Choice Impact & Hero Result Reveal
- [x] Shorten all 8 archetype descriptions & verdict lines in `data/archetypes.js` and `data/i18n.js` so the result feels punchy and personal
- [x] Add distinct color palette per choice + click impact burst/particles/aura flash + tap-anywhere dialogue advance in `js/vn-engine.js`, `js/main.js`, and `styles.css`
- [x] Redesign Result Reveal (`index.html`, `styles.css`, `js/result-card.js`) to put the Archetype front-and-center with holographic sweep, archetype-colored celebration burst, and cleaner secondary stats/affinity hierarchy
- [x] Verify tap-anywhere advance, choice impact animations, Hero Result Reveal, and localized PNG export

## Phase 5: Realistic Cohesive Story Arc & Natural French Rewrite
- [x] Rewrite `data/story.js` into a continuous, realistic 1-day transfer student story (8:15 AM arrival to 9:00 PM fireworks) with logical, relatable situations
- [x] Rewrite `data/i18n.js` in truly natural, idiomatic French (story, choices, reactions, UI labels, and all 8 archetypes)
- [x] Update `index.html` & `js/character-svg.js` character roles and title hook to match the realistic academy story
- [x] Verify 100% EN/FR parity, conciseness, and balanced reachability across all 8 archetypes
