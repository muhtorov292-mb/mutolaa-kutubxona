import { BookOpen, Bookmark, Clock, Download, FileText, Star } from 'lucide-react';
import { BookCover } from '../BookCover/BookCover';
import './BookCard.css';

export function BookCard({
  book,
  index = 0,
  isSaved,
  readingProgress,
  onToggleSave,
  onSelectBook,
  onReadBook,
  onDownloadBook,
}) {
  return (
    <article
      className="book-card ios-glass animate-stagger"
      style={{ animationDelay: `${Math.min(index * 65, 450)}ms` }}
    >
      <div
        className="book-card__top"
        onClick={() => onSelectBook(book)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && onSelectBook(book)}
      >
        <div className="book-card__cover-wrap">
          <BookCover book={book} size="sm" />
        </div>

        <div className="book-card__headline">
          <div className="book-card__meta-row">
            <span className="book-card__category">{book.categoryLabel}</span>
            <span className="book-card__rating">
              <Star size={13} fill="#fbbf24" color="#fbbf24" />
              <strong>{book.rating}</strong>
            </span>
          </div>

          <h3 className="book-card__title">{book.title}</h3>
          <p className="book-card__author">{book.author}</p>

          <div className="book-card__specs">
            <span>
              <FileText size={12} />
              {book.pages} bet
            </span>
            <span>
              <Clock size={12} />
              {book.readTime.split(' ')[0]} soat
            </span>
            <span>{book.fileSize}</span>
          </div>
        </div>

        <button
          type="button"
          className={`book-card__save-btn ${isSaved ? 'is-saved' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave(book.id);
          }}
          aria-label={isSaved ? "Saqlanganlardan olib tashlash" : "Saqlash"}
          title={isSaved ? "Saqlangan" : "Saqlash"}
        >
          <Bookmark size={17} fill={isSaved ? 'currentColor' : 'none'} />
        </button>
      </div>

      <p
        className="book-card__desc"
        onClick={() => onSelectBook(book)}
      >
        {book.shortDesc}
      </p>

      <div className="book-card__tags">
        {book.tags.slice(0, 3).map((tag) => (
          <span key={tag} className="book-card__tag">
            #{tag}
          </span>
        ))}
      </div>

      {typeof readingProgress === 'number' && readingProgress > 0 && (
        <div className="book-card__progress">
          <div className="book-card__progress-head">
            <span>O'qish jarayoni</span>
            <strong>{readingProgress}%</strong>
          </div>
          <div className="book-card__progress-track">
            <div
              className="book-card__progress-fill"
              style={{ width: `${readingProgress}%` }}
            />
          </div>
        </div>
      )}

      <div className="book-card__actions">
        <button
          type="button"
          className="book-card__btn book-card__btn--read"
          onClick={() => onReadBook(book)}
        >
          <BookOpen size={15} />
          <span>O'qish</span>
        </button>

        <button
          type="button"
          className="book-card__btn book-card__btn--download"
          onClick={() => onDownloadBook(book)}
        >
          <Download size={15} />
          <span>Yuklash</span>
        </button>

        <button
          type="button"
          className="book-card__btn book-card__btn--info"
          onClick={() => onSelectBook(book)}
        >
          Batafsil
        </button>
      </div>
    </article>
  );
}
