import { TamilWord, SentenceConcept } from '../types';

export interface TopicSection {
  id: string;
  titleTamil: string;
  titleEnglish: string;
  iconSymbol: string;
  colorClass: string;
  badgeTitleTamil: string;
  badgeTitleEnglish: string;
  descriptionTamil: string;
  descriptionEnglish?: string;
}

export const TOPIC_SECTIONS: TopicSection[] = [
  {
    id: 'letters',
    titleTamil: 'எழுத்துக்கள்',
    titleEnglish: 'Tamil Letters (உயிர் & மெய்)',
    iconSymbol: 'pineapple',
    colorClass: 'from-amber-400 to-yellow-500 border-amber-600 text-slate-950',
    badgeTitleTamil: 'தமிழ் எழுத்துச் சிற்பி',
    badgeTitleEnglish: 'Tamil Letters Master',
    descriptionTamil: 'தமிழ் உயிர் எழுத்துக்கள் (12) மற்றும் மெய் எழுத்துக்கள் (18) ஓசையோடு கற்போம்!',
  },
  {
    id: 'fruits',
    titleTamil: 'பழங்கள்',
    titleEnglish: 'Fruits',
    iconSymbol: 'mango',
    colorClass: 'from-amber-400 to-orange-500 border-amber-600 text-slate-950',
    badgeTitleTamil: 'பழங்களின் மன்னன்',
    badgeTitleEnglish: 'Fruits Master',
    descriptionTamil: 'மாம்பழம், ஆப்பிள், வாழைப்பழம், ஆரஞ்சு, அன்னாசி போன்ற சுவையான பழங்கள்!',
  },
  {
    id: 'animals',
    titleTamil: 'விலங்குகள் & பறவைகள்',
    titleEnglish: 'Animals & Birds',
    iconSymbol: 'cow',
    colorClass: 'from-emerald-400 to-teal-600 border-emerald-600 text-slate-950',
    badgeTitleTamil: 'விலங்கு நண்பன்',
    badgeTitleEnglish: 'Animal Champion',
    descriptionTamil: 'பசு, நாய், மயில், யானை, நரி, பறவை போன்ற உயிரினங்கள்!',
  },
  {
    id: 'places',
    titleTamil: 'இடங்கள் & இயற்கை',
    titleEnglish: 'Places & Nature',
    iconSymbol: 'temple',
    colorClass: 'from-sky-400 to-blue-600 border-sky-600 text-slate-950',
    badgeTitleTamil: 'சுற்றுச்சூழல் அறிஞன்',
    badgeTitleEnglish: 'Nature Scholar',
    descriptionTamil: 'கோவில், மரம், வீடு, சூரியன், ரயில் பாதை போன்ற இடங்கள்!',
  },
  {
    id: 'objects',
    titleTamil: 'பொருட்கள் & குடைகள்',
    titleEnglish: 'Objects & Toys',
    iconSymbol: 'umbrella',
    colorClass: 'from-purple-400 to-indigo-600 border-indigo-600 text-slate-950',
    badgeTitleTamil: 'பொருட்கள் நிபுணன்',
    badgeTitleEnglish: 'Objects Expert',
    descriptionTamil: 'குடை, பட்டம், வேன், அகல் விளக்கு, கூஜா போன்ற தினசரி பொருட்கள்!',
  },
  {
    id: 'food',
    titleTamil: 'உணவு & பலகாரங்கள்',
    titleEnglish: 'Food & Sweets',
    iconSymbol: 'laddu',
    colorClass: 'from-pink-400 to-rose-600 border-pink-600 text-slate-950',
    badgeTitleTamil: 'சுவை மன்னன்',
    badgeTitleEnglish: 'Taste Master',
    descriptionTamil: 'லட்டு, பனிக்கூழ், பால் போன்ற இனிப்பு சுவைகள்!',
  },
  {
    id: 'family',
    titleTamil: 'குடும்பம்',
    titleEnglish: 'Family',
    iconSymbol: 'mother',
    colorClass: 'from-rose-400 to-pink-600 border-pink-600 text-slate-950',
    badgeTitleTamil: 'அன்புக் குடும்பத் திலகம்',
    badgeTitleEnglish: 'Family Star',
    descriptionTamil: 'அன்பான அம்மா மற்றும் உறவுச் சொற்கள்!',
  },
];

