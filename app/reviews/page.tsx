import type { Metadata } from "next";
import { AppointmentSection, PageHero, PageShell } from "../components";
import { clinic, reviews } from "../data";

export const metadata: Metadata = { title: "Отзывы" };

export default function ReviewsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Отзывы пациентов"
        title="Опыт, которым делятся пациенты"
        text="Отзывы приведены в сокращении без изменения смысла. Полные версии доступны в карточке клиники."
        aside={<span className="hero-stat"><strong>{clinic.rating}</strong> {clinic.ratingCount}</span>}
      />
      <section className="section page-section">
        <div className="reviews-directory">
          {reviews.map((review, index) => (
            <article key={review.author}>
              <span className="review-number">0{index + 1}</span>
              <div><span className="stars">★★★★★</span><p>{review.text}</p><strong>{review.author}</strong></div>
            </article>
          ))}
        </div>
        <div className="center-action">
          <a className="button" href={clinic.map} target="_blank" rel="noreferrer">Все отзывы на Яндекс Картах</a>
        </div>
      </section>
      <AppointmentSection />
    </PageShell>
  );
}
