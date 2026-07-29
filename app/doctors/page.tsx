import type { Metadata } from "next";
import { AppointmentSection, PageHero, PageShell } from "../components";
import { doctors } from "../data";

export const metadata: Metadata = { title: "Врачи" };

export default function DoctorsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Специалисты"
        title="Команда, которая работает вместе"
        text="Публикуем только специалистов, данные о которых подтверждены открытыми материалами Dental Liberty."
        aside={<span className="hero-stat"><strong>2</strong> подтверждённых профиля</span>}
      />
      <section className="section page-section">
        <div className="doctors-directory">
          {doctors.map((doctor, index) => (
            <article className="doctor-profile" key={doctor.name}>
              <div className="doctor-profile-visual"><span>{doctor.initials}</span><small>Фото ожидается</small></div>
              <div>
                <span className="eyebrow">Специалист 0{index + 1}</span>
                <h2>{doctor.name}</h2>
                <p className="doctor-role">{doctor.role}</p>
                <p>{doctor.experience}</p>
                <p className="data-note">{doctor.note} Фотография не публикуется без оригинального материала.</p>
                <a className="button" href="#appointment">Записаться на консультацию</a>
              </div>
            </article>
          ))}
        </div>
      </section>
      <AppointmentSection />
    </PageShell>
  );
}
