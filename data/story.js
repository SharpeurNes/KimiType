/* ==========================================================================
   KimiType — 15-Scene Cohesive Story Arc: "First Day at Astralveil Academy"
   A realistic, continuous anime school-day story (8:15 AM to 9:00 PM)
   Cast: sora (Guide), milo (Smug Rival), akane (Tsundere Prefect),
         yuki (Calm Strategist), hana (Warm Event Organizer)
   ========================================================================== */

window.KimiType = window.KimiType || {};

window.KimiType.STORY = [
  {
    id: 1,
    character: 'sora',
    location: '8:15 AM · Front Gate',
    mood: 'twilight',
    intro: [
      {
        expression: 'happy',
        text: 'Welcome to Astralveil Academy! I’m Sora—I’ll show you around for your first day. How are you feeling?'
      }
    ],
    choices: [
      {
        text: 'Check the campus map and schedule first.',
        weights: { strategy: 3, composure: 2 },
        reaction: { expression: 'serious', text: 'Already planning your route? You like staying ahead.' }
      },
      {
        text: 'Ready to make this the best day ever!',
        weights: { chaos: 3, empathy: 1 },
        reaction: { expression: 'happy', text: 'Love that energy! Today is going to be fun.' }
      },
      {
        text: 'Thank her warmly for taking the time.',
        weights: { empathy: 3, composure: 2 },
        reaction: { expression: 'happy', text: 'You’re so polite—glad I volunteered to guide you!' }
      },
      {
        text: 'Just nod quietly and take in the view.',
        weights: { mystery: 3, composure: 1 },
        reaction: { expression: 'teasing', text: 'The quiet mysterious type, huh? Let’s go!' }
      }
    ]
  },
  {
    id: 2,
    character: 'milo',
    location: '8:30 AM · Main Hallway',
    mood: 'twilight',
    intro: [
      {
        expression: 'teasing',
        text: 'So you’re the new transfer? Good luck—most rookies fold in their first week here.'
      }
    ],
    choices: [
      {
        text: 'Smirk back: "Guess I’ll beat your record then."',
        weights: { chaos: 3, strategy: 2 },
        reaction: { expression: 'surprised', text: 'Whoa, bold talk already! We’ll see about that.' }
      },
      {
        text: 'Calmly point out his crooked tie.',
        weights: { composure: 3, strategy: 2 },
        reaction: { expression: 'serious', text: 'H-Hey! That’s called style, mind your business!' }
      },
      {
        text: 'Smile and ask for his name anyway.',
        weights: { empathy: 3, composure: 1 },
        reaction: { expression: 'surprised', text: 'Not even annoyed? ...I’m Milo. Whatever.' }
      },
      {
        text: 'Walk right past without saying a word.',
        weights: { mystery: 3, composure: 2 },
        reaction: { expression: 'serious', text: 'Hey, don’t just ignore me like that!' }
      }
    ]
  },
  {
    id: 3,
    character: 'akane',
    location: '8:45 AM · Classroom Door',
    mood: 'guildhall',
    intro: [
      {
        expression: 'serious',
        text: 'The bell’s about to ring! Hurry up—and don’t get weird ideas, I wasn’t waiting for you!'
      }
    ],
    choices: [
      {
        text: 'Thank her gently for holding the door.',
        weights: { empathy: 3, composure: 2 },
        reaction: { expression: 'surprised', text: 'I-I just happened to stand here! Get inside!' }
      },
      {
        text: 'Tease her about looking nervous.',
        weights: { chaos: 3, strategy: 1 },
        reaction: { expression: 'serious', text: 'I’m not nervous, I’m the class rep! Move!' }
      },
      {
        text: 'Reassure her: "Still two minutes left."',
        weights: { strategy: 3, composure: 2 },
        reaction: { expression: 'neutral', text: 'Hmph... fine. At least you watch the clock.' }
      },
      {
        text: 'Slip smoothly into the back window seat.',
        weights: { mystery: 3, composure: 2 },
        reaction: { expression: 'surprised', text: 'Wait—how did you even cross the room that fast?' }
      }
    ]
  },
  {
    id: 4,
    character: 'hana',
    location: '10:00 AM · Classroom',
    mood: 'conservatory',
    intro: [
      {
        expression: 'surprised',
        text: 'Surprise group project! Everyone in our group is too shy to start—what role do you take?'
      }
    ],
    choices: [
      {
        text: 'Split the tasks clearly so everyone finishes fast.',
        weights: { strategy: 3, composure: 2 },
        reaction: { expression: 'happy', text: 'So organized! Everyone relaxed right away.' }
      },
      {
        text: 'Pitch a wild, creative idea to break the ice.',
        weights: { chaos: 3, empathy: 2 },
        reaction: { expression: 'happy', text: 'Haha, now everybody’s laughing and tossing in ideas!' }
      },
      {
        text: 'Ask the quietest teammate what they think first.',
        weights: { empathy: 3, composure: 2 },
        reaction: { expression: 'happy', text: 'That was so thoughtful—they really lit up!' }
      },
      {
        text: 'Handle the research solo and drop clean notes.',
        weights: { mystery: 3, strategy: 2 },
        reaction: { expression: 'teasing', text: 'Quiet work, top-tier results. Impressive!' }
      }
    ]
  },
  {
    id: 5,
    character: 'milo',
    location: '10:45 AM · Courtyard Break',
    mood: 'twilight',
    intro: [
      {
        expression: 'teasing',
        text: 'Hey newbie, let’s make break interesting. Quick trivia race—loser pays for lunch!'
      }
    ],
    choices: [
      {
        text: 'Accept immediately and raise the stakes.',
        weights: { chaos: 3, strategy: 2 },
        reaction: { expression: 'happy', text: 'Now you’re speaking my language! Game on!' }
      },
      {
        text: 'Check the rules first, then beat him cleanly.',
        weights: { strategy: 3, composure: 2 },
        reaction: { expression: 'surprised', text: 'Wait—you actually read the fine print?! Unfair!' }
      },
      {
        text: 'Laugh and offer to split lunch anyway.',
        weights: { empathy: 3, composure: 2 },
        reaction: { expression: 'neutral', text: 'Tch... fine. Hard to stay rivals with you.' }
      },
      {
        text: 'Give one deadpan answer and walk away.',
        weights: { composure: 3, mystery: 2 },
        reaction: { expression: 'serious', text: 'Hey! You can’t just win and leave!' }
      }
    ]
  },
  {
    id: 6,
    character: 'sora',
    location: '12:15 PM · Cafeteria',
    mood: 'guildhall',
    intro: [
      {
        expression: 'happy',
        text: 'Lunchtime! Three tables have a spare seat—who are you sitting with today?'
      }
    ],
    choices: [
      {
        text: 'The chess club debating their next tournament.',
        weights: { strategy: 3, composure: 2 },
        reaction: { expression: 'serious', text: 'They’re already asking you for a rematch!' }
      },
      {
        text: 'The loud festival crew cracking jokes.',
        weights: { chaos: 3, empathy: 2 },
        reaction: { expression: 'happy', text: 'Instant vibe match—you fit right in!' }
      },
      {
        text: 'The quiet student eating alone by the window.',
        weights: { empathy: 3, mystery: 2 },
        reaction: { expression: 'happy', text: 'Look how happy they are to have company.' }
      },
      {
        text: 'Grab a coffee and head up to the quiet terrace.',
        weights: { mystery: 3, composure: 2 },
        reaction: { expression: 'teasing', text: 'Peace, quiet, and a good view—very you.' }
      }
    ]
  },
  {
    id: 7,
    character: 'yuki',
    location: '12:45 PM · Library',
    mood: 'library',
    intro: [
      {
        expression: 'neutral',
        text: 'Someone knocked over an entire cart of books right before the librarian comes back. What do you do?'
      }
    ],
    choices: [
      {
        text: 'Sort them by call number so it’s done twice as fast.',
        weights: { strategy: 3, mystery: 2 },
        reaction: { expression: 'surprised', text: 'Efficient. Finished with two minutes to spare.' }
      },
      {
        text: 'Turn reshelving into a speed-run challenge.',
        weights: { chaos: 3, empathy: 1 },
        reaction: { expression: 'teasing', text: 'Chaotic method... yet surprisingly effective.' }
      },
      {
        text: 'Help Yuki quietly without making a fuss.',
        weights: { empathy: 3, composure: 2 },
        reaction: { expression: 'happy', text: '...Thank you. Most people just walk away.' }
      },
      {
        text: 'Hand her the top book and slip out calmly.',
        weights: { composure: 3, mystery: 2 },
        reaction: { expression: 'neutral', text: 'Short, calm, zero small talk. I respect that.' }
      }
    ]
  },
  {
    id: 8,
    character: 'akane',
    location: '2:00 PM · Club Corridor',
    mood: 'guildhall',
    intro: [
      {
        expression: 'serious',
        text: 'Ow—scraped my hand on these festival boxes. Don’t stare, I can carry them myself!'
      }
    ],
    choices: [
      {
        text: 'Quietly take the heaviest box and hand her a bandage.',
        weights: { empathy: 3, composure: 2 },
        reaction: { expression: 'surprised', text: 'H-Hey! ...Fine. Thanks for the bandage.' }
      },
      {
        text: 'Grab a rolling cart from down the hall.',
        weights: { strategy: 3, composure: 2 },
        reaction: { expression: 'neutral', text: 'Oh... why didn’t I think of that first?' }
      },
      {
        text: 'Stack them playfully to make her laugh.',
        weights: { chaos: 3, empathy: 2 },
        reaction: { expression: 'happy', text: 'Watch out, you idiot—haha, okay, thanks!' }
      },
      {
        text: 'Carry half ahead silently without arguing.',
        weights: { mystery: 3, composure: 2 },
        reaction: { expression: 'surprised', text: 'Wait up! You don’t have to act so cool about it...' }
      }
    ]
  },
  {
    id: 9,
    character: 'hana',
    location: '3:00 PM · Prep Room',
    mood: 'conservatory',
    intro: [
      {
        expression: 'surprised',
        text: 'Disaster! Paint just spilled across our welcome festival banner—two hours before opening!'
      }
    ],
    choices: [
      {
        text: 'Turn the splash into a starry galaxy design.',
        weights: { chaos: 3, strategy: 2 },
        reaction: { expression: 'happy', text: 'Genius! It looks ten times cooler than before!' }
      },
      {
        text: 'Blot the paint, cut a clean patch, and repaint fast.',
        weights: { strategy: 3, composure: 2 },
        reaction: { expression: 'happy', text: 'Crisis averted—you stayed completely calm!' }
      },
      {
        text: 'Comfort the student who spilled it first.',
        weights: { empathy: 3, composure: 2 },
        reaction: { expression: 'happy', text: 'You stopped their tears before touching the brush.' }
      },
      {
        text: 'Quietly fetch a spare cloth and start over cleanly.',
        weights: { mystery: 3, empathy: 1 },
        reaction: { expression: 'surprised', text: 'No panic, no blame—just pure calm focus.' }
      }
    ]
  },
  {
    id: 10,
    character: 'milo',
    location: '3:45 PM · School Gym',
    mood: 'rooftop',
    intro: [
      {
        expression: 'teasing',
        text: 'Prep’s almost done—time for a quick table tennis match! Ready to lose in front of everyone?'
      }
    ],
    choices: [
      {
        text: 'Read his spin and win with calm precision.',
        weights: { strategy: 3, composure: 2 },
        reaction: { expression: 'surprised', text: 'No way—you read every serve! Rematch tomorrow!' }
      },
      {
        text: 'Go for flashy trick shots to hype the crowd.',
        weights: { chaos: 3, strategy: 2 },
        reaction: { expression: 'serious', text: 'Stop showing off, you’re stealing my crowd!' }
      },
      {
        text: 'Keep the rally fun and compliment his serve.',
        weights: { empathy: 3, chaos: 1 },
        reaction: { expression: 'happy', text: 'Heh, not bad, rookie! That was actually fun.' }
      },
      {
        text: 'Play deadpan, win one point, and drop the paddle.',
        weights: { composure: 3, mystery: 2 },
        reaction: { expression: 'serious', text: 'Wait, that’s it?! Why does that look so cool?!' }
      }
    ]
  },
  {
    id: 11,
    character: 'yuki',
    location: '4:30 PM · Council Room',
    mood: 'library',
    intro: [
      {
        expression: 'neutral',
        text: 'Two clubs both booked the main stage at 7 PM. You’re the neutral voice—how do you settle it?'
      }
    ],
    choices: [
      {
        text: 'Propose a split slot with a smooth transition.',
        weights: { strategy: 3, empathy: 2 },
        reaction: { expression: 'neutral', text: 'Fair and practical. Both sides agreed instantly.' }
      },
      {
        text: 'Suggest they team up for a wild mashup show.',
        weights: { chaos: 3, empathy: 2 },
        reaction: { expression: 'surprised', text: 'Unexpected... yet both clubs look excited.' }
      },
      {
        text: 'Give the slot to the smaller club that rarely gets it.',
        weights: { empathy: 3, mystery: 1 },
        reaction: { expression: 'happy', text: 'Kind verdict. They genuinely needed the chance.' }
      },
      {
        text: 'Settle it in ten seconds with a clean coin toss.',
        weights: { composure: 3, mystery: 2 },
        reaction: { expression: 'teasing', text: 'Zero drama, instant resolution.' }
      }
    ]
  },
  {
    id: 12,
    character: 'akane',
    location: '5:15 PM · Rainy Entrance',
    mood: 'conservatory',
    intro: [
      {
        expression: 'surprised',
        text: 'Great, a sudden downpour! Share my umbrella—I just don’t want you catching a cold on day one!'
      }
    ],
    choices: [
      {
        text: 'Tilt the umbrella mostly over her shoulder.',
        weights: { empathy: 3, composure: 2 },
        reaction: { expression: 'surprised', text: 'H-Hey, you’re getting soaked! ...Idiot.' }
      },
      {
        text: 'Laugh and sprint through the rain together.',
        weights: { chaos: 3, empathy: 2 },
        reaction: { expression: 'happy', text: 'Wait, my shoes—haha, you’re impossible!' }
      },
      {
        text: 'Check the radar: "It clears up in five minutes."',
        weights: { strategy: 3, composure: 2 },
        reaction: { expression: 'neutral', text: 'Oh... good call. Let’s wait under the awning.' }
      },
      {
        text: 'Smile faintly and enjoy the quiet rain with her.',
        weights: { mystery: 3, empathy: 2 },
        reaction: { expression: 'happy', text: '...Okay, watching the rain isn’t so bad.' }
      }
    ]
  },
  {
    id: 13,
    character: 'yuki',
    location: '6:15 PM · Backstage',
    mood: 'clocktower',
    intro: [
      {
        expression: 'serious',
        text: 'The rain stopped, the crowd is ready... and the sound system just died right before opening. Your move?'
      }
    ],
    choices: [
      {
        text: 'Trace the cables methodically and swap the backup amp.',
        weights: { strategy: 3, composure: 2 },
        reaction: { expression: 'happy', text: 'Found the loose cable in twenty seconds. Clean fix.' }
      },
      {
        text: 'Grab a megaphone and hype the crowd while they fix it.',
        weights: { chaos: 3, empathy: 2 },
        reaction: { expression: 'surprised', text: 'They think it’s part of the show. Brilliant stall.' }
      },
      {
        text: 'Reassure the panicked tech crew so they can focus.',
        weights: { empathy: 3, composure: 2 },
        reaction: { expression: 'happy', text: 'Steady leadership—they fixed it right away.' }
      },
      {
        text: 'Quietly flip the hidden breaker nobody checked.',
        weights: { mystery: 3, strategy: 2 },
        reaction: { expression: 'teasing', text: 'One click, problem solved. Classic.' }
      }
    ]
  },
  {
    id: 14,
    character: 'hana',
    location: '7:30 PM · Welcome Festival',
    mood: 'guildhall',
    intro: [
      {
        expression: 'happy',
        text: 'The festival is packed and everyone’s having a blast! Where can I find you tonight?'
      }
    ],
    choices: [
      {
        text: 'Right in the middle of the music and games.',
        weights: { chaos: 3, empathy: 2 },
        reaction: { expression: 'happy', text: 'Pure energy—everyone naturally gathers around you!' }
      },
      {
        text: 'Checking that shy newcomers feel welcome.',
        weights: { empathy: 3, composure: 2 },
        reaction: { expression: 'happy', text: 'You’ve got the warmest heart at this school.' }
      },
      {
        text: 'Helping keep the snack stand running smoothly.',
        weights: { strategy: 3, empathy: 2 },
        reaction: { expression: 'happy', text: 'Organized AND helpful—we’d be lost without you!' }
      },
      {
        text: 'Watching the lantern lights from a quiet balcony.',
        weights: { mystery: 3, composure: 2 },
        reaction: { expression: 'teasing', text: 'Peaceful, starry, and right in your element.' }
      }
    ]
  },
  {
    id: 15,
    character: 'sora',
    location: '9:00 PM · Rooftop Fireworks',
    mood: 'verdict',
    intro: [
      {
        expression: 'happy',
        text: 'What a first day! As the fireworks light up the sky, what do you want people to remember about you?'
      }
    ],
    choices: [
      {
        text: 'That I stay calm and always find the smart way out.',
        weights: { strategy: 3, composure: 2 },
        reaction: { expression: 'serious', text: 'Sharp and dependable. Ready for your KimiType?' }
      },
      {
        text: 'That every day around me turns into a great story.',
        weights: { chaos: 3, empathy: 1, strategy: 1 },
        reaction: { expression: 'happy', text: 'Unforgettable vibes! Let’s reveal your card!' }
      },
      {
        text: 'That my friends can always count on me.',
        weights: { empathy: 3, composure: 2 },
        reaction: { expression: 'happy', text: 'The best kind of ally. Here’s your KimiType!' }
      },
      {
        text: 'A little mystery—let them figure me out over time.',
        weights: { mystery: 3, composure: 1, empathy: 1 },
        reaction: { expression: 'teasing', text: 'Intriguing till the very end. Behold your card!' }
      }
    ]
  }
];
