import { useCallback, useEffect, useRef, useState } from 'react';
import { speakTamil, AudioPlayOptions } from '../utils/speechSynth';

export interface ActiveSpeechTask {
  taskId: number;
  text: string;
}

export function useKuttyVoice() {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const tamilVoiceRef = useRef<SpeechSynthesisVoice | null>(null);

  // Ref-based system ensuring only one active synthesis task exists at a time
  const activeTaskRef = useRef<ActiveSpeechTask | null>(null);
  const nextTaskIdRef = useRef<number>(0);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    const loadVoices = () => {
      const availableVoices = window.speechSynthesis.getVoices();
      setVoices(availableVoices);
      const taVoice = availableVoices.find(
        v => v.lang.toLowerCase().startsWith('ta') || v.name.toLowerCase().includes('tamil')
      );
      if (taVoice) {
        tamilVoiceRef.current = taVoice;
      }
    };

    loadVoices();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }

    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
          window.speechSynthesis.cancel();
        }
      }
      activeTaskRef.current = null;
    };
  }, []);

  const stop = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        window.speechSynthesis.cancel();
      } else {
        window.speechSynthesis.cancel();
      }
    }
    activeTaskRef.current = null;
    setIsSpeaking(false);
  }, []);

  const speak = useCallback((text: string, options?: AudioPlayOptions) => {
    if (!text) return;

    // Check speechSynthesis.speaking and cancel ongoing synthesis before starting a new utterance
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        window.speechSynthesis.cancel();
      } else {
        window.speechSynthesis.cancel();
      }
    }

    // Ref-based system: generate a unique task ID so only the latest active task responds
    const taskId = ++nextTaskIdRef.current;
    activeTaskRef.current = { taskId, text };

    setIsSpeaking(true);

    const onStart = () => {
      if (activeTaskRef.current?.taskId === taskId) {
        setIsSpeaking(true);
        if (options?.onStart) options.onStart();
      }
    };

    const onEnd = () => {
      if (activeTaskRef.current?.taskId === taskId) {
        setIsSpeaking(false);
        activeTaskRef.current = null;
        if (options?.onEnd) options.onEnd();
      }
    };

    speakTamil(text, { onStart, onEnd });
  }, []);

  return {
    speak,
    utter: speak, // Alias for seamless backward compatibility across Kutty mascot components
    stop,
    isSpeaking,
    voices,
    tamilVoice: tamilVoiceRef.current,
  };
}

