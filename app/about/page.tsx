import type { Metadata } from "next";
import { AppointmentSection, PageHero, PageShell } from "../components";
import { benefits } from "../data";

export const metadata: Metadata = { title: "О клинике" };

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="О Dental Liberty"
        title="Спокойное пространство для продуманного лечения"
        text="Dental Liberty — стоматология в Ростове-на-Дону, где терапия, ортопедия и хирургия объединены вокруг понятного плана лечения."
        aside={<span className="hero-stat"><strong>DL</strong> внимание к деталям</span>}
      />
      <section className="about-story">
        <div className="story-object">
          <div className="tooth-sculpture medium"><span /></div>
        </div>
        <div className="story-copy">
          <span className="eyebrow">Подход</span>
          <h2>С вниманием к вашей ситуации</h2>
          <p>
            В материалах клиники акцент сделан на внимательном диалоге,
            совместной работе специалистов и индивидуальном плане без
            шаблонных решений.
          </p>
          <p>
            В перечне услуг представлены терапевтическое лечение, хирургия,
            имплантация, протезирование, эстетические реставрации, профессиональная
            гигиена и лечение корневых каналов.
          </p>
        </div>
      </section>
      <section className="section page-section">
        <div className="section-heading">
          <div><span className="eyebrow">Что важно</span><h2>Четыре принципа</h2></div>
        </div>
        <div className="benefit-cards">
          {benefits.map((item, index) => (
            <article key={item.title}><span>0{index + 1}</span><h3>{item.title}</h3><p>{item.text}</p></article>
          ))}
        </div>
      </section>
      <section className="photo-placeholder-section">
        <div>
          <span className="eyebrow">Фотографии клиники</span>
          <h2>Раздел подготовлен для оригинальных материалов</h2>
          <p>
            Мы не используем изображения других клиник и искусственно созданные
            клинические результаты. Фотографии Dental Liberty можно добавить без
            изменения макета после получения оригиналов.
          </p>
        </div>
        <div className="placeholder-grid">
          <div><span>01</span><p>Главный кадр интерьера</p></div>
          <div><span>02</span><p>Зона ожидания</p></div>
          <div><span>03</span><p>Кабинет</p></div>
        </div>
      </section>
      <AppointmentSection />
    </PageShell>
  );
}
