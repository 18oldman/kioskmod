import { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut, X } from 'lucide-react';

const PDFViewer = ({ url, onClose, t }) => {
  const [numPages, setNumPages] = useState(0);
  const [pageNum, setPageNum] = useState(1);
  const [scale, setScale] = useState(1.2);
  const [pdfDoc, setPdfDoc] = useState(null);
  const canvasRef = useRef(null);

  const renderPage = useCallback(async (num) => {
    if (!pdfDoc || !canvasRef.current) return;
    
    const page = await pdfDoc.getPage(num);
    const viewport = page.getViewport({ scale });
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    canvas.height = viewport.height;
    canvas.width = viewport.width;
    
    await page.render({
      canvasContext: ctx,
      viewport: viewport
    }).promise;
  }, [pdfDoc, scale]);

  useEffect(() => {
    const loadPDF = async () => {
      if (!window.pdfjsLib) {
        // Load PDF.js dynamically
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
        script.onload = () => {
          window.pdfjsLib.GlobalWorkerOptions.workerSrc = 
            'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
          loadDocument();
        };
        document.body.appendChild(script);
      } else {
        loadDocument();
      }
    };

    const loadDocument = async () => {
      try {
        const pdf = await window.pdfjsLib.getDocument(url).promise;
        setPdfDoc(pdf);
        setNumPages(pdf.numPages);
      } catch (error) {
        console.error('Error loading PDF:', error);
      }
    };

    loadPDF();
  }, [url]);

  useEffect(() => {
    if (pdfDoc) {
      renderPage(pageNum);
    }
  }, [pdfDoc, pageNum, scale, renderPage]);

  const goToPrevPage = () => {
    if (pageNum > 1) setPageNum(pageNum - 1);
  };

  const goToNextPage = () => {
    if (pageNum < numPages) setPageNum(pageNum + 1);
  };

  const zoomIn = () => {
    setScale(prev => Math.min(prev + 0.2, 3));
  };

  const zoomOut = () => {
    if (scale > 0.6) setScale(prev => prev - 0.2);
  };

  return (
    <div 
      className="fixed inset-0 z-[100] bg-black/95 flex flex-col backdrop-blur-sm"
      data-testid="pdf-viewer-overlay"
    >
      {/* Controls */}
      <div className="flex items-center justify-center gap-4 p-4 bg-gray-900 border-b border-gray-700">
        <button
          onClick={goToPrevPage}
          disabled={pageNum <= 1}
          className="p-3 bg-white/10 hover:bg-white/20 rounded-full disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          data-testid="pdf-prev-page"
        >
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>

        <span className="text-white text-lg font-medium px-4" data-testid="pdf-page-info">
          {pageNum} / {numPages}
        </span>

        <button
          onClick={goToNextPage}
          disabled={pageNum >= numPages}
          className="p-3 bg-white/10 hover:bg-white/20 rounded-full disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          data-testid="pdf-next-page"
        >
          <ChevronRight className="w-6 h-6 text-white" />
        </button>

        <div className="w-px h-8 bg-gray-600 mx-4" />

        <button
          onClick={zoomOut}
          className="p-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
          data-testid="pdf-zoom-out"
        >
          <ZoomOut className="w-6 h-6 text-white" />
        </button>

        <button
          onClick={zoomIn}
          className="p-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
          data-testid="pdf-zoom-in"
        >
          <ZoomIn className="w-6 h-6 text-white" />
        </button>

        <div className="w-px h-8 bg-gray-600 mx-4" />

        <button
          onClick={onClose}
          className="p-3 bg-red-500/80 hover:bg-red-500 rounded-full transition-colors"
          data-testid="pdf-close"
        >
          <X className="w-6 h-6 text-white" />
        </button>
      </div>

      {/* PDF Canvas */}
      <div className="flex-1 overflow-auto flex justify-center items-start p-4 bg-gray-800">
        <canvas 
          ref={canvasRef} 
          className="max-w-full shadow-2xl"
          data-testid="pdf-canvas"
        />
      </div>
    </div>
  );
};

export default PDFViewer;
