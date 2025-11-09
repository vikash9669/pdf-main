import { useState, useEffect, useCallback, useRef } from 'react';
import { Voice, SpeechState } from '../types/pdf';
import { PageData } from '../types/pdf';

export function useSpeechSynthesis(pages: PageData[]) {
  const [voices, setVoices] = useState<Voice[]>([]);
  const [selectedVoice, setSelectedVoice] = useState<Voice | null>(null);
  const [speakingRate, setSpeakingRate] = useState(1);
  const [speechState, setSpeechState] = useState<SpeechState>({
    isPlaying: false,
    isPaused: false,
    currentWordIndex: -1,
    currentPageIndex: -1,
  });

  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const wordQueueRef = useRef<{ pageIndex: number; wordIndex: number; text: string }[]>([]);
  const currentIndexRef = useRef(0);
  const isPlayingRef = useRef(false);

  useEffect(() => {
    const loadVoices = () => {
      const available = speechSynthesis.getVoices();
      if (available.length === 0) return; // <-- wait

      const voiceList = available.map((v) => ({
        name: v.name,
        lang: v.lang,
        voiceURI: v.voiceURI,
      }));

      setVoices(voiceList);
      if (!selectedVoice && voiceList.length > 0) {
        setSelectedVoice(voiceList[0]);
      }
    };

    // First call (may be empty)
    loadVoices();

    // Guaranteed callback when voices are ready
    speechSynthesis.onvoiceschanged = loadVoices;
  }, []);


  const buildWordQueue = useCallback(() => {
    const queue: { pageIndex: number; wordIndex: number; text: string }[] = [];
    pages.forEach((page, pageIndex) => {
      page.words.forEach((word, wordIndex) => {
        queue.push({ pageIndex, wordIndex, text: word.text });
      });
    });
    return queue;
  }, [pages]);

  const speakWord = useCallback(
    (wordText: string, pageIndex: number, wordIndex: number) => {
      return new Promise<void>((resolve) => {
        const utterance = new SpeechSynthesisUtterance(wordText);
        utterance.rate = speakingRate;

        if (selectedVoice) {
          const voice = window.speechSynthesis
            .getVoices()
            .find((v) => v.voiceURI === selectedVoice.voiceURI);
          if (voice) {
            utterance.voice = voice;
            utterance.lang = voice.lang; // <-- this prevents cancellation
          }
        }

        utterance.onstart = () => {
          setSpeechState((prev) => ({
            ...prev,
            currentPageIndex: pageIndex,
            currentWordIndex: wordIndex,
          }));
        };

        utterance.onend = () => {
          resolve();
        };

        utterance.onerror = () => {
          resolve();
        };

        utteranceRef.current = utterance;
        window.speechSynthesis.speak(utterance);
      });
    },
    [speakingRate, selectedVoice]
  );

  const play = useCallback(async () => {
    if (pages.length === 0) return;
    window.speechSynthesis.cancel();

    if (speechState.isPaused) {
      window.speechSynthesis.resume();
      setSpeechState((prev) => ({ ...prev, isPaused: false }));
      return;
    }

    isPlayingRef.current = true;
    setSpeechState((prev) => ({
      ...prev,
      isPlaying: true,
      isPaused: false,
    }));

    const queue = buildWordQueue();
    wordQueueRef.current = queue;
    currentIndexRef.current = 0;

    for (let i = 0; i < queue.length; i++) {
      if (!isPlayingRef.current) break;

      const item = queue[i];
      currentIndexRef.current = i;
      await speakWord(item.text, item.pageIndex, item.wordIndex);
    }

    isPlayingRef.current = false;
    setSpeechState({
      isPlaying: false,
      isPaused: false,
      currentWordIndex: -1,
      currentPageIndex: -1,
    });
  }, [pages, buildWordQueue, speakWord]);

  const pause = useCallback(() => {
    window.speechSynthesis.pause();
    setSpeechState((prev) => ({ ...prev, isPaused: true }));
  }, []);

  const stop = useCallback(() => {
    window.speechSynthesis.cancel();
    isPlayingRef.current = false;
    setSpeechState({
      isPlaying: false,
      isPaused: false,
      currentWordIndex: -1,
      currentPageIndex: -1,
    });
    currentIndexRef.current = 0;
  }, []);

  return {
    voices,
    selectedVoice,
    speakingRate,
    speechState,
    setSelectedVoice,
    setSpeakingRate,
    play,
    pause,
    stop,
  };
}
