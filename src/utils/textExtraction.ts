import { WordPosition } from '../types/pdf';
import { createWorker } from 'tesseract.js';

export async function extractTextFromPage(
  page: any,
  viewport: any
): Promise<{ words: WordPosition[]; hasText: boolean }> {
  const textContent = await page.getTextContent();
  const words: WordPosition[] = [];

  if (!textContent.items || textContent.items.length === 0) {
    return { words: [], hasText: false };
  }

  textContent.items.forEach((item: any) => {
    if (!item.str.trim()) return;

    // PDF transform matrix: [a, b, c, d, e, f]
    const [a, b, c, d, e, f] = item.transform;

    // Convert PDF coordinates → Canvas coordinates
    const x = e * viewport.scale;
    const height = Math.abs(d) * viewport.scale; // real glyph height
    const y = viewport.height - (f * viewport.scale + height);

    const width = item.width * viewport.scale;

    const itemWords = item.str.split(/\s+/).filter(Boolean);
    const perWordWidth = width / itemWords.length;

    itemWords.forEach((word: string, idx: number) => {
      words.push({
        text: word,
        x: x + perWordWidth * idx,
        y,
        width: perWordWidth,
        height,
      });
    });
  });

  return { words, hasText: words.length > 0 };
}


export async function extractTextWithOCR(
  canvas: HTMLCanvasElement,
  onProgress?: (progress: number) => void
): Promise<WordPosition[]> {
  const worker = await createWorker('eng', 1, {
    logger: (m) => {
      if (m.status === 'recognizing text' && onProgress) {
        onProgress(Math.round(m.progress * 100));
      }
    },
  });

  const result: any = await worker.recognize(canvas);
  const data: any = result.data;
  await worker.terminate();

  const recognizedWords = data.words || [];
  return recognizedWords
    .filter((w: any) => w.text && w.text.trim())
    .map((word: any) => ({
      text: word.text,
      x: word.bbox.x0,
      y: canvas.height - word.bbox.y1, // flip Y axis
      width: word.bbox.x1 - word.bbox.x0,
      height: word.bbox.y1 - word.bbox.y0,
    }));
}

