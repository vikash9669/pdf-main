import { Loader2 } from 'lucide-react';

interface OCRProgressProps {
  currentPage: number;
  totalPages: number;
  progress: number;
}

export function OCRProgress({
  currentPage,
  totalPages,
  progress,
}: OCRProgressProps) {
  return (
    <div className="fixed bottom-6 right-6 bg-white rounded-lg shadow-xl p-4 border border-gray-200 max-w-sm">
      <div className="flex items-center gap-3">
        <Loader2 className="w-6 h-6 text-blue-600 animate-spin" />
        <div className="flex-1">
          <p className="text-sm font-semibold text-gray-700">
            Recognizing page {currentPage} of {totalPages}
          </p>
          <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-xs text-gray-500 mt-1">{progress}% complete</p>
        </div>
      </div>
    </div>
  );
}
