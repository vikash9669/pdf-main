import { useState, useCallback } from 'react';
import { pdfjsLib } from '../utils/pdfWorker';
import { extractTextFromPage, extractTextWithOCR } from '../utils/textExtraction';
import { PageData } from '../types/pdf';

export function usePdfReader() {
  const [pages, setPages] = useState<PageData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [ocrProgress, setOcrProgress] = useState<{
    page: number;
    total: number;
    progress: number;
  } | null>(null);

  const loadPdf = useCallback(async (file: File) => {
    setIsLoading(true);
    setPages([]);
    setOcrProgress(null);

    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      const pagesData: PageData[] = [];

      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale: 1.5 });

        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        canvas.width = viewport.width;
        canvas.height = viewport.height;

        // Render the page onto the canvas and include the canvas to satisfy the RenderParameters type.
        if (context) {
          await page.render({ canvas, canvasContext: context, viewport }).promise;
        }

        const { words, hasText } = await extractTextFromPage(page, viewport);

        let finalWords = words;
        let isOCR = false;

        if (!hasText) {
          setOcrProgress({ page: i, total: pdf.numPages, progress: 0 });
          finalWords = await extractTextWithOCR(canvas, (progress) => {
            setOcrProgress({ page: i, total: pdf.numPages, progress });
          });
          isOCR = true;
        }

        pagesData.push({
          pageNumber: i,
          canvas,
          words: finalWords,
          isOCR,
        });
      }

      setPages(pagesData);
      setOcrProgress(null);
    } catch (error) {
      console.error('Error loading PDF:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    pages,
    isLoading,
    ocrProgress,
    loadPdf,
  };
}
