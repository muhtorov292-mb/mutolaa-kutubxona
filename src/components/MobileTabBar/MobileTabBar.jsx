import { Home, Library, Bookmark, BookOpenCheck } from 'lucide-react';
import './MobileTabBar.css';

export function MobileTabBar({
  activeView,
  onViewChange,
  savedCount,
  hasActiveReader,
  onOpenLastRead,
}) {
  return (
    <div className="mobile-tab-bar-wrap">
      <nav className="mobile-tab-bar ios-glass-thick" aria-label="Mobil navigatsiya">
        <button
          type="button"
          className={`mobile-tab ${activeView === 'home' ? 'is-active' : ''}`}
          onClick={() => onViewChange('home')}
        >
          <span className="mobile-tab__icon">
            <Home size={20} strokeWidth={activeView === 'home' ? 2.4 : 1.9} />
          </span>
          <span className="mobile-tab__label">Asosiy</span>
        </button>

        <button
          type="button"
          className={`mobile-tab ${activeView === 'catalog' ? 'is-active' : ''}`}
          onClick={() => onViewChange('catalog')}
        >
          <span className="mobile-tab__icon">
            <Library size={20} strokeWidth={activeView === 'catalog' ? 2.4 : 1.9} />
          </span>
          <span className="mobile-tab__label">Katalog</span>
        </button>

        <button
          type="button"
          className={`mobile-tab ${activeView === 'saved' ? 'is-active' : ''}`}
          onClick={() => onViewChange('saved')}
        >
          <span className="mobile-tab__icon">
            <Bookmark size={20} strokeWidth={activeView === 'saved' ? 2.4 : 1.9} />
            {savedCount > 0 && <span className="mobile-tab__badge">{savedCount}</span>}
          </span>
          <span className="mobile-tab__label">Saqlangan</span>
        </button>

        <button
          type="button"
          className={`mobile-tab ${hasActiveReader ? 'has-reading' : ''}`}
          onClick={onOpenLastRead}
        >
          <span className="mobile-tab__icon">
            <BookOpenCheck size={20} strokeWidth={2.1} />
          </span>
          <span className="mobile-tab__label">O'qish</span>
        </button>
      </nav>
    </div>
  );
}
