import { Upload } from 'lucide-react';

interface PdfLoaderProps {
  onFileSelect: (file: File) => void;
  isLoading: boolean;
}

export function PdfLoader({ onFileSelect, isLoading }: PdfLoaderProps) {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      onFileSelect(file);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-white rounded-lg shadow-md border-2 border-dashed border-gray-300 hover:border-blue-400 transition-colors">
      <Upload className="w-16 h-16 text-gray-400 mb-4" />
      <h3 className="text-xl font-semibold text-gray-700 mb-2">
        Upload PDF Document
      </h3>
      <p className="text-gray-500 mb-4">
        Supports text-based and scanned PDFs with OCR
      </p>
      <label className="cursor-pointer">
        <input
          type="file"
          accept="application/pdf"
          onChange={handleFileChange}
          disabled={isLoading}
          className="hidden"
        />
        <span className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50">
          {isLoading ? 'Loading...' : 'Choose PDF File'}
        </span>
      </label>
    </div>
  );
}
