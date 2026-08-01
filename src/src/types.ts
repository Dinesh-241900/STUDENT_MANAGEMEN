export type TaskType = 
  | 'find_it'             // தேடி கண்டுபிடி (Scene Hunt)
  | 'match_sound'         // சத்தம் கேட்டு பொருத்து (Sound Match)
  | 'odd_one_out'         // வேற்றது எது? (Odd One Out)
  | 'rhythm'              // தாளம் பிடி (Feel the Rhythm)
  | 'say_it'              // என் வழியில் சொல்கிறேன் (Speech Practice)
  | 'puzzle'              // படத்தை உருவாக்கு (Puzzle)
  | 'memory'              // குட்டியின் நினைவு விளையாட்டு (Memory)
  | 'echo_repeat'         // ஒலி எதிரொலி (Echo & Repeat)
  | 'look_say'            // படத்தைப் பார்த்துச் சொல் (Look & Say)
  | 'sentence_challenge'  // சொல் தொடர் சவால் (Sentence Challenge)
  | 'color_fill';          // வண்ணம் தீட்டு (Color Fill)

export type RewardCategory = 'video' | 'sticker' | 'animation' | 'music';

export interface Sticker {
  id: string;
  titleTamil: string;
  titleEnglish: string;
  svgContent?: string;
  category: string;
  unlockedAt?: string;
}

export interface TaskDefinition {
  type: TaskType;
  instructionTamil: string;
  instructionEnglishTranslit: string;
  // Payload specific to task
  data: any;
}

export interface TamilWord {
  id: string;
  wordTamil: string;
  wordTransliteration: string;
  meaningTamil: string;
  meaningEnglish: string;
  category: string; // e.g., 'பழங்கள்' (Fruits), 'விலங்குகள்' (Animals), 'இயற்கை' (Nature)
  svgSymbol: string; // Key for visual illustration
  syllables: string[]; // e.g. ['மாம்', 'ப', 'ழம்']
  rhythmBeats: number[]; // Syllable beat durations in ms e.g. [500, 300, 500]
  tasks: TaskDefinition[];
  parentNoteTamil: string;
  parentNoteEnglish: string;
}

export interface SentenceConcept {
  id: string;
  sentenceTamil: string;
  sentenceTransliteration: string;
  meaningTamil: string;
  meaningEnglish: string;
  requiredWordIds: string[];
  parentNoteTamil: string;
}

export interface BanditParams {
  [category: string]: {
    alpha: number; // Prior successes
    beta: number;  // Prior failures
  };
}

export interface TaskTypePreference {
  [taskType: string]: number; // Weighted preference score 0 - 100
}

export interface ChildProfile {
  id: string;
  name: string;
  age: number;
  impairmentType?: 'both' | 'hearing' | 'visual';
  avatar: string;
  createdAt?: string;
  lastActiveAt?: string;
  masteredWordIds: string[];
  masteredWordIdsTamil?: string[];
  masteredWordIdsEnglish?: string[];
  currentLanguageTrack?: 'tamil' | 'english';
  currentWordId?: string;
  streakDays: number;
  bigVisualMode?: boolean;
  captionsEnabled?: boolean;
  contrastTheme?: 'aquatic' | 'desert' | 'dusk' | 'high-contrast';
  vibrationsEnabled?: boolean;
  sectionLevels?: { [languageTrack in 'tamil' | 'english']?: { [sectionId: string]: number } };
  banditParams?: BanditParams;
  taskTypePreferences?: TaskTypePreference;
}

export interface SessionRecord {
  id: string;
  childId: string;
  timestamp: string;
  wordId: string;
  taskType: TaskType;
  accuracyScore: number; // 0 to 100
  responseTimeMs: number;
  reaction: 'happy' | 'neutral' | 'sad';
  rewardType: RewardCategory;
  engagementScore: number; // calculated 0 to 100
}

export interface DashboardStats {
  totalMasteredWords: number;
  totalSessions: number;
  avgAccuracyPercent: number;
  engagementGaugeLevel: number; // 0 to 100
  perWordPerformance: { wordTamil: string; accuracy: number; attempts: number }[];
  difficultyDistribution: { label: string; count: number }[];
  rewardEffectiveness: { categoryTamil: string; effectivenessScore: number }[];
  peakEngagementTimes: { timeSlotTamil: string; percentage: number }[];
}

export interface SpeechEvalResponse {
  accuracyScore: number;
  isMatch: boolean;
  tier: 'perfect' | 'good_effort' | 'try_again';
  feedbackTamil: string;
  kuttyReactionTamil: string;
}
