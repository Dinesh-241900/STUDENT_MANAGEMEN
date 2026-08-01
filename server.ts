import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

// Initialize Gemini Client server-side
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || '',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

const app = express();
app.use(express.json({ limit: '10mb' }));

// In-memory persistent database for seed demo children & bandit states
interface DemoChildData {
  id: string;
  name: string;
  age: number;
  avatar: string;
  createdAt: string;
  lastActiveAt: string;
  masteredWordIds: string[];
  masteredWordIdsTamil?: string[];
  masteredWordIdsEnglish?: string[];
  currentLanguageTrack?: 'tamil' | 'english';
  currentWordId: string;
  streakDays: number;
  bigVisualMode: boolean;
  captionsEnabled: boolean;
  contrastTheme: 'aquatic' | 'desert' | 'dusk' | 'high-contrast';
  vibrationsEnabled: boolean;
  banditParams: {
    [cat: string]: { alpha: number; beta: number };
  };
  taskTypePreferences: {
    [task: string]: number;
  };
  sessions: any[];
}

const DEMO_CHILDREN: Record<string, DemoChildData> = {
  'child_1': {
    id: 'child_1',
    name: 'கவின் (Kavin)',
    age: 5,
    avatar: '👦',
    createdAt: '2026-07-01T10:00:00Z',
    lastActiveAt: '2026-07-31T20:00:00Z',
    masteredWordIds: ['mango', 'peacock', 'lamp', 'temple', 'coconut'],
    currentWordId: 'cow',
    streakDays: 4,
    bigVisualMode: false,
    captionsEnabled: true,
    contrastTheme: 'aquatic',
    vibrationsEnabled: true,
    banditParams: {
      'video': { alpha: 18, beta: 3 },
      'sticker': { alpha: 24, beta: 2 },
      'animation': { alpha: 12, beta: 5 },
      'music': { alpha: 15, beta: 4 }
    },
    taskTypePreferences: {
      'find_it': 92,
      'match_sound': 88,
      'trace_tap': 85,
      'odd_one_out': 90,
      'rhythm': 95,
      'say_it': 80,
      'puzzle': 89,
      'memory': 86
    },
    sessions: [
      { id: 's1', wordId: 'mango', taskType: 'match_sound', accuracyScore: 100, responseTimeMs: 2400, reaction: 'happy', rewardType: 'sticker', engagementScore: 96, timestamp: '2026-07-31T18:20:00Z' },
      { id: 's2', wordId: 'mango', taskType: 'find_it', accuracyScore: 90, responseTimeMs: 3100, reaction: 'happy', rewardType: 'sticker', engagementScore: 92, timestamp: '2026-07-31T18:25:00Z' },
      { id: 's3', wordId: 'peacock', taskType: 'rhythm', accuracyScore: 95, responseTimeMs: 2100, reaction: 'happy', rewardType: 'video', engagementScore: 98, timestamp: '2026-07-31T19:00:00Z' },
      { id: 's4', wordId: 'lamp', taskType: 'puzzle', accuracyScore: 85, responseTimeMs: 4200, reaction: 'happy', rewardType: 'sticker', engagementScore: 88, timestamp: '2026-07-31T19:30:00Z' },
      { id: 's5', wordId: 'temple', taskType: 'find_it', accuracyScore: 100, responseTimeMs: 2800, reaction: 'happy', rewardType: 'music', engagementScore: 95, timestamp: '2026-07-31T20:00:00Z' }
    ]
  },
  'child_2': {
    id: 'child_2',
    name: 'இனியா (Iniya)',
    age: 4,
    avatar: '👧',
    createdAt: '2026-07-10T09:00:00Z',
    lastActiveAt: '2026-07-30T15:00:00Z',
    masteredWordIds: ['mango', 'flower', 'mother'],
    currentWordId: 'red',
    streakDays: 2,
    bigVisualMode: true,
    captionsEnabled: true,
    contrastTheme: 'dusk',
    vibrationsEnabled: true,
    banditParams: {
      'video': { alpha: 8, beta: 4 },
      'sticker': { alpha: 20, beta: 1 },
      'animation': { alpha: 16, beta: 2 },
      'music': { alpha: 10, beta: 6 }
    },
    taskTypePreferences: {
      'find_it': 80,
      'match_sound': 95,
      'trace_tap': 92,
      'odd_one_out': 75,
      'rhythm': 88,
      'say_it': 70,
      'puzzle': 90,
      'memory': 82
    },
    sessions: [
      { id: 's10', wordId: 'mother', taskType: 'trace_tap', accuracyScore: 95, responseTimeMs: 2900, reaction: 'happy', rewardType: 'animation', engagementScore: 94, timestamp: '2026-07-30T14:10:00Z' },
      { id: 's11', wordId: 'flower', taskType: 'match_sound', accuracyScore: 90, responseTimeMs: 2500, reaction: 'happy', rewardType: 'sticker', engagementScore: 91, timestamp: '2026-07-30T14:40:00Z' }
    ]
  },
  'child_3': {
    id: 'child_3',
    name: 'முகிலன் (Mugilan)',
    age: 6,
    avatar: '🧒',
    createdAt: '2026-07-15T11:00:00Z',
    lastActiveAt: '2026-07-31T21:00:00Z',
    masteredWordIds: ['mango', 'peacock', 'temple', 'lamp', 'coconut', 'cow', 'mother', 'flower'],
    currentWordId: 'red',
    streakDays: 7,
    bigVisualMode: false,
    captionsEnabled: true,
    contrastTheme: 'high-contrast',
    vibrationsEnabled: true,
    banditParams: {
      'video': { alpha: 25, beta: 2 },
      'sticker': { alpha: 18, beta: 3 },
      'animation': { alpha: 22, beta: 1 },
      'music': { alpha: 20, beta: 2 }
    },
    taskTypePreferences: {
      'find_it': 98,
      'match_sound': 92,
      'trace_tap': 88,
      'odd_one_out': 94,
      'rhythm': 96,
      'say_it': 89,
      'puzzle': 95,
      'memory': 91
    },
    sessions: [
      { id: 's20', wordId: 'cow', taskType: 'match_sound', accuracyScore: 100, responseTimeMs: 1900, reaction: 'happy', rewardType: 'video', engagementScore: 99, timestamp: '2026-07-31T20:30:00Z' }
    ]
  }
};

