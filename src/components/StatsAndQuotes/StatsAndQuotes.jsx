import { Quote, Smartphone, BookCheck, DownloadCloud } from 'lucide-react';
import './StatsAndQuotes.css';

export function StatsAndQuotes({ booksCount, savedCount, readBooksCount }) {
  return (
    <section className="highlights-grid" aria-label="Kutubxona afzalliklari">
      <div className="highlight-card ios-glass">
        <div className="highlight-card__icon highlight-card__icon--blue">
          <Smartphone size={22} />
        </div>
        <h3>iPhone uslubidagi tajriba</h3>
        <p>
          Yumshoq blur qatlamlari, pastki suzuvchi navigatsiya va bir qo'l bilan
          boshqarishga moslashgan zamonaviy mobil interfeys.
        </p>
      </div>

      <div className="highlight-card ios-glass">
        <div className="highlight-card__icon highlight-card__icon--teal">
          <BookCheck size={22} />
        </div>
        <h3>Aqlli onlayn mutolaa</h3>
        <p>
          Shrift hajmi, qog'oz/tungi rejim, boblar mundarijasi va o'qish
          jarayoningizni avtomatik saqlab boruvchi o'quvchi. ({readBooksCount} ta kitob boshlangan)
        </p>
      </div>

      <div className="highlight-card ios-glass">
        <div className="highlight-card__icon highlight-card__icon--pink">
          <DownloadCloud size={22} />
        </div>
        <h3>Offline yuklab olish</h3>
        <p>
          Yoqqan kitobingizni HTML e-kitob, TXT matn yoki chop etishga tayyor PDF
          ko'rinishida istalgan vaqtda yuklab oling. ({booksCount} kitob • {savedCount} saqlangan)
        </p>
      </div>

      <div className="highlight-quote ios-glass">
        <Quote size={24} className="highlight-quote__mark" />
        <blockquote>
          "Kitob — qalbning eng sadoqatli do'sti: u sizni hech qachon tark
          etmaydi va har safar yangi ufqlarni ochadi."
        </blockquote>
        <span>— Mutolaa jamoasi</span>
      </div>
    </section>
  );
}
