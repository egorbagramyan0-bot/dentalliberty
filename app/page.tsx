import Link from "next/link";
import { AppointmentSection, PageShell } from "./components";
import { clinic, doctors, reviews } from "./data";

const homepageServices = [
  {
    slug: "therapy",
    title: "Терапевтическая стоматология",
    lead: "Лечение кариеса, пульпита, периодонтита и другие процедуры",
    href: "/services/therapy",
    image: "/uslugi/therapy.png",
  },
  {
    slug: "aesthetics",
    title: "Эстетическая стоматология",
    lead: "Отбеливание, виниры, реставрации для красивой улыбки",
    href: "/services/aesthetics",
    image: "/uslugi/aesthetics.png",
  },
  {
    slug: "implantation",
    title: "Имплантация зубов",
    lead: "Надёжные импланты и восстановление утраченных зубов",
    href: "/services/surgery",
    image: "/uslugi/implantation.png",
  },
  {
    slug: "orthodontics",
    title: "Ортодонтия",
    lead: "Исправление прикуса брекетами и элайнерами для детей и взрослых",
    href: "/services",
    image: "/uslugi/orthodontics.png",
  },
  {
    slug: "hygiene",
    title: "Профессиональная гигиена",
    lead: "Комплексная чистка и профилактика заболеваний полости рта",
    href: "/services/hygiene",
    image: "/uslugi/hygiene.png",
  },
  {
    slug: "pediatric",
    title: "Детская стоматология",
    lead: "Лечение и профилактика для самых маленьких пациентов",
    href: "/services",
    image: "/uslugi/pediatric.png",
  },
  {
    slug: "surgery",
    title: "Хирургическая стоматология",
    lead: "Удаление зубов любой сложности, пластика уздечек и др.",
    href: "/services/surgery",
    image: "/uslugi/surgery.png",
  },
  {
    slug: "diagnostics",
    title: "Диагностика",
    lead: "Цифровая диагностика, КТ, 3D-моделирование и точный план лечения",
    href: "/services",
    image: "/uslugi/diagnostics.png",
  },
];

