import type { Metadata } from "next";
import { AppointmentSection, PageHero, PageShell } from "../components";
import { clinic } from "../data";

export const metadata: Metadata = { title: "Контакты" };

export default function ContactsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Контакты"
        title="Будем рады видеть вас в Dental Liberty"
        text={clinic.address}
        aside={<a className="button" href={clinic.map} target="_blank" rel="noreferrer">Построить маршрут</a>}
      />
      <section className="contacts-layout">
        <div className="contact-details">
          <article><span>Телефон</span><a href={clinic.phoneHref}>{clinic.phone}</a></article>
          <article><span>Режим работы</span><p>{clinic.hours[0]}<br />{clinic.hours[1]}</p></article>
          <article><span>Адрес</span><p>{clinic.address}</p></article>
          <article><span>Связаться</span><a href={clinic.whatsapp} target="_blank" rel="noreferrer">WhatsApp ↗</a><a href={`mailto:${clinic.email}`}>{clinic.email}</a></article>
        </div>
        <div className="contact-map">
          <iframe
            title="Dental Liberty на Яндекс Картах"
            src="https://yandex.ru/map-widget/v1/?text=Dental%20Liberty%2C%20%D0%BF%D1%80%D0%BE%D1%81%D0%BF%D0%B5%D0%BA%D1%82%20%D0%A1%D0%B8%D0%B2%D0%B5%D1%80%D1%81%D0%B0%2C%2032%2C%20%D0%A0%D0%BE%D1%81%D1%82%D0%BE%D0%B2-%D0%BD%D0%B0-%D0%94%D0%BE%D0%BD%D1%83&z=16"
            loading="lazy"
          />
        </div>
      </section>
      <AppointmentSection />
    </PageShell>
  );
}
