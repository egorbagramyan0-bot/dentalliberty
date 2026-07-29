import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../components";
import { doctors } from "../data";

export const metadata: Metadata = {
  title: "Врачи",
  description: "Специалисты стоматологической клиники Dental Liberty.",
};

export default function DoctorsPage() {
  return (
    <PageShell>
      <section className="services-catalog-hero">
        <div className="catalog-hero-line" aria-hidden="true"><span /><span /></div>
        <span className="eyebrow">Специалисты</span>
        <h1>Врачи Dental Liberty</h1>
        <p>
          Профили врачей будут заполнены после получения актуальной информации
          от клиники.
        </p>
      </section>

      <section className="services-catalog-section doctors-catalog-section" aria-label="Каталог врачей">
        <div className="catalog-meta doctors-catalog-meta">
          <p className="catalog-count">Подготовлено: <strong>{doctors.length}</strong> карточки</p>
        </div>
        <div className="catalog-grid doctors-catalog-grid">
          {doctors.map((doctor, index) => (
            <article className="catalog-service-card doctor-catalog-card" key={doctor.id}>
              <div className="doctor-catalog-visual">
                <span aria-hidden="true">{doctor.initials}</span>
                <small>Фото будет добавлено</small>
              </div>
              <div className="catalog-service-copy">
                <span className="catalog-service-category">Специалист 0{index + 1}</span>
                <h2>{doctor.name}</h2>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="catalog-consultation">
        <div>
          <span className="eyebrow eyebrow-light">Запись на приём</span>
          <h2>Поможем выбрать специалиста</h2>
          <p>Администратор уточнит ваш запрос и подберёт подходящего врача и удобное время.</p>
        </div>
        <Link className="button button-light" href="/#appointment">
          Записаться на консультацию
        </Link>
      </section>
    </PageShell>
  );
}