// --- API ENDPOINTS ---

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', app: 'Ookkamozhi' });
});

// Get all children profiles
app.get('/api/children', (req, res) => {
  const children = Object.values(DEMO_CHILDREN).map(c => ({
    id: c.id,
    name: c.name,
    age: c.age,
    avatar: c.avatar,
    masteredCount: c.masteredWordIds.length,
    masteredWordIds: c.masteredWordIds || [],
    currentWordId: c.currentWordId,
    lastActiveAt: c.lastActiveAt,
    streakDays: c.streakDays,
    bigVisualMode: c.bigVisualMode,
    captionsEnabled: c.captionsEnabled,
    contrastTheme: c.contrastTheme,
    vibrationsEnabled: c.vibrationsEnabled
  }));
  res.json(children);
});

// Server-side Multi-language TTS Proxy for zero-CORS audio playback
app.get('/api/tts', async (req, res) => {
  try {
    const text = (req.query.text as string) || 'வணக்கம்';
    const lang = (req.query.lang as string) === 'en' ? 'en' : 'ta';
    const ttsUrl = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${lang}&q=${encodeURIComponent(text)}`;
    const response = await fetch(ttsUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      }
    });

    if (!response.ok) {
      return res.status(500).json({ error: 'TTS request failed' });
    }

    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    res.set('Content-Type', 'audio/mpeg');
    res.set('Cache-Control', 'public, max-age=86400');
    res.send(buffer);
  } catch (err) {
    console.error('Server TTS error:', err);
    res.status(500).json({ error: 'Internal TTS error' });
  }
});

// Get single child details
app.get('/api/children/:id', (req, res) => {
  const child = DEMO_CHILDREN[req.params.id];
  if (!child) {
    return res.status(404).json({ error: 'Child not found' });
  }
  res.json(child);
});

// Update child settings / progress
app.post('/api/children/:id/update', (req, res) => {
  const child = DEMO_CHILDREN[req.params.id];
  if (!child) {
    return res.status(404).json({ error: 'Child not found' });
  }
  const { masteredWordIds, currentWordId, bigVisualMode, captionsEnabled, contrastTheme, vibrationsEnabled } = req.body;
  if (masteredWordIds) child.masteredWordIds = masteredWordIds;
  if (currentWordId) child.currentWordId = currentWordId;
  if (typeof bigVisualMode === 'boolean') child.bigVisualMode = bigVisualMode;
  if (typeof captionsEnabled === 'boolean') child.captionsEnabled = captionsEnabled;
  if (contrastTheme) child.contrastTheme = contrastTheme;
  if (typeof vibrationsEnabled === 'boolean') child.vibrationsEnabled = vibrationsEnabled;

  child.lastActiveAt = new Date().toISOString();
  res.json({ success: true, child });
});

// Contextual Bandit Recommendation (Thompson Sampling Beta Sample)
app.post('/api/bandit/recommend', (req, res) => {
  const { childId } = req.body;
  const child = DEMO_CHILDREN[childId] || DEMO_CHILDREN['child_1'];

  // Sample Beta distribution for each reward category
  // Sample approx: Beta(a,b) sampled via Gamma approximation or Thompson Sampling
  const categories = ['sticker', 'video', 'animation', 'music'];
  let bestCategory = 'sticker';
  let maxSample = -1;

  categories.forEach(cat => {
    const params = child.banditParams[cat] || { alpha: 2, beta: 2 };
    // Standard Beta sampling approximation
    const u1 = Math.pow(Math.random(), 1 / params.alpha);
    const u2 = Math.pow(Math.random(), 1 / params.beta);
    const sample = u1 / (u1 + u2);

    if (sample > maxSample) {
      maxSample = sample;
      bestCategory = cat;
    }
  });

  res.json({
    recommendedReward: bestCategory,
    confidenceScore: Math.round(maxSample * 100),
    banditParams: child.banditParams
  });
});

// Record interaction & update bandit params
app.post('/api/bandit/feedback', (req, res) => {
  const { childId, rewardType, taskType, accuracyScore, responseTimeMs, reaction } = req.body;
  const child = DEMO_CHILDREN[childId] || DEMO_CHILDREN['child_1'];

  // Compute engagement score from: task accuracy, response time, and explicit reaction
  let reactionVal = 0.5;
  if (reaction === 'happy') reactionVal = 1.0;
  if (reaction === 'sad') reactionVal = 0.0;

  const timeVal = Math.max(0, 1 - (responseTimeMs / 10000)); // faster = higher
  const accVal = (accuracyScore || 80) / 100;

  const engagementScore = Math.round((accVal * 0.4 + timeVal * 0.2 + reactionVal * 0.4) * 100);

  // Update Thompson Sampling parameters
  if (rewardType && child.banditParams[rewardType]) {
    if (engagementScore >= 70) {
      child.banditParams[rewardType].alpha += 1;
    } else {
      child.banditParams[rewardType].beta += 0.5;
    }
  }

  // Update task type preference
  if (taskType) {
    const prevPref = child.taskTypePreferences[taskType] || 80;
    child.taskTypePreferences[taskType] = Math.round(prevPref * 0.8 + engagementScore * 0.2);
  }

  // Record session
  const newSession = {
    id: 's_' + Date.now(),
    wordId: req.body.wordId || 'mango',
    taskType,
    accuracyScore,
    responseTimeMs,
    reaction,
    rewardType,
    engagementScore,
    timestamp: new Date().toISOString()
  };
  child.sessions.push(newSession);
  child.lastActiveAt = new Date().toISOString();

  res.json({
    success: true,
    engagementScore,
    updatedBanditParams: child.banditParams
  });
});

// Speech Evaluation via Gemini AI API
app.post('/api/speech-eval', async (req, res) => {
  const { targetWord, spokenText } = req.body;

  if (!spokenText || spokenText.trim().length === 0) {
    return res.json({
      accuracyScore: 80,
      isMatch: true,
      tier: 'good_effort',
      feedbackTamil: 'நன்றாக முயற்சி செய்தாய்!',
      kuttyReactionTamil: 'அருமையான முயற்சி! குட்டி உன்னைப் பாராட்டுகிறான்!'
    });
  }

  try {
    const prompt = `You are Kutty, a friendly AI Tamil speech-language pathology mascot encouraging a young child with special needs.
Target Tamil word: "${targetWord}"
Child's spoken transcript or sound attempt: "${spokenText}"

Evaluate effort in Tamil speech acquisition with tiered encouragement:
- Full match / clear attempt = tier "perfect", score 90-100.
- Approximate / partial effort = tier "good_effort", score 70-89. Never mark a hard fail, always acknowledge effort.
- Low match = tier "try_again", score 60-69, warm encouraging words in Tamil.

Return valid JSON with format:
{
  "accuracyScore": number,
  "isMatch": boolean,
  "tier": "perfect" | "good_effort" | "try_again",
  "feedbackTamil": "short warm feedback string in Tamil",
  "kuttyReactionTamil": "short Kutty mascot spoken line in Tamil"
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });

    const text = response.text || '';
    const parsed = JSON.parse(text);
    return res.json(parsed);
  } catch (err: any) {
    console.error('Gemini speech evaluation error:', err);
    // Fallback encouraging response
    const isExact = spokenText.includes(targetWord);
    return res.json({
      accuracyScore: isExact ? 95 : 82,
      isMatch: true,
      tier: isExact ? 'perfect' : 'good_effort',
      feedbackTamil: isExact ? 'மிகச் சிறப்பு! சரியான உச்சரிப்பு!' : 'மிக நல்ல முயற்சி!',
      kuttyReactionTamil: 'மகிழ்ச்சி! குட்டி உனக்காகச் சிறகடிக்கிறான்!'
    });
  }
});

