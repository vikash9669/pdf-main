import { useEffect, useRef } from 'react';
import { WordPosition } from '../types/pdf';

interface PdfPageProps {
  pageNumber: number;
  canvas: HTMLCanvasElement;
  words: WordPosition[];
  highlightedWordIndex: number | null;
  isCurrentPage: boolean;
}

export function PdfPage({
  pageNumber,
  canvas,
  words,
  highlightedWordIndex,
  isCurrentPage,
}: PdfPageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (canvasContainerRef.current && canvas) {
      canvasContainerRef.current.innerHTML = '';
      canvasContainerRef.current.appendChild(canvas);
    }
  }, [canvas]);

  useEffect(() => {
    if (
      isCurrentPage &&
      highlightedWordIndex !== null &&
      containerRef.current
    ) {
      containerRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  }, [isCurrentPage, highlightedWordIndex]);

  return (
    <div
      ref={containerRef}
      className="relative mb-6 bg-white rounded-lg shadow-lg overflow-hidden"
    >
      <div className="absolute top-2 left-2 bg-gray-800 text-white px-3 py-1 rounded text-sm font-medium z-10">
        Page {pageNumber}
      </div>

      <div ref={canvasContainerRef} className="relative" />

      <div className="absolute inset-0 pointer-events-none">
        {words.map((word, idx) => (
          <div
            key={idx}
            className={`absolute transition-all duration-200 ${
              isCurrentPage && highlightedWordIndex === idx
                ? 'bg-yellow-300 bg-opacity-60 animate-pulse'
                : 'bg-transparent'
            }`}
            style={{
              left: `${word.x}px`,
              top: `${word.y}px`,
              width: `${word.width}px`,
              height: `${word.height}px`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
