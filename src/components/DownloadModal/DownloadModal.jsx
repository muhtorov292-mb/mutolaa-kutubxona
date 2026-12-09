import { useState, useEffect } from 'react';
import { X, Download, FileCode2, FileText, Printer, CheckCircle2 } from 'lucide-react';
import { triggerBookDownload } from '../../utils/downloadHelper';
import './DownloadModal.css';

const FORMAT_INFO = [
  {
    id: 'HTML',
    title: 'HTML E-Kitob (Tavsiya etiladi)',
    desc: "Muqova, boblar va qulay o'qish uslubi bilan — telefon va kompyuterda internetsiz ochiladi.",
    icon: FileCode2,
    badge: 'Offline Web',
  },
  {
    id: 'TXT',
    title: 'TXT Matn formati',
    desc: "Eng yengil format — har qanday matn muharriri va elektron kitob o'quvchilariga mos.",
    icon: FileText,
    badge: 'Yengil',
  },
  {
    id: 'PDF',
    title: 'PDF (Chop etish / Saqlash)',
    desc: "Kitob ko'rinishida PDF fayl sifatida saqlash yoki printerda chiqarish oynasini ochadi.",
    icon: Printer,
    badge: 'Print / PDF',
  },
];

export function DownloadModal({ book, onClose, onDownloaded }) {
  const [downloadingFormat, setDownloadingFormat] = useState(null);
  const [progress, setProgress] = useState(0);
  const [completedFormat, setCompletedFormat] = useState(null);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  if (!book) return null;

  const handleDownload = (formatId) => {
    if (downloadingFormat) return;
    setDownloadingFormat(formatId);
    setCompletedFormat(null);
    setProgress(15);

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 25;
      });
    }, 110);

    setTimeout(() => {
      clearInterval(timer);
      setProgress(100);
      const filename = triggerBookDownload(book, formatId);
      setDownloadingFormat(null);
      setCompletedFormat(formatId);
      onDownloaded(book, formatId, filename);
    }, 550);
  };

  return (
    <div
      className="download-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Kitobni yuklab olish"
    >
      <div
        className="download-sheet ios-glass-thick"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="ios-sheet-grabber" />

        <div className="download-head">
          <div>
            <span className="download-eyebrow">Kitobni saqlab olish</span>
            <h3>{book.title}</h3>
            <p>{book.author} • {book.fileSize}</p>
          </div>
          <button
            type="button"
            className="download-close"
            onClick={onClose}
            aria-label="Yopish"
          >
            <X size={18} />
          </button>
        </div>

        {(downloadingFormat || completedFormat) && (
          <div className="download-status">
            <div className="download-status__row">
              {completedFormat ? (
                <span className="download-done">
                  <CheckCircle2 size={16} />
                  {completedFormat} formatida tayyorlandi va yuklandi!
                </span>
              ) : (
                <span>{downloadingFormat} fayli tayyorlanmoqda...</span>
              )}
              <strong>{progress}%</strong>
            </div>
            <div className="download-status__bar">
              <div style={{ width: `${progress}%` }} />
            </div>
          </div>
        )}

        <div className="download-options">
          {FORMAT_INFO.map((fmt) => {
            const Icon = fmt.icon;
            return (
              <button
                key={fmt.id}
                type="button"
                className="download-option"
                onClick={() => handleDownload(fmt.id)}
              >
                <span className="download-option__icon">
                  <Icon size={20} />
                </span>
                <span className="download-option__text">
                  <span className="download-option__title">
                    <strong>{fmt.title}</strong>
                    <small>{fmt.badge}</small>
                  </span>
                  <span className="download-option__desc">{fmt.desc}</span>
                </span>
                <Download size={18} className="download-option__arrow" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
