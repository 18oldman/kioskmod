import { Calendar } from 'lucide-react';

const Header = ({ language, setLanguage, t }) => {
  return (
    <header 
      className="glass-card flex flex-wrap items-center justify-between gap-4 px-6 py-4 md:px-8 md:py-5"
      data-testid="header"
    >
      {/* Logo */}
      <div className="flex items-center gap-4" data-testid="logo">
        <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
          <span className="text-white font-heading font-bold text-xl">Б</span>
        </div>
        <span className="text-white font-heading font-bold text-2xl md:text-3xl tracking-tight">
          БГКСО
        </span>
      </div>

      {/* Schedule */}
      <div 
        className="flex items-center gap-3 bg-white/15 px-5 py-3 rounded-full"
        data-testid="schedule-display"
      >
        <Calendar className="w-6 h-6 text-yellow-300" />
        <span className="text-white font-medium text-lg">
          {t.schedule}
        </span>
      </div>

      {/* Language Switcher */}
      <div 
        className="flex gap-2 bg-white/10 p-1 rounded-full border border-white/20"
        data-testid="language-switcher"
      >
        <button
          onClick={() => setLanguage('ru')}
          className={`px-5 py-2 rounded-full font-heading font-semibold text-lg transition-all duration-300 ${
            language === 'ru' 
              ? 'bg-white text-[#643684] shadow-lg' 
              : 'text-white hover:bg-white/10'
          }`}
          data-testid="lang-switcher-ru"
        >
          RU
        </button>
        <button
          onClick={() => setLanguage('en')}
          className={`px-5 py-2 rounded-full font-heading font-semibold text-lg transition-all duration-300 ${
            language === 'en' 
              ? 'bg-white text-[#643684] shadow-lg' 
              : 'text-white hover:bg-white/10'
          }`}
          data-testid="lang-switcher-en"
        >
          EN
        </button>
      </div>
    </header>
  );
};

export default Header;
