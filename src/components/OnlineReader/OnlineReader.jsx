import { useState, useEffect, useRef } from 'react';
import {
  ArrowLeft,
  List,
  Type,
  Download,
  ChevronLeft,
  ChevronRight,
  X,
  CheckCircle2,
  Minus,
  Plus,
} from 'lucide-react';
import './OnlineReader.css';

const READER_THEMES = [
  { id: 'light', label: "Yorug'", bg: '#ffffff', fg: '#1e293b' },
  { id: 'sepia', label: 'Sepia', bg: '#f6efe0', fg: '#3b2f22' },
  { id: 'dark', label: 'Tungi', bg: '#0b0f19', fg: '#e2e8f0' },
];

export function OnlineReader({
  book,
  initialChapter = 0,
  onClose,
  onOpenDownload,
  onUpdateProgress,
}) {
  const [chapterIndex, setChapterIndex] = useState(initialChapter);
  const [readerTheme, setReaderTheme] = useState('sepia');
  const [fontSize, setFontSize] = useState(18);
  const [fontFamily, setFontFamily] = useState('serif');
  const [showSettings, setShowSettings] = useState(false);
  const [showToc, setShowToc] = useState(false);

  const canvasRef = useRef(null);

  useEffect(() => {
    setChapterIndex(initialChapter);
  }, [book?.id, initialChapter]);

  useEffect(() => {
    if (!book) return;
    const total = book.chapters.length;
    const percent = Math.round(((chapterIndex + 1) / total) * 100);
    onUpdateProgress(book.id, chapterIndex, percent);
    canvasRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }, [book, chapterIndex]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && book && chapterIndex < book.chapters.length - 1) {
        setChapterIndex((prev) => prev + 1);
      }
      if (e.key === 'ArrowLeft' && chapterIndex > 0) {
        setChapterIndex((prev) => prev - 1);
      }
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [book, chapterIndex, onClose]);

  if (!book) return null;

  const currentChapter = book.chapters[chapterIndex] || book.chapters[0];
  const totalChapters = book.chapters.length;
  const progressPercent = Math.round(((chapterIndex + 1) / totalChapters) * 100);

  return (
    <div className={`reader-shell reader-theme--${readerTheme}`}>
      {/* Reading Progress Line */}
      <div className="reader-progress-track">
        <div
          className="reader-progress-fill"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Top Frosted Glass Header */}
      <header className="reader-header">
        <button
          type="button"
          className="reader-btn"
          onClick={onClose}
          aria-label="Kutubxonaga qaytish"
        >
          <ArrowLeft size={19} />
          <span className="reader-btn__label">Orqaga</span>
        </button>

        <div className="reader-header__center">
          <strong>{book.title}</strong>
          <small>
            {chapterIndex + 1} / {totalChapters}-bob • {progressPercent}%
          </small>
        </div>

        <div className="reader-header__actions">
          <button
            type="button"
            className={`reader-btn ${showToc ? 'is-active' : ''}`}
            onClick={() => {
              setShowToc((v) => !v);
              setShowSettings(false);
            }}
            aria-label="Mundarija"
            title="Mundarija"
          >
            <List size={18} />
          </button>

          <button
            type="button"
            className={`reader-btn ${showSettings ? 'is-active' : ''}`}
            onClick={() => {
              setShowSettings((v) => !v);
              setShowToc(false);
            }}
            aria-label="Matn sozlamalari"
            title="Matn sozlamalari"
          >
            <Type size={18} />
          </button>

          <button
            type="button"
            className="reader-btn reader-btn--download"
            onClick={() => onOpenDownload(book)}
            aria-label="Yuklab olish"
            title="Kitobni yuklab olish"
          >
            <Download size={18} />
          </button>
        </div>
      </header>

      {/* Typography & Theme Settings Popover */}
      {showSettings && (
        <div className="reader-popover" role="region" aria-label="O'quvchi sozlamalari">
          <div className="reader-popover__row">
            <span>Rang rejimi</span>
            <div className="reader-theme-dots">
              {READER_THEMES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={`reader-theme-btn ${readerTheme === t.id ? 'is-active' : ''}`}
                  style={{ background: t.bg, color: t.fg }}
                  onClick={() => setReaderTheme(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="reader-popover__row">
            <span>Shrift o'lchami</span>
            <div className="reader-size-controls">
              <button
                type="button"
                onClick={() => setFontSize((s) => Math.max(14, s - 1))}
                aria-label="Shriftni kichraytirish"
              >
                <Minus size={15} />
              </button>
              <strong>{fontSize}px</strong>
              <button
                type="button"
                onClick={() => setFontSize((s) => Math.min(26, s + 1))}
                aria-label="Shriftni kattalashtirish"
              >
                <Plus size={15} />
              </button>
            </div>
          </div>

          <div className="reader-popover__row">
            <span>Shrift turi</span>
            <div className="reader-font-toggle">
              <button
                type="button"
                className={fontFamily === 'serif' ? 'is-active' : ''}
                onClick={() => setFontFamily('serif')}
              >
                Kitobiy (Serif)
              </button>
              <button
                type="button"
                className={fontFamily === 'sans' ? 'is-active' : ''}
                onClick={() => setFontFamily('sans')}
              >
                Zamonaviy (Sans)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Chapter Drawer (Mundarija) */}
      {showToc && (
        <div className="reader-toc-backdrop" onClick={() => setShowToc(false)}>
          <aside className="reader-toc-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="reader-toc-head">
              <div>
                <small>Mundarija</small>
                <h3>{book.title}</h3>
              </div>
              <button type="button" onClick={() => setShowToc(false)} aria-label="Yopish">
                <X size={18} />
              </button>
            </div>

            <div className="reader-toc-items">
              {book.chapters.map((ch, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`reader-toc-item ${idx === chapterIndex ? 'is-active' : ''}`}
                  onClick={() => {
                    setChapterIndex(idx);
                    setShowToc(false);
                  }}
                >
                  <span>{idx + 1}-bob</span>
                  <strong>{ch.title}</strong>
                </button>
              ))}
            </div>
          </aside>
        </div>
      )}

      {/* Scrollable Page Content */}
      <main className="reader-canvas" ref={canvasRef}>
        <article
          className={`reader-article reader-font--${fontFamily}`}
          style={{ fontSize: `${fontSize}px` }}
        >
          <div className="reader-chapter-eyebrow">
            {book.author} • {chapterIndex + 1}-bob
          </div>
          <h1 className="reader-chapter-title">{currentChapter.title}</h1>

          <div className="reader-paragraphs">
            {currentChapter.content.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {chapterIndex === totalChapters - 1 && (
            <div className="reader-finish-card">
              <CheckCircle2 size={26} />
              <h3>Tabriklaymiz! Siz barcha boblarni mutolaa qildingiz</h3>
              <p>
                Kitobni telefoningizga yuklab olib saqlab qo'yishingiz yoki
                kutubxonadan boshqa asarni tanlashingiz mumkin.
              </p>
              <div className="reader-finish-actions">
                <button
                  type="button"
                  className="btn-ios-primary"
                  onClick={() => onOpenDownload(book)}
                >
                  <Download size={16} />
                  <span>Kitobni yuklab olish</span>
                </button>
                <button
                  type="button"
                  className="btn-ios-glass"
                  onClick={onClose}
                >
                  Kutubxonaga qaytish
                </button>
              </div>
            </div>
          )}

          {/* Chapter Navigation */}
          <nav className="reader-nav-footer" aria-label="Boblar navigatsiyasi">
            <button
              type="button"
              className="reader-nav-btn"
              disabled={chapterIndex === 0}
              onClick={() => setChapterIndex((i) => Math.max(0, i - 1))}
            >
              <ChevronLeft size={18} />
              <span>Oldingi bob</span>
            </button>

            <span className="reader-page-num">
              {chapterIndex + 1} / {totalChapters}
            </span>

            <button
              type="button"
              className="reader-nav-btn reader-nav-btn--next"
              disabled={chapterIndex === totalChapters - 1}
              onClick={() => setChapterIndex((i) => Math.min(totalChapters - 1, i + 1))}
            >
              <span>Keyingi bob</span>
              <ChevronRight size={18} />
            </button>
          </nav>
        </article>
      </main>
    </div>
  );
}
