import { TamilWord, SentenceConcept } from '../types';
import { TopicSection } from './wordsData';

export const ENGLISH_TOPIC_SECTIONS: TopicSection[] = [
  {
    id: 'letters',
    titleTamil: 'எழுத்துக்கள்',
    titleEnglish: 'English Letters (A-Z)',
    iconSymbol: 'pineapple',
    colorClass: 'from-amber-400 to-yellow-500 border-amber-600 text-slate-950',
    badgeTitleTamil: 'எழுத்து நாயகன்',
    badgeTitleEnglish: 'Alphabet Master',
    descriptionTamil: 'ஆங்கில எழுத்துக்களை (A-Z) ஓசையோடு கற்போம்!',
    descriptionEnglish: 'Learn English letters (A-Z) with fun interactive sounds!',
  },
  {
    id: 'fruits',
    titleTamil: 'பழங்கள்',
    titleEnglish: 'Fruits',
    iconSymbol: 'mango',
    colorClass: 'from-amber-400 to-orange-500 border-amber-600 text-slate-950',
    badgeTitleTamil: 'பழங்களின் மன்னன்',
    badgeTitleEnglish: 'Fruits Master',
    descriptionTamil: 'Mango, Apple, Banana, Coconut, Pineapple - delicious fruits!',
    descriptionEnglish: 'Mango, Apple, Banana, Coconut, Pineapple - delicious fruits!',
  },
  {
    id: 'animals',
    titleTamil: 'விலங்குகள்',
    titleEnglish: 'Animals & Birds',
    iconSymbol: 'cow',
    colorClass: 'from-emerald-400 to-teal-600 border-emerald-600 text-slate-950',
    badgeTitleTamil: 'விலங்கு நண்பன்',
    badgeTitleEnglish: 'Animal Champion',
    descriptionTamil: 'Cow, Dog, Cat, Lion, Peacock, Crow - friendly creatures!',
    descriptionEnglish: 'Cow, Dog, Cat, Lion, Peacock, Crow - friendly creatures!',
  },
  {
    id: 'places',
    titleTamil: 'இடங்கள்',
    titleEnglish: 'Places & Nature',
    iconSymbol: 'temple',
    colorClass: 'from-sky-400 to-blue-600 border-sky-600 text-slate-950',
    badgeTitleTamil: 'சுற்றுச்சூழல் அறிஞன்',
    badgeTitleEnglish: 'Nature Scholar',
    descriptionTamil: 'Temple, Tree, Sun, Moon, House - beautiful nature!',
    descriptionEnglish: 'Temple, Tree, Sun, Moon, House - beautiful nature!',
  },
  {
    id: 'family',
    titleTamil: 'குடும்பம்',
    titleEnglish: 'Family',
    iconSymbol: 'mother',
    colorClass: 'from-rose-400 to-pink-600 border-pink-600 text-slate-950',
    badgeTitleTamil: 'அன்புக் குடும்பத் திலகம்',
    badgeTitleEnglish: 'Family Star',
    descriptionTamil: 'Mother, Father, Brother, Sister - loving family words!',
    descriptionEnglish: 'Mother, Father, Brother, Sister - loving family words!',
  },
  {
    id: 'colors',
    titleTamil: 'நிறங்கள்',
    titleEnglish: 'Colors & Objects',
    iconSymbol: 'red',
    colorClass: 'from-purple-400 to-indigo-600 border-indigo-600 text-slate-950',
    badgeTitleTamil: 'வண்ண நாயகன்',
    badgeTitleEnglish: 'Color Wizard',
    descriptionTamil: 'Red, Lamp, Flower, Coconut - vibrant colors & items!',
    descriptionEnglish: 'Red, Lamp, Flower, Coconut - vibrant colors & items!',
  },
];

