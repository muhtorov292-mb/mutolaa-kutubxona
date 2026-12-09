import { ArrowRight, BookOpen, Download, Sparkles, Star } from 'lucide-react';
import { BookCover } from '../BookCover/BookCover';
import './Hero.css';

export function Hero({
  featuredBooks,
  totalBooks,
  totalDownloads,
  onExploreCatalog,
  onSelectBook,
  onQuickRead,
}) {
  const mainBook = featuredBooks[0];
  const sideBook = featuredBooks[1];

  return (
    <section className="hero ios-glass">
      <div className="hero__glow" aria-hidden="true" />

      <div className="hero__content">
        <div className="hero__eyebrow ios-glass-pill">
          <Sparkles size={14} />
          <span>iOS uslubidagi zamonaviy raqamli kutubxona</span>
        </div>

        <h1 className="hero__title">
          Bilim va ilhom olami — <span>har doim yoningizda</span>
        </h1>

        <p className="hero__description">
          O'zbek mumtoz adabiyoti, jahon bestsellerlari, IT va shaxsiy rivojlanish
          kitoblarini batafsil tahlili bilan o'rganing, chiroyli onlayn o'quvchida
          mutolaa qiling yoki bir tugma bilan qurilmangizga yuklab oling.
        </p>

        <div className="hero__actions">
          <button
            type="button"
            className="btn-ios-primary"
            onClick={() => onQuickRead(mainBook)}
          >
            <BookOpen size={18} />
            <span>Hoziroq o'qish</span>
          </button>

          <button
            type="button"
            className="btn-ios-glass"
            onClick={onExploreCatalog}
          >
            <span>Barcha kitoblar</span>
            <ArrowRight size={17} />
          </button>
        </div>

        <div className="hero__stats">
          <div className="hero__stat ios-glass-pill">
            <strong>{totalBooks}+</strong>
            <span>Sara kitoblar</span>
          </div>
          <div className="hero__stat ios-glass-pill">
            <strong>{(totalDownloads / 1000).toFixed(1)}K+</strong>
            <span>Yuklab olingan</span>
          </div>
          <div className="hero__stat ios-glass-pill">
            <strong>3 ta format</strong>
            <span>HTML • TXT • PDF</span>
          </div>
        </div>
      </div>

      <div className="hero__showcase">
        {mainBook && (
          <div
            className="hero__book-card hero__book-card--main"
            onClick={() => onSelectBook(mainBook)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onSelectBook(mainBook)}
          >
            <BookCover book={mainBook} size="lg" />
            <div className="hero__floating-chip ios-glass-thick">
              <Star size={14} fill="#fbbf24" color="#fbbf24" />
              <span>{mainBook.rating}</span>
              <span className="hero__chip-sep">•</span>
              <Download size={13} />
              <span>{mainBook.fileSize}</span>
            </div>
          </div>
        )}

        {sideBook && (
          <div
            className="hero__book-card hero__book-card--side"
            onClick={() => onSelectBook(sideBook)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onSelectBook(sideBook)}
          >
            <BookCover book={sideBook} size="md" />
          </div>
        )}
      </div>
    </section>
  );
}
