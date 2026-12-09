import { useState, useEffect } from 'react';
import {
  X,
  BookOpen,
  Download,
  Bookmark,
  Star,
  Clock,
  FileText,
  Calendar,
  Building2,
  Globe,
  Hash,
  User,
  Copy,
  Check,
  Sparkles,
  Send,
  ChevronRight,
} from 'lucide-react';
import { BookCover } from '../BookCover/BookCover';
import './BookDetailModal.css';

export function BookDetailModal({
  book,
  relatedBooks,
  isSaved,
  userReviews,
  onClose,
  onToggleSave,
  onReadBook,
  onOpenDownload,
  onSelectBook,
  onAddReview,
}) {
  const [activeTab, setActiveTab] = useState('about');
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [reviewName, setReviewName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  useEffect(() => {
    setActiveTab('about');
  }, [book?.id]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  if (!book) return null;

  const combinedReviews = [...(userReviews || []), ...(book.reviews || [])];

  const handleCopyQuote = async (quote, idx) => {
    try {
      await navigator.clipboard.writeText(`"${quote}" — ${book.author}, «${book.title}»`);
      setCopiedIndex(idx);
      setTimeout(() => setCopiedIndex(null), 1800);
    } catch {
      setCopiedIndex(idx);
      setTimeout(() => setCopiedIndex(null), 1800);
    }
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;
    onAddReview(book.id, {
      id: `user-rev-${Date.now()}`,
      user: reviewName.trim() || 'Kitobxon',
      avatar: (reviewName.trim() || 'K').slice(0, 2).toUpperCase(),
      date: new Date().toISOString().slice(0, 10),
      rating: reviewRating,
      comment: reviewComment.trim(),
    });
    setReviewName('');
    setReviewComment('');
    setReviewRating(5);
  };

  return (
    <div
      className="detail-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${book.title} haqida batafsil`}
    >
      <div
        className="detail-sheet ios-glass-thick"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="ios-sheet-grabber" />

        <button
          type="button"
          className="detail-close"
          onClick={onClose}
          aria-label="Yopish"
        >
          <X size={20} />
        </button>

        <div className="detail-scroll">
          {/* Header Hero inside Modal */}
          <div className="detail-hero">
            <div className="detail-hero__cover">
              <BookCover book={book} size="lg" />
            </div>

            <div className="detail-hero__info">
              <div className="detail-hero__badges">
                <span className="detail-pill detail-pill--accent">{book.categoryLabel}</span>
                <span className="detail-pill">{book.ageLimit}</span>
                <span className="detail-pill">{book.fileSize}</span>
              </div>

              <h2 className="detail-title">{book.title}</h2>
              <p className="detail-subtitle">{book.subtitle}</p>
              <p className="detail-author">
                <User size={15} />
                <span>{book.author}</span>
              </p>

              <div className="detail-metrics">
                <div className="detail-metric">
                  <div className="detail-metric__val">
                    <Star size={15} fill="#fbbf24" color="#fbbf24" />
                    <strong>{book.rating}</strong>
                  </div>
                  <span>{book.reviewsCount + (userReviews?.length || 0)} sharh</span>
                </div>

                <div className="detail-metric">
                  <div className="detail-metric__val">
                    <FileText size={15} />
                    <strong>{book.pages}</strong>
                  </div>
                  <span>Sahifa</span>
                </div>

                <div className="detail-metric">
                  <div className="detail-metric__val">
                    <Clock size={15} />
                    <strong>{book.readTime.split(' ')[0]} soat</strong>
                  </div>
                  <span>O'qish vaqti</span>
                </div>

                <div className="detail-metric">
                  <div className="detail-metric__val">
                    <Download size={15} />
                    <strong>{(book.downloadsCount / 1000).toFixed(1)}K</strong>
                  </div>
                  <span>Yuklash</span>
                </div>
              </div>

              <div className="detail-cta-desktop">
                <button
                  type="button"
                  className="btn-ios-primary"
                  onClick={() => onReadBook(book, 0)}
                >
                  <BookOpen size={18} />
                  <span>Onlayn o'qish</span>
                </button>

                <button
                  type="button"
                  className="btn-ios-glass"
                  onClick={() => onOpenDownload(book)}
                >
                  <Download size={18} />
                  <span>Yuklab olish</span>
                </button>

                <button
                  type="button"
                  className={`btn-ios-glass detail-save-btn ${isSaved ? 'is-saved' : ''}`}
                  onClick={() => onToggleSave(book.id)}
                >
                  <Bookmark size={18} fill={isSaved ? 'currentColor' : 'none'} />
                  <span>{isSaved ? 'Saqlangan' : 'Saqlash'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* iOS Segmented Tabs */}
          <div className="detail-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'about'}
              className={`detail-tab ${activeTab === 'about' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('about')}
            >
              Batafsil
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'toc'}
              className={`detail-tab ${activeTab === 'toc' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('toc')}
            >
              Mundarija ({book.tableOfContents.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'quotes'}
              className={`detail-tab ${activeTab === 'quotes' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('quotes')}
            >
              Iqtiboslar ({book.quotes.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'reviews'}
              className={`detail-tab ${activeTab === 'reviews' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('reviews')}
            >
              Sharhlar ({combinedReviews.length})
            </button>
          </div>

          {/* Tab Content */}
          <div className="detail-body">
            {activeTab === 'about' && (
              <div className="detail-section-stack">
                <section className="detail-box">
                  <h3>Kitob annotatsiyasi</h3>
                  {book.fullDescription.map((para, i) => (
                    <p key={i} className="detail-prose">
                      {para}
                    </p>
                  ))}
                </section>

                <section className="detail-box">
                  <h3>
                    <Sparkles size={17} />
                    Kitobdan asosiy xulosalar
                  </h3>
                  <ul className="detail-takeaways">
                    {book.keyTakeaways.map((item, i) => (
                      <li key={i}>
                        <span className="detail-takeaway-num">{i + 1}</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="detail-box">
                  <h3>Muallif haqida</h3>
                  <p className="detail-prose">{book.authorBio}</p>
                </section>

                <section className="detail-box">
                  <h3>Texnik pasport va nashr ma'lumotlari</h3>
                  <div className="detail-specs-grid">
                    <div className="detail-spec-item">
                      <Calendar size={16} />
                      <div>
                        <small>Nashr yili</small>
                        <strong>{book.year}-yil</strong>
                      </div>
                    </div>
                    <div className="detail-spec-item">
                      <Building2 size={16} />
                      <div>
                        <small>Nashriyot</small>
                        <strong>{book.publisher}</strong>
                      </div>
                    </div>
                    <div className="detail-spec-item">
                      <Globe size={16} />
                      <div>
                        <small>Til</small>
                        <strong>{book.language}</strong>
                      </div>
                    </div>
                    <div className="detail-spec-item">
                      <Hash size={16} />
                      <div>
                        <small>ISBN</small>
                        <strong>{book.isbn}</strong>
                      </div>
                    </div>
                    <div className="detail-spec-item">
                      <FileText size={16} />
                      <div>
                        <small>Mavjud formatlar</small>
                        <strong>{book.formats.join(', ')}</strong>
                      </div>
                    </div>
                    <div className="detail-spec-item">
                      <BookOpen size={16} />
                      <div>
                        <small>Onlayn boblar</small>
                        <strong>{book.chapters.length} ta bob</strong>
                      </div>
                    </div>
                  </div>
                </section>

                <div className="detail-tags">
                  {book.tags.map((tag) => (
                    <span key={tag} className="detail-tag ios-glass-pill">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'toc' && (
              <div className="detail-toc-list">
                {book.tableOfContents.map((ch, idx) => {
                  const targetChapter = Math.min(idx, book.chapters.length - 1);
                  return (
                    <div
                      key={ch.number}
                      className="detail-toc-item"
                      onClick={() => onReadBook(book, targetChapter)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => e.key === 'Enter' && onReadBook(book, targetChapter)}
                    >
                      <span className="detail-toc-num">{ch.number}</span>
                      <div className="detail-toc-text">
                        <div className="detail-toc-top">
                          <strong>{ch.title}</strong>
                          <span>{ch.pages}-bet</span>
                        </div>
                        <p>{ch.summary}</p>
                      </div>
                      <ChevronRight size={18} className="detail-toc-arrow" />
                    </div>
                  );
                })}
              </div>
            )}

            {activeTab === 'quotes' && (
              <div className="detail-quotes-list">
                {book.quotes.map((quote, idx) => (
                  <div key={idx} className="detail-quote-card">
                    <blockquote>“{quote}”</blockquote>
                    <div className="detail-quote-foot">
                      <span>— {book.author}</span>
                      <button
                        type="button"
                        className="detail-copy-btn ios-glass-pill"
                        onClick={() => handleCopyQuote(quote, idx)}
                      >
                        {copiedIndex === idx ? <Check size={14} /> : <Copy size={14} />}
                        <span>{copiedIndex === idx ? 'Nusxalandi' : 'Nusxalash'}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="detail-reviews-wrap">
                <div className="detail-rating-summary">
                  <div className="detail-rating-big">
                    <strong>{book.rating}</strong>
                    <div className="detail-stars-row">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} size={15} fill="#fbbf24" color="#fbbf24" />
                      ))}
                    </div>
                    <span>{book.reviewsCount + (userReviews?.length || 0)} ta baho</span>
                  </div>

                  <div className="detail-rating-bars">
                    {[5, 4, 3, 2, 1].map((star) => {
                      const pct = book.ratingBreakdown[star] ?? 0;
                      return (
                        <div key={star} className="detail-bar-row">
                          <span>{star} ★</span>
                          <div className="detail-bar-track">
                            <div className="detail-bar-fill" style={{ width: `${pct}%` }} />
                          </div>
                          <small>{pct}%</small>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <form className="detail-review-form" onSubmit={handleSubmitReview}>
                  <h4>Fikringizni qoldiring</h4>
                  <div className="detail-form-row">
                    <input
                      type="text"
                      placeholder="Ismingiz (masalan, Sardor)"
                      value={reviewName}
                      onChange={(e) => setReviewName(e.target.value)}
                    />
                    <div className="detail-star-picker">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setReviewRating(s)}
                          aria-label={`${s} yulduz`}
                        >
                          <Star
                            size={18}
                            fill={s <= reviewRating ? '#fbbf24' : 'none'}
                            color="#fbbf24"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  <textarea
                    rows={3}
                    placeholder="Kitob haqidagi taassurotlaringizni yozing..."
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    required
                  />
                  <button type="submit" className="btn-ios-primary">
                    <Send size={15} />
                    <span>Sharh yuborish</span>
                  </button>
                </form>

                <div className="detail-reviews-list">
                  {combinedReviews.map((rev) => (
                    <div key={rev.id} className="detail-review-item">
                      <div className="detail-review-head">
                        <div className="detail-avatar">{rev.avatar}</div>
                        <div>
                          <strong>{rev.user}</strong>
                          <small>{rev.date}</small>
                        </div>
                        <span className="detail-review-stars">
                          <Star size={13} fill="#fbbf24" color="#fbbf24" />
                          {rev.rating}.0
                        </span>
                      </div>
                      <p>{rev.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Related Books */}
            {relatedBooks.length > 0 && (
              <section className="detail-related">
                <h3>O'xshash tavsiya etilgan kitoblar</h3>
                <div className="detail-related-grid">
                  {relatedBooks.map((rel) => (
                    <button
                      key={rel.id}
                      type="button"
                      className="detail-related-card"
                      onClick={() => onSelectBook(rel)}
                    >
                      <div className="detail-related-cover">
                        <BookCover book={rel} size="sm" />
                      </div>
                      <div>
                        <strong>{rel.title}</strong>
                        <span>{rel.author}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>

        {/* Sticky Mobile Action Bar (iPhone thumb zone) */}
        <div className="detail-mobile-bar ios-glass-thick">
          <button
            type="button"
            className="btn-ios-primary"
            onClick={() => onReadBook(book, 0)}
          >
            <BookOpen size={17} />
            <span>O'qish</span>
          </button>
          <button
            type="button"
            className="btn-ios-glass"
            onClick={() => onOpenDownload(book)}
          >
            <Download size={17} />
            <span>Yuklash</span>
          </button>
          <button
            type="button"
            className={`detail-mobile-save ${isSaved ? 'is-saved' : ''}`}
            onClick={() => onToggleSave(book.id)}
            aria-label="Saqlash"
          >
            <Bookmark size={18} fill={isSaved ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>
    </div>
  );
}