export default function Home() {
  return (
    <PageShell>
      <section className="hero">
        <div className="hero-line" aria-hidden="true"><span /></div>
        <div className="hero-copy">
          <a
            className="hero-yandex-rating"
            href={clinic.map}
            target="_blank"
            rel="noreferrer"
            aria-label={`${clinic.rating}, ${clinic.ratingCount} на Яндекс Картах`}
          >
            <span className="hero-yandex-star" aria-hidden="true">★</span>
            <strong>{clinic.rating}</strong>
            <span>{clinic.ratingCount} на Яндекс Картах</span>
            <span className="hero-yandex-arrow" aria-hidden="true">↗</span>
          </a>
          <h1>С заботой о вашей <em>улыбке</em> и комфорте</h1>
          <p>
            Внимательный подход, понятный план лечения и современные направления
            стоматологии в спокойной атмосфере.
          </p>
          <div className="hero-actions">
            <Link className="button" href="#appointment">Записаться на приём</Link>
          </div>
        </div>
        <div className="hero-visual">
          <img
            className="hero-photo"
            src="/forhero.png"
            alt="Врач Dental Liberty с демонстрационной моделью зубов"
          />
        </div>
      </section>

      <section className="section services-section" id="services">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Услуги</span>
            <h2>Направления лечения</h2>
          </div>
          <Link className="text-link" href="/services">Смотреть все услуги <span>→</span></Link>
        </div>
        <div className="services-grid">
          {homepageServices.map((service) => (
            <article className={`service-card service-card-${service.slug}`} key={service.slug}>
              <div className="service-card-copy">
                <h3>{service.title}</h3>
                <p>{service.lead}</p>
                <Link className="card-link" href={service.href}>Подробнее <b>→</b></Link>
              </div>
              <img
                className={`service-image service-image-${service.slug}`}
                src={service.image}
                alt=""
                aria-hidden="true"
              />
            </article>
          ))}
        </div>
      </section>

      <section className="about-preview" id="about">
        <div className="about-copy">
          <span className="eyebrow">О клинике</span>
          <h2>Лечение, в котором всё понятно</h2>
          <p>
            Dental Liberty находится в центре Ростова-на-Дону. В основе подхода —
            внимание к пациенту, совместное планирование сложных случаев и фокус
            на долгосрочный результат.
          </p>
          <ul className="check-list">
            <li>План лечения с учётом клинической ситуации и целей</li>
            <li>Терапия, ортопедия и хирургия в одной клинике</li>
            <li>В отзывах отмечают чистоту, комфорт и внимательность</li>
          </ul>
        </div>
          <div className="clinic-collage" aria-label="Фотографии клиники Dental Liberty">
            <div className="clinic-frame frame-main">
              <img
                src="/about/qwerty.webp"
                alt="Современный стоматологический кабинет Dental Liberty"
              />
            </div>
            <div className="clinic-frame frame-small frame-one">
              <img
                src="/about/qwertyu.webp"
                alt="Команда Dental Liberty во время лечения пациента"
              />
            </div>
            <div className="clinic-frame frame-small frame-two">
              <img
                src="/about/XXXL (1).webp"
                alt="Стоматологический приём в Dental Liberty"
              />
            </div>
          </div>
      </section>

      <section className="section doctors-preview">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Специалисты</span>
            <h2>Команда Dental Liberty</h2>
          </div>
          <Link className="text-link" href="/doctors">Все специалисты <span>→</span></Link>
        </div>
        <div className="doctors-grid">
          {doctors.map((doctor) => (
            <article
              className="doctor-card doctor-card-placeholder"
              key={doctor.id}
              aria-label="Карточка для будущего специалиста"
            >
              <div className="doctor-portrait">
                <span aria-hidden="true">{doctor.initials}</span>
                <small>Фото будет добавлено</small>
              </div>
              <div className="doctor-info">
                <h3>{doctor.name}</h3>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="reviews-section" id="reviews">
        <div className="reviews-heading">
          <div>
            <span className="eyebrow">Отзывы</span>
            <h2>Что говорят наши пациенты</h2>
          </div>
          <a className="text-link reviews-link" href={clinic.map} target="_blank" rel="noreferrer">
            Читать все отзывы <span>→</span>
          </a>
        </div>
        <div className="reviews-grid">
          {reviews.map((review) => (
            <article className="review-card" key={review.author}>
              <span className="quote">“</span>
              <p>{review.text}</p>
              <footer>
                <strong>{review.author}</strong>
                <span>★★★★★</span>
              </footer>
            </article>
          ))}
        </div>
      </section>

      <AppointmentSection />

      <section className="contact-teaser" id="contacts" aria-labelledby="contacts-title">
        <div className="contact-section-head">
          <div>
            <span className="eyebrow">Контакты</span>
            <h2 id="contacts-title">Мы рядом и всегда на связи</h2>
          </div>
          <p>
            Позвоните или напишите — администратор ответит на вопросы и поможет
            подобрать удобное время для визита.
          </p>
        </div>
        <div className="contact-section-body">
          <div className="contact-panel">
            <div className="contact-address">
              <span>Адрес клиники</span>
              <h3>{clinic.address}</h3>
              <p>Dental Liberty находится в центре Ростова-на-Дону.</p>
            </div>
            <div className="contact-link-list">
              <a className="contact-link-row" href={clinic.phoneHref}>
                <span>Телефон</span>
                <strong>{clinic.phone}</strong>
                <em>Позвонить →</em>
              </a>
              <a className="contact-link-row" href={clinic.whatsapp} target="_blank" rel="noreferrer">
                <span>Мессенджер</span>
                <strong>WhatsApp</strong>
                <em>Написать →</em>
              </a>
              <a className="contact-link-row" href={`mailto:${clinic.email}`}>
                <span>Почта</span>
                <strong>{clinic.email}</strong>
                <em>Отправить →</em>
              </a>
            </div>
            <div className="contact-hours">
              <span>Режим работы</span>
              <strong>{clinic.hours[0]}</strong>
              <small>{clinic.hours[1]}</small>
            </div>
          </div>
          <div className="contact-map-shell">
            <div className="mini-map">
              <iframe
                title="Dental Liberty на Яндекс Картах"
                src="https://yandex.ru/map-widget/v1/?text=Dental%20Liberty%2C%20%D0%BF%D1%80%D0%BE%D1%81%D0%BF%D0%B5%D0%BA%D1%82%20%D0%A1%D0%B8%D0%B2%D0%B5%D1%80%D1%81%D0%B0%2C%2032%2C%20%D0%A0%D0%BE%D1%81%D1%82%D0%BE%D0%B2-%D0%BD%D0%B0-%D0%94%D0%BE%D0%BD%D1%83&z=15"
                loading="lazy"
              />
            </div>
            <div className="contact-map-bar">
              <div>
                <span>Dental Liberty</span>
                <p>{clinic.shortAddress}</p>
              </div>
              <a className="button button-small" href={clinic.map} target="_blank" rel="noreferrer">
                Построить маршрут
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
