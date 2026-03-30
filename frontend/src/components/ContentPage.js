import { ArrowLeft, FileText, ToggleLeft, ToggleRight } from 'lucide-react';
import { adminDocs, scheduleDocuments } from '@/utils/documents';

const ContentPage = ({ pageId, t, language, onGoBack, onOpenPDF, videoAutoplay, setVideoAutoplay }) => {
  const renderContent = () => {
    switch (pageId) {
      case 'admin':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            {adminDocs.map((doc, index) => (
              <button
                key={doc.id}
                onClick={() => onOpenPDF(doc.url)}
                className="glass-card p-6 flex items-center gap-4 cursor-pointer text-left"
                data-testid={`admin-doc-${doc.id}`}
              >
                <FileText className="w-10 h-10 text-white/60 flex-shrink-0" />
                <span className="text-white text-lg font-medium">{doc.name}</span>
              </button>
            ))}
          </div>
        );

      case 'video-mode':
        return (
          <div className="mt-8">
            <p className="text-white/80 text-lg mb-8">
              {language === 'ru' 
                ? 'Настройка автоматического воспроизведения видео при бездействии 5 минут.'
                : 'Settings for automatic video playback after 5 minutes of inactivity.'}
            </p>
            <div 
              className="flex items-center gap-6 bg-white/10 p-6 rounded-2xl"
              data-testid="video-autoplay-toggle"
            >
              <span className="text-white text-xl font-medium">
                {language === 'ru' ? 'Автовоспроизведение' : 'Autoplay'}
              </span>
              <button
                onClick={() => setVideoAutoplay(!videoAutoplay)}
                className="flex items-center"
                data-testid="toggle-video-autoplay"
              >
                {videoAutoplay ? (
                  <ToggleRight className="w-14 h-14 text-green-400" />
                ) : (
                  <ToggleLeft className="w-14 h-14 text-white/40" />
                )}
              </button>
            </div>
          </div>
        );

      case 'doc-schedule':
        const years = [...new Set(scheduleDocuments.map(d => d.year))].sort((a, b) => b - a);
        return (
          <div className="mt-8">
            <p className="text-white/80 text-lg mb-6">
              {language === 'ru' 
                ? 'Архив расписаний и документов по годам:'
                : 'Archive of schedules and documents by year:'}
            </p>
            {years.map(year => (
              <div key={year} className="mb-8">
                <h3 className="text-white text-2xl font-heading font-bold mb-4">{year}</h3>
                <div className="space-y-3">
                  {scheduleDocuments.filter(d => d.year === year).map((doc, index) => (
                    <button
                      key={index}
                      onClick={() => onOpenPDF(doc.url)}
                      className="w-full glass-card p-5 flex items-center gap-4 cursor-pointer text-left"
                      data-testid={`schedule-doc-${year}-${index}`}
                    >
                      <FileText className="w-8 h-8 text-white/60 flex-shrink-0" />
                      <span className="text-white text-lg">{doc.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        );

      default:
        return (
          <div className="mt-8">
            <p className="text-white/80 text-xl leading-relaxed">
              {t.pageContent[pageId] || t.defaultContent}
            </p>
          </div>
        );
    }
  };

  return (
    <div 
      className="glass-card p-8 md:p-12 min-h-[60vh] animate-fade-up"
      data-testid={`content-page-${pageId}`}
    >
      <h2 className="text-white text-3xl md:text-4xl font-heading font-bold border-b-4 border-yellow-400 pb-4 inline-block">
        {t.menu[pageId]}
      </h2>

      {renderContent()}

      <button
        onClick={onGoBack}
        className="mt-10 flex items-center gap-4 bg-white/20 hover:bg-white/30 text-white px-8 py-4 rounded-full font-heading font-semibold text-xl transition-all duration-300 border border-yellow-400"
        data-testid="back-button"
      >
        <ArrowLeft className="w-7 h-7" />
        {language === 'ru' ? 'Назад' : 'Back'}
      </button>
    </div>
  );
};

export default ContentPage;
