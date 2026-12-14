/* ==========================================================================
   KimiType — Archetypes & Personality Axes Data
   ========================================================================== */

window.KimiType = window.KimiType || {};

window.KimiType.AXES = [
  { key: 'strategy',  label: 'Strategy',  short: 'STR' },
  { key: 'chaos',     label: 'Chaos',     short: 'CHA' },
  { key: 'empathy',   label: 'Empathy',   short: 'EMP' },
  { key: 'composure', label: 'Composure', short: 'CMP' },
  { key: 'mystery',   label: 'Mystery',   short: 'MYS' }
];

window.KimiType.ARCHETYPES = [
  {
    id: 'calculating-kuudere',
    code: 'ARC-01',
    title: 'Calculating Kuudere',
    badge: 'Ice-Cold Tactician',
    tagline: 'Three moves ahead, zero wasted syllables.',
    description:
      'You read a crowded room like a chessboard while everyone else is still arguing over the rules. Calm under fire and allergic to unnecessary drama, you keep your cards tucked close—yet the few people who earn your trust discover a fiercely reliable ally behind the frost.',
    verdictQuote:
      '"Honestly, I think you figured out my scoring system by Scene 3. Impressive—and mildly terrifying. Behold your true dossier, Calculating Kuudere."',
    colors: ['#5ce1e6', '#60a5fa'],
    profile: { strategy: 5, composure: 5, mystery: 2, empathy: 1, chaos: 0 },
    character: {
      name: 'Kiyotaka Ayanokouji',
      series: 'Classroom of the Elite',
      jikanQuery: 'Kiyotaka Ayanokouji',
      emblem: 'chess'
    },
    duo: {
      title: 'Protective Onee-san',
      note: 'They handle the heart while you run the masterplan—an unstoppable duo.'
    },
    nemesis: {
      title: 'Chaotic Genki',
      note: 'Impossible to predict, refuses to read the flowchart, somehow still wins.'
    }
  },
  {
    id: 'chaotic-genki',
    code: 'ARC-02',
    title: 'Chaotic Genki',
    badge: 'High-Voltage Wildcard',
    tagline: 'No plan, maximum heart, 100% main-character momentum.',
    description:
      'You treat every locked door as an invitation to kick it open with confetti. Powered by infectious enthusiasm, questionable instincts, and genuine warmth, you somehow turn catastrophic detours into the best night anyone at the academy has ever had.',
    verdictQuote:
      '"My clipboard is smoking, two rules were rewritten in real time, and somehow I am smiling anyway. There is only one verdict for you—Chaotic Genki!"',
    colors: ['#ff6b9d', '#ffd166'],
    profile: { chaos: 5, empathy: 5, strategy: 1, mystery: 1, composure: 0 },
    character: {
      name: 'Chika Fujiwara',
      series: 'Kaguya-sama: Love Is War',
      jikanQuery: 'Chika Fujiwara',
      emblem: 'spark'
    },
    duo: {
      title: 'Soft-Hearted Tsundere',
      note: 'You drag them into ridiculous adventures; they secretly pack spare snacks for both of you.'
    },
    nemesis: {
      title: 'Calculating Kuudere',
      note: 'They built a 40-step blueprint. You tripped over step one and accidentally solved step forty.'
    }
  },
  {
    id: 'soft-hearted-tsundere',
    code: 'ARC-03',
    title: 'Soft-Hearted Tsundere',
    badge: 'Spiky Exterior, Gold Core',
    tagline: 'Sharp comebacks on the outside, ride-or-die loyalty underneath.',
    description:
      'You pretend you could not care less—right before pulling an all-nighter to fix your friend’s disaster. High standards and quick wit make you look intimidating at first glance, but anyone paying attention catches the unmistakable kindness behind every eye-roll.',
    verdictQuote:
      '"Wait, don’t cross your arms yet! You tried to act unbothered, yet your empathy score practically glowed off the page. Classic Soft-Hearted Tsundere."',
    colors: ['#f472b6', '#fb7185'],
    profile: { empathy: 5, strategy: 4, chaos: 2, composure: 2, mystery: 0 },
    character: {
      name: 'Rin Tohsaka',
      series: 'Fate/stay night',
      jikanQuery: 'Rin Tohsaka',
      emblem: 'ribbon'
    },
    duo: {
      title: 'Chaotic Genki',
      note: 'Endless banter, zero boredom, and secretly the first to defend each other.'
    },
    nemesis: {
      title: 'Charismatic Trickster',
      note: 'They know exactly which button to press just to watch you sputter.'
    }
  },
  {
    id: 'midnight-solitary-mage',
    code: 'ARC-04',
    title: 'Midnight Solitary Mage',
    badge: 'Arcane Night Owl',
    tagline: 'Quietly collecting forgotten lore while the world sleeps.',
    description:
      'You gravitate toward moonlit libraries, strange curiosities, and conversations that skip straight past small talk. Independent and subtly brilliant, you solve problems with unconventional wisdom that makes everyone wonder what secret grimoire you have been reading.',
    verdictQuote:
      '"The Astral Mirror barely flickered before recognizing your wavelength. Wise, elusive, and a touch otherworldly—welcome, Midnight Solitary Mage."',
    colors: ['#a78bfa', '#5ce1e6'],
    profile: { mystery: 5, strategy: 5, composure: 2, empathy: 1, chaos: 1 },
    character: {
      name: 'Frieren',
      series: 'Frieren: Beyond Journey\'s End',
      jikanQuery: 'Frieren',
      emblem: 'crescent'
    },
    duo: {
      title: 'Dreamy Dandere',
      note: 'Comfortable silence, shared stargazing, and zero pressure to make loud small talk.'
    },
    nemesis: {
      title: 'Chaotic Genki',
      note: 'They kicked open your quiet study sanctuary at 2 AM holding a megaphone.'
    }
  },
  {
    id: 'protective-onee-san',
    code: 'ARC-05',
    title: 'Protective Onee-san',
    badge: 'Velvet Guardian',
    tagline: 'Gentle smile, steel backbone, terrifying when someone messes with your crew.',
    description:
      'You carry effortless warmth and calm authority wherever you walk. People naturally exhale around you because you notice who is left out, diffuse tension with grace, and draw an uncrossable line the moment someone tries to push around the people you care about.',
    verdictQuote:
      '"Every crisis you walked into left everyone calmer—and mildly in awe of you. The academy desperately needs you, Protective Onee-san."',
    colors: ['#34d399', '#ffd166'],
    profile: { empathy: 5, composure: 5, strategy: 2, mystery: 1, chaos: 0 },
    character: {
      name: 'Yor Forger',
      series: 'Spy x Family',
      jikanQuery: 'Yor Forger',
      emblem: 'shield'
    },
    duo: {
      title: 'Dreamy Dandere',
      note: 'You create the safe harbor where their quiet brilliance finally shines.'
    },
    nemesis: {
      title: 'Deadpan Antihero',
      note: 'Refuses your tea, insists they work alone, immediately needs patching up.'
    }
  },
  {
    id: 'deadpan-antihero',
    code: 'ARC-06',
    title: 'Deadpan Antihero',
    badge: 'Unbothered Lone Wolf',
    tagline: 'Dry humor, razor instincts, zero tolerance for nonsense.',
    description:
      'While others deliver five-minute speeches about destiny, you already fixed the problem and brewed a black coffee. Cynical on the surface yet guided by a stubborn personal code, your deadpan one-liners hit harder than most people’s ultimate attacks.',
    verdictQuote:
      '"You stared down an eclipse, a rival, and a talking gargoyle without raising your pulse once. Respect. Your card reads: Deadpan Antihero."',
    colors: ['#94a3b8', '#5ce1e6'],
    profile: { composure: 5, mystery: 4, chaos: 3, strategy: 2, empathy: 0 },
    character: {
      name: 'Levi Ackerman',
      series: 'Attack on Titan',
      jikanQuery: 'Levi Ackerman',
      emblem: 'blade'
    },
    duo: {
      title: 'Calculating Kuudere',
      note: 'Two people who communicate entire tactical plans using a single raised eyebrow.'
    },
    nemesis: {
      title: 'Protective Onee-san',
      note: 'Keeps insisting you take a break and eat a vegetable. Deeply unsettling.'
    }
  },
  {
    id: 'dreamy-dandere',
    code: 'ARC-07',
    title: 'Dreamy Dandere',
    badge: 'Starlight Empath',
    tagline: 'Soft-spoken observer with an entire galaxy behind your eyes.',
    description:
      'You prefer watching the constellations over fighting for the spotlight, yet you catch every subtle emotion everyone else misses. Gentle, imaginative, and quietly brave when it truly counts, you leave an unforgettable glow on everyone lucky enough to enter your orbit.',
    verdictQuote:
      '"Soft footsteps, razor-sharp intuition, and a heart louder than any bell tower. The mirror lit up in pure starlight for you—Dreamy Dandere."',
    colors: ['#c084fc', '#f9a8d4'],
    profile: { mystery: 5, empathy: 5, composure: 2, chaos: 1, strategy: 0 },
    character: {
      name: 'Hinata Hyuga',
      series: 'Naruto',
      jikanQuery: 'Hinata Hyuga',
      emblem: 'butterfly'
    },
    duo: {
      title: 'Protective Onee-san',
      note: 'Warm encouragement meets gentle insight—pure wholesome synergy.'
    },
    nemesis: {
      title: 'Charismatic Trickster',
      note: 'Far too loud, far too theatrical, and keeps trying to pull you onstage.'
    }
  },
  {
    id: 'charismatic-trickster',
    code: 'ARC-08',
    title: 'Charismatic Trickster',
    badge: 'Velvet Phantom',
    tagline: 'Playful grin, sharp mind, always holding an ace up your sleeve.',
    description:
      'Rules are more of a creative suggestion to you—especially when bending them looks this stylish. Blending quick-fire tactics with theatrical mischief, you keep friends laughing, rivals guessing, and every single scene ten times more entertaining.',
    verdictQuote:
      '"I swear you winked at the Astral Mirror and somehow talked it into giving you extra credit. Smooth, dangerous, and dazzling—Charismatic Trickster!"',
    colors: ['#38bdf8', '#ff6b9d'],
    profile: { chaos: 5, strategy: 5, mystery: 2, composure: 1, empathy: 1 },
    character: {
      name: 'Satoru Gojo',
      series: 'Jujutsu Kaisen',
      jikanQuery: 'Satoru Gojo',
      emblem: 'mask'
    },
    duo: {
      title: 'Deadpan Antihero',
      note: 'You provide the theatrical chaos; they sigh loudly and clean up the witnesses.'
    },
    nemesis: {
      title: 'Soft-Hearted Tsundere',
      note: 'Immune to your charm—or at least aggressively loud about claiming they are.'
    }
  }
];