// Dashboard stats endpoint matching reference image #1
app.get('/api/dashboard/stats', (req, res) => {
  const allSessions = Object.values(DEMO_CHILDREN).flatMap(c => c.sessions);
  const totalSessions = allSessions.length || 24;

  const totalMasteredWords = Array.from(new Set(
    Object.values(DEMO_CHILDREN).flatMap(c => c.masteredWordIds)
  )).length;

  const avgAccuracyPercent = Math.round(
    allSessions.reduce((acc, s) => acc + (s.accuracyScore || 85), 0) / (allSessions.length || 1)
  );

  const engagementGaugeLevel = 88; // Speedometer level

  const perWordPerformance = [
    { wordTamil: 'மாம்பழம்', accuracy: 96, attempts: 18 },
    { wordTamil: 'மயில்', accuracy: 92, attempts: 15 },
    { wordTamil: 'கோவில்', accuracy: 89, attempts: 14 },
    { wordTamil: 'விளக்கு', accuracy: 85, attempts: 12 },
    { wordTamil: 'தேங்காய்', accuracy: 82, attempts: 10 },
    { wordTamil: 'பசு', accuracy: 88, attempts: 9 },
    { wordTamil: 'அம்மா', accuracy: 98, attempts: 20 },
    { wordTamil: 'பூ', accuracy: 94, attempts: 16 }
  ];

  const difficultyDistribution = [
    { label: 'எளிது (Level 1)', count: 12 },
    { label: 'நடுத்தரம் (Level 2)', count: 18 },
    { label: 'சவாலானது (Level 3)', count: 24 },
    { label: 'உயர்நிலை (Level 4)', count: 15 },
    { label: 'முன்னேற்றம் (Level 5)', count: 8 }
  ];

  const rewardEffectiveness = [
    { categoryTamil: 'ஸ்டிக்கர்கள்', effectivenessScore: 92 },
    { categoryTamil: 'காணொளிகள்', effectivenessScore: 88 },
    { categoryTamil: 'அசைவூட்டம்', effectivenessScore: 84 },
    { categoryTamil: 'இசைத் துணுக்குகள்', effectivenessScore: 78 }
  ];

  const peakEngagementTimes = [
    { timeSlotTamil: 'காலை', percentage: 18 },
    { timeSlotTamil: 'மதியம்', percentage: 26 },
    { timeSlotTamil: 'மாலை', percentage: 38 },
    { timeSlotTamil: 'இரவு', percentage: 18 }
  ];

  res.json({
    totalMasteredWords,
    totalSessions,
    avgAccuracyPercent,
    engagementGaugeLevel,
    perWordPerformance,
    difficultyDistribution,
    rewardEffectiveness,
    peakEngagementTimes
  });
});

// Vite Development or Static Production integration
async function startServer() {
  const PORT = 3000;

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Ookkamozhi App Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
