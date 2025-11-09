import { BookOpen } from 'lucide-react';
import { PdfLoader } from './components/PdfLoader';
import { PdfPage } from './components/PdfPage';
import { SpeechController } from './components/SpeechController';
import { OCRProgress } from './components/OCRProgress';
import { usePdfReader } from './hooks/usePdfReader';
import { useSpeechSynthesis } from './hooks/useSpeechSynthesis';
import AnimatedGifPopup from './components/AnimeCharacter';

function App() {
  const { pages, isLoading, ocrProgress, loadPdf } = usePdfReader();
  const {
    voices,
    selectedVoice,
    speakingRate,
    speechState,
    setSelectedVoice,
    setSpeakingRate,
    play,
    pause,
    stop,
  } = useSpeechSynthesis(pages);

  const handleFileSelect = (file: File) => {
    loadPdf(file);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <header className="sticky top-0 z-50 bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <BookOpen className="w-8 h-8 text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-800">
                Advanced PDF Reader
              </h1>
            </div>
            {pages.length > 0 && (
              <div className="text-sm text-gray-600">
                {pages.length} page{pages.length !== 1 ? 's' : ''} loaded
              </div>
            )}
          </div>

          {pages.length > 0 && (
            <SpeechController
              isPlaying={speechState.isPlaying}
              isPaused={speechState.isPaused}
              voices={voices}
              selectedVoice={selectedVoice}
              speakingRate={speakingRate}
              onPlay={play}
              onPause={pause}
              onStop={stop}
              onVoiceChange={setSelectedVoice}
              onRateChange={setSpeakingRate}
            />
          )}
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        {pages.length === 0 ? (
          <PdfLoader onFileSelect={handleFileSelect} isLoading={isLoading} />
        ) : (
          <div className="space-y-4">
            {pages.map((page, index) => (
              <PdfPage
                key={page.pageNumber}
                pageNumber={page.pageNumber}
                canvas={page.canvas}
                words={page.words}
                highlightedWordIndex={
                  speechState.currentPageIndex === index
                    ? speechState.currentWordIndex
                    : null
                }
                isCurrentPage={speechState.currentPageIndex === index}
              />
            ))}
            <div className="min-h-screen bg-gray-50 flex justify-center items-center">
              <AnimatedGifPopup isVisible={ speechState.isPaused ? false : speechState.isPlaying} />
            </div>
          </div>
        )}
      </main>

      {ocrProgress && (
        <OCRProgress
          currentPage={ocrProgress.page}
          totalPages={ocrProgress.total}
          progress={ocrProgress.progress}
        />
      )}

      {isLoading && !ocrProgress && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 shadow-xl">
            <div className="flex items-center gap-3">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
              <p className="text-lg font-semibold text-gray-700">
                Loading PDF...
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
