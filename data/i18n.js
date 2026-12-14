/* ==========================================================================
   KimiType — Internationalization (EN default / Natural Idiomatic FR)
   ========================================================================== */

window.KimiType = window.KimiType || {};

window.KimiType.I18N = (function () {
  const STORAGE_KEY = 'kimitype_lang_v1';
  let currentLang = 'en';

  const UI = {
    en: {
      pageTitle: 'KimiType — A Visual Novel Personality & Archetype Quiz',
      eyebrow: 'ASTRALVEIL ACADEMY // DAY 01',
      subtitle: 'A Visual Novel Personality & Archetype Quiz',
      hookHtml:
        'It’s your first day as a transfer student at <strong>Astralveil Academy</strong>. From morning arrival to the evening fireworks, make <strong>15 choices</strong> and unlock your downloadable anime archetype card.',
      startBtn: 'Start Route',
      metaScenes: '<strong>15</strong> Story Scenes',
      metaCast: '<strong>5</strong> Classmates',
      metaArchetypes: '<strong>8</strong> Anime Archetypes',
      sceneLabel: 'Scene',
      restartTitle: 'Return to Title Screen',
      hintTyping: 'Tap anywhere to complete',
      hintChoose: 'Choose your answer',
      hintContinue: 'Tap anywhere to continue',
      hintReveal: 'Tap anywhere to reveal your KimiType',
      verdictPill: 'YOUR TRUE ARCHETYPE',
      cardBrand: 'KimiType Profile Card',
      cardBrandUpper: 'KIMITYPE PROFILE CARD',
      cardFooter: 'KimiType • Visual Novel Personality Quiz',
      astralArchive: 'ASTRAL ARCHIVE',
      astralCrest: 'Astral Crest',
      iconicResonance: 'Iconic Resonance',
      iconicResonanceUpper: 'ICONIC RESONANCE',
      statsTitle: 'Soul Resonance Breakdown',
      statsTitleUpper: 'SOUL RESONANCE BREAKDOWN',
      duoLabel: '✦ Best Duo Match',
      duoLabelUpper: '✦ BEST DUO MATCH',
      nemesisLabel: '⚡ Natural Nemesis',
      nemesisLabelUpper: '⚡ NATURAL NEMESIS',
      downloadBtn: 'Download Profile Card',
      playAgainBtn: 'Play Again',
      toastGenerating: 'Generating your Profile Card PNG...',
      toastSaved: 'Profile Card saved as PNG!',
      toastError: 'Could not export card image—please try again.'
    },
    fr: {
      pageTitle: 'KimiType — Quiz de Personnalité Visual Novel',
      eyebrow: 'ACADÉMIE ASTRALVEIL // JOUR 01',
      subtitle: 'Un quiz de personnalité façon Visual Novel',
      hookHtml:
        'C’est ta rentrée comme nouvel élève à <strong>l’Académie Astralveil</strong>. Du matin jusqu’au feu d’artifice du soir, fais <strong>15 choix</strong> et débloque ta carte d’archétype anime.',
      startBtn: 'Commencer',
      metaScenes: '<strong>15</strong> Scènes',
      metaCast: '<strong>5</strong> Élèves',
      metaArchetypes: '<strong>8</strong> Archétypes Anime',
      sceneLabel: 'Scène',
      restartTitle: 'Retour à l’accueil',
      hintTyping: 'Clique n’importe où pour passer',
      hintChoose: 'Choisis ta réponse',
      hintContinue: 'Clique n’importe où pour continuer',
      hintReveal: 'Clique n’importe où pour découvrir ton résultat',
      verdictPill: 'TON ARCHÉTYPE',
      cardBrand: 'Carte KimiType',
      cardBrandUpper: 'CARTE DE PROFIL KIMITYPE',
      cardFooter: 'KimiType • Quiz Visual Novel',
      astralArchive: 'ARCHIVE ASTRALE',
      astralCrest: 'Blason',
      iconicResonance: 'Personnage miroir',
      iconicResonanceUpper: 'PERSONNAGE MIROIR',
      statsTitle: 'Tes traits dominants',
      statsTitleUpper: 'TES TRAITS DOMINANTS',
      duoLabel: '✦ Meilleur duo',
      duoLabelUpper: '✦ MEILLEUR DUO',
      nemesisLabel: '⚡ Rival naturel',
      nemesisLabelUpper: '⚡ RIVAL NATUREL',
      downloadBtn: 'Télécharger ma carte',
      playAgainBtn: 'Rejouer',
      toastGenerating: 'Création de ta carte PNG...',
      toastSaved: 'Carte téléchargée en PNG !',
      toastError: 'Erreur lors du téléchargement — réessaie.'
    }
  };

  const AXES_FR = {
    strategy: 'Stratégie',
    chaos: 'Spontanéité',
    empathy: 'Empathie',
    composure: 'Sang-froid',
    mystery: 'Mystère'
  };

  const EXPRESSIONS_FR = {
    neutral: 'Calme',
    happy: 'Souriant',
    surprised: 'Surpris',
    teasing: 'Taquin',
    serious: 'Sérieux'
  };

  const ROLES_FR = {
    sora: 'Guide des nouveaux',
    milo: 'Rival arrogant',
    akane: 'Déléguée tsundere',
    yuki: 'Membre du Conseil',
    hana: 'Organisatrice de la fête'
  };

  const ARCHETYPES_FR = {
    'calculating-kuudere': {
      title: 'Kuudere Stratège',
      badge: 'Esprit brillant',
      tagline: 'Toujours trois coups d’avance, sans jamais élever la voix.',
      description:
        'Tu gardes ton sang-froid en toute situation et tu repères toujours la meilleure solution pendant que les autres paniquent.',
      verdictQuote: '« Tu avais déjà une longueur d’avance dès le matin. »',
      duo: {
        title: 'Onee-san Protectrice',
        note: 'Elle met tout le monde à l’aise pendant que tu gères le plan.'
      },
      nemesis: {
        title: 'Genki Chaotique',
        note: 'Impossible à prévoir, improvise tout et s’en sort quand même.'
      }
    },
    'chaotic-genki': {
      title: 'Genki Chaotique',
      badge: 'Énergie pure',
      tagline: 'Zéro plan, un cœur immense et une bonne humeur contagieuse.',
      description:
        'Tu fonces à l’instinct, tu fais rire toute la salle et tu transformes chaque imprévu en meilleur moment de la journée.',
      verdictQuote: '« Avec toi, impossible de s’ennuyer une seule seconde ! »',
      duo: {
        title: 'Tsundere au Cœur Tendre',
        note: 'Tu l’entraînes dans tes délires et elle veille sur toi en secret.'
      },
      nemesis: {
        title: 'Kuudere Stratège',
        note: 'Il adore tout planifier ; tu improvises tout dès la première minute.'
      }
    },
    'soft-hearted-tsundere': {
      title: 'Tsundere au Cœur Tendre',
      badge: 'Piquant mais loyal',
      tagline: 'Un peu grognon dehors, mais toujours là quand ça compte.',
      description:
        'Tu ne montres pas facilement ce que tu ressens, pourtant tu es toujours le premier à aider tes amis sans hésiter.',
      verdictQuote: '« Tu fais semblant d’être indifférent, mais on a vu ton grand cœur ! »',
      duo: {
        title: 'Genki Chaotique',
        note: 'Vous vous chambrez sans arrêt, mais vous vous soutenez à fond.'
      },
      nemesis: {
        title: 'Farceur Charismatique',
        note: 'Il adore te taquiner juste pour voir ta réaction.'
      }
    },
    'midnight-solitary-mage': {
      title: 'Esprit Solitaire',
      badge: 'Observateur fin',
      tagline: 'Discret, indépendant et bien plus malin qu’on ne le pense.',
      description:
        'Tu n’as pas besoin d’attirer la lumière : tu observes en silence et tu règles les problèmes avec une logique imparable.',
      verdictQuote: '« Calme, discret et étonnamment perspicace. »',
      duo: {
        title: 'Dandere Rêveur',
        note: 'Vous appréciez le calme ensemble, sans jamais forcer la conversation.'
      },
      nemesis: {
        title: 'Genki Chaotique',
        note: 'Un peu trop bruyant quand tu veux juste rester tranquille.'
      }
    },
    'protective-onee-san': {
      title: 'Onee-san Protectrice',
      badge: 'Force tranquille',
      tagline: 'Un sourire rassurant et une vraie présence sur qui compter.',
      description:
        'Tu prends naturellement soin des autres, tu apaises les tensions et personne n’ose s’en prendre à tes proches.',
      verdictQuote: '« Tout le monde se sent tout de suite mieux autour de toi. »',
      duo: {
        title: 'Dandere Rêveur',
        note: 'Ta bienveillance l’aide à prendre confiance en un clin d’œil.'
      },
      nemesis: {
        title: 'Antihéros Impassible',
        note: 'Fait toujours cavalier seul et refuse qu’on s’inquiète pour lui.'
      }
    },
    'deadpan-antihero': {
      title: 'Antihéros Impassible',
      badge: 'Sang-froid total',
      tagline: 'Humour sec, zéro blabla et efficacité redoutable.',
      description:
        'Pendant que les autres hésitent ou s’agitent, tu vas droit au but avec un calme qui force le respect.',
      verdictQuote: '« Rien ne te fait perdre ton calme. Franchement, respect. »',
      duo: {
        title: 'Kuudere Stratège',
        note: 'Pas besoin de longs discours : un regard suffit pour vous comprendre.'
      },
      nemesis: {
        title: 'Onee-san Protectrice',
        note: 'Elle s’inquiète trop pour toi alors que tu gères très bien seul.'
      }
    },
    'dreamy-dandere': {
      title: 'Dandere Rêveur',
      badge: 'Doux & intuitif',
      tagline: 'Discret au premier abord, mais profondément attentif aux autres.',
      description:
        'Tu remarques les petits détails et les émotions que personne d’autre ne voit, avec une gentillesse qui marque les esprits.',
      verdictQuote: '« Une présence douce, sincère et pleine d’attention. »',
      duo: {
        title: 'Onee-san Protectrice',
        note: 'Beaucoup de douceur et une vraie complicité naturelle.'
      },
      nemesis: {
        title: 'Farceur Charismatique',
        note: 'Trop exubérant et adore te pousser sous les projecteurs.'
      }
    },
    'charismatic-trickster': {
      title: 'Farceur Charismatique',
      badge: 'Malin & audacieux',
      tagline: 'Sourire en coin, répartie éclair et toujours une idée derrière la tête.',
      description:
        'Tu sais exactement comment surprendre ton monde : un mélange malin d’audace, d’humour et de flair.',
      verdictQuote: '« Imprévisible, malin et impossible à ignorer ! »',
      duo: {
        title: 'Antihéros Impassible',
        note: 'Tu lances les idées folles ; il garde la tête froide pour assurer derrière.'
      },
      nemesis: {
        title: 'Tsundere au Cœur Tendre',
        note: 'Elle refuse de céder à ton charme (même si ça l’amuse en secret).'
      }
    }
  };

  // Natural idiomatic French for all 15 continuous school-day scenes
  const STORY_FR = {
    1: {
      location: '8h15 · Portail du lycée',
      intro: ['Bienvenue à l’Académie Astralveil ! Moi c’est Sora, je vais te faire visiter pour ta rentrée. Prêt pour ce premier jour ?'],
      choices: [
        { text: 'Regarder d’abord le plan et l’emploi du temps.', reaction: 'Tu t’organises déjà ? Tu aimes bien tout anticiper.' },
        { text: 'Super motivé, ça va être une super journée !', reaction: 'J’adore ton enthousiasme ! On ne va pas s’ennuyer.' },
        { text: 'La remercier chaleureusement de t’accueillir.', reaction: 'Tu es vraiment sympa, je suis contente de te guider !' },
        { text: 'Hocher doucement la tête et observer les lieux.', reaction: 'Plutôt discret et observateur ? Allez, suis-moi !' }
      ]
    },
    2: {
      location: '8h30 · Couloir principal',
      intro: ['Ah, c’est donc toi le nouvel élève ? Bon courage… la plupart craquent dès la première semaine ici.'],
      choices: [
        { text: 'Sourire : « On verra qui tient le mieux. »', reaction: 'Oh, tu as du répondant ! On va voir ça.' },
        { text: 'Lui faire remarquer calmement sa cravate de travers.', reaction: 'H-Hé ! C’est fait exprès, occupe-toi de tes affaires !' },
        { text: 'Rester souriant et lui demander son prénom.', reaction: 'Tu ne t’énerves même pas ? …Moi c’est Milo. Bref.' },
        { text: 'Passer à côté de lui sans rien dire.', reaction: 'Hé ! Ne m’ignore pas comme ça !' }
      ]
    },
    3: {
      location: '8h45 · Devant la classe',
      intro: ['La cloche va sonner ! Dépêche-toi d’entrer — et ne te fais pas d’idées, je ne t’attendais pas !'],
      choices: [
        { text: 'La remercier gentiment d’avoir tenu la porte.', reaction: 'J-Je passais juste par là ! Entre vite !' },
        { text: 'La taquiner un peu parce qu’elle a l’air stressée.', reaction: 'Je ne suis pas stressée, je suis déléguée ! Avance !' },
        { text: 'La rassurer : « Il reste encore deux minutes. »', reaction: 'Mouais… au moins tu fais attention à l’heure.' },
        { text: 'T’installer tranquillement au fond près de la fenêtre.', reaction: 'Attends… tu es déjà assis ? Tu ne perds pas de temps.' }
      ]
    },
    4: {
      location: '10h00 · En classe',
      intro: ['Exposé surprise en groupe ! Personne n’ose vraiment prendre la parole… quel rôle tu prends ?'],
      choices: [
        { text: 'Répartir clairement les tâches pour avancer vite.', reaction: 'Super bien organisé ! Tout le monde s’est tout de suite détendu.' },
        { text: 'Proposer une idée originale pour détendre l’ambiance.', reaction: 'Haha, tout le monde s’est mis à rire et à participer !' },
        { text: 'Demander d’abord son avis à l’élève le plus timide.', reaction: 'C’était vraiment gentil, ça lui a redonné confiance !' },
        { text: 'Faire les recherches de ton côté et partager tes notes.', reaction: 'Discret mais hyper efficace. Beau boulot !' }
      ]
    },
    5: {
      location: '10h45 · Pause dans la cour',
      intro: ['Hé le nouveau, un petit défi pour passer la pause ? Un quiz rapide : le perdant paie le déjeuner !'],
      choices: [
        { text: 'Accepter direct et proposer un dessert en plus.', reaction: 'Là tu me plais ! Que le meilleur gagne !' },
        { text: 'Vérifier les règles d’abord, puis le battre nettement.', reaction: 'Quoi, tu connais déjà tout ça ?! C’est pas juste !' },
        { text: 'Rire et proposer qu’on partage le repas de toute façon.', reaction: 'Tch… dur de rester rivaux si tu es aussi cool.' },
        { text: 'Répondre sans sourciller puis tourner les talons.', reaction: 'Hé ! Tu ne peux pas gagner et partir comme ça !' }
      ]
    },
    6: {
      location: '12h15 · À la cantine',
      intro: ['C’est l’heure de manger ! Il reste une place à trois tables différentes : tu t’assois où ?'],
      choices: [
        { text: 'Avec le club d’échecs qui prépare son tournoi.', reaction: 'Ils veulent déjà tous faire une partie contre toi !' },
        { text: 'Avec la bande animée qui organise la fête du soir.', reaction: 'Le courant passe direct, tu es déjà adopté !' },
        { text: 'Avec l’élève qui mange tout seul près de la fenêtre.', reaction: 'Regarde comme ça lui fait plaisir d’avoir de la compagnie.' },
        { text: 'Prendre un café et monter manger au calme sur la terrasse.', reaction: 'Tranquille, posé, avec une belle vue — ça te correspond bien.' }
      ]
    },
    7: {
      location: '12h45 · Bibliothèque',
      intro: ['Quelqu’un vient de renverser tout un chariot de livres juste avant le retour de la documentaliste. Tu fais quoi ?'],
      choices: [
        { text: 'Les trier par rayon pour tout ranger deux fois plus vite.', reaction: 'Efficace. Tout est remis en ordre avec deux minutes d’avance.' },
        { text: 'En faire un défi chrono pour rigoler un coup.', reaction: 'Méthode un peu folle… mais étonnamment rapide.' },
        { text: 'Aider Yuki en silence sans en faire toute une histoire.', reaction: '…Merci. La plupart des gens seraient juste partis.' },
        { text: 'Lui tendre les derniers livres et repartir calmement.', reaction: 'Simple, calme, sans chichi. J’apprécie.' }
      ]
    },
    8: {
      location: '14h00 · Couloir des clubs',
      intro: ['Aïe… je me suis écorché la main avec ces cartons pour la fête. Regarde pas, je gère très bien toute seule !'],
      choices: [
        { text: 'Prendre le carton le plus lourd et lui tendre un pansement.', reaction: 'H-Hé ! …Bon d’accord, merci pour le pansement.' },
        { text: 'Aller chercher un chariot à roulettes dans le couloir.', reaction: 'Oh… pourquoi je n’y ai pas pensé plus tôt ?' },
        { text: 'Faire une petite blague pour la faire sourire en l’aidant.', reaction: 'Fais attention où tu marches ! …Haha, bon merci.' },
        { text: 'Emporter la moitié devant sans discuter.', reaction: 'Attends-moi ! Pas besoin de faire ton mystérieux…' }
      ]
    },
    9: {
      location: '15h00 · Salle de préparation',
      intro: ['Catastrophe ! Un pot de peinture s’est renversé sur la bannière de la fête, à deux heures de l’ouverture !'],
      choices: [
        { text: 'Transformer la tache en ciel étoilé pour sauver le design.', reaction: 'Génial ! C’est encore plus beau qu’avant !' },
        { text: 'Éponger vite, découper proprement et refaire le lettrage.', reaction: 'Crise évitée, tu as gardé un calme impressionnant !' },
        { text: 'Rassurer d’abord l’élève qui a fait tomber le pot.', reaction: 'Tu l’as consolé avant même de toucher au pinceau.' },
        { text: 'Aller chercher une toile de secours et recommencer au calme.', reaction: 'Zéro panique, zéro reproche… juste de l’efficacité.' }
      ]
    },
    10: {
      location: '15h45 · Gymnase',
      intro: ['On a presque fini les préparatifs — petite partie de ping-pong devant tout le monde ! Prêt à perdre ?'],
      choices: [
        { text: 'Observer son jeu et gagner avec précision.', reaction: 'Impossible… tu as lu tous mes services ! Revanche demain !' },
        { text: 'Tenter des coups spectaculaires pour chauffer la salle.', reaction: 'Arrête de faire le spectacle, tu me voles le public !' },
        { text: 'Jouer détendu et le féliciter sur ses beaux coups.', reaction: 'Pas mal, le nouveau ! C’était vraiment une bonne partie.' },
        { text: 'Marquer un point imparable puis poser tranquillement la raquette.', reaction: 'Attends, c’est tout ?! Pourquoi ça a l’air aussi classe ?!' }
      ]
    },
    11: {
      location: '16h30 · Salle du Conseil',
      intro: ['Deux clubs ont réservé la scène principale au même horaire ce soir. Comme tu es neutre, comment tu tranches ?'],
      choices: [
        { text: 'Partager le créneau avec une transition propre entre les deux.', reaction: 'Juste et concret. Les deux clubs sont d’accord.' },
        { text: 'Leur proposer de fusionner pour un spectacle commun.', reaction: 'Inattendu… et pourtant les deux groupes ont l’air ravis.' },
        { text: 'Donner la priorité au plus petit club qui passe rarement.', reaction: 'Belle décision. Ils méritaient vraiment leur chance.' },
        { text: 'Régler ça en dix secondes à pile ou face.', reaction: 'Zéro dispute, décision immédiate.' }
      ]
    },
    12: {
      location: '17h15 · Sortie sous la pluie',
      intro: ['Super, une grosse averse ! Tiens, partage mon parapluie… je ne veux juste pas que tu tombes malade dès le premier jour !'],
      choices: [
        { text: 'Pencher le parapluie surtout de son côté.', reaction: 'H-Hé, tu vas être trempé ! …Vraiment n’importe quoi.' },
        { text: 'Rire et courir ensemble sous la pluie jusqu’au préau.', reaction: 'Mes chaussures ! …Haha, tu es vraiment impossible !' },
        { text: 'Regarder la météo : « Ça s’arrête dans cinq minutes. »', reaction: 'Ah bien vu… attendons un peu à l’abri alors.' },
        { text: 'Sourire doucement et profiter du calme de la pluie avec elle.', reaction: '…Finalement, regarder tomber la pluie, c’est pas mal.' }
      ]
    },
    13: {
      location: '18h15 · Coulisses',
      intro: ['La pluie est passée et le public attend… mais la sono vient de lâcher juste avant l’ouverture ! Quel est ton réflexe ?'],
      choices: [
        { text: 'Vérifier les câbles un par un et brancher l’ampli de secours.', reaction: 'Câble repéré en vingt secondes. Problème réglé.' },
        { text: 'Prendre un mégaphone et amuser la foule pendant la réparation.', reaction: 'Ils croient que ça fait partie du show. Bien joué.' },
        { text: 'Calmer l’équipe technique qui panique pour qu’elle se concentre.', reaction: 'Grâce à toi ils ont retrouvé leurs moyens tout de suite.' },
        { text: 'Vérifier discrètement le disjoncteur auquel personne n’a pensé.', reaction: 'Un clic et la musique repart. Propre et discret.' }
      ]
    },
    14: {
      location: '19h30 · Fête d’accueil',
      intro: ['La fête est un carton plein et tout le monde s’amuse ! Où est-ce qu’on te retrouve pendant la soirée ?'],
      choices: [
        { text: 'Au milieu de la musique et des animations.', reaction: 'Une vraie boule d’énergie — tout le monde te suit !' },
        { text: 'À discuter avec les nouveaux un peu timides pour les intégrer.', reaction: 'Tu as vraiment le cœur sur la main.' },
        { text: 'À filer un coup de main au stand pour que tout tourne bien.', reaction: 'Fiable et serviable — on ne saurait pas faire sans toi !' },
        { text: 'Sur un balcon calme à admirer les lanternes.', reaction: 'Paisible, posé et bien dans ton élément.' }
      ]
    },
    15: {
      location: '21h00 · Feu d’artifice sur le toit',
      intro: ['Quelle première journée ! Pendant que le feu d’artifice éclaire le ciel, qu’est-ce que tu veux qu’on retienne de toi cette année ?'],
      choices: [
        { text: 'Que je garde la tête froide et trouve toujours la bonne solution.', reaction: 'Posé et brillant. Prêt à découvrir ton KimiType ?' },
        { text: 'Qu’avec moi, chaque journée devient un super souvenir.', reaction: 'Une énergie inoubliable ! Voici ton résultat !' },
        { text: 'Que mes amis peuvent toujours compter sur moi.', reaction: 'Le meilleur allié qu’on puisse rêver. Découvre ta carte !' },
        { text: 'Une petite part de mystère… à eux de me découvrir peu à peu.', reaction: 'Intriguant jusqu’au bout. Voici ton KimiType !' }
      ]
    }
  };

  function init() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'fr') {
        currentLang = saved;
      }
    } catch (_err) {
      currentLang = 'en';
    }
    return currentLang;
  }

  function getLang() {
    return currentLang;
  }

  function setLang(lang) {
    const next = lang === 'fr' ? 'fr' : 'en';
    currentLang = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch (_err) {
      // ignore storage restrictions
    }
    if (typeof document !== 'undefined' && document.documentElement) {
      document.documentElement.lang = next;
    }
    return currentLang;
  }

  function t(key) {
    const dict = UI[currentLang] || UI.en;
    return dict[key] !== undefined ? dict[key] : (UI.en[key] || '');
  }

  function getAxisLabel(axisKey) {
    if (currentLang === 'fr' && AXES_FR[axisKey]) {
      return AXES_FR[axisKey];
    }
    const found = (window.KimiType.AXES || []).find(function (a) { return a.key === axisKey; });
    return found ? found.label : axisKey;
  }

  function getExpressionLabel(exprKey) {
    if (currentLang === 'fr' && EXPRESSIONS_FR[exprKey]) {
      return EXPRESSIONS_FR[exprKey];
    }
    const labels = (window.KimiType.CharacterSVG && window.KimiType.CharacterSVG.EXPRESSION_LABELS) || {};
    return labels[exprKey] || 'Composed';
  }

  function getCharacterRole(charId, fallbackRole) {
    if (currentLang === 'fr' && ROLES_FR[charId]) {
      return ROLES_FR[charId];
    }
    return fallbackRole;
  }

  function getLocalizedArchetype(arch) {
    if (!arch) return arch;
    if (currentLang !== 'fr' || !ARCHETYPES_FR[arch.id]) {
      return arch;
    }
    const tr = ARCHETYPES_FR[arch.id];
    return Object.assign({}, arch, {
      title: tr.title,
      badge: tr.badge,
      tagline: tr.tagline,
      description: tr.description,
      verdictQuote: tr.verdictQuote,
      duo: tr.duo,
      nemesis: tr.nemesis
    });
  }

  function getLocalizedScene(scene) {
    if (!scene) return scene;
    if (currentLang !== 'fr' || !STORY_FR[scene.id]) {
      return scene;
    }
    const tr = STORY_FR[scene.id];
    return Object.assign({}, scene, {
      location: tr.location,
      intro: scene.intro.map(function (line, i) {
        return Object.assign({}, line, { text: tr.intro[i] || line.text });
      }),
      choices: scene.choices.map(function (ch, i) {
        const chTr = tr.choices[i];
        if (!chTr) return ch;
        return Object.assign({}, ch, {
          text: chTr.text,
          reaction: Object.assign({}, ch.reaction, { text: chTr.reaction })
        });
      })
    });
  }

  return {
    init: init,
    getLang: getLang,
    setLang: setLang,
    t: t,
    getAxisLabel: getAxisLabel,
    getExpressionLabel: getExpressionLabel,
    getCharacterRole: getCharacterRole,
    getLocalizedArchetype: getLocalizedArchetype,
    getLocalizedScene: getLocalizedScene
  };
})();
