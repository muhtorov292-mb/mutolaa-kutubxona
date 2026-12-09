import { BookX, Flame, Star } from 'lucide-react';
import { BookCard } from '../BookCard/BookCard';
import { BookCover } from '../BookCover/BookCover';
import './BookGrid.css';

export function BookGrid({
  books,
  featuredBooks,
  showFeaturedShelf,
  savedIds,
  readingProgressMap,
  onToggleSave,
  onSelectBook,
  onReadBook,
  onDownloadBook,
  onResetFilters,
}) {
  return (
    <div className="catalog-sections">
      {showFeaturedShelf && featuredBooks.length > 0 && (
        <section className="featured-shelf">
          <div className="section-header">
            <div>
              <h2 className="section-title featured-shelf__heading">
                <Flame size={22} className="featured-shelf__icon" />
                Haftaning sara tanlovlari
              </h2>
              <p className="section-subtitle">
                Eng ko'p o'qilgan va yuklab olingan top kitoblar — chapga surib ko'ring
              </p>
            </div>
          </div>

          <div className="featured-shelf__track">
            {featuredBooks.map((book) => (
              <div
                key={book.id}
                className="featured-shelf__item ios-glass"
                onClick={() => onSelectBook(book)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && onSelectBook(book)}
              >
                <div className="featured-shelf__cover">
                  <BookCover book={book} size="sm" />
                </div>
                <div className="featured-shelf__info">
                  <span className="featured-shelf__cat">{book.categoryLabel}</span>
                  <h3>{book.title}</h3>
                  <p>{book.author}</p>
                  <div className="featured-shelf__rating">
                    <Star size={13} fill="#fbbf24" color="#fbbf24" />
                    <span>{book.rating}</span>
                    <span>•</span>
                    <span>{book.downloadsCount.toLocaleString()} yuklash</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {books.length === 0 ? (
        <div className="empty-state ios-glass">
          <div className="empty-state__icon">
            <BookX size={34} />
          </div>
          <h3>Hech qanday kitob topilmadi</h3>
          <p>
            Qidiruv so'zingiz yoki tanlangan kategoriya bo'yicha kitoblar mavjud emas.
          </p>
          <button
            type="button"
            className="btn-ios-primary"
            onClick={onResetFilters}
          >
            Barcha kitoblarni ko'rsatish
          </button>
        </div>
      ) : (
        <section className="books-grid">
          {books.map((book, index) => (
            <BookCard
              key={book.id}
              book={book}
              index={index}
              isSaved={savedIds.includes(book.id)}
              readingProgress={readingProgressMap[book.id]?.percent || 0}
              onToggleSave={onToggleSave}
              onSelectBook={onSelectBook}
              onReadBook={onReadBook}
              onDownloadBook={onDownloadBook}
            />
          ))}
        </section>
      )}
    </div>
  );
}