export const SEED_TAMIL_WORDS: TamilWord[] = [
  // SECTION 1: பழங்கள் (Fruits)
  {
    id: 'mango',
    wordTamil: 'மாம்பழம்',
    wordTransliteration: 'Maambazham',
    meaningTamil: 'இனிப்பான முக்கனிகளில் ஒன்று',
    meaningEnglish: 'Sweet Mango',
    category: 'பழங்கள்',
    svgSymbol: 'mango',
    syllables: ['மாம்', 'ப', 'ழம்'],
    rhythmBeats: [500, 300, 500],
    parentNoteTamil: 'வீட்டில் மாம்பழம் உண்ணும் போது அதன் மஞ்சள் நிறம் மற்றும் இனிப்புச் சுவையைச் சுட்டிக்காட்டவும்.',
    parentNoteEnglish: 'Point out the yellow color and sweet taste when serving mangoes at home.',
    tasks: [
      {
        type: 'match_sound',
        instructionTamil: 'சத்தம் கேட்டு சரியான படத்தைத் தொடுங்கள்',
        instructionEnglishTranslit: 'Listen and tap the correct image',
        data: {
          targetId: 'mango',
          options: [
            { id: 'mango', labelTamil: 'மாம்பழம்', symbol: 'mango' },
            { id: 'cow', labelTamil: 'பசு', symbol: 'cow' },
            { id: 'lamp', labelTamil: 'விளக்கு', symbol: 'lamp' },
            { id: 'dog', labelTamil: 'நாய்', symbol: 'dog' }
          ]
        }
      },
      {
        type: 'find_it',
        instructionTamil: 'பழக் கூடையில் உள்ள மாம்பழத்தைக் கண்டுபிடியுங்கள்',
        instructionEnglishTranslit: 'Find the mango in the fruit basket',
        data: {
          sceneType: 'fruit_basket',
          targetId: 'mango',
          items: [
            { id: 'apple', labelTamil: 'ஆப்பிள்', x: 20, y: 35, symbol: 'apple' },
            { id: 'mango', labelTamil: 'மாம்பழம்', x: 50, y: 50, symbol: 'mango', isTarget: true },
            { id: 'banana', labelTamil: 'வாழைப்பழம்', x: 75, y: 30, symbol: 'banana' },
            { id: 'coconut', labelTamil: 'தேங்காய்', x: 30, y: 70, symbol: 'coconut' }
          ]
        }
      },
      {
        type: 'say_it',
        instructionTamil: '"மாம்பழம்" என்று சொல்லிப் பழகுங்கள்',
        instructionEnglishTranslit: 'Practice saying "Maambazham"',
        data: {
          targetWord: 'மாம்பழம்',
          phoneticsHint: 'Maam-ba-zham'
        }
      }
    ]
  },
  {
    id: 'apple',
    wordTamil: 'ஆப்பிள்',
    wordTransliteration: 'Apple',
    meaningTamil: 'சிவப்பான சுவையான பழம்',
    meaningEnglish: 'Red Delicious Apple',
    category: 'பழங்கள்',
    svgSymbol: 'apple',
    syllables: ['ஆப்', 'பிள்'],
    rhythmBeats: [400, 400],
    parentNoteTamil: 'ஆப்பிளின் சிவப்பு நிறத்தையும் இனிப்புச் சுவையையும் குழந்தைக்கு உணர்த்தவும்.',
    parentNoteEnglish: 'Highlight the bright red color and crunch of fresh apples.',
    tasks: [
      {
        type: 'match_sound',
        instructionTamil: 'ஆப்பிளின் படத்தைத் தொடுங்கள்',
        instructionEnglishTranslit: 'Tap the apple image',
        data: {
          targetId: 'apple',
          options: [
            { id: 'apple', labelTamil: 'ஆப்பிள்', symbol: 'apple' },
            { id: 'mango', labelTamil: 'மாம்பழம்', symbol: 'mango' },
            { id: 'banana', labelTamil: 'வாழைப்பழம்', symbol: 'banana' },
            { id: 'tree', labelTamil: 'மரம்', symbol: 'tree' }
          ]
        }
      },
      {
        type: 'odd_one_out',
        instructionTamil: 'பழங்கள் இல்லாத வேற்றது எது?',
        instructionEnglishTranslit: 'Which one is NOT a fruit?',
        data: {
          options: [
            { id: 'apple', labelTamil: 'ஆப்பிள்', isOdd: false, symbol: 'apple' },
            { id: 'mango', labelTamil: 'மாம்பழம்', isOdd: false, symbol: 'mango' },
            { id: 'banana', labelTamil: 'வாழைப்பழம்', isOdd: false, symbol: 'banana' },
            { id: 'dog', labelTamil: 'நாய்', isOdd: true, symbol: 'dog' }
          ]
        }
      }
    ]
  },
  {
    id: 'banana',
    wordTamil: 'வாழைப்பழம்',
    wordTransliteration: 'Vaazhaipazham',
    meaningTamil: 'மஞ்சள் நிறச் சத்துள்ள பழம்',
    meaningEnglish: 'Yellow Banana',
    category: 'பழங்கள்',
    svgSymbol: 'banana',
    syllables: ['வா', 'ழைப்', 'ப', 'ழம்'],
    rhythmBeats: [300, 300, 300, 400],
    parentNoteTamil: 'தினமும் வாழைப்பழம் சாப்பிடும் போது அதன் பெயரைக் கூறிப் பழக்குங்கள்.',
    parentNoteEnglish: 'Say "Vaazhaipazham" when eating bananas for snack time.',
    tasks: [
      {
        type: 'rhythm',
        instructionTamil: 'வா - ழைப் - ப - ழம் தாளத்தோடு தொடுங்கள்',
        instructionEnglishTranslit: 'Tap the rhythm Vaa - Zhai - Pa - Zham',
        data: {
          syllables: ['வா', 'ழைப்', 'ப', 'ழம்'],
          delays: [0, 400, 800, 1200]
        }
      },
      {
        type: 'puzzle',
        instructionTamil: 'வாழைப்பழப் படத்தை உருவாக்குங்கள்',
        instructionEnglishTranslit: 'Build the banana puzzle',
        data: {
          gridSize: 2,
          symbol: 'banana'
        }
      }
    ]
  },

  // SECTION 2: விலங்குகள் (Animals & Birds)
  {
    id: 'cow',
    wordTamil: 'பசு',
    wordTransliteration: 'Pasu',
    meaningTamil: 'பால் தரும் சாதுவான விலங்கு',
    meaningEnglish: 'Cow',
    category: 'விலங்குகள்',
    svgSymbol: 'cow',
    syllables: ['ப', 'சு'],
    rhythmBeats: [300, 400],
    parentNoteTamil: 'பால் பருகும் போது "பசு தரும் பால்" என்று அன்போடு கூறுங்கள்.',
    parentNoteEnglish: 'Mention "Milk from the cow" when drinking milk.',
    tasks: [
      {
        type: 'match_sound',
        instructionTamil: 'பசு படத்தை தேர்வு செய்யுங்கள்',
        instructionEnglishTranslit: 'Select the cow image',
        data: {
          targetId: 'cow',
          options: [
            { id: 'cow', labelTamil: 'பசு', symbol: 'cow' },
            { id: 'dog', labelTamil: 'நாய்', symbol: 'dog' },
            { id: 'peacock', labelTamil: 'மயில்', symbol: 'peacock' },
            { id: 'mango', labelTamil: 'மாம்பழம்', symbol: 'mango' }
          ]
        }
      },
      {
        type: 'find_it',
        instructionTamil: 'புல்வெளியில் உள்ள பசுவைக் கண்டுபிடியுங்கள்',
        instructionEnglishTranslit: 'Find the cow in the green meadow',
        data: {
          sceneType: 'farm',
          targetId: 'cow',
          items: [
            { id: 'tree', labelTamil: 'மரம்', x: 20, y: 35, symbol: 'tree' },
            { id: 'cow', labelTamil: 'பசு', x: 50, y: 55, symbol: 'cow', isTarget: true },
            { id: 'dog', labelTamil: 'நாய்', x: 80, y: 65, symbol: 'dog' }
          ]
        }
      }
    ]
  },
  {
    id: 'dog',
    wordTamil: 'நாய்',
    wordTransliteration: 'Naai',
    meaningTamil: 'நம்பிக்கையுள்ள செல்லப் பிராணி',
    meaningEnglish: 'Dog',
    category: 'விலங்குகள்',
    svgSymbol: 'dog',
    syllables: ['நாய்'],
    rhythmBeats: [500],
    parentNoteTamil: 'நாய் குரைக்கும் ஒலியோடு "நாய்" என்ற சொல்லைக் கற்றுத் தாருங்கள்.',
    parentNoteEnglish: 'Associate the friendly bark sound with the word "Naai".',
    tasks: [
      {
        type: 'match_sound',
        instructionTamil: 'நாயின் படத்தைத் தொடுங்கள்',
        instructionEnglishTranslit: 'Tap the dog image',
        data: {
          targetId: 'dog',
          options: [
            { id: 'dog', labelTamil: 'நாய்', symbol: 'dog' },
            { id: 'cow', labelTamil: 'பசு', symbol: 'cow' },
            { id: 'peacock', labelTamil: 'மயில்', symbol: 'peacock' },
            { id: 'temple', labelTamil: 'கோவில்', symbol: 'temple' }
          ]
        }
      },
      {
        type: 'say_it',
        instructionTamil: '"நாய்" என்று சொல்லிப் பழகுங்கள்',
        instructionEnglishTranslit: 'Say "Naai"',
        data: {
          targetWord: 'நாய்',
          phoneticsHint: 'Naai'
        }
      }
    ]
  },
  {
    id: 'peacock',
    wordTamil: 'மயில்',
    wordTransliteration: 'Mayil',
    meaningTamil: 'இந்தியாவின் தேசியப் பறவை',
    meaningEnglish: 'Peacock',
    category: 'விலங்குகள்',
    svgSymbol: 'peacock',
    syllables: ['ம', 'யில்'],
    rhythmBeats: [400, 600],
    parentNoteTamil: 'மயிலின் தோகை மற்றும் நீல நிறத்தைப் பற்றி குழந்தையிடம் பேசுங்கள்.',
    parentNoteEnglish: 'Talk with your child about the peacock feathers and blue color.',
    tasks: [
      {
        type: 'match_sound',
        instructionTamil: 'அழகான மயிலைத் தொடுங்கள்',
        instructionEnglishTranslit: 'Tap the peacock',
        data: {
          targetId: 'peacock',
          options: [
            { id: 'peacock', labelTamil: 'மயில்', symbol: 'peacock' },
            { id: 'flower', labelTamil: 'பூ', symbol: 'flower' },
            { id: 'temple', labelTamil: 'கோவில்', symbol: 'temple' },
            { id: 'red', labelTamil: 'சிவப்பு', symbol: 'red' }
          ]
        }
      },
      {
        type: 'rhythm',
        instructionTamil: 'ம - இல் தாளத்தோடு துடியுங்கள்',
        instructionEnglishTranslit: 'Feel the rhythm Ma - Yil',
        data: {
          syllables: ['ம', 'யில்'],
          delays: [0, 500]
        }
      }
    ]
  },

  // SECTION 3: இடங்கள் (Places & Nature)
  {
    id: 'temple',
    wordTamil: 'கோவில்',
    wordTransliteration: 'Kovil',
    meaningTamil: 'வழிபாட்டுத் தலம்',
    meaningEnglish: 'Temple',
    category: 'இடங்கள்',
    svgSymbol: 'temple',
    syllables: ['கோ', 'வில்'],
    rhythmBeats: [500, 500],
    parentNoteTamil: 'கோவில் கோபுரத்தின் வண்ணங்களையும் சிற்பங்களையும் காட்டி மகிழுங்கள்.',
    parentNoteEnglish: 'Show the temple tower colors and architecture to your child.',
    tasks: [
      {
        type: 'find_it',
        instructionTamil: 'பாரம்பரிய கிராமக் காட்சியில் கோவிலைக் கண்டுபிடியுங்கள்',
        instructionEnglishTranslit: 'Find the temple in the village scene',
        data: {
          sceneType: 'village',
          targetId: 'temple',
          items: [
            { id: 'tree', labelTamil: 'மரம்', x: 20, y: 40, symbol: 'tree' },
            { id: 'temple', labelTamil: 'கோவில்', x: 55, y: 45, symbol: 'temple', isTarget: true },
            { id: 'cow', labelTamil: 'பசு', x: 80, y: 70, symbol: 'cow' }
          ]
        }
      },
      {
        type: 'say_it',
        instructionTamil: '"கோவில்" என்று தெளிவாகச் சொல்லுங்கள்',
        instructionEnglishTranslit: 'Say "Kovil"',
        data: {
          targetWord: 'கோவில்',
          phoneticsHint: 'Ko-vil'
        }
      }
    ]
  },
  {
    id: 'tree',
    wordTamil: 'மரம்',
    wordTransliteration: 'Maram',
    meaningTamil: 'நிழல் தரும் பச்சை மரம்',
    meaningEnglish: 'Green Tree',
    category: 'இடங்கள்',
    svgSymbol: 'tree',
    syllables: ['ம', 'ரம்'],
    rhythmBeats: [400, 400],
    parentNoteTamil: 'சாலையோர மரங்களைச் சுட்டிக்காட்டி "மரம்" என்று சொல்லித் தாருங்கள்.',
    parentNoteEnglish: 'Point to big green trees outside and practice "Maram".',
    tasks: [
      {
        type: 'match_sound',
        instructionTamil: 'பச்சை மரத்தின் படத்தைத் தொடுங்கள்',
        instructionEnglishTranslit: 'Tap the green tree image',
        data: {
          targetId: 'tree',
          options: [
            { id: 'tree', labelTamil: 'மரம்', symbol: 'tree' },
            { id: 'temple', labelTamil: 'கோவில்', symbol: 'temple' },
            { id: 'sun', labelTamil: 'சூரியன்', symbol: 'sun' },
            { id: 'apple', labelTamil: 'ஆப்பிள்', symbol: 'apple' }
          ]
        }
      },
      {
        type: 'puzzle',
        instructionTamil: 'மரத்தின் படத்தை ஒன்றாகச் சேருங்கள்',
        instructionEnglishTranslit: 'Assemble the tree puzzle',
        data: {
          gridSize: 2,
          symbol: 'tree'
        }
      }
    ]
  },

  // SECTION 4: குடும்பம் (Family)
  {
    id: 'mother',
    wordTamil: 'அம்மா',
    wordTransliteration: 'Amma',
    meaningTamil: 'அன்பான தாய்',
    meaningEnglish: 'Mother',
    category: 'குடும்பம்',
    svgSymbol: 'mother',
    syllables: ['அம்', 'மா'],
    rhythmBeats: [400, 600],
    parentNoteTamil: 'முதல் மற்றும் மிக முக்கிய தமிழ்ச் சொல்லான "அம்மா" வை அடிக்கடி உச்சரியுங்கள்.',
    parentNoteEnglish: 'Frequently speak the primary Tamil word "Amma".',
    tasks: [
      {
        type: 'color_fill',
        instructionTamil: 'வண்ணம் தீட்டு - படத்தில் வண்ணம் நிரப்புங்கள்!',
        instructionEnglishTranslit: 'Color Fill - Color the image!',
        data: { symbol: 'mother' }
      },
      {
        type: 'say_it',
        instructionTamil: 'அன்போடு "அம்மா" என்று சொல்லுங்கள்',
        instructionEnglishTranslit: 'Say "Amma"',
        data: {
          targetWord: 'அம்மா',
          phoneticsHint: 'Am-ma'
        }
      }
    ]
  },

  // SECTION 5: நிறங்கள் (Colors & Objects)
  {
    id: 'red',
    wordTamil: 'சிவப்பு',
    wordTransliteration: 'Sivappu',
    meaningTamil: 'பிரகாசமான சிவப்பு நிறம்',
    meaningEnglish: 'Red Color',
    category: 'நிறங்கள்',
    svgSymbol: 'red',
    syllables: ['சி', 'வப்', 'பு'],
    rhythmBeats: [300, 400, 300],
    parentNoteTamil: 'சிவப்பு நிறப் பொருட்களைச் சுட்டிக்காட்டி "சிவப்பு" என்று பயிற்சி தாருங்கள்.',
    parentNoteEnglish: 'Point to red objects and reinforce "Sivappu".',
    tasks: [
      {
        type: 'odd_one_out',
        instructionTamil: 'சிவப்பு நிறம் இல்லாத படம் எது?',
        instructionEnglishTranslit: 'Which image is NOT red?',
        data: {
          options: [
            { id: 'apple', labelTamil: 'சிவப்பு ஆப்பிள்', isOdd: false, symbol: 'apple' },
            { id: 'red_flower', labelTamil: 'சிவப்பு பூ', isOdd: false, symbol: 'flower' },
            { id: 'chilli', labelTamil: 'சிவப்பு மிளகாய்', isOdd: false, symbol: 'chilli' },
            { id: 'coconut', labelTamil: 'தேங்காய்', isOdd: true, symbol: 'coconut' }
          ]
        }
      },
      {
        type: 'match_sound',
        instructionTamil: 'சிவப்பு நிறத்தைத் தொடுங்கள்',
        instructionEnglishTranslit: 'Tap red color',
        data: {
          targetId: 'red',
          options: [
            { id: 'red', labelTamil: 'சிவப்பு', symbol: 'red' },
            { id: 'lamp', labelTamil: 'விளக்கு', symbol: 'lamp' },
            { id: 'flower', labelTamil: 'பூ', symbol: 'flower' },
            { id: 'coconut', labelTamil: 'தேங்காய்', symbol: 'coconut' }
          ]
        }
      }
    ]
  },
  {
    id: 'lamp',
    wordTamil: 'விளக்கு',
    wordTransliteration: 'Vilakku',
    meaningTamil: 'ஒளி தரும் அகல் விளக்கு',
    meaningEnglish: 'Oil Lamp',
    category: 'நிறங்கள்',
    svgSymbol: 'lamp',
    syllables: ['வி', 'ளக்', 'கு'],
    rhythmBeats: [300, 400, 400],
    parentNoteTamil: 'மாலை வேளையில் விளக்கேற்றும் போது "விளக்கு" வார்த்தையைப் பயன்படுத்துங்கள்.',
    parentNoteEnglish: 'Use the word "Vilakku" when lighting lamps in the evening.',
    tasks: [
      {
        type: 'match_sound',
        instructionTamil: 'ஒளியூட்டும் அகல் விளக்கு எது?',
        instructionEnglishTranslit: 'Which one is the oil lamp?',
        data: {
          targetId: 'lamp',
          options: [
            { id: 'lamp', labelTamil: 'விளக்கு', symbol: 'lamp' },
            { id: 'coconut', labelTamil: 'தேங்காய்', symbol: 'coconut' },
            { id: 'mango', labelTamil: 'மாம்பழம்', symbol: 'mango' },
            { id: 'dog', labelTamil: 'நாய்', symbol: 'dog' }
          ]
        }
      },
      {
        type: 'puzzle',
        instructionTamil: 'விளக்கு படத்தை உருவாக்குங்கள்',
        instructionEnglishTranslit: 'Build the lamp picture',
        data: {
          gridSize: 2,
          symbol: 'lamp'
        }
      }
    ]
  },
  {
    id: 'flower',
    wordTamil: 'பூ',
    wordTransliteration: 'Poo',
    meaningTamil: 'மணம் வீசும் மலர்',
    meaningEnglish: 'Flower',
    category: 'நிறங்கள்',
    svgSymbol: 'flower',
    syllables: ['பூ'],
    rhythmBeats: [600],
    parentNoteTamil: 'தோட்டத்தில் உள்ள பூக்களைக் காட்டி மணத்தை உணர்த்துங்கள்.',
    parentNoteEnglish: 'Show garden flowers and smell them together.',
    tasks: [
      {
        type: 'match_sound',
        instructionTamil: 'பூவைக் கண்டுபிடியுங்கள்',
        instructionEnglishTranslit: 'Find the flower',
        data: {
          targetId: 'flower',
          options: [
            { id: 'flower', labelTamil: 'பூ', symbol: 'flower' },
            { id: 'lamp', labelTamil: 'விளக்கு', symbol: 'lamp' },
            { id: 'cow', labelTamil: 'பசு', symbol: 'cow' },
            { id: 'mango', labelTamil: 'மாம்பழம்', symbol: 'mango' }
          ]
        }
      }
    ]
  },
  {
    id: 'coconut',
    wordTamil: 'தேங்காய்',
    wordTransliteration: 'Thengaai',
    meaningTamil: 'தென்னை மரத்து தேங்காய்',
    meaningEnglish: 'Coconut',
    category: 'பொருட்கள்',
    svgSymbol: 'coconut',
    syllables: ['தேங்', 'காய்'],
    rhythmBeats: [500, 500],
    parentNoteTamil: 'சமையலறையில் தேங்காய் திருகும் போது குழந்தைக்குக் காட்டுங்கள்.',
    parentNoteEnglish: 'Show grated coconut to your child during kitchen preparation.',
    tasks: [
      {
        type: 'find_it',
        instructionTamil: 'தேங்காயைத் தொடுங்கள்',
        instructionEnglishTranslit: 'Tap the coconut',
        data: {
          sceneType: 'palm_tree',
          targetId: 'coconut',
          items: [
            { id: 'coconut', labelTamil: 'தேங்காய்', x: 45, y: 55, symbol: 'coconut', isTarget: true },
            { id: 'flower', labelTamil: 'பூ', x: 20, y: 70, symbol: 'flower' },
            { id: 'cow', labelTamil: 'பசு', x: 75, y: 65, symbol: 'cow' }
          ]
        }
      }
    ]
  },
  {
    id: 'orange',
    wordTamil: 'ஆரஞ்சு',
    wordTransliteration: 'Orange',
    meaningTamil: 'சாறு நிறைந்த ஆரஞ்சு பழம்',
    meaningEnglish: 'Juicy Orange Fruit',
    category: 'பழங்கள்',
    svgSymbol: 'orange',
    syllables: ['ஆ', 'ரஞ்', 'சு'],
    rhythmBeats: [300, 300, 300],
    parentNoteTamil: 'ஆரஞ்சு பழச் சாறு பருகும் போது இதன் ஆரஞ்சு நிறத்தைக் கூறுங்கள்.',
    parentNoteEnglish: 'Highlight the orange color when enjoying fresh orange juice.',
    tasks: [
      {
        type: 'match_sound',
        instructionTamil: 'ஆரஞ்சு பழத்தைத் தொடுங்கள்',
        instructionEnglishTranslit: 'Tap the orange fruit',
        data: {
          targetId: 'orange',
          options: [
            { id: 'orange', labelTamil: 'ஆரஞ்சு', symbol: 'orange' },
            { id: 'apple', labelTamil: 'ஆப்பிள்', symbol: 'apple' },
            { id: 'mango', labelTamil: 'மாம்பழம்', symbol: 'mango' }
          ]
        }
      }
    ]
  },
  {
    id: 'pineapple',
    wordTamil: 'அன்னாசி',
    wordTransliteration: 'Annaasi',
    meaningTamil: 'முட்களுடைய சுவையான அன்னாசிப் பழம்',
    meaningEnglish: 'Sweet Pineapple',
    category: 'பழங்கள்',
    svgSymbol: 'pineapple',
    syllables: ['அன்', 'னா', 'சி'],
    rhythmBeats: [300, 300, 400],
    parentNoteTamil: 'அன்னாசி பழத்தின் தனித்துவமான வடிவத்தைக் காட்டுங்கள்.',
    parentNoteEnglish: 'Show the unique crown shape of the pineapple fruit.',
    tasks: [
      {
        type: 'match_sound',
        instructionTamil: 'அன்னாசிப் பழத்தைத் தொடுங்கள்',
        instructionEnglishTranslit: 'Tap the pineapple',
        data: {
          targetId: 'pineapple',
          options: [
            { id: 'pineapple', labelTamil: 'அன்னாசி', symbol: 'pineapple' },
            { id: 'orange', labelTamil: 'ஆரஞ்சு', symbol: 'orange' },
            { id: 'banana', labelTamil: 'வாழைப்பழம்', symbol: 'banana' }
          ]
        }
      }
    ]
  },
  {
    id: 'elephant',
    wordTamil: 'யானை',
    wordTransliteration: 'Yaanai',
    meaningTamil: 'பெரிய தும்பி உடைய விலங்கு',
    meaningEnglish: 'Gentle Elephant',
    category: 'விலங்குகள்',
    svgSymbol: 'elephant',
    syllables: ['யா', 'னை'],
    rhythmBeats: [500, 500],
    parentNoteTamil: 'யானையின் பெரிய காதுகள் மற்றும் தும்பிக்கையை விவரியுங்கள்.',
    parentNoteEnglish: 'Describe the elephant trunk and large ears to your child.',
    tasks: [
      {
        type: 'match_sound',
        instructionTamil: 'யானையைத் தொடுங்கள்',
        instructionEnglishTranslit: 'Tap the elephant',
        data: {
          targetId: 'elephant',
          options: [
            { id: 'elephant', labelTamil: 'யானை', symbol: 'elephant' },
            { id: 'fox', labelTamil: 'நரி', symbol: 'fox' },
            { id: 'bird', labelTamil: 'பறவை', symbol: 'bird' }
          ]
        }
      }
    ]
  },
  {
    id: 'fox',
    wordTamil: 'நரி',
    wordTransliteration: 'Nari',
    meaningTamil: 'காட்டில் வாழும் தந்திரமான நரி',
    meaningEnglish: 'Clever Fox',
    category: 'விலங்குகள்',
    svgSymbol: 'fox',
    syllables: ['ந', 'ரி'],
    rhythmBeats: [300, 400],
    parentNoteTamil: 'காட்டுக் கதைகளில் நரியைப் பற்றி விவரியுங்கள்.',
    parentNoteEnglish: 'Tell story morals involving the clever fox.',
    tasks: [
      {
        type: 'match_sound',
        instructionTamil: 'நரியின் படத்தைத் தொடுங்கள்',
        instructionEnglishTranslit: 'Tap the fox image',
        data: {
          targetId: 'fox',
          options: [
            { id: 'fox', labelTamil: 'நரி', symbol: 'fox' },
            { id: 'elephant', labelTamil: 'யானை', symbol: 'elephant' },
            { id: 'dog', labelTamil: 'நாய்', symbol: 'dog' }
          ]
        }
      }
    ]
  },
  {
    id: 'bird',
    wordTamil: 'பறவை',
    wordTransliteration: 'Paravai',
    meaningTamil: 'வானில் பறக்கும் பறவை',
    meaningEnglish: 'Flying Bird',
    category: 'விலங்குகள்',
    svgSymbol: 'bird',
    syllables: ['ப', 'ற', 'வை'],
    rhythmBeats: [300, 300, 400],
    parentNoteTamil: 'வானில் பறக்கும் பறவைகளை சுட்டிக்காட்டுங்கள்.',
    parentNoteEnglish: 'Point to birds flying high in the morning sky.',
    tasks: [
      {
        type: 'match_sound',
        instructionTamil: 'பறவையைத் தொடுங்கள்',
        instructionEnglishTranslit: 'Tap the flying bird',
        data: {
          targetId: 'bird',
          options: [
            { id: 'bird', labelTamil: 'பறவை', symbol: 'bird' },
            { id: 'peacock', labelTamil: 'மயில்', symbol: 'peacock' },
            { id: 'fox', labelTamil: 'நரி', symbol: 'fox' }
          ]
        }
      }
    ]
  },
  {
    id: 'house',
    wordTamil: 'வீடு',
    wordTransliteration: 'Veedu',
    meaningTamil: 'நாம் வாழும் அன்பான இல்லம்',
    meaningEnglish: 'Cozy House',
    category: 'இடங்கள்',
    svgSymbol: 'house',
    syllables: ['வீ', 'டு'],
    rhythmBeats: [500, 300],
    parentNoteTamil: 'நம் இல்லத்தைக் காட்டி "வீடு" என்று கூறுங்கள்.',
    parentNoteEnglish: 'Point to your sweet home and practice "Veedu".',
    tasks: [
      {
        type: 'match_sound',
        instructionTamil: 'வீட்டின் படத்தைத் தொடுங்கள்',
        instructionEnglishTranslit: 'Tap the house',
        data: {
          targetId: 'house',
          options: [
            { id: 'house', labelTamil: 'வீடு', symbol: 'house' },
            { id: 'temple', labelTamil: 'கோவில்', symbol: 'temple' },
            { id: 'tree', labelTamil: 'மரம்', symbol: 'tree' }
          ]
        }
      }
    ]
  },
  {
    id: 'sun',
    wordTamil: 'சூரியன்',
    wordTransliteration: 'Sooriyan',
    meaningTamil: 'பிரகாசமான கதிரவன்',
    meaningEnglish: 'Shining Sun',
    category: 'இடங்கள்',
    svgSymbol: 'sun',
    syllables: ['சூ', 'ரி', 'யன்'],
    rhythmBeats: [400, 300, 400],
    parentNoteTamil: 'காலை விடியலில் சூரியனைக் காட்டி மகிழுங்கள்.',
    parentNoteEnglish: 'Show the bright sun during morning walk.',
    tasks: [
      {
        type: 'match_sound',
        instructionTamil: 'சூரியனைத் தொடுங்கள்',
        instructionEnglishTranslit: 'Tap the shining sun',
        data: {
          targetId: 'sun',
          options: [
            { id: 'sun', labelTamil: 'சூரியன்', symbol: 'sun' },
            { id: 'house', labelTamil: 'வீடு', symbol: 'house' },
            { id: 'tree', labelTamil: 'மரம்', symbol: 'tree' }
          ]
        }
      }
    ]
  },
  {
    id: 'train',
    wordTamil: 'ரயில்',
    wordTransliteration: 'Rail',
    meaningTamil: 'தண்டவாளத்தில் செல்லும் ரயில்',
    meaningEnglish: 'Passenger Train',
    category: 'இடங்கள்',
    svgSymbol: 'train',
    syllables: ['ர', 'யில்'],
    rhythmBeats: [300, 500],
    parentNoteTamil: 'ரயிலின் ஓசையோடு விளையாடுங்கள்.',
    parentNoteEnglish: 'Imitate train sounds "Chuku Chuku" with your child.',
    tasks: [
      {
        type: 'match_sound',
        instructionTamil: 'ரயிலைத் தொடுங்கள்',
        instructionEnglishTranslit: 'Tap the train',
        data: {
          targetId: 'train',
          options: [
            { id: 'train', labelTamil: 'ரயில்', symbol: 'train' },
            { id: 'van', labelTamil: 'வேன்', symbol: 'van' },
            { id: 'house', labelTamil: 'வீடு', symbol: 'house' }
          ]
        }
      }
    ]
  },
  {
    id: 'umbrella',
    wordTamil: 'குடை',
    wordTransliteration: 'Kudai',
    meaningTamil: 'மழையில் காக்கும் வண்ணக் குடை',
    meaningEnglish: 'Colorful Umbrella',
    category: 'பொருட்கள்',
    svgSymbol: 'umbrella',
    syllables: ['கு', 'டை'],
    rhythmBeats: [300, 500],
    parentNoteTamil: 'மழை நாளில் குடை பிடிக்கும் போது "குடை" என்று சொல்லித் தாருங்கள்.',
    parentNoteEnglish: 'Hold the umbrella on rainy days and say "Kudai".',
    tasks: [
      {
        type: 'match_sound',
        instructionTamil: 'குடையைத் தொடுங்கள்',
        instructionEnglishTranslit: 'Tap the umbrella',
        data: {
          targetId: 'umbrella',
          options: [
            { id: 'umbrella', labelTamil: 'குடை', symbol: 'umbrella' },
            { id: 'kite', labelTamil: 'பட்டம்', symbol: 'kite' },
            { id: 'van', labelTamil: 'வேன்', symbol: 'van' }
          ]
        }
      }
    ]
  },
  {
    id: 'kite',
    wordTamil: 'பட்டம்',
    wordTransliteration: 'Pattam',
    meaningTamil: 'வானில் பறக்கும் வண்ணப் பட்டம்',
    meaningEnglish: 'Flying Kite',
    category: 'பொருட்கள்',
    svgSymbol: 'kite',
    syllables: ['பட்', 'டம்'],
    rhythmBeats: [400, 400],
    parentNoteTamil: 'மாடியில் பட்டம் பறப்பதைப் பார்த்து மகிழுங்கள்.',
    parentNoteEnglish: 'Watch kites flying in the sky together.',
    tasks: [
      {
        type: 'match_sound',
        instructionTamil: 'பட்டத்தைத் தொடுங்கள்',
        instructionEnglishTranslit: 'Tap the kite',
        data: {
          targetId: 'kite',
          options: [
            { id: 'kite', labelTamil: 'பட்டம்', symbol: 'kite' },
            { id: 'umbrella', labelTamil: 'குடை', symbol: 'umbrella' },
            { id: 'lamp', labelTamil: 'விளக்கு', symbol: 'lamp' }
          ]
        }
      }
    ]
  },
  {
    id: 'van',
    wordTamil: 'வேன்',
    wordTransliteration: 'Van',
    meaningTamil: 'பள்ளி செல்லும் வேன்',
    meaningEnglish: 'School Van',
    category: 'பொருட்கள்',
    svgSymbol: 'van',
    syllables: ['வேன்'],
    rhythmBeats: [600],
    parentNoteTamil: 'பள்ளி வேனைக் காட்டி "வேன்" என்று சொல்லித் தாருங்கள்.',
    parentNoteEnglish: 'Point to yellow school vans on the road.',
    tasks: [
      {
        type: 'match_sound',
        instructionTamil: 'வேனைத் தொடுங்கள்',
        instructionEnglishTranslit: 'Tap the van',
        data: {
          targetId: 'van',
          options: [
            { id: 'van', labelTamil: 'வேன்', symbol: 'van' },
            { id: 'train', labelTamil: 'ரயில்', symbol: 'train' },
            { id: 'house', labelTamil: 'வீடு', symbol: 'house' }
          ]
        }
      }
    ]
  },
  {
    id: 'laddu',
    wordTamil: 'லட்டு',
    wordTransliteration: 'Laddu',
    meaningTamil: 'இனிப்பான மஞ்சள் லட்டு',
    meaningEnglish: 'Sweet Yellow Laddu',
    category: 'உணவு',
    svgSymbol: 'laddu',
    syllables: ['லட்', 'டு'],
    rhythmBeats: [400, 400],
    parentNoteTamil: 'விழா நாட்களில் லட்டு உண்ணும் போது சுவையைச் சொல்லுங்கள்.',
    parentNoteEnglish: 'Enjoy sweet Laddu during festivals.',
    tasks: [
      {
        type: 'match_sound',
        instructionTamil: 'லட்டுவைத் தொடுங்கள்',
        instructionEnglishTranslit: 'Tap the sweet Laddu',
        data: {
          targetId: 'laddu',
          options: [
            { id: 'laddu', labelTamil: 'லட்டு', symbol: 'laddu' },
            { id: 'icecream', labelTamil: 'பனிக்கூழ்', symbol: 'icecream' },
            { id: 'mango', labelTamil: 'மாம்பழம்', symbol: 'mango' }
          ]
        }
      }
    ]
  },
  {
    id: 'icecream',
    wordTamil: 'பனிக்கூழ்',
    wordTransliteration: 'Ice Cream',
    meaningTamil: 'குளிர்ந்த சுவையான பனிக்கூழ்',
    meaningEnglish: 'Cold Ice Cream',
    category: 'உணவு',
    svgSymbol: 'icecream',
    syllables: ['ப', 'னிக்', 'கூழ்'],
    rhythmBeats: [300, 400, 500],
    parentNoteTamil: 'கோடையில் குளிர்ந்த பனிக்கூழ் சுவைக்கும் போது மகிழுங்கள்.',
    parentNoteEnglish: 'Treat with ice cream on warm sunny afternoons.',
    tasks: [
      {
        type: 'match_sound',
        instructionTamil: 'பனிக்கூழைத் தொடுங்கள்',
        instructionEnglishTranslit: 'Tap the ice cream',
        data: {
          targetId: 'icecream',
          options: [
            { id: 'icecream', labelTamil: 'பனிக்கூழ்', symbol: 'icecream' },
            { id: 'laddu', labelTamil: 'லட்டு', symbol: 'laddu' },
            { id: 'apple', labelTamil: 'ஆப்பிள்', symbol: 'apple' }
          ]
        }
      }
    ]
  }
];

