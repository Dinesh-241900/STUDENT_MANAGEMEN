// Speech synthesis, audio fallback, and Web Audio Sound Effects helper for Tamil language

export interface AudioPlayOptions {
  onStart?: () => void;
  onEnd?: () => void;
}

// Web Audio Context singleton
let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

// Cache for loaded Tamil voice
let cachedTaVoice: SpeechSynthesisVoice | null = null;

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  const updateVoices = () => {
    const voices = window.speechSynthesis.getVoices();
    cachedTaVoice = voices.find(
      v => v.lang.toLowerCase().startsWith('ta') || v.name.toLowerCase().includes('tamil')
    ) || null;
  };

  updateVoices();
  if (window.speechSynthesis.onvoiceschanged !== undefined) {
    window.speechSynthesis.onvoiceschanged = updateVoices;
  }
}

// Active fallback audio element tracking
let activeAudioFallback: HTMLAudioElement | null = null;
let userAudioUnlocked = false;

// Auto-unlock audio on user gesture anywhere
if (typeof window !== 'undefined') {
  const unlockAudio = () => {
    userAudioUnlocked = true;
    try {
      const ctx = getAudioContext();
      if (ctx.state === 'suspended') {
        ctx.resume();
      }
    } catch (e) {
      // ignore
    }
  };
  window.addEventListener('pointerdown', unlockAudio, { once: false });
  window.addEventListener('click', unlockAudio, { once: false });
  window.addEventListener('touchstart', unlockAudio, { once: false });
}

// Multi-language Text-to-Speech with Server Audio Proxy & Web Speech API
export function speakText(text: string, lang: 'ta' | 'en' = 'ta', options?: AudioPlayOptions) {
  if (!text) return;

  // Stop any active fallback audio
  if (activeAudioFallback) {
    try {
      activeAudioFallback.pause();
      activeAudioFallback = null;
    } catch (e) {
      // ignore
    }
  }

  // 1. Try playing via server /api/tts endpoint
  const encoded = encodeURIComponent(text);
  const audioUrl = `/api/tts?text=${encoded}&lang=${lang}`;

  try {
    const audio = new Audio(audioUrl);
    activeAudioFallback = audio;

    let playedSuccessfully = false;

    audio.onplay = () => {
      playedSuccessfully = true;
      if (options?.onStart) options.onStart();
    };

    audio.onended = () => {
      activeAudioFallback = null;
      if (options?.onEnd) options.onEnd();
    };

    audio.onerror = (_e) => {
      if (activeAudioFallback === audio) {
        activeAudioFallback = null;
        speakWebSpeech(text, lang, options);
      }
    };

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          // Playing via server audio!
        })
        .catch((_err) => {
          if (activeAudioFallback === audio) {
            activeAudioFallback = null;
            speakWebSpeech(text, lang, options);
          }
        });
    }
  } catch (_err) {
    speakWebSpeech(text, lang, options);
  }
}

export function speakTamil(text: string, options?: AudioPlayOptions) {
  speakText(text, 'ta', options);
}

// Secondary fallback: Browser WebSpeech API
function speakWebSpeech(text: string, lang: 'ta' | 'en' = 'ta', options?: AudioPlayOptions) {
  if (!('speechSynthesis' in window)) {
    if (options?.onEnd) options.onEnd();
    return;
  }

  try {
    window.speechSynthesis.cancel();

    const voices = window.speechSynthesis.getVoices();
    const targetVoice = lang === 'en'
      ? voices.find(v => v.lang.toLowerCase().startsWith('en'))
      : (cachedTaVoice || voices.find(v => v.lang.toLowerCase().startsWith('ta') || v.name.toLowerCase().includes('tamil')));

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang === 'en' ? 'en-US' : 'ta-IN';
    utterance.rate = 0.85;
    utterance.pitch = 1.25;

    if (targetVoice) {
      utterance.voice = targetVoice;
    }

    utterance.onstart = () => {
      if (options?.onStart) options.onStart();
    };

    utterance.onend = () => {
      if (options?.onEnd) options.onEnd();
    };

    utterance.onerror = () => {
      if (options?.onEnd) options.onEnd();
    };

    window.speechSynthesis.speak(utterance);
  } catch (err) {
    console.warn('WebSpeech error:', err);
    if (options?.onEnd) options.onEnd();
  }
}

// Pools of Tamil phrases for Kutty's proactive interaction
export const KUTTY_PRAISE_PHRASES = [
  'மிகவும் அற்புதம்!',
  'சூப்பர் செல்லம்!',
  'அடடே அழகு!',
  'சபாஷ்! சரியான விடை!',
  'அட்டகாசம்!',
  'வாவ்! அருமையாக செய்தாய்!',
];

export const KUTTY_ENCOURAGE_PHRASES = [
  'பரவாயில்லை, மீண்டும் முயற்சி செய்!',
  'மெதுவாகத் தொடு அன்பு!',
  'இன்னொரு முறை முயற்சி பண்ணு செல்லம்!',
  'குட்டி உனக்கு உதவி செய்யட்டா?',
];

export const KUTTY_INTERACTION_PHRASES = [
  'அட! தொட்டாயா?',
  'நன்று! பார்!',
  'நல்ல முயற்சி!',
  'ஆஹா! இது என்ன?',
];

export const KUTTY_INACTIVITY_PHRASES = [
  'இதைத் தொடு பாரு!',
  'முயற்சி செய்து பாருங்கள்!',
  'குட்டி காத்திருக்கிறான்! தொடு பாரு!',
  'திரையை மெதுவாகத் தொடு செல்லம்!',
];

export function getRandomPhrase(phraseArray: string[]): string {
  const index = Math.floor(Math.random() * phraseArray.length);
  return phraseArray[index];
}

// Play sound effect using Web Audio API
export function playSoundFx(type: 'correct' | 'wrong' | 'click' | 'rhythm_beat' | 'mastery_fanfare') {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    if (type === 'click') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(600, now);
      osc.frequency.exponentialRampToValueAtTime(300, now + 0.05);
      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.05);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.05);
    } else if (type === 'correct') {
      // Happy ascending chime (C5 -> E5 -> G5 -> C6)
      const freqs = [523.25, 659.25, 783.99, 1046.5];
      freqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);
        gain.gain.setValueAtTime(0.4, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.01, now + idx * 0.08 + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.25);
      });
    } else if (type === 'wrong') {
      // Gentle encouraging tone (never harsh)
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.linearRampToValueAtTime(280, now + 0.3);
      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.3);
    } else if (type === 'rhythm_beat') {
      // Deep warm drum pulse
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(180, now);
      osc.frequency.exponentialRampToValueAtTime(50, now + 0.15);
      gain.gain.setValueAtTime(0.6, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.15);
    } else if (type === 'mastery_fanfare') {
      // Celebration fanfare
      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.12);
        gain.gain.setValueAtTime(0.4, now + i * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.01, now + i * 0.12 + 0.4);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.12);
        osc.stop(now + i * 0.12 + 0.4);
      });
    }
  } catch (err) {
    console.warn('Audio playback error:', err);
  }
}

// Trigger tactile haptic vibration if supported
export function triggerVibration(pattern: number | number[] = 100) {
  if ('vibrate' in navigator) {
    try {
      navigator.vibrate(pattern);
    } catch (e) {
      // ignore
    }
  }
}
