import { BookOpen, Github, Heart } from 'lucide-react';
import './Footer.css';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner ios-glass">
        <div className="site-footer__brand">
          <div className="site-footer__logo">
            <BookOpen size={18} />
            <strong>Mutolaa — Elektron Kutubxona</strong>
          </div>
          <p>
            Bilim ulashish, onlayn mutolaa va bepul elektron kitoblarni yuklab olish
            uchun yaratilgan ochiq manbali frontend loyiha.
          </p>
        </div>

        <div className="site-footer__meta">
          <span className="site-footer__pill ios-glass-pill">
            <Github size={14} />
            React + Vite + iOS Glass UI
          </span>
          <span className="site-footer__credit">
            Mutolaa bilan yaratildi <Heart size={13} fill="#ff375f" color="#ff375f" /> 2026
          </span>
        </div>
      </div>
    </footer>
  );
}
