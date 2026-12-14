/* ==========================================================================
   KimiType — Internationalization (EN default / FR full translation)
   ========================================================================== */

window.KimiType = window.KimiType || {};

window.KimiType.I18N = (function () {
  const STORAGE_KEY = 'kimitype_lang_v1';
  let currentLang = 'en';

  const UI = {
    en: {
      pageTitle: 'KimiType — A Visual Novel Personality & Archetype Quiz',
      eyebrow: 'ASTRALVEIL ACADEMY // ROUTE 01',
      subtitle: 'A Visual Novel Personality & Archetype Quiz',
      hookHtml:
        'Wake up at midnight inside <strong>Astralveil Academy</strong>. Meet five chaotic students, survive <strong>15 quick dilemmas</strong>, and unlock your downloadable anime archetype card.',
      startBtn: 'Start Route',
      metaScenes: '<strong>15</strong> Quick Scenes',
      metaCast: '<strong>5</strong> Academy Cast',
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
      pageTitle: 'KimiType — Quiz de Personnalité & Archétype Visual Novel',
      eyebrow: 'ACADÉMIE ASTRALVEIL // ROUTE 01',
      subtitle: 'Un Quiz de Personnalité & Archétype façon Visual Novel',
      hookHtml:
        'Réveille-toi à minuit à <strong>l’Académie Astralveil</strong>. Rencontre cinq élèves hauts en couleur, survis à <strong>15 dilemmes rapides</strong> et débloque ta carte d’archétype anime à télécharger.',
      startBtn: 'Lancer la Route',
      metaScenes: '<strong>15</strong> Scènes Rapides',
      metaCast: '<strong>5</strong> Personnages',
      metaArchetypes: '<strong>8</strong> Archétypes Anime',
      sceneLabel: 'Scène',
      restartTitle: 'Retour à l’écran titre',
      hintTyping: 'Clique n’importe où pour finir',
      hintChoose: 'Choisis ta réponse',
      hintContinue: 'Clique n’importe où pour continuer',
      hintReveal: 'Clique n’importe où pour révéler ton KimiType',
      verdictPill: 'TON VRAI ARCHÉTYPE',
      cardBrand: 'Carte de Profil KimiType',
      cardBrandUpper: 'CARTE DE PROFIL KIMITYPE',
      cardFooter: 'KimiType • Quiz Visual Novel & Archétype',
      astralArchive: 'ARCHIVE ASTRALE',
      astralCrest: 'Blason Astral',
      iconicResonance: 'Résonance Iconique',
      iconicResonanceUpper: 'RÉSONANCE ICONIQUE',
      statsTitle: 'Analyse de Résonance',
      statsTitleUpper: 'ANALYSE DE RÉSONANCE',
      duoLabel: '✦ Meilleur Duo',
      duoLabelUpper: '✦ MEILLEUR DUO',
      nemesisLabel: '⚡ Némésis Naturel',
      nemesisLabelUpper: '⚡ NÉMÉSIS NATUREL',
      downloadBtn: 'Télécharger la Carte',
      playAgainBtn: 'Rejouer',
      toastGenerating: 'Génération de ta carte PNG...',
      toastSaved: 'Carte de profil enregistrée en PNG !',
      toastError: 'Impossible d’exporter l’image — réessaie.'
    }
  };

  const AXES_FR = {
    strategy: 'Stratégie',
    chaos: 'Chaos',
    empathy: 'Empathie',
    composure: 'Sang-froid',
    mystery: 'Mystère'
  };

  const EXPRESSIONS_FR = {
    neutral: 'Calme',
    happy: 'Ravi',
    surprised: 'Surpris',
    teasing: 'Moqueur',
    serious: 'Sérieux'
  };

  const ROLES_FR = {
    sora: 'Archiviste d’Astralveil',
    milo: 'Rival Arrogant',
    akane: 'Préfète Tsundere',
    yuki: 'Bibliothécaire Kuudere',
    hana: 'Senpai du Conservatoire'
  };

  const ARCHETYPES_FR = {
    'calculating-kuudere': {
      title: 'Kuudere Calculateur',
      badge: 'Tacticien Glacial',
      tagline: 'Trois coups d’avance, zéro mot superflu.',
      description:
        'Calme, vif et toujours trois coups d’avance — tu zappes le drama et domines le plateau sans hausser la voix.',
      verdictQuote: '« Tu avais lu toute la partie avant même le premier coup. »',
      duo: {
        title: 'Onee-san Protectrice',
        note: 'Elle gère l’humain, tu orchestres le plan parfait.'
      },
      nemesis: {
        title: 'Genki Chaotique',
        note: 'Imprévisible, ne lit aucun plan, gagne quand même.'
      }
    },
    'chaotic-genki': {
      title: 'Genki Chaotique',
      badge: 'Électron Libre',
      tagline: 'Zéro plan, cœur immense, 100 % énergie de héros.',
      description:
        'De pures étincelles de protagoniste — tu ouvres chaque porte fermée avec des confettis et transformes le chaos en magie.',
      verdictQuote: '« Deux règles brisées, zéro regret, 100 % bonne humeur ! »',
      duo: {
        title: 'Tsundere au Cœur Tendre',
        note: 'Tu crées l’aventure ; elle prévoit secrètement les snacks.'
      },
      nemesis: {
        title: 'Kuudere Calculateur',
        note: 'Son plan en 40 étapes n’a pas survécu à ton étape 1.'
      }
    },
    'soft-hearted-tsundere': {
      title: 'Tsundere au Cœur Tendre',
      badge: 'Épines & Cœur d’Or',
      tagline: 'Répliques piquantes dehors, loyauté absolue dedans.',
      description:
        'Tout en répliques piquantes dehors — et pourtant le premier à veiller toute la nuit pour aider tes amis.',
      verdictQuote: '« Tu as joué les indifférents, mais ton cœur t’a trahi ! »',
      duo: {
        title: 'Genki Chaotique',
        note: 'Chambrage non-stop et soutien sans faille.'
      },
      nemesis: {
        title: 'Farceur Charismatique',
        note: 'Sait toujours quel bouton presser pour te faire rougir.'
      }
    },
    'midnight-solitary-mage': {
      title: 'Mage Solitaire de Minuit',
      badge: 'Érudit Nocturne',
      tagline: 'Collectionneur de secrets pendant que le monde dort.',
      description:
        'Indépendant, fin observateur et discrètement brillant — tu désamorces les tempêtes avec une sagesse rare.',
      verdictQuote: '« Sage, insaisissable et un brin mystique. »',
      duo: {
        title: 'Dandere Rêveur',
        note: 'Silences complices sous les étoiles, zéro pression.'
      },
      nemesis: {
        title: 'Genki Chaotique',
        note: 'A débarqué dans ton sanctuaire calme à 2h du matin.'
      }
    },
    'protective-onee-san': {
      title: 'Onee-san Protectrice',
      badge: 'Gardienne de Velours',
      tagline: 'Sourire doux, nerf d’acier, gardienne de ton groupe.',
      description:
        'Chaleur naturelle et calme olympien — tout le monde respire mieux près de toi, gare à qui touche aux tiens.',
      verdictQuote: '« Chaque pièce s’apaise dès que tu y entres. »',
      duo: {
        title: 'Dandere Rêveur',
        note: 'Tu offres le refuge où sa douceur peut enfin briller.'
      },
      nemesis: {
        title: 'Antihéros Impassible',
        note: 'Refuse ton aide, fait cavalier seul, revient blessé.'
      }
    },
    'deadpan-antihero': {
      title: 'Antihéros Impassible',
      badge: 'Loup Solitaire',
      tagline: 'Humour sec, réflexes affûtés, zéro blabla.',
      description:
        'Tolérance zéro pour le blabla — pendant les grands discours, tu as déjà réglé la crise et pris un café noir.',
      verdictQuote: '« Imperturbable face à une éclipse. Respect total. »',
      duo: {
        title: 'Kuudere Calculateur',
        note: 'Un seul regard suffit pour valider tout un plan.'
      },
      nemesis: {
        title: 'Onee-san Protectrice',
        note: 'Veut te forcer à te reposer. Très déstabilisant.'
      }
    },
    'dreamy-dandere': {
      title: 'Dandere Rêveur',
      badge: 'Empathe Stellaire',
      tagline: 'Regard doux, toute une galaxie derrière les yeux.',
      description:
        'Discret, intuitif et secrètement courageux — tu perçois chaque émotion cachée que tous les autres ratent.',
      verdictQuote: '« Pas feutrés, intuition fine, cœur d’étoile. »',
      duo: {
        title: 'Onee-san Protectrice',
        note: 'Douceur bienveillante et intuition en parfaite harmonie.'
      },
      nemesis: {
        title: 'Farceur Charismatique',
        note: 'Trop bruyant, trop théâtral, veut toujours te mettre sur scène.'
      }
    },
    'charismatic-trickster': {
      title: 'Farceur Charismatique',
      badge: 'Fantôme de Velours',
      tagline: 'Sourire malicieux, esprit vif, un as dans la manche.',
      description:
        'Esprit éclair et charme redoutable — tu plies juste assez les règles pour voler la vedette à chaque scène.',
      verdictQuote: '« Brillant, malicieux et impossible à prévoir ! »',
      duo: {
        title: 'Antihéros Impassible',
        note: 'Tu crées le spectacle ; il soupire et efface les traces.'
      },
      nemesis: {
        title: 'Tsundere au Cœur Tendre',
        note: 'Jure être immunisée à ton charme (en criant très fort).'
      }
    }
  };

  // French translations indexed by scene.id (1..15)
  const STORY_FR = {
    1: {
      location: 'Cour Étoilée',
      intro: ['Oups, tu t’es réveillé sous les lanternes de minuit — et ton parchemin est vierge ! Ton premier réflexe ?'],
      choices: [
        { text: 'Repérer les sorties et lire les règles.', reaction: 'Direct en mode détective ? Sacré instinct.' },
        { text: 'Réclamer le dortoir le plus stylé.', reaction: 'Haha, audacieux trente secondes après le réveil !' },
        { text: 'Lui demander d’abord si elle va bien.', reaction: 'Oh, tu prends de mes nouvelles ? Déjà mon transfert préféré.' },
        { text: 'Fixer la lune en silence.', reaction: 'Silence total de protagoniste... ok, j’ai des frissons.' }
      ]
    },
    2: {
      location: 'Portail de l’Académie',
      intro: ['Hé, déjà perdu, le bleu ? Je parie que tu tiens même pas une semaine ici.'],
      choices: [
        { text: 'Sourire et doubler son pari.', reaction: 'Tch — t’as du cran, hein ? Ça me plaît !' },
        { text: 'Lui signaler calmement sa cravate tordue.', reaction: 'Q-Quoi ?! Ma cravate c’est du style, tais-toi !' },
        { text: 'Lui sourire et demander son prénom.', reaction: 'Hein ? Tu t’énerves même pas ? Bizarre...' },
        { text: 'Passer devant sans dire un mot.', reaction: 'Hé ! Ne m’ignore pas, espèce de mystérieux !' }
      ]
    },
    3: {
      location: 'Couloir Principal',
      intro: ['H-Hé ! Tu es en retard — p-pas que je t’attendais ou quoi que ce soit !'],
      choices: [
        { text: 'La remercier sincèrement d’avoir attendu.', reaction: 'J-J’ai littéralement dit que je n’attendais pas ! Baka !' },
        { text: 'La taquiner parce qu’elle rougit.', reaction: 'Il fait juste chaud ici ! Avance !' },
        { text: 'Lui montrer un raccourci plus rapide.', reaction: 'Hmph... ok, ça fait vraiment gagner cinq minutes.' },
        { text: 'Lui tendre un mystérieux pass doré.', reaction: 'Attends — où tu as trouvé un pass d’or pareil ?!' }
      ]
    },
    4: {
      location: 'Hall Néon de la Guilde',
      intro: ['Oh non ! Un chaudron fou inonde le hall de mousse pailletée — vite, on fait quoi ?'],
      choices: [
        { text: 'Couper la valve proprement.', reaction: 'Si calme et précis ! Pas même une goutte sur tes manches.' },
        { text: 'Surfer la mousse sur un balai.', reaction: 'Haha, tout le monde a arrêté de paniquer et t’applaudit !' },
        { text: 'Protéger les premières années paniqués.', reaction: 'Un vrai protecteur — ils t’adorent déjà.' },
        { text: 'Disparaître discrètement dans l’ombre.', reaction: 'Volatilisé sans laisser de trace ! Zéro drama, je respecte.' }
      ]
    },
    5: {
      location: 'Bibliothèque Lunaire',
      intro: ['Ce coffre ne s’ouvre que si tu offres un secret à la gargouille. À toi.'],
      choices: [
        { text: 'Trouver une faille dans son serment.', reaction: 'Efficace. Tu viens de piéger un sort vieux de 400 ans.' },
        { text: 'Inventer un complot de chats secrets.', reaction: '...Elle t’a cru. Remarquablement chaotique.' },
        { text: 'Avouer que tu veux de vrais amis.', reaction: 'Sincérité rare. Même la pierre s’attendrit.' },
        { text: 'La fixer en silence jusqu’à ce qu’elle cède.', reaction: 'Dix secondes de silence glacial. Elle a plié. Impressionnant.' }
      ]
    },
    6: {
      location: 'Cafétéria Crépusculaire',
      intro: ['Une gorgée de cet Élixir Mystère et je paie ton repas tout le mois. T’as peur ?'],
      choices: [
        { text: 'L’avaler cul sec sans hésiter.', reaction: 'Attends — tes cheveux brillent ?! Bon, je paie !' },
        { text: 'Échanger nos verres dès qu’il cligne.', reaction: 'Pffft — pourquoi le MIEN a goût de citron électrique ?!' },
        { text: 'Refuser et lui offrir un soda melon.', reaction: 'Hmph... bon, le soda melon c’est pas mauvais.' },
        { text: 'Siroter un café noir sans ciller.', reaction: 'Rha, arrête d’avoir l’air plus cool que moi !' }
      ]
    },
    7: {
      location: 'Toit Étoilé',
      intro: ['L’équipe de Milo défie notre club ! Aide-moi à préparer le plan — pas que j’aie besoin de toi !'],
      choices: [
        { text: 'Tracer une contre-stratégie tout de suite.', reaction: 'Waouh... ce plan est franchement brillant !' },
        { text: 'Proposer une embuscade aux confettis.', reaction: 'C’est ridicule — attends, Milo DÉTESTE les paillettes...' },
        { text: 'Soigner d’abord sa main écorchée.', reaction: 'N-Ne mets pas un pansement comme ça ! ...Merci.' },
        { text: 'Promettre de gérer Milo en solo.', reaction: 'Ne joue pas au loup solitaire ! ...Bon, gagne au moins.' }
      ]
    },
    8: {
      location: 'Conservatoire Arcanique',
      intro: ['Un nouveau a changé la carpe de cristal du Directeur en boule disco avant l’inspection !'],
      choices: [
        { text: 'Rassurer l’élève et inverser le sort.', reaction: 'Doux et posé — crise réglée avec le sourire !' },
        { text: 'Réécrire deux runes sur le champ.', reaction: 'Tu viens de débugger un sort en dix secondes ?!' },
        { text: 'Présenter ça comme une "Expo d’Art".', reaction: 'Incroyable — le Directeur a applaudi !' },
        { text: 'Glisser discrètement une perle lunaire.', reaction: 'Attends — comment tu avais une perle lunaire antique ?!' }
      ]
    },
    9: {
      location: 'Observatoire Astral',
      intro: ['Deux guildes rivales réclament cette boussole stellaire. À toi de trancher.'],
      choices: [
        { text: 'Créer un planning partagé équitable.', reaction: 'Équilibré et logique. Les deux camps acceptent.' },
        { text: 'Tirer à pile ou face théâtralement.', reaction: 'Chaotique... et bizarrement, personne ne conteste le destin.' },
        { text: 'La confier à la plus petite guilde.', reaction: 'Un verdict juste. Ils en avaient le plus besoin.' },
        { text: 'La garder toi-même jusqu’à l’aube.', reaction: 'Froid, décisif et intriguant.' }
      ]
    },
    10: {
      location: 'Salon de Minuit',
      intro: ['Heure libre ! Pas de quête, pas de cloche — comment tu passes ta pause de minuit ?'],
      choices: [
        { text: 'Battre le Club Stratégie au shogi.', reaction: 'Impitoyable même en pause. Respect.' },
        { text: 'Lancer un karaoké interdit sur le toit.', reaction: 'Je viens ! Garde-moi un duo !' },
        { text: 'Discuter avec un première année timide.', reaction: 'Tu mets tout le monde à l’aise sans même forcer.' },
        { text: 'Lire des grimoires oubliés seul.', reaction: 'Ambiance oiseau de nuit mystérieux — très toi.' }
      ]
    },
    11: {
      location: 'Cour des Duels',
      intro: ['Attrape ! Un duel rapide à l’épée en bois devant tout le monde — prêt à perdre ?'],
      choices: [
        { text: 'Le défier à pierre-feuille-ciseaux.', reaction: 'A-Attends pourquoi je stresse sur pierre-feuille-ciseaux ?!' },
        { text: 'Le désarmer en un mouvement propre.', reaction: 'Hein — mon épée ?! Ok, revanche demain !' },
        { text: 'Esquiver avec style et saluer la foule.', reaction: 'Arrête de voler ma vedette, frimeur !' },
        { text: 'Refuser calmement : « Pas nécessaire. »', reaction: 'Gah ! Pourquoi ça sonne aussi classe ?!' }
      ]
    },
    12: {
      location: 'Balcon sous la Pluie',
      intro: ['I-Il pleut des cordes ! Partage mon parapluie — je veux juste pas que tu ruines ma garde !'],
      choices: [
        { text: 'Pencher le parapluie surtout sur elle.', reaction: 'H-Hé, ton épaule est trempée ! ...Idiot.' },
        { text: 'Sauter droit dans une flaque.', reaction: 'Gah, mes bottes — haha, ok, arrête !' },
        { text: 'Prédire l’éclaircie dans trois minutes.', reaction: 'Attends... il ne pleut plus ?! T’es sorcier ?' },
        { text: 'Sourire doucement et filer dans la brume.', reaction: 'A-Attends, ne disparais pas de façon dramatique !' }
      ]
    },
    13: {
      location: 'Balcon du Clocher',
      intro: ['Un fantôme d’éclipse a bloqué les rouages du clocher. Une seule Clé Stellaire. Ton plan ?'],
      choices: [
        { text: 'Poser un leurre et frapper pile à temps.', reaction: 'Piège propre. Les rouages tournent à nouveau.' },
        { text: 'Attendre en silence pour un coup unique.', reaction: 'Zéro geste inutile. Sang-froid exemplaire.' },
        { text: 'Apprivoiser doucement le fantôme solitaire.', reaction: 'Il s’est blotti sur ta manche... fascinant.' },
        { text: 'Courir sur les poutres pour faire diversion.', reaction: 'Téméraire — mais un travail d’équipe efficace.' }
      ]
    },
    14: {
      location: 'Pont des Lanternes',
      intro: ['Les cloches sonnent et tout le monde fête ça ! On te trouve où pendant la soirée ?'],
      choices: [
        { text: 'En plein milieu de la piste de danse.', reaction: 'Pur rayon de soleil ! Tout le monde gravite autour de toi.' },
        { text: 'À veiller à ce que personne reste seul.', reaction: 'Le cœur le plus chaleureux d’Astralveil, vraiment.' },
        { text: 'À regarder les feux depuis le toit.', reaction: 'Paisible, étoilé et délicieusement insaisissable.' },
        { text: 'À gérer le stand de snacks sans stress.', reaction: 'Organisé ET attentionné — on s’effondrerait sans toi !' }
      ]
    },
    15: {
      location: 'Salle des Miroirs',
      intro: ['Dernière question avant que le Miroir Astral scelle ta carte : que veux-tu qu’on retienne de toi ?'],
      choices: [
        { text: 'Que je trouve toujours le coup gagnant.', reaction: 'Aiguisé jusqu’à la dernière image. Prêt pour ta carte ?' },
        { text: 'Que je transforme chaque nuit en folie.', reaction: 'Énergie inoubliable ! Ta carte se scelle maintenant !' },
        { text: 'Que je n’abandonne jamais les miens.', reaction: 'Un cœur en or. Le miroir s’illumine pour toi !' },
        { text: 'Que je laisse un mystère fascinant.', reaction: 'Énigmatique jusqu’au générique. Voici ton KimiType !' }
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
