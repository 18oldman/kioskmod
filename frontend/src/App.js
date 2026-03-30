import { useState, useEffect, useCallback } from "react";
import "@/App.css";
import Header from "@/components/Header";
import MainMenu from "@/components/MainMenu";
import ContentPage from "@/components/ContentPage";
import PDFViewer from "@/components/PDFViewer";
import VideoOverlay from "@/components/VideoOverlay";
import { translations } from "@/utils/translations";

const INACTIVITY_TIME = 300000; // 5 minutes

function App() {
  const [language, setLanguage] = useState('ru');
  const [currentPage, setCurrentPage] = useState('home');
  const [pdfUrl, setPdfUrl] = useState(null);
  const [showVideo, setShowVideo] = useState(false);
  const [videoAutoplay, setVideoAutoplay] = useState(true);

  const t = translations[language];

  const resetInactivityTimer = useCallback(() => {
    window.clearTimeout(window.inactivityTimer);
    if (showVideo) return;
    
    window.inactivityTimer = window.setTimeout(() => {
      if (videoAutoplay) {
        setShowVideo(true);
      } else {
        setCurrentPage('home');
      }
    }, INACTIVITY_TIME);
  }, [videoAutoplay, showVideo]);

  useEffect(() => {
    const events = ['click', 'touchstart', 'mousemove', 'keydown'];
    events.forEach(event => {
      document.addEventListener(event, resetInactivityTimer, { passive: true });
    });
    resetInactivityTimer();

    return () => {
      events.forEach(event => {
        document.removeEventListener(event, resetInactivityTimer);
      });
      window.clearTimeout(window.inactivityTimer);
    };
  }, [resetInactivityTimer]);

  const handleCloseVideo = () => {
    setShowVideo(false);
    setCurrentPage('home');
    resetInactivityTimer();
  };

  const handleOpenPDF = (url) => {
    setPdfUrl(url);
  };

  const handleClosePDF = () => {
    setPdfUrl(null);
  };

  const handleNavigate = (pageId) => {
    setCurrentPage(pageId);
    resetInactivityTimer();
  };

  const handleGoHome = () => {
    setCurrentPage('home');
    resetInactivityTimer();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#e72f6d] to-[#643684] font-body">
      <div className="max-w-[1400px] mx-auto p-6 md:p-8 flex flex-col min-h-screen">
        <Header 
          language={language} 
          setLanguage={setLanguage} 
          t={t}
        />
        
        <main className="flex-1 mt-8">
          {currentPage === 'home' ? (
            <MainMenu 
              t={t} 
              onNavigate={handleNavigate}
              language={language}
            />
          ) : (
            <ContentPage 
              pageId={currentPage}
              t={t}
              language={language}
              onGoBack={handleGoHome}
              onOpenPDF={handleOpenPDF}
              videoAutoplay={videoAutoplay}
              setVideoAutoplay={setVideoAutoplay}
            />
          )}
        </main>
      </div>

      {pdfUrl && (
        <PDFViewer 
          url={pdfUrl} 
          onClose={handleClosePDF}
          t={t}
        />
      )}

      {showVideo && (
        <VideoOverlay onClose={handleCloseVideo} />
      )}
    </div>
  );
}

export default App;
