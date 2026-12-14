/* ==========================================================================
   KimiType — 15 Snappy Multi-Character Visual Novel Scenes
   Cast: sora (Guide), milo (Smug Blond Brat), akane (Tsundere),
         yuki (Kuudere Mage), hana (Warm Onee-san)
   ========================================================================== */

window.KimiType = window.KimiType || {};

window.KimiType.STORY = [
  {
    id: 1,
    character: 'sora',
    location: 'Starlit Courtyard',
    mood: 'twilight',
    intro: [
      {
        expression: 'surprised',
        text: 'Whoa, you woke up under the midnight lanterns—and your transfer scroll is blank! What is your first move?'
      }
    ],
    choices: [
      {
        text: 'Scan the exits and check the rules.',
        weights: { strategy: 3, composure: 2 },
        reaction: { expression: 'serious', text: 'Straight into detective mode? Sharp instincts.' }
      },
      {
        text: 'Claim the coolest dorm immediately.',
        weights: { chaos: 3, empathy: 1 },
        reaction: { expression: 'happy', text: 'Haha, bold move thirty seconds after waking up!' }
      },
      {
        text: 'Ask if she is okay first.',
        weights: { empathy: 3, composure: 2 },
        reaction: { expression: 'happy', text: 'Aww, checking on me first? Already my favorite transfer.' }
      },
      {
        text: 'Stare at the moon in silence.',
        weights: { mystery: 3, composure: 1 },
        reaction: { expression: 'surprised', text: 'Total main-character silence... okay, chills.' }
      }
    ]
  },
  {
    id: 2,
    character: 'milo',
    location: 'Academy Gate',
    mood: 'twilight',
    intro: [
      {
        expression: 'teasing',
        text: 'Heh, lost already, rookie? Bet you won’t survive a single week in my academy.'
      }
    ],
    choices: [
      {
        text: 'Smirk back and double his bet.',
        weights: { chaos: 3, strategy: 2 },
        reaction: { expression: 'surprised', text: 'Tch—got some nerve, huh? I like it!' }
      },
      {
        text: 'Point out his crooked tie calmly.',
        weights: { composure: 3, strategy: 2 },
        reaction: { expression: 'serious', text: 'W-What?! My tie is pure style, shut up!' }
      },
      {
        text: 'Smile and ask for his name.',
        weights: { empathy: 3, composure: 1 },
        reaction: { expression: 'surprised', text: 'Huh? You’re not even mad? Weirdo...' }
      },
      {
        text: 'Walk right past without a word.',
        weights: { mystery: 3, composure: 2 },
        reaction: { expression: 'serious', text: 'Hey! Don’t ignore me, you cryptic menace!' }
      }
    ]
  },
  {
    id: 3,
    character: 'akane',
    location: 'Main Hallway',
    mood: 'guildhall',
    intro: [
      {
        expression: 'serious',
        text: 'H-Hey! You’re late for orientation—n-not that I waited for you or anything!'
      }
    ],
    choices: [
      {
        text: 'Thank her sincerely for waiting.',
        weights: { empathy: 3, composure: 2 },
        reaction: { expression: 'surprised', text: 'I-I literally just said I wasn’t waiting! Baka!' }
      },
      {
        text: 'Tease her about blushing.',
        weights: { chaos: 3, strategy: 1 },
        reaction: { expression: 'serious', text: 'It’s just warm in here! Move it!' }
      },
      {
        text: 'Show her a faster shortcut.',
        weights: { strategy: 3, composure: 2 },
        reaction: { expression: 'neutral', text: 'Hmph... okay, that actually saves five minutes.' }
      },
      {
        text: 'Hand her a mystery hall pass.',
        weights: { mystery: 3, strategy: 1 },
        reaction: { expression: 'surprised', text: 'Wait—where did you even get a gold pass?!' }
      }
    ]
  },
  {
    id: 4,
    character: 'hana',
    location: 'Neon Guild Hall',
    mood: 'guildhall',
    intro: [
      {
        expression: 'surprised',
        text: 'Oh no! A rogue cauldron is flooding the hall with glitter foam—quick, what do we do?'
      }
    ],
    choices: [
      {
        text: 'Shut the valve cleanly.',
        weights: { strategy: 3, composure: 2 },
        reaction: { expression: 'happy', text: 'So calm and precise! Not even a smudge on your cuffs.' }
      },
      {
        text: 'Surf the foam on a broom.',
        weights: { chaos: 3, empathy: 2 },
        reaction: { expression: 'happy', text: 'Haha, somehow everyone stopped panicking and started cheering!' }
      },
      {
        text: 'Shield the nervous freshmen.',
        weights: { empathy: 3, composure: 2 },
        reaction: { expression: 'happy', text: 'You’re a natural guardian—they already adore you.' }
      },
      {
        text: 'Slip quietly into the shadows.',
        weights: { mystery: 3, composure: 2 },
        reaction: { expression: 'teasing', text: 'Gone without a trace! Zero drama, I respect it.' }
      }
    ]
  },
  {
    id: 5,
    character: 'yuki',
    location: 'Moonlit Library',
    mood: 'library',
    intro: [
      {
        expression: 'neutral',
        text: 'This vault only opens if you trade the stone gargoyle a secret. Your turn.'
      }
    ],
    choices: [
      {
        text: 'Find a loophole in its oath.',
        weights: { strategy: 3, mystery: 2 },
        reaction: { expression: 'surprised', text: 'Efficient. You outsmarted a four-hundred-year-old spell.' }
      },
      {
        text: 'Invent a wild cat conspiracy.',
        weights: { chaos: 3, strategy: 2 },
        reaction: { expression: 'teasing', text: '...It believed you. Remarkably chaotic.' }
      },
      {
        text: 'Share an honest wish for friends.',
        weights: { empathy: 3, mystery: 2 },
        reaction: { expression: 'happy', text: 'Rare sincerity. Even stone softens for that.' }
      },
      {
        text: 'Out-stare it in total silence.',
        weights: { composure: 3, mystery: 2 },
        reaction: { expression: 'serious', text: 'Ten seconds of deadpan silence. It folded. Impressive.' }
      }
    ]
  },
  {
    id: 6,
    character: 'milo',
    location: 'Twilight Cafeteria',
    mood: 'guildhall',
    intro: [
      {
        expression: 'teasing',
        text: 'One gulp of this glowing Mystery Elixir and lunch is on me all month. Too scared?'
      }
    ],
    choices: [
      {
        text: 'Down it instantly. No hesitation.',
        weights: { chaos: 3, empathy: 1 },
        reaction: { expression: 'surprised', text: 'Wait—your hair is glowing?! Fine, I’ll pay!' }
      },
      {
        text: 'Swap cups when he blinks.',
        weights: { strategy: 3, chaos: 2 },
        reaction: { expression: 'surprised', text: 'Pffft—why does MINE taste like electric limes?!' }
      },
      {
        text: 'Decline and buy him soda instead.',
        weights: { empathy: 3, composure: 2 },
        reaction: { expression: 'neutral', text: 'Hmph... fine. Melon soda isn’t bad, I guess.' }
      },
      {
        text: 'Sip black coffee and stare.',
        weights: { composure: 3, mystery: 2 },
        reaction: { expression: 'serious', text: 'Ugh, stop acting cooler than me!' }
      }
    ]
  },
  {
    id: 7,
    character: 'akane',
    location: 'Starlit Rooftop',
    mood: 'rooftop',
    intro: [
      {
        expression: 'serious',
        text: 'Milo’s squad challenged our club to a mock match! Help me plan—not because I need you!'
      }
    ],
    choices: [
      {
        text: 'Draw a counter-strategy right now.',
        weights: { strategy: 3, composure: 2 },
        reaction: { expression: 'happy', text: 'Whoa... this blueprint is actually brilliant!' }
      },
      {
        text: 'Suggest a surprise confetti ambush.',
        weights: { chaos: 3, strategy: 1 },
        reaction: { expression: 'surprised', text: 'That’s ridiculous—wait, Milo WOULD hate glitter...' }
      },
      {
        text: 'Patch her scraped knuckle first.',
        weights: { empathy: 3, strategy: 1 },
        reaction: { expression: 'surprised', text: 'D-Don’t just bandage my hand like that! ...Thanks.' }
      },
      {
        text: 'Promise to handle Milo solo.',
        weights: { mystery: 3, composure: 2 },
        reaction: { expression: 'serious', text: 'Don’t go lone-wolf on me! ...Fine, just win.' }
      }
    ]
  },
  {
    id: 8,
    character: 'hana',
    location: 'Arcane Conservatory',
    mood: 'conservatory',
    intro: [
      {
        expression: 'surprised',
        text: 'A first-year accidentally turned the Headmaster’s koi fish into a disco ball before inspection!'
      }
    ],
    choices: [
      {
        text: 'Calm the kid and undo the spell.',
        weights: { empathy: 3, composure: 2 },
        reaction: { expression: 'happy', text: 'So gentle and steady—crisis solved with a smile!' }
      },
      {
        text: 'Rewrite two runes on the spot.',
        weights: { strategy: 3, mystery: 2 },
        reaction: { expression: 'surprised', text: 'You debugged live magic in ten seconds?!' }
      },
      {
        text: 'Pitch it as an "Art Exhibition."',
        weights: { chaos: 3, strategy: 2 },
        reaction: { expression: 'teasing', text: 'No way—the Headmaster actually applauded!' }
      },
      {
        text: 'Drop a glowing pearl in quietly.',
        weights: { mystery: 3, empathy: 2 },
        reaction: { expression: 'surprised', text: 'Wait—how did you even have an antique moon-pearl?!' }
      }
    ]
  },
  {
    id: 9,
    character: 'yuki',
    location: 'Astral Observatory',
    mood: 'rooftop',
    intro: [
      {
        expression: 'neutral',
        text: 'Two rival guilds both claim this star compass. Only you can decide who keeps it.'
      }
    ],
    choices: [
      {
        text: 'Draft a shared schedule for both.',
        weights: { strategy: 3, empathy: 2 },
        reaction: { expression: 'neutral', text: 'Balanced and logical. Both sides accepted.' }
      },
      {
        text: 'Flip a coin dramatically.',
        weights: { chaos: 3, composure: 1 },
        reaction: { expression: 'surprised', text: 'Chaotic... yet oddly, nobody argued with fate.' }
      },
      {
        text: 'Give it to the smaller guild.',
        weights: { empathy: 3, mystery: 1 },
        reaction: { expression: 'happy', text: 'A kind verdict. They needed it most.' }
      },
      {
        text: 'Keep it yourself until dawn.',
        weights: { mystery: 3, composure: 2 },
        reaction: { expression: 'teasing', text: 'Cold, decisive, and intriguing.' }
      }
    ]
  },
  {
    id: 10,
    character: 'sora',
    location: 'Midnight Lounge',
    mood: 'twilight',
    intro: [
      {
        expression: 'happy',
        text: 'Free hour! No quests, no bells—how are you spending midnight break?'
      }
    ],
    choices: [
      {
        text: 'Beat the Strategy Club at shogi.',
        weights: { strategy: 3, composure: 2 },
        reaction: { expression: 'serious', text: 'Merciless even on break. Respect.' }
      },
      {
        text: 'Host an illegal rooftop karaoke.',
        weights: { chaos: 3, empathy: 2 },
        reaction: { expression: 'happy', text: 'Count me in! Save me a duet!' }
      },
      {
        text: 'Chat quietly with a shy freshman.',
        weights: { empathy: 3, mystery: 2 },
        reaction: { expression: 'happy', text: 'You make everyone feel seen without even trying.' }
      },
      {
        text: 'Read forgotten lore alone.',
        weights: { mystery: 3, strategy: 2 },
        reaction: { expression: 'teasing', text: 'Mysterious night-owl energy—very on brand.' }
      }
    ]
  },
  {
    id: 11,
    character: 'milo',
    location: 'Dueling Courtyard',
    mood: 'clocktower',
    intro: [
      {
        expression: 'teasing',
        text: 'Catch! One quick wooden-sword duel in front of everyone—ready to eat dust?'
      }
    ],
    choices: [
      {
        text: 'Challenge him to rock-paper-scissors.',
        weights: { chaos: 3, empathy: 2 },
        reaction: { expression: 'surprised', text: 'W-Wait why am I sweating over rock-paper-scissors?!' }
      },
      {
        text: 'Disarm him in one clean move.',
        weights: { composure: 3, strategy: 2 },
        reaction: { expression: 'surprised', text: 'Whoa—my sword?! Okay, rematch tomorrow!' }
      },
      {
        text: 'Dodge playfully and bow to the crowd.',
        weights: { chaos: 3, strategy: 2 },
        reaction: { expression: 'serious', text: 'Stop stealing my spotlight, show-off!' }
      },
      {
        text: 'Refuse softly: "Not worth the draw."',
        weights: { mystery: 3, composure: 2 },
        reaction: { expression: 'serious', text: 'Gah! Why does that sound so cool?!' }
      }
    ]
  },
  {
    id: 12,
    character: 'akane',
    location: 'Rainy Balcony',
    mood: 'conservatory',
    intro: [
      {
        expression: 'surprised',
        text: 'I-It’s pouring! Share my umbrella—I just don’t want you catching a cold and ruining my shift!'
      }
    ],
    choices: [
      {
        text: 'Tilt the umbrella more over her.',
        weights: { empathy: 3, composure: 2 },
        reaction: { expression: 'surprised', text: 'H-Hey, your shoulder’s getting wet! ...Idiot.' }
      },
      {
        text: 'Splash straight through a puddle.',
        weights: { chaos: 3, empathy: 2 },
        reaction: { expression: 'happy', text: 'Gah, you soaked my boots—haha, okay, stop!' }
      },
      {
        text: 'Predict the rain clears in 3 minutes.',
        weights: { strategy: 3, composure: 2 },
        reaction: { expression: 'neutral', text: 'Wait... it actually stopped?! Are you a wizard?' }
      },
      {
        text: 'Smile faintly and walk into the mist.',
        weights: { mystery: 3, empathy: 1 },
        reaction: { expression: 'surprised', text: 'W-Wait, don’t just disappear dramatically!' }
      }
    ]
  },
  {
    id: 13,
    character: 'yuki',
    location: 'Clocktower Balcony',
    mood: 'clocktower',
    intro: [
      {
        expression: 'serious',
        text: 'An eclipse phantom jammed the clocktower gears. One Starlight Key left. Call the play.'
      }
    ],
    choices: [
      {
        text: 'Set a decoy trap and strike.',
        weights: { strategy: 3, chaos: 2 },
        reaction: { expression: 'happy', text: 'Clean trap. The gears are moving again.' }
      },
      {
        text: 'Time one single strike in silence.',
        weights: { composure: 3, mystery: 2 },
        reaction: { expression: 'serious', text: 'Zero wasted motion. Textbook composure.' }
      },
      {
        text: 'Coax the lonely phantom gently.',
        weights: { empathy: 3, mystery: 2 },
        reaction: { expression: 'surprised', text: 'It curled up on your sleeve... fascinating.' }
      },
      {
        text: 'Sprint the rafters as bait for Yuki.',
        weights: { empathy: 2, chaos: 2, strategy: 2 },
        reaction: { expression: 'happy', text: 'Reckless—yet effective teamwork.' }
      }
    ]
  },
  {
    id: 14,
    character: 'hana',
    location: 'Lantern Bridge',
    mood: 'twilight',
    intro: [
      {
        expression: 'happy',
        text: 'The bells are ringing and everyone’s celebrating! Where will I find you at the afterparty?'
      }
    ],
    choices: [
      {
        text: 'Right in the middle of the dance floor.',
        weights: { chaos: 3, empathy: 2 },
        reaction: { expression: 'happy', text: 'Pure sunshine! Everyone orbits around you.' }
      },
      {
        text: 'Making sure nobody sits alone.',
        weights: { empathy: 3, composure: 2 },
        reaction: { expression: 'happy', text: 'The warmest heart at Astralveil, truly.' }
      },
      {
        text: 'Watching the fireworks from the roof.',
        weights: { mystery: 3, composure: 2 },
        reaction: { expression: 'teasing', text: 'Peaceful, starry, and delightfully elusive.' }
      },
      {
        text: 'Running the festival snack stall smoothly.',
        weights: { strategy: 3, empathy: 2 },
        reaction: { expression: 'happy', text: 'Organized AND caring—we’d collapse without you!' }
      }
    ]
  },
  {
    id: 15,
    character: 'sora',
    location: 'Hall of Mirrors',
    mood: 'verdict',
    intro: [
      {
        expression: 'happy',
        text: 'Final question before the Astral Mirror seals your card: what do you want to be remembered for?'
      }
    ],
    choices: [
      {
        text: 'Always finding the winning move.',
        weights: { strategy: 3, composure: 2 },
        reaction: { expression: 'serious', text: 'Sharp to the very last frame. Ready for your card?' }
      },
      {
        text: 'Turning every night into chaos & laughs.',
        weights: { chaos: 3, empathy: 1, strategy: 1 },
        reaction: { expression: 'happy', text: 'Unforgettable energy! Sealing your card now!' }
      },
      {
        text: 'Never leaving anyone behind.',
        weights: { empathy: 3, composure: 2 },
        reaction: { expression: 'happy', text: 'A golden heart. The mirror is glowing for you!' }
      },
      {
        text: 'Leaving behind a quiet mystery.',
        weights: { mystery: 3, composure: 1, empathy: 1 },
        reaction: { expression: 'teasing', text: 'Enigmatic till the credits roll. Behold your KimiType!' }
      }
    ]
  }
];
