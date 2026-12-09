import './BookCover.css';

function CoverPattern({ pattern }) {
  switch (pattern) {
    case 'arch':
      return (
        <svg className="book-cover__svg" viewBox="0 0 200 280" fill="none" aria-hidden="true">
          <path d="M35 280V125C35 72 64 40 100 40C136 40 165 72 165 125V280" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.28" />
          <path d="M55 280V132C55 92 75 68 100 68C125 68 145 92 145 132V280" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.2" />
          <circle cx="100" cy="112" r="24" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.24" />
        </svg>
      );
    case 'stars':
      return (
        <svg className="book-cover__svg" viewBox="0 0 200 280" fill="none" aria-hidden="true">
          <circle cx="148" cy="64" r="34" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.22" />
          <circle cx="52" cy="96" r="2.5" fill="currentColor" fillOpacity="0.55" />
          <circle cx="136" cy="128" r="2" fill="currentColor" fillOpacity="0.45" />
          <circle cx="76" cy="54" r="2" fill="currentColor" fillOpacity="0.5" />
          <path d="M100 72L104 84L116 88L104 92L100 104L96 92L84 88L96 84L100 72Z" fill="currentColor" fillOpacity="0.28" />
        </svg>
      );
    case 'atom':
      return (
        <svg className="book-cover__svg" viewBox="0 0 200 280" fill="none" aria-hidden="true">
          <ellipse cx="100" cy="135" rx="68" ry="26" transform="rotate(-28 100 135)" stroke="currentColor" strokeWidth="1.3" strokeOpacity="0.26" />
          <ellipse cx="100" cy="135" rx="68" ry="26" transform="rotate(28 100 135)" stroke="currentColor" strokeWidth="1.3" strokeOpacity="0.26" />
          <circle cx="100" cy="135" r="10" fill="currentColor" fillOpacity="0.3" />
        </svg>
      );
    case 'code':
    case 'grid':
      return (
        <svg className="book-cover__svg" viewBox="0 0 200 280" fill="none" aria-hidden="true">
          <path d="M30 70H170M30 120H170M30 170H170M30 220H170" stroke="currentColor" strokeOpacity="0.14" />
          <path d="M72 95L50 115L72 135M128 95L150 115L128 135M108 88L92 142" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.28" />
        </svg>
      );
    case 'sun':
    case 'planet':
      return (
        <svg className="book-cover__svg" viewBox="0 0 200 280" fill="none" aria-hidden="true">
          <circle cx="110" cy="115" r="46" stroke="currentColor" strokeWidth="1.4" strokeOpacity="0.28" />
          <ellipse cx="110" cy="115" rx="76" ry="20" transform="rotate(-16 110 115)" stroke="currentColor" strokeWidth="1.3" strokeOpacity="0.24" />
        </svg>
      );
    default:
      return (
        <svg className="book-cover__svg" viewBox="0 0 200 280" fill="none" aria-hidden="true">
          <circle cx="150" cy="70" r="55" stroke="currentColor" strokeWidth="1.3" strokeOpacity="0.2" />
          <circle cx="55" cy="210" r="42" stroke="currentColor" strokeWidth="1.3" strokeOpacity="0.18" />
        </svg>
      );
  }
}

export function BookCover({ book, size = 'md', className = '' }) {
  return (
    <div
      className={`book-cover book-cover--${size} ${className}`}
      style={{
        background: book.coverTheme.gradient,
        '--spine-color': book.coverTheme.spine,
        '--cover-accent': book.coverTheme.accent,
      }}
    >
      <div className="book-cover__spine" aria-hidden="true" />
      <div className="book-cover__sheen" aria-hidden="true" />
      <CoverPattern pattern={book.coverTheme.pattern} />

      <div className="book-cover__content">
        <span className="book-cover__badge">{book.coverTheme.badge}</span>
        <div className="book-cover__titles">
          <h4 className="book-cover__title">{book.title}</h4>
          <span className="book-cover__author">{book.author}</span>
        </div>
        <div className="book-cover__footer">
          <span>{book.year}</span>
          <span>{book.pages} bet</span>
        </div>
      </div>
    </div>
  );
}
