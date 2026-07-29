import Link from "next/link";
import { AppointmentSection, PageShell } from "./components";
import { benefits, clinic, doctors, reviews, services } from "./data";

export default function Home() {
  return (
    <PageShell>
      <section className="hero">
        <div className="hero-line" aria-hidden="true"><span /></div>
        <div className="hero-copy">
          <span className="eyebrow">Стоматология в Ростове-на-Дону</span>
          <h1>С заботой о вашей <em>улыбке</em> и комфорте</h1>
          <p>
            Внимательный подход, понятный план лечения и современные направления
            стоматологии в спокойной атмосфере.
          </p>
          <div className="hero-actions">
            <Link className="button" href="#appointment">Записаться на приём</Link>
            <Link className="round-link" href="/about"><span>→</span> Познакомиться с клиникой</Link>
          </div>
          <div className="hero-meta">
            <div><strong>{clinic.rating}</strong><span>рейтинг</span></div>
            <div><strong>{clinic.ratingCount}</strong><span>по данным карточки</span></div>
            <div><strong>Пн—Сб</strong><span>09:00–20:00</span></div>
          </div>
        </div>
        <div className="hero-visual" aria-label="Декоративная композиция Dental Liberty">
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
          <div className="visual-note">Dental<br />Liberty</div>
          <div className="tooth-sculpture">
            <span />
          </div>
          <div className="visual-caption">
            <span>DL</span>
            <p>Пространство<br />внимательной стоматологии</p>
          </div>
        </div>
      </section>

      <section className="benefits-strip">
        {benefits.map((benefit, index) => (
          <article key={benefit.title}>
            <span className="benefit-index">0{index + 1}</span>
            <div>
              <h3>{benefit.title}</h3>
              <p>{benefit.text}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="section" id="services">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Направления лечения</span>
            <h2>Забота начинается<br />с точного плана</h2>
          </div>
          <Link className="text-link" href="/services">Все услуги <span>→</span></Link>
        </div>
        <div className="services-grid">
          {services.map((service) => (
            <Link className="service-card" href={`/services/${service.slug}`} key={service.slug}>
              <span className="service-number">{service.number}</span>
              <div className={`service-object object-${service.slug}`} aria-hidden="true"><i /></div>
              <h3>{service.title}</h3>
              <p>{service.lead}</p>
              <span className="card-link">Подробнее <b>→</b></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="about-preview">
        <div className="about-copy">
          <span className="eyebrow">О клинике</span>
          <h2>Лечение, в котором всё понятно</h2>
          <p>
            Dental Liberty находится в центре Ростова-на-Дону. В основе подхода —
            внимание к пациенту, совместное планирование сложных случаев и фокус
            на долгосрочный результат.
          </p>
          <ul className="check-list">
            <li>План лечения с учётом клинической ситуации и целей</li>
            <li>Терапия, ортопедия и хирургия в одной клинике</li>
            <li>В отзывах отмечают чистоту, комфорт и внимательность</li>
          </ul>
          <Link className="button" href="/about">Подробнее о клинике</Link>
        </div>
        <div className="clinic-collage" aria-label="Место для оригинальных фотографий клиники">
          <div className="clinic-frame frame-main">
            <span className="collage-monogram">DL</span>
            <p>Оригинальные фотографии интерьера будут добавлены после получения исходников клиники</p>
          </div>
          <div className="clinic-frame frame-small frame-one"><span>Приём</span></div>
          <div className="clinic-frame frame-small frame-two"><span>Комфорт</span></div>
        </div>
      </section>

      <section className="section doctors-preview">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Специалисты</span>
            <h2>Команда Dental Liberty</h2>
          </div>
          <Link className="text-link" href="/doctors">Все специалисты <span>→</span></Link>
        </div>
        <div className="doctors-grid">
          {doctors.map((doctor) => (
            <article className="doctor-card" key={doctor.name}>
              <div className="doctor-portrait">
                <span>{doctor.initials}</span>
                <small>Фото будет добавлено</small>
              </div>
              <div className="doctor-info">
                <p>{doctor.role}</p>
                <h3>{doctor.name}</h3>
                <span>{doctor.experience}</span>
                <Link href="/doctors">О специалисте →</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="reviews-section">
        <div className="reviews-intro">
          <span className="eyebrow">Отзывы</span>
          <h2>Пациенты отмечают внимание и комфорт</h2>
          <div className="rating-block">
            <strong>{clinic.rating}</strong>
            <div><span>★★★★★</span><p>{clinic.ratingCount}</p></div>
          </div>
          <a className="text-link" href={clinic.map} target="_blank" rel="noreferrer">
            Все отзывы на Яндекс Картах <span>↗</span>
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

      <section className="contact-teaser">
        <div>
          <span className="eyebrow">Контакты</span>
          <h2>Ростов-на-Дону,<br />проспект Сиверса, 32</h2>
          <p>{clinic.hours[0]}<br />{clinic.hours[1]}</p>
          <div className="hero-actions">
            <a className="button" href={clinic.map} target="_blank" rel="noreferrer">Построить маршрут</a>
            <a className="round-link" href={clinic.phoneHref}><span>↗</span> {clinic.phone}</a>
          </div>
        </div>
        <div className="mini-map">
          <iframe
            title="Dental Liberty на Яндекс Картах"
            src="https://yandex.ru/map-widget/v1/?text=Dental%20Liberty%2C%20%D0%BF%D1%80%D0%BE%D1%81%D0%BF%D0%B5%D0%BA%D1%82%20%D0%A1%D0%B8%D0%B2%D0%B5%D1%80%D1%81%D0%B0%2C%2032%2C%20%D0%A0%D0%BE%D1%81%D1%82%D0%BE%D0%B2-%D0%BD%D0%B0-%D0%94%D0%BE%D0%BD%D1%83&z=15"
            loading="lazy"
          />
        </div>
      </section>
    </PageShell>
  );
}