export const ENGLISH_WORDS_DATA: TamilWord[] = [
  // SECTION 1: Fruits
  {
    id: 'en_mango',
    wordTamil: 'மாம்பழம்',
    wordTransliteration: 'Mango',
    meaningTamil: 'மாம்பழம்',
    meaningEnglish: 'Sweet Tropical Mango',
    category: 'Fruits',
    svgSymbol: 'mango',
    syllables: ['Man', 'go'],
    rhythmBeats: [400, 400],
    parentNoteTamil: 'வீட்டில் மாம்பழத்தின் பெயர் மற்றும் சுவையை ஆங்கிலத்தில் கூறவும்.',
    parentNoteEnglish: 'Help your child identify "Mango" when eating fruits.',
    tasks: [
      {
        type: 'match_sound',
        instructionTamil: 'ஒலி கேட்டு சரியான மாம்பழத்தைத் தொடுங்கள்',
        instructionEnglishTranslit: 'Listen and tap the correct Mango picture',
        data: {
          targetId: 'en_mango',
          options: [
            { id: 'en_mango', labelTamil: 'Mango', symbol: 'mango' },
            { id: 'en_cow', labelTamil: 'Cow', symbol: 'cow' },
            { id: 'en_lamp', labelTamil: 'Lamp', symbol: 'lamp' },
            { id: 'en_dog', labelTamil: 'Dog', symbol: 'dog' }
          ]
        }
      },
      {
        type: 'find_it',
        instructionTamil: 'பழக் கூடையில் உள்ள "Mango"வைக் கண்டுபிடியுங்கள்',
        instructionEnglishTranslit: 'Find the Mango in the fruit basket',
        data: {
          sceneType: 'fruit_basket',
          targetId: 'en_mango',
          items: [
            { id: 'en_apple', labelTamil: 'Apple', x: 20, y: 35, symbol: 'apple' },
            { id: 'en_mango', labelTamil: 'Mango', x: 50, y: 50, symbol: 'mango', isTarget: true },
            { id: 'en_banana', labelTamil: 'Banana', x: 75, y: 30, symbol: 'banana' },
            { id: 'en_coconut', labelTamil: 'Coconut', x: 30, y: 70, symbol: 'coconut' }
          ]
        }
      },
      {
        type: 'color_fill',
        instructionTamil: 'வண்ணம் தீட்டு - படத்தில் வண்ணம் நிரப்புங்கள்!',
        instructionEnglishTranslit: 'Color Fill - Color the image!',
        data: { symbol: 'mango' }
      },
      {
        type: 'odd_one_out',
        instructionTamil: 'பழங்கள் இல்லாத வேறு ஒன்றைத் தொடுங்கள்',
        instructionEnglishTranslit: 'Find the odd item that is not a fruit',
        data: {
          targetId: 'en_cow',
          options: [
            { id: 'en_mango', labelTamil: 'Mango', symbol: 'mango', isFruit: true },
            { id: 'en_apple', labelTamil: 'Apple', symbol: 'apple', isFruit: true },
            { id: 'en_cow', labelTamil: 'Cow', symbol: 'cow', isFruit: false },
            { id: 'en_banana', labelTamil: 'Banana', symbol: 'banana', isFruit: true }
          ]
        }
      },
      {
        type: 'rhythm',
        instructionTamil: 'Man-go தாளத்தோடுத் தொடுங்கள்',
        instructionEnglishTranslit: 'Tap along with the beat: Man - go',
        data: {
          syllables: ['Man', 'go'],
          durations: [400, 400],
          symbol: 'mango'
        }
      },
      {
        type: 'say_it',
        instructionTamil: '"Mango" என்று தெளிவாகச் சொல்லுங்கள்',
        instructionEnglishTranslit: 'Say "Mango" with Kutty!',
        data: {
          targetWord: 'Mango',
          symbol: 'mango'
        }
      },
      {
        type: 'puzzle',
        instructionTamil: 'Mango படத்தின் பாகங்களைப் பொருத்துங்கள்',
        instructionEnglishTranslit: 'Build the Mango picture puzzle',
        data: {
          symbol: 'mango',
          word: 'Mango'
        }
      },
      {
        type: 'memory',
        instructionTamil: 'Mango அட்டைகளைப் பொருத்துங்கள்',
        instructionEnglishTranslit: 'Match the matching Mango cards',
        data: {
          symbol: 'mango',
          word: 'Mango'
        }
      }
    ]
  },
  {
    id: 'en_apple',
    wordTamil: 'ஆப்பிள்',
    wordTransliteration: 'Apple',
    meaningTamil: 'சிவப்பு நிற ஆப்பிள்',
    meaningEnglish: 'Red Crunchy Apple',
    category: 'Fruits',
    svgSymbol: 'apple',
    syllables: ['Ap', 'ple'],
    rhythmBeats: [400, 400],
    parentNoteTamil: 'சிவப்பு நிற ஆப்பிள் பழத்தைக் காட்டி ஆங்கிலப் பெயரைச் சொல்லவும்.',
    parentNoteEnglish: 'Point out red apples at home and say "Apple".',
    tasks: [
      {
        type: 'match_sound',
        instructionTamil: '"Apple" படத்தைக் தொடுங்கள்',
        instructionEnglishTranslit: 'Tap the Apple picture',
        data: {
          targetId: 'en_apple',
          options: [
            { id: 'en_apple', labelTamil: 'Apple', symbol: 'apple' },
            { id: 'en_cat', labelTamil: 'Cat', symbol: 'cat' },
            { id: 'en_flower', labelTamil: 'Flower', symbol: 'flower' },
            { id: 'en_house', labelTamil: 'House', symbol: 'house' }
          ]
        }
      },
      {
        type: 'say_it',
        instructionTamil: '"Apple" என்று உரக்கச் சொல்லுங்கள்',
        instructionEnglishTranslit: 'Say "Apple" clearly',
        data: {
          targetWord: 'Apple',
          symbol: 'apple'
        }
      }
    ]
  },
  {
    id: 'en_banana',
    wordTamil: 'வாழைப்பழம்',
    wordTransliteration: 'Banana',
    meaningTamil: 'மஞ்சள் வாழைப்பழம்',
    meaningEnglish: 'Yellow Sweet Banana',
    category: 'Fruits',
    svgSymbol: 'banana',
    syllables: ['Ba', 'na', 'na'],
    rhythmBeats: [300, 300, 400],
    parentNoteTamil: 'வாழைப்பழத்தைக் காட்டி "Banana" என்று அழைக்க ஊக்கப்படுத்தவும்.',
    parentNoteEnglish: 'Say "Banana" together when having breakfast.',
    tasks: [
      {
        type: 'match_sound',
        instructionTamil: '"Banana" படத்தைத் தொடுங்கள்',
        instructionEnglishTranslit: 'Find and tap Banana',
        data: {
          targetId: 'en_banana',
          options: [
            { id: 'en_banana', labelTamil: 'Banana', symbol: 'banana' },
            { id: 'en_dog', labelTamil: 'Dog', symbol: 'dog' },
            { id: 'en_temple', labelTamil: 'Temple', symbol: 'temple' }
          ]
        }
      },
      {
        type: 'say_it',
        instructionTamil: '"Banana" என்று சொல்லுங்கள்',
        instructionEnglishTranslit: 'Say "Banana"',
        data: {
          targetWord: 'Banana',
          symbol: 'banana'
        }
      }
    ]
  },
  {
    id: 'en_coconut',
    wordTamil: 'தேங்காய்',
    wordTransliteration: 'Coconut',
    meaningTamil: 'தேங்காய்',
    meaningEnglish: 'Fresh Coconut',
    category: 'Fruits',
    svgSymbol: 'coconut',
    syllables: ['Co', 'co', 'nut'],
    rhythmBeats: [300, 300, 400],
    parentNoteTamil: 'தேங்காயைக் காட்டி "Coconut" என உச்சரிக்கச் சொல்லவும்.',
    parentNoteEnglish: 'Show a coconut and pronounce "Coconut".',
    tasks: [
      {
        type: 'match_sound',
        instructionTamil: '"Coconut" தொடுங்கள்',
        instructionEnglishTranslit: 'Tap the Coconut',
        data: {
          targetId: 'en_coconut',
          options: [
            { id: 'en_coconut', labelTamil: 'Coconut', symbol: 'coconut' },
            { id: 'en_sun', labelTamil: 'Sun', symbol: 'sun' }
          ]
        }
      }
    ]
  },

  // SECTION 2: Animals & Birds
  {
    id: 'en_cow',
    wordTamil: 'பசு',
    wordTransliteration: 'Cow',
    meaningTamil: 'பால் தரும் பசு',
    meaningEnglish: 'Friendly Gentle Cow',
    category: 'Animals & Birds',
    svgSymbol: 'cow',
    syllables: ['Cow'],
    rhythmBeats: [500],
    parentNoteTamil: 'பசு மாட்டைக் காணும்போது "Cow" என்று சொல்லிக் கொடுக்கவும்.',
    parentNoteEnglish: 'Point out cows in pictures and practice "Cow".',
    tasks: [
      {
        type: 'match_sound',
        instructionTamil: '"Cow" படத்தைத் தொடுங்கள்',
        instructionEnglishTranslit: 'Tap the Cow picture',
        data: {
          targetId: 'en_cow',
          options: [
            { id: 'en_cow', labelTamil: 'Cow', symbol: 'cow' },
            { id: 'en_lion', labelTamil: 'Lion', symbol: 'lion' },
            { id: 'en_apple', labelTamil: 'Apple', symbol: 'apple' }
          ]
        }
      },
      {
        type: 'say_it',
        instructionTamil: '"Cow" என்று ஒலியுங்கள்',
        instructionEnglishTranslit: 'Say "Cow"',
        data: {
          targetWord: 'Cow',
          symbol: 'cow'
        }
      }
    ]
  },
  {
    id: 'en_lion',
    wordTamil: 'சிங்கம்',
    wordTransliteration: 'Lion',
    meaningTamil: 'காட்டின் ராஜா சிங்கம்',
    meaningEnglish: 'Brave King Lion',
    category: 'Animals & Birds',
    svgSymbol: 'lion',
    syllables: ['Li', 'on'],
    rhythmBeats: [400, 400],
    parentNoteTamil: 'சிங்கம் படத்தை "Lion" என்று பெயரிடச் சொல்லவும்.',
    parentNoteEnglish: 'Encourage saying "Lion" with enthusiasm.',
    tasks: [
      {
        type: 'match_sound',
        instructionTamil: '"Lion" தொடுங்கள்',
        instructionEnglishTranslit: 'Tap the Lion',
        data: {
          targetId: 'en_lion',
          options: [
            { id: 'en_lion', labelTamil: 'Lion', symbol: 'lion' },
            { id: 'en_cat', labelTamil: 'Cat', symbol: 'cat' }
          ]
        }
      }
    ]
  },
  {
    id: 'en_peacock',
    wordTamil: 'மயில்',
    wordTransliteration: 'Peacock',
    meaningTamil: 'அழகிய மயில்',
    meaningEnglish: 'Colorful Dancing Peacock',
    category: 'Animals & Birds',
    svgSymbol: 'peacock',
    syllables: ['Pea', 'cock'],
    rhythmBeats: [400, 400],
    parentNoteTamil: 'மயிலைக் காட்டி "Peacock" என்று உச்சரிக்கச் சொல்லவும்.',
    parentNoteEnglish: 'Practice saying "Peacock" when looking at colorful birds.',
    tasks: [
      {
        type: 'match_sound',
        instructionTamil: '"Peacock" தொடுங்கள்',
        instructionEnglishTranslit: 'Tap the Peacock',
        data: {
          targetId: 'en_peacock',
          options: [
            { id: 'en_peacock', labelTamil: 'Peacock', symbol: 'peacock' },
            { id: 'en_dog', labelTamil: 'Dog', symbol: 'dog' }
          ]
        }
      }
    ]
  },

  // SECTION 3: Places & Nature
  {
    id: 'en_temple',
    wordTamil: 'கோவில்',
    wordTransliteration: 'Temple',
    meaningTamil: 'புனித கோவில்',
    meaningEnglish: 'Sacred Temple',
    category: 'Places & Nature',
    svgSymbol: 'temple',
    syllables: ['Tem', 'ple'],
    rhythmBeats: [400, 400],
    parentNoteTamil: 'கோவிலைக் காட்டி "Temple" என்று கூறவும்.',
    parentNoteEnglish: 'Share "Temple" as a place of reverence.',
    tasks: [
      {
        type: 'match_sound',
        instructionTamil: '"Temple" படத்தைத் தொடுங்கள்',
        instructionEnglishTranslit: 'Tap Temple',
        data: {
          targetId: 'en_temple',
          options: [
            { id: 'en_temple', labelTamil: 'Temple', symbol: 'temple' },
            { id: 'en_house', labelTamil: 'House', symbol: 'house' }
          ]
        }
      }
    ]
  },
  {
    id: 'en_tree',
    wordTamil: 'மரம்',
    wordTransliteration: 'Tree',
    meaningTamil: 'பச்சை மரம்',
    meaningEnglish: 'Green Tall Tree',
    category: 'Places & Nature',
    svgSymbol: 'tree',
    syllables: ['Tree'],
    rhythmBeats: [500],
    parentNoteTamil: 'பூங்காவில் மரங்களைக் காட்டி "Tree" எனச் சொல்லவும்.',
    parentNoteEnglish: 'Point out trees outside and say "Tree".',
    tasks: [
      {
        type: 'match_sound',
        instructionTamil: '"Tree" தொடுங்கள்',
        instructionEnglishTranslit: 'Tap the Tree',
        data: {
          targetId: 'en_tree',
          options: [
            { id: 'en_tree', labelTamil: 'Tree', symbol: 'tree' },
            { id: 'en_sun', labelTamil: 'Sun', symbol: 'sun' }
          ]
        }
      }
    ]
  },
  {
    id: 'en_sun',
    wordTamil: 'சூரியன்',
    wordTransliteration: 'Sun',
    meaningTamil: 'பிரகாசமான சூரியன்',
    meaningEnglish: 'Bright Shining Sun',
    category: 'Places & Nature',
    svgSymbol: 'sun',
    syllables: ['Sun'],
    rhythmBeats: [500],
    parentNoteTamil: 'காலையில் சூரியனைக் காட்டி "Sun" எனச் சொல்லவும்.',
    parentNoteEnglish: 'Greet the "Sun" together in the morning.',
    tasks: [
      {
        type: 'match_sound',
        instructionTamil: '"Sun" தொடுங்கள்',
        instructionEnglishTranslit: 'Tap the Sun',
        data: {
          targetId: 'en_sun',
          options: [
            { id: 'en_sun', labelTamil: 'Sun', symbol: 'sun' },
            { id: 'en_moon', labelTamil: 'Moon', symbol: 'moon' }
          ]
        }
      }
    ]
  },

  // SECTION 4: Family
  {
    id: 'en_mother',
    wordTamil: 'அம்மா',
    wordTransliteration: 'Mother',
    meaningTamil: 'அன்பான தாய்',
    meaningEnglish: 'Loving Mother',
    category: 'Family',
    svgSymbol: 'mother',
    syllables: ['Mo', 'ther'],
    rhythmBeats: [400, 400],
    parentNoteTamil: 'அன்போடு "Mother" என்று அழைக்க ஊக்கப்படுத்தவும்.',
    parentNoteEnglish: 'Teach your child to say "Mother" with love.',
    tasks: [
      {
        type: 'match_sound',
        instructionTamil: '"Mother" தொடுங்கள்',
        instructionEnglishTranslit: 'Tap Mother',
        data: {
          targetId: 'en_mother',
          options: [
            { id: 'en_mother', labelTamil: 'Mother', symbol: 'mother' },
            { id: 'en_apple', labelTamil: 'Apple', symbol: 'apple' }
          ]
        }
      },
      {
        type: 'say_it',
        instructionTamil: '"Mother" என்று சொல்லுங்கள்',
        instructionEnglishTranslit: 'Say "Mother"',
        data: {
          targetWord: 'Mother',
          symbol: 'mother'
        }
      }
    ]
  },

  // SECTION 5: Colors & Objects
  {
    id: 'en_red',
    wordTamil: 'சிவப்பு',
    wordTransliteration: 'Red',
    meaningTamil: 'சிவப்பு நிறம்',
    meaningEnglish: 'Vibrant Red Color',
    category: 'Colors & Objects',
    svgSymbol: 'red',
    syllables: ['Red'],
    rhythmBeats: [500],
    parentNoteTamil: 'சிவப்புப் பொருட்களைக் காட்டி "Red" எனச் சொல்லவும்.',
    parentNoteEnglish: 'Identify red toys or clothing and say "Red".',
    tasks: [
      {
        type: 'match_sound',
        instructionTamil: '"Red" தொடுங்கள்',
        instructionEnglishTranslit: 'Tap Red color',
        data: {
          targetId: 'en_red',
          options: [
            { id: 'en_red', labelTamil: 'Red', symbol: 'red' },
            { id: 'en_lamp', labelTamil: 'Lamp', symbol: 'lamp' }
          ]
        }
      }
    ]
  },
  {
    id: 'en_lamp',
    wordTamil: 'விளக்கு',
    wordTransliteration: 'Lamp',
    meaningTamil: 'அகல் விளக்கு',
    meaningEnglish: 'Traditional Oil Lamp',
    category: 'Colors & Objects',
    svgSymbol: 'lamp',
    syllables: ['Lamp'],
    rhythmBeats: [500],
    parentNoteTamil: 'மாலை நேர விளக்கேற்றும் போது "Lamp" எனக் கூறவும்.',
    parentNoteEnglish: 'Point out lamps and say "Lamp".',
    tasks: [
      {
        type: 'match_sound',
        instructionTamil: '"Lamp" தொடுங்கள்',
        instructionEnglishTranslit: 'Tap Lamp',
        data: {
          targetId: 'en_lamp',
          options: [
            { id: 'en_lamp', labelTamil: 'Lamp', symbol: 'lamp' },
            { id: 'en_red', labelTamil: 'Red', symbol: 'red' }
          ]
        }
      }
    ]
  }
];

