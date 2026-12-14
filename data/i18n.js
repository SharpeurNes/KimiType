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
      hintTyping: 'Tap to complete',
      hintChoose: 'Pick a choice',
      hintContinue: 'Tap to continue',
      hintReveal: 'Tap to reveal your KimiType',
      verdictPill: 'DOSSIER SEALED // FINAL VERDICT',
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
      hintTyping: 'Clique pour finir',
      hintChoose: 'Choisis une réponse',
      hintContinue: 'Clique pour continuer',
      hintReveal: 'Clique pour révéler ton KimiType',
      verdictPill: 'DOSSIER SCELLÉ // VERDICT FINAL',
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
        'Tu lis une salle bondée comme un échiquier pendant que les autres débattent encore des règles. Imperturbable sous pression et allergique aux drames inutiles, tu gardes ton jeu caché — mais ceux qui gagnent ta confiance découvrent un allié redoutablement fiable.',
      verdictQuote:
        '« Honnêtement, tu avais déjà décodé mon système dès la scène 3. Impressionnant — et un peu flippant. Voici ton dossier, Kuudere Calculateur. »',
      duo: {
        title: 'Onee-san Protectrice',
        note: 'Elle gère l’humain pendant que tu orchestres le plan parfait — un duo imbattable.'
      },
      nemesis: {
        title: 'Genki Chaotique',
        note: 'Impossible à prévoir, refuse de lire le plan, gagne quand même par miracle.'
      }
    },
    'chaotic-genki': {
      title: 'Genki Chaotique',
      badge: 'Électron Libre',
      tagline: 'Zéro plan, cœur immense, 100 % énergie de protagoniste.',
      description:
        'Pour toi, chaque porte fermée est une invitation à l’ouvrir avec des confettis. Porté par un enthousiasme contagieux, des instincts discutables et une vraie bienveillance, tu transformes chaque détour catastrophique en meilleur souvenir de la soirée.',
      verdictQuote:
        '« Mon carnet fume, deux règles ont été réécrites en direct et je souris quand même. Un seul verdict possible — Genki Chaotique ! »',
      duo: {
        title: 'Tsundere au Cœur Tendre',
        note: 'Tu l’entraînes dans des plans absurdes ; elle prévoit secrètement des snacks pour deux.'
      },
      nemesis: {
        title: 'Kuudere Calculateur',
        note: 'Il avait un plan en 40 étapes. Tu as trébuché à la première et résolu la quarantième.'
      }
    },
    'soft-hearted-tsundere': {
      title: 'Tsundere au Cœur Tendre',
      badge: 'Épines & Cœur d’Or',
      tagline: 'Répliques piquantes dehors, loyauté absolue dedans.',
      description:
        'Tu fais semblant de t’en moquer — juste avant de passer une nuit blanche pour réparer la bêtise d’un ami. Exigeant et vif d’esprit, tu sembles redoutable au premier regard, mais quiconque observe bien capte vite ta gentillesse derrière chaque soupir.',
      verdictQuote:
        '« Eh, ne croise pas les bras tout de suite ! Tu as joué les indifférents, mais ton score d’empathie brillait déjà. Pur Tsundere au Cœur Tendre. »',
      duo: {
        title: 'Genki Chaotique',
        note: 'Chambrage non-stop, zéro ennui, et toujours les premiers à se défendre.'
      },
      nemesis: {
        title: 'Farceur Charismatique',
        note: 'Il connaît exactement le bouton sur lequel appuyer juste pour te voir rougir.'
      }
    },
    'midnight-solitary-mage': {
      title: 'Mage Solitaire de Minuit',
      badge: 'Érudit Nocturne',
      tagline: 'Collectionneur de savoirs oubliés pendant que le monde dort.',
      description:
        'Tu préfères les bibliothèques au clair de lune, les mystères anciens et les discussions qui évitent le bavardage inutile. Indépendant et subtilement brillant, tu résous les crises avec une sagesse hors norme qui intrigue tout le monde.',
      verdictQuote:
        '« Le Miroir Astral a reconnu ta fréquence instantanément. Sage, insaisissable et un brin mystique — bienvenue, Mage Solitaire de Minuit. »',
      duo: {
        title: 'Dandere Rêveur',
        note: 'Silences confortables, étoiles partagées et aucune obligation de faire la conversation.'
      },
      nemesis: {
        title: 'Genki Chaotique',
        note: 'Il a défoncé la porte de ton sanctuaire silencieux à 2h du matin avec un mégaphone.'
      }
    },
    'protective-onee-san': {
      title: 'Onee-san Protectrice',
      badge: 'Gardienne de Velours',
      tagline: 'Sourire doux, nerf d’acier, redoutable si on touche à tes proches.',
      description:
        'Tu dégages une chaleur naturelle et une assurance calme partout où tu passes. Les autres respirent mieux à tes côtés : tu repères qui se sent exclu, apaises les tensions avec grâce et traces une ligne infranchissable dès qu’on menace les tiens.',
      verdictQuote:
        '« Après chaque crise, tout le monde repartait apaisé — et un peu admiratif. L’académie a vraiment besoin de toi, Onee-san Protectrice. »',
      duo: {
        title: 'Dandere Rêveur',
        note: 'Tu offres le refuge bienveillant où son talent discret peut enfin briller.'
      },
      nemesis: {
        title: 'Antihéros Impassible',
        note: 'Refuse ton thé, jure de travailler seul, revient aussitôt avec une égratignure.'
      }
    },
    'deadpan-antihero': {
      title: 'Antihéros Impassible',
      badge: 'Loup Solitaire',
      tagline: 'Humour sec, réflexes affûtés, tolérance zéro pour le blabla.',
      description:
        'Pendant que les autres livrent un discours de cinq minutes sur le destin, tu as déjà réglé le problème et coulé un café noir. Cynique en surface mais fidèle à ton propre code, tes répliques sèches frappent plus fort que n’importe quelle attaque ultime.',
      verdictQuote:
        '« Tu as tenu tête à une éclipse, un rival et une gargouille sans même hausser un sourcil. Respect. Ta carte affiche : Antihéros Impassible. »',
      duo: {
        title: 'Kuudere Calculateur',
        note: 'Deux esprits capables de valider un plan entier d’un simple haussement de sourcil.'
      },
      nemesis: {
        title: 'Onee-san Protectrice',
        note: 'Insiste pour que tu te reposes et manges un vrai repas. Très déstabilisant.'
      }
    },
    'dreamy-dandere': {
      title: 'Dandere Rêveur',
      badge: 'Empathe Stellaire',
      tagline: 'Observateur discret avec toute une galaxie derrière le regard.',
      description:
        'Tu préfères contempler les constellations plutôt que réclamer la scène, mais tu captes chaque émotion subtile que les autres ratent. Doux, imaginatif et secrètement courageux quand tout se joue, tu laisses une lueur inoubliable autour de toi.',
      verdictQuote:
        '« Pas feutrés, intuition redoutable et un cœur plus grand que le clocher. Le miroir s’est illuminé pour toi — Dandere Rêveur. »',
      duo: {
        title: 'Onee-san Protectrice',
        note: 'Douceur bienveillante et intuition délicate — une alchimie purement réconfortante.'
      },
      nemesis: {
        title: 'Farceur Charismatique',
        note: 'Beaucoup trop bruyant, trop théâtral, et essaie toujours de te pousser sur scène.'
      }
    },
    'charismatic-trickster': {
      title: 'Farceur Charismatique',
      badge: 'Fantôme de Velours',
      tagline: 'Sourire malicieux, esprit vif, toujours un as dans la manche.',
      description:
        'Pour toi, les règles sont surtout des suggestions créatives — surtout quand les contourner a autant de panache. Mélangeant tactique éclair et malice théâtrale, tu fais rire tes amis, douter tes rivaux et briller chaque scène.',
      verdictQuote:
        '« Je jure que tu as fait un clin d’œil au Miroir Astral pour gratter des points bonus. Brillant, malicieux et stylé — Farceur Charismatique ! »',
      duo: {
        title: 'Antihéros Impassible',
        note: 'Tu crées le chaos théâtral ; il soupire bruyamment et efface les traces.'
      },
      nemesis: {
        title: 'Tsundere au Cœur Tendre',
        note: 'Totalement immunisée à ton charme — du moins, elle le crie très fort.'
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
