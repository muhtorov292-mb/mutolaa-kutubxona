import { useEffect, useRef } from 'react';
import {
  BookOpen,
  Search,
  X,
  Sun,
  Moon,
  Bookmark,
  Sparkles,
} from 'lucide-react';
import './Navbar.css';

export function Navbar({
  theme,
  onToggleTheme,
  searchQuery,
  onSearchChange,
  activeView,
  onViewChange,
  savedCount,
  lastReadBook,
  onContinueReading,
}) {
  const searchRef = useRef(null);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  return (
    <header className="navbar-wrapper">
      <nav className="navbar ios-glass-thick" aria-label="Asosiy navigatsiya">
        <button
          type="button"
          className="navbar__brand"
          onClick={() => onViewChange('home')}
        >
          <span className="navbar__logo-box">
            <BookOpen size={20} strokeWidth={2.3} />
          </span>
          <span className="navbar__brand-text">
            <strong>Mutolaa</strong>
            <small>Elektron Kutubxona</small>
          </span>
        </button>

        <div className="navbar__links">
          <button
            type="button"
            className={`navbar__link ${activeView === 'home' ? 'is-active' : ''}`}
            onClick={() => onViewChange('home')}
          >
            Asosiy
          </button>
          <button
            type="button"
            className={`navbar__link ${activeView === 'catalog' ? 'is-active' : ''}`}
            onClick={() => onViewChange('catalog')}
          >
            Katalog
          </button>
          <button
            type="button"
            className={`navbar__link ${activeView === 'saved' ? 'is-active' : ''}`}
            onClick={() => onViewChange('saved')}
          >
            Saqlanganlar
            {savedCount > 0 && <span className="navbar__badge">{savedCount}</span>}
          </button>
        </div>

        <div className="navbar__search">
          <Search size={16} className="navbar__search-icon" />
          <input
            ref={searchRef}
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Kitob, muallif yoki janr qidiring..."
            aria-label="Kitob qidirish"
          />
          {searchQuery ? (
            <button
              type="button"
              className="navbar__search-clear"
              onClick={() => onSearchChange('')}
              aria-label="Qidiruvni tozalash"
            >
              <X size={14} />
            </button>
          ) : (
            <kbd className="navbar__kbd">/</kbd>
          )}
        </div>

        <div className="navbar__actions">
          {lastReadBook && (
            <button
              type="button"
              className="navbar__reading-pill"
              onClick={onContinueReading}
              title={`Davom ettirish: ${lastReadBook.title}`}
            >
              <Sparkles size={14} />
              <span>{lastReadBook.title}</span>
            </button>
          )}

          <button
            type="button"
            className="navbar__icon-btn navbar__saved-mobile"
            onClick={() => onViewChange('saved')}
            aria-label="Saqlangan kitoblar"
          >
            <Bookmark size={18} />
            {savedCount > 0 && <span className="navbar__dot">{savedCount}</span>}
          </button>

          <button
            type="button"
            className="navbar__icon-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? "Yorug' rejimga o'tish" : "Tungi rejimga o'tish"}
            title={theme === 'dark' ? "Yorug' rejim" : "Tungi rejim"}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </nav>
    </header>
  );
}