export const ENGLISH_SENTENCE_CONCEPTS: SentenceConcept[] = [
  {
    id: 'en_sentence_1',
    sentenceTamil: 'இனிப்பான மாம்பழம்',
    sentenceTransliteration: 'Sweet Mango',
    meaningTamil: 'இனிப்பான மாம்பழம்',
    meaningEnglish: 'A delicious sweet mango',
    requiredWordIds: ['en_mango'],
    parentNoteTamil: 'இரண்டு சொற்கள் கற்ற பின் வாக்கியத்தைப் பேசச் சொல்லவும்.'
  },
  {
    id: 'en_sentence_2',
    sentenceTamil: 'சிவப்பு ஆப்பிள்',
    sentenceTransliteration: 'Red Apple',
    meaningTamil: 'சிவப்பு ஆப்பிள்',
    meaningEnglish: 'A bright red apple',
    requiredWordIds: ['en_apple', 'en_red'],
    parentNoteTamil: 'நிறத்தையும் பழத்தையும் இணைத்துப் பேச பயிற்சி அளிக்கவும்.'
  },
  {
    id: 'en_sentence_3',
    sentenceTamil: 'அன்பான அம்மா',
    sentenceTransliteration: 'Loving Mother',
    meaningTamil: 'அன்பான தாய்',
    meaningEnglish: 'A caring and loving mother',
    requiredWordIds: ['en_mother'],
    parentNoteTamil: 'குடும்ப உறவை வாக்கியமாகச் சொல்ல ஊக்கப்படுத்தவும்.'
  }
];
