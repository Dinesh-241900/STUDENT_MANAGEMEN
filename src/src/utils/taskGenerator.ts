import { TamilWord, TaskDefinition, TaskType } from '../types';

export function getTasksForWordAndLevel(
  word: TamilWord,
  level: number = 1,
  languageTrack: 'tamil' | 'english' = 'tamil'
): TaskDefinition[] {
  const isEn = languageTrack === 'english';
  const displayTitle = isEn ? word.wordTransliteration : word.wordTamil;

  // Level 1 Task Pool
  const level1Tasks: TaskDefinition[] = [
    {
      type: 'echo_repeat',
      instructionTamil: 'ஒலி எதிரொலி - குட்டி சொல்வதைக் கேட்டுத் திரும்பச் சொல்!',
      instructionEnglishTranslit: 'Echo & Repeat - Listen to Kutty & say it!',
      data: {
        mouthShape: 'wide_open',
        mouthDescTamil: 'வாயை அகலத் திறந்து ஒலியை எதிரொலித்துச் சொல்',
        mouthDescEnglish: 'Open mouth wide and echo the sound clearly'
      }
    },
    {
      type: 'color_fill',
      instructionTamil: 'வண்ணம் தீட்டு - படத்தில் வண்ணம் நிரப்புங்கள்!',
      instructionEnglishTranslit: 'Color Fill - Color the image!',
      data: { symbol: word.svgSymbol }
    },
    {
      type: 'find_it',
      instructionTamil: 'தேடி கண்டுபிடி - சரியான படத்தைத் தொடு!',
      instructionEnglishTranslit: 'Find It - Tap the correct image!',
      data: { choicesCount: 2 }
    },
    {
      type: 'match_sound',
      instructionTamil: 'சத்தம் கேட்டு பொருத்து!',
      instructionEnglishTranslit: 'Match Sound - Tap matching word!',
      data: { choicesCount: 2 }
    },
    {
      type: 'rhythm',
      instructionTamil: 'தாளம் பிடி - அசைப்படியைத் தொடு!',
      instructionEnglishTranslit: 'Feel the Rhythm - Beat the rhythm!',
      data: { rhythmBeats: word.rhythmBeats || [500, 500] }
    }
  ];

  // Level 2 Task Pool
  const level2Tasks: TaskDefinition[] = [
    {
      type: 'look_say',
      instructionTamil: 'படத்தைப் பார்த்துச் சொல் - படத்தைப் பார்த்து வார்த்தையைச் சொல்!',
      instructionEnglishTranslit: 'Look & Say - Name the picture!',
      data: { symbol: word.svgSymbol }
    },
    {
      type: 'sentence_challenge',
      instructionTamil: 'சொல் தொடர் சவால் - இந்த வாக்கியத்தைச் சொல்!',
      instructionEnglishTranslit: 'Sentence Challenge - Say the simple sentence!',
      data: {
        sentenceTamil: `இனிப்பான ${word.wordTamil}`,
        sentenceEnglish: `Sweet ${word.wordTransliteration}`
      }
    },
    {
      type: 'say_it',
      instructionTamil: 'என் வழியில் சொல்கிறேன் - சத்தமாகச் சொல்!',
      instructionEnglishTranslit: 'Say It My Way - Speak clearly!',
      data: {}
    },
    {
      type: 'puzzle',
      instructionTamil: 'படத்தை உருவாக்கு - புதிர் துண்டுகளைச் சேர்!',
      instructionEnglishTranslit: 'Build the Picture - Put puzzle pieces together!',
      data: { piecesCount: 2 }
    },
    {
      type: 'memory',
      instructionTamil: 'குட்டியின் நினைவு விளையாட்டு - பொருத்தமான கார்டைத் திற!',
      instructionEnglishTranslit: "Kutty's Memory Match - Flip and match cards!",
      data: { pairsCount: 2 }
    },
    ...level1Tasks
  ];

  // Level 3 Task Pool
  const level3Tasks: TaskDefinition[] = [
    {
      type: 'sentence_challenge',
      instructionTamil: 'சொல் தொடர் சவால் - முழு வாக்கியத்தைச் சொல்!',
      instructionEnglishTranslit: 'Sentence Challenge - Speak the full sentence!',
      data: {
        sentenceTamil: `மிகவும் அழகான ${word.wordTamil}`,
        sentenceEnglish: `Very beautiful ${word.wordTransliteration}`
      }
    },
    {
      type: 'look_say',
      instructionTamil: 'படத்தைப் பார்த்துச் சொல்!',
      instructionEnglishTranslit: 'Look & Say - Speak the word without prompt!',
      data: { symbol: word.svgSymbol }
    },
    {
      type: 'odd_one_out',
      instructionTamil: 'வேற்றது எது? - பொருந்தாததைத் கண்டுபிடி!',
      instructionEnglishTranslit: 'Odd One Out - Find the different image!',
      data: { choicesCount: 4 }
    },
    {
      type: 'puzzle',
      instructionTamil: 'படத்தை உருவாக்கு - 4 துண்டு புதிர்!',
      instructionEnglishTranslit: 'Build the Picture - 4 piece puzzle!',
      data: { piecesCount: 4 }
    },
    ...level2Tasks
  ];

  // Level 4 Task Pool (Mastery Challenge)
  const level4Tasks: TaskDefinition[] = [
    {
      type: 'sentence_challenge',
      instructionTamil: 'சொல் தொடர் சவால் - முழு வாக்கியத்தைச் சொல்!',
      instructionEnglishTranslit: 'Master Sentence Challenge - Speak the complete sentence!',
      data: {
        sentenceTamil: `மிகவும் சுவையான இனிப்பு ${word.wordTamil}`,
        sentenceEnglish: `Very delicious sweet ${word.wordTransliteration}`
      }
    },
    {
      type: 'look_say',
      instructionTamil: 'படத்தைப் பார்த்துச் சொல் - ஒலி உதவியின்றிச் சொல்!',
      instructionEnglishTranslit: 'Look & Say - Name image without audio prompt!',
      data: { symbol: word.svgSymbol }
    },
    {
      type: 'memory',
      instructionTamil: 'குட்டியின் நினைவு சவால் - 4 ஜோடி கார்டுகள்!',
      instructionEnglishTranslit: "Kutty's Master Memory Match - 4 Pairs!",
      data: { pairsCount: 4 }
    },
    {
      type: 'odd_one_out',
      instructionTamil: 'வேற்றது எது? - 4 தேர்வுகளில் வேற்றதைக் கண்டுபிடி!',
      instructionEnglishTranslit: 'Odd One Out - Master 4 Choices Challenge!',
      data: { choicesCount: 4 }
    }
  ];

  if (level === 1) return level1Tasks.slice(0, 3);
  if (level === 2) return level2Tasks.slice(0, 3);
  if (level === 3) return level3Tasks.slice(0, 3);
  return level4Tasks.slice(0, 3);
}
