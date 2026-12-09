import { useState, useMemo, useEffect, useRef } from 'react';
import { BOOKS_DATA } from './data/booksData';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Navbar } from './components/Navbar/Navbar';
import { MobileTabBar } from './components/MobileTabBar/MobileTabBar';
import { Hero } from './components/Hero/Hero';
import { CategoryFilter } from './components/CategoryFilter/CategoryFilter';
import { BookGrid } from './components/BookGrid/BookGrid';
import { StatsAndQuotes } from './components/StatsAndQuotes/StatsAndQuotes';
import { BookDetailModal } from './components/BookDetailModal/BookDetailModal';
import { DownloadModal } from './components/DownloadModal/DownloadModal';
import { OnlineReader } from './components/OnlineReader/OnlineReader';
import { Footer } from './components/Footer/Footer';

export function App() {
  const [theme, setTheme] = useLocalStorage('mutolaa-theme', 'dark');
  const [savedIds, setSavedIds] = useLocalStorage('mutolaa-saved', []);
  const [readingProgressMap, setReadingProgressMap] = useLocalStorage('mutolaa-progress', {});
  const [userReviewsMap, setUserReviewsMap] = useLocalStorage('mutolaa-reviews', {});
  const [extraDownloadsMap, setExtraDownloadsMap] = useLocalStorage('mutolaa-downloads', {});
  const [lastReadId, setLastReadId] = useLocalStorage('mutolaa-last-book', null);

  const [activeView, setActiveView] = useState('home'); // 'home' | 'catalog' | 'saved'
  const [activeCategory, setActiveCategory] = useState('all');
  const [sortBy, setSortBy] = useState('popular');
  const [searchQuery, setSearchQuery] = useState('');

  const [selectedBookId, setSelectedBookId] = useState(null);
  const [downloadBook, setDownloadBook] = useState(null);
  const [readerState, setReaderState] = useState(null); // { book, chapter }
  const [toastMessage, setToastMessage] = useState('');

  const catalogRef = useRef(null);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const showToast = (msg) => {
    setToastMessage(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMessage(''), 2800);
  };

  const enrichedBooks = useMemo(() => {
    return BOOKS_DATA.map((b) => ({
      ...b,
      downloadsCount: b.downloadsCount + (extraDownloadsMap[b.id] || 0),
    }));
  }, [extraDownloadsMap]);

  const featuredBooks = useMemo(
    () => enrichedBooks.filter((b) => b.featured),
    [enrichedBooks]
  );

  const filteredBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    let list = enrichedBooks.filter((book) => {
      if (activeView === 'saved' && !savedIds.includes(book.id)) {
        return false;
      }
      if (activeCategory !== 'all' && book.category !== activeCategory) {
        return false;
      }
      if (!q) return true;
      return (
        book.title.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q) ||
        book.categoryLabel.toLowerCase().includes(q) ||
        book.tags.some((t) => t.toLowerCase().includes(q))
      );
    });

    list = [...list].sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'newest') return b.year - a.year;
      if (sortBy === 'pages') return b.pages - a.pages;
      return b.downloadsCount - a.downloadsCount;
    });

    return list;
  }, [enrichedBooks, activeView, activeCategory, searchQuery, sortBy, savedIds]);

  const selectedBook = useMemo(
    () => enrichedBooks.find((b) => b.id === selectedBookId) || null,
    [enrichedBooks, selectedBookId]
  );

  const relatedBooks = useMemo(() => {
    if (!selectedBook) return [];
    return enrichedBooks
      .filter((b) => b.id !== selectedBook.id)
      .sort((a, b) => {
        const aSame = a.category === selectedBook.category ? 1 : 0;
        const bSame = b.category === selectedBook.category ? 1 : 0;
        return bSame - aSame;
      })
      .slice(0, 3);
  }, [enrichedBooks, selectedBook]);

  const lastReadBook = useMemo(() => {
    if (!lastReadId) return null;
    return enrichedBooks.find((b) => b.id === lastReadId) || null;
  }, [enrichedBooks, lastReadId]);

  const totalDownloads = useMemo(
    () => enrichedBooks.reduce((sum, b) => sum + b.downloadsCount, 0),
    [enrichedBooks]
  );

  const handleToggleSave = (bookId) => {
    setSavedIds((prev) => {
      const exists = prev.includes(bookId);
      const next = exists ? prev.filter((id) => id !== bookId) : [...prev, bookId];
      showToast(exists ? "Saqlanganlardan olib tashlandi" : "Kitob saqlanganlarga qo'shildi");
      return next;
    });
  };

  const handleOpenReader = (book, chapter = null) => {
    const savedProgress = readingProgressMap[book.id];
    const startChapter =
      typeof chapter === 'number' ? chapter : savedProgress?.chapter || 0;
    setSelectedBookId(null);
    setLastReadId(book.id);
    setReaderState({ book, chapter: startChapter });
  };

  const handleUpdateProgress = (bookId, chapter, percent) => {
    setReadingProgressMap((prev) => ({
      ...prev,
      [bookId]: { chapter, percent, updatedAt: Date.now() },
    }));
  };

  const handleDownloaded = (book, formatId, filename) => {
    setExtraDownloadsMap((prev) => ({
      ...prev,
      [book.id]: (prev[book.id] || 0) + 1,
    }));
    showToast(`${filename} (${formatId}) yuklab olindi`);
  };

  const handleAddReview = (bookId, reviewObj) => {
    setUserReviewsMap((prev) => ({
      ...prev,
      [bookId]: [reviewObj, ...(prev[bookId] || [])],
    }));
    showToast("Sharhingiz qo'shildi, rahmat!");
  };

  const handleViewChange = (view) => {
    setActiveView(view);
    if (view === 'catalog') {
      setTimeout(() => {
        catalogRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleResetFilters = () => {
    setActiveCategory('all');
    setSearchQuery('');
    setActiveView('catalog');
  };

  return (
    <div className="app-shell">
      {/* Ambient Animated Orbs Behind iOS Glass */}
      <div className="ambient-canvas" aria-hidden="true">
        <div className="ambient-orb ambient-orb--1" />
        <div className="ambient-orb ambient-orb--2" />
        <div className="ambient-orb ambient-orb--3" />
        <div className="ambient-orb ambient-orb--4" />
      </div>

      {/* Dynamic Island Toast */}
      {toastMessage && (
        <div className="ios-toast" role="status" aria-live="polite">
          <span className="ios-toast__dot" />
          <span>{toastMessage}</span>
        </div>
      )}

      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        searchQuery={searchQuery}
        onSearchChange={(val) => {
          setSearchQuery(val);
          if (val && activeView === 'home') setActiveView('catalog');
        }}
        activeView={activeView}
        onViewChange={handleViewChange}
        savedCount={savedIds.length}
        lastReadBook={lastReadBook}
        onContinueReading={() => lastReadBook && handleOpenReader(lastReadBook)}
      />

      <main className="main-content">
        {activeView === 'home' && !searchQuery && (
          <Hero
            featuredBooks={featuredBooks}
            totalBooks={enrichedBooks.length}
            totalDownloads={totalDownloads}
            onExploreCatalog={() => handleViewChange('catalog')}
            onSelectBook={(b) => setSelectedBookId(b.id)}
            onQuickRead={(b) => b && handleOpenReader(b)}
          />
        )}

        <div ref={catalogRef}>
          <div className="section-header">
            <div>
              <h2 className="section-title">
                {activeView === 'saved'
                  ? 'Saqlangan kitoblarim'
                  : searchQuery
                  ? `“${searchQuery}” bo'yicha natijalar`
                  : 'Elektron kitoblar katalogi'}
              </h2>
              <p className="section-subtitle">
                {activeView === 'saved'
                  ? "O'qish va yuklash uchun saqlab qo'ygan asarlaringiz"
                  : "Kitob ustiga bosib batafsil ma'lumot, mundarija va sharhlarni ko'ring"}
              </p>
            </div>
          </div>

          <CategoryFilter
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            sortBy={sortBy}
            onSortChange={setSortBy}
            resultCount={filteredBooks.length}
          />

          <BookGrid
            books={filteredBooks}
            featuredBooks={featuredBooks}
            showFeaturedShelf={
              activeView === 'home' && activeCategory === 'all' && !searchQuery
            }
            savedIds={savedIds}
            readingProgressMap={readingProgressMap}
            onToggleSave={handleToggleSave}
            onSelectBook={(b) => setSelectedBookId(b.id)}
            onReadBook={(b) => handleOpenReader(b)}
            onDownloadBook={(b) => setDownloadBook(b)}
            onResetFilters={handleResetFilters}
          />
        </div>

        {activeView !== 'saved' && (
          <StatsAndQuotes
            booksCount={enrichedBooks.length}
            savedCount={savedIds.length}
            readBooksCount={Object.keys(readingProgressMap).length}
          />
        )}
      </main>

      <Footer />

      {/* iPhone Floating Bottom Tab Bar */}
      <MobileTabBar
        activeView={activeView}
        onViewChange={handleViewChange}
        savedCount={savedIds.length}
        hasActiveReader={Boolean(lastReadBook)}
        onOpenLastRead={() => {
          const target = lastReadBook || featuredBooks[0] || enrichedBooks[0];
          if (target) handleOpenReader(target);
        }}
      />

      {/* Book Detail Modal / Bottom Sheet */}
      {selectedBook && (
        <BookDetailModal
          book={selectedBook}
          relatedBooks={relatedBooks}
          isSaved={savedIds.includes(selectedBook.id)}
          userReviews={userReviewsMap[selectedBook.id] || []}
          onClose={() => setSelectedBookId(null)}
          onToggleSave={handleToggleSave}
          onReadBook={handleOpenReader}
          onOpenDownload={(b) => setDownloadBook(b)}
          onSelectBook={(b) => setSelectedBookId(b.id)}
          onAddReview={handleAddReview}
        />
      )}

      {/* Format Selection Download Modal */}
      {downloadBook && (
        <DownloadModal
          book={downloadBook}
          onClose={() => setDownloadBook(null)}
          onDownloaded={handleDownloaded}
        />
      )}

      {/* Fullscreen Online Book Reader */}
      {readerState && (
        <OnlineReader
          book={readerState.book}
          initialChapter={readerState.chapter}
          onClose={() => setReaderState(null)}
          onOpenDownload={(b) => setDownloadBook(b)}
          onUpdateProgress={handleUpdateProgress}
        />
      )}
    </div>
  );
}

export default App;