export const PROGRESSION_SENTENCES: SentenceConcept[] = [
  {
    id: 'sweet_mango',
    sentenceTamil: 'இனிப்பான மாம்பழம்',
    sentenceTransliteration: 'Inippana Maambazham',
    meaningTamil: 'சுவையான இனிப்பு மாம்பழம்',
    meaningEnglish: 'Sweet Delicious Mango',
    requiredWordIds: ['mango', 'red'],
    parentNoteTamil: 'இரண்டு சொற்களை இணைத்து "இனிப்பான மாம்பழம்" என்று குழந்தை பேச ஊக்கப்படுத்துங்கள்.'
  },
  {
    id: 'beautiful_peacock',
    sentenceTamil: 'அழகான மயில்',
    sentenceTransliteration: 'Azhagana Mayil',
    meaningTamil: 'தோகையுடைய அழகான மயில்',
    meaningEnglish: 'Beautiful Feathered Peacock',
    requiredWordIds: ['peacock', 'flower'],
    parentNoteTamil: 'மயிலைப் பார்க்கும் போது "அழகான மயில்" என்ற கூட்டுச் சொல்லைச் சொல்லிக் கொடுங்கள்.'
  },
  {
    id: 'glowing_lamp',
    sentenceTamil: 'ஒளிரும் அகல் விளக்கு',
    sentenceTransliteration: 'Olirum Agal Vilakku',
    meaningTamil: 'வெளிச்சம் தரும் விளக்கு',
    meaningEnglish: 'Bright Glowing Oil Lamp',
    requiredWordIds: ['lamp', 'temple'],
    parentNoteTamil: 'கோவிலில் விளக்குப் பார்க்கும் போது "ஒளிரும் அகல் விளக்கு" தொடரை நினைவுபடுத்துங்கள்.'
  }
];

export const TAMIL_WORDS_DATA = SEED_TAMIL_WORDS;

export { TAMIL_LETTER_GROUPS, ALL_TAMIL_LETTERS, TAMIL_LETTERS_DATA, LETTERS_DATA } from './lettersData';
export { ENGLISH_LETTER_GROUPS, ALL_ENGLISH_LETTERS, ENGLISH_LETTERS_DATA } from './englishLettersData';
