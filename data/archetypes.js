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
      'Calm, sharp, and always three moves ahead—you skip the drama and quietly outplay the whole room.',
    verdictQuote: '"You read the whole board before anyone blinked."',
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
      'Pure main-character sparks—you kick open every locked door with confetti and somehow turn chaos into magic.',
    verdictQuote: '"Zero boredom from the first bell to the fireworks!"',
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
      'All sharp comebacks on the outside—yet you’re secretly the first one pulling an all-nighter for your friends.',
    verdictQuote: '"Acted unbothered, yet your heart gave you away!"',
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
      'Independent, perceptive, and quietly brilliant—you solve storms with rare wisdom while everyone else panics.',
    verdictQuote: '"Wise, elusive, and unmistakably otherworldly."',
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
      'Warm smile, unshakable poise—people exhale around you, and nobody dares mess with the ones you protect.',
    verdictQuote: '"Every room feels safer the moment you walk in."',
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
      'Zero tolerance for nonsense—while others give speeches about destiny, you already fixed it and grabbed coffee.',
    verdictQuote: '"You stayed calm through the entire day. Pure respect."',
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
      'Soft-spoken, deeply intuitive, and quietly brave—you catch every hidden feeling everyone else overlooks.',
    verdictQuote: '"Quiet footsteps, razor intuition, starlight heart."',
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
      'Quick wit, velvet charm, and an ace up your sleeve—you bend the rules just enough to steal every scene.',
    verdictQuote: '"Smooth, dangerous, and impossible to predict!"',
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
