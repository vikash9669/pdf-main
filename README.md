# Advanced PDF Reader with Text-to-Speech and OCR

A production-quality React application that provides an intelligent PDF reading experience with text-to-speech capabilities and automatic OCR fallback for scanned documents.

## Features

### Core Functionality
- **PDF Upload & Display**: Upload any PDF file and view it in a clean, scrollable interface
- **Smart Text Extraction**: Automatically extracts text from PDF pages using pdf.js
- **OCR Fallback**: When a page is scanned (no selectable text), Tesseract.js automatically performs OCR
- **Text-to-Speech**: Read any PDF aloud using the Web Speech API
- **Word-Level Highlighting**: Each spoken word is highlighted with a smooth yellow glow
- **Auto-Scroll**: The viewer automatically scrolls to follow the currently spoken word
- **Multi-Page Support**: Handles PDFs with any number of pages

### Controls
- **Play/Pause/Resume**: Full playback control
- **Stop**: Reset reading position
- **Voice Selection**: Choose from available system voices
- **Speaking Rate**: Adjust speed from 0.5x to 2x
- **Progress Tracking**: Real-time OCR progress indicators

### Technical Highlights
- Built with React 18 and TypeScript
- Vite for blazing-fast development
- Tailwind CSS for modern, responsive design
- Modular architecture with custom hooks
- Clean separation of concerns

## Architecture

### Components
- `PdfLoader`: Handles file upload with drag-and-drop interface
- `PdfPage`: Renders individual pages with word overlay system
- `SpeechController`: Provides playback controls and settings
- `OCRProgress`: Shows real-time OCR progress

### Custom Hooks
- `usePdfReader`: Manages PDF loading, rendering, and text extraction
- `useSpeechSynthesis`: Handles text-to-speech engine and word tracking

### Utilities
- `pdfWorker.ts`: Configures pdf.js worker
- `textExtraction.ts`: Handles both native text extraction and OCR

## How It Works

1. **Upload**: User selects a PDF file
2. **Render**: Each page is rendered to a canvas at 1.5x scale
3. **Extract**: For each page:
   - First attempts native text extraction via pdf.js
   - If no text found, automatically runs OCR with Tesseract.js
4. **Overlay**: Creates transparent word-level overlays for highlighting
5. **Speech**: When playing:
   - Speaks each word sequentially
   - Highlights the current word
   - Auto-scrolls to keep it visible

## Usage

1. Click "Choose PDF File" to upload a document
2. Wait for the PDF to load (OCR may take longer for scanned documents)
3. Use the toolbar controls to start reading
4. Customize voice and speed to your preference
5. The current word will be highlighted as it's spoken

## Browser Compatibility

- Requires a modern browser with Web Speech API support
- Works best in Chrome, Edge, and Safari
- OCR processing is performed client-side (no server required)
