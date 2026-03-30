import { 
  FileSignature, 
  Users, 
  Clock, 
  Handshake, 
  Network, 
  BookUser, 
  Globe, 
  Box, 
  Video, 
  FileText 
} from 'lucide-react';

const menuItems = [
  { id: 'admin', icon: FileSignature, span: false },
  { id: 'rukovodstvo', icon: Users, span: false },
  { id: 'grafik', icon: Clock, span: false },
  { id: 'profsoyuz', icon: Handshake, span: false },
  { id: 'struktura', icon: Network, span: false },
  { id: 'kontakty', icon: BookUser, span: false },
  { id: 'sait', icon: Globe, span: false },
  { id: 'produkciya', icon: Box, span: false },
  { id: 'video-mode', icon: Video, span: true },
  { id: 'doc-schedule', icon: FileText, span: false },
];

const MainMenu = ({ t, onNavigate }) => {
  return (
    <div 
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
      data-testid="main-menu"
    >
      {menuItems.map((item, index) => {
        const Icon = item.icon;
        return (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`glass-card p-8 flex flex-col items-center justify-center gap-6 min-h-[200px] md:min-h-[220px] cursor-pointer opacity-0 animate-fade-up group ${
              item.span ? 'lg:col-span-2' : ''
            } stagger-${index + 1}`}
            data-testid={`menu-card-${item.id}`}
          >
            <Icon 
              className="w-16 h-16 text-white/60 group-hover:text-white transition-colors duration-300" 
              strokeWidth={1.5}
            />
            <span className="text-white text-xl md:text-2xl font-heading font-bold text-center leading-tight">
              {t.menu[item.id]}
            </span>
          </button>
        );
      })};
    </div>
  );
};

export default MainMenu;
