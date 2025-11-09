import { Play, Pause, Square } from 'lucide-react';
import { Voice } from '../types/pdf';

interface SpeechControllerProps {
  isPlaying: boolean;
  isPaused: boolean;
  voices: Voice[];
  selectedVoice: Voice | null;
  speakingRate: number;
  onPlay: () => void;
  onPause: () => void;
  onStop: () => void;
  onVoiceChange: (voice: Voice) => void;
  onRateChange: (rate: number) => void;
}

export function SpeechController({
  isPlaying,
  isPaused,
  voices,
  selectedVoice,
  speakingRate,
  onPlay,
  onPause,
  onStop,
  onVoiceChange,
  onRateChange,
}: SpeechControllerProps) {
  return (
    <div className="flex items-center gap-4 flex-wrap">
      <div className="flex items-center gap-2">
        <button
          onClick={isPlaying && !isPaused ? onPause : onPlay}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
          disabled={!voices.length}
        >
          {isPlaying && !isPaused ? (
            <>
              <Pause className="w-5 h-5" />
              <span>Pause</span>
            </>
          ) : (
            <>
              <Play className="w-5 h-5" />
              <span>{isPaused ? 'Resume' : 'Play'}</span>
            </>
          )}
        </button>

        <button
          onClick={onStop}
          className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50"
          disabled={!isPlaying}
        >
          <Square className="w-5 h-5" />
          <span>Stop</span>
        </button>
      </div>

      <div className="flex items-center gap-2">
        <label className="text-sm font-medium text-gray-700">Voice:</label>
        <select
          value={selectedVoice?.voiceURI || ''}
          onChange={(e) => {
            const voice = voices.find((v) => v.voiceURI === e.target.value);
            if (voice) onVoiceChange(voice);
          }}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {voices.map((voice) => (
            <option key={voice.voiceURI} value={voice.voiceURI}>
              {voice.name} ({voice.lang})
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-2">
        <label className="text-sm font-medium text-gray-700">Rate:</label>
        <select
          value={speakingRate}
          onChange={(e) => onRateChange(parseFloat(e.target.value))}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="0.5">0.5x (Slow)</option>
          <option value="0.75">0.75x</option>
          <option value="1">1x (Normal)</option>
          <option value="1.25">1.25x</option>
          <option value="1.5">1.5x (Fast)</option>
          <option value="2">2x (Very Fast)</option>
        </select>
      </div>
    </div>
  );
}
