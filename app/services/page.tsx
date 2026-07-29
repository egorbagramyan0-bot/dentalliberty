import type { Metadata } from "next";
import Link from "next/link";
import { AppointmentSection, PageHero, PageShell } from "../components";
import { services } from "../data";

export const metadata: Metadata = { title: "Услуги" };

export default function ServicesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Услуги"
        title="Стоматология для здоровья и уверенной улыбки"
        text="Основные направления Dental Liberty — от диагностики и терапии до ортопедии, хирургии и эстетических реставраций."
        aside={<span className="hero-stat"><strong>6</strong> основных направлений</span>}
      />
      <section className="section page-section">
        <div className="services-list">
          {services.map((service) => (
            <Link href={`/services/${service.slug}`} className="service-row" key={service.slug}>
              <span>{service.number}</span>
              <div>
                <h2>{service.title}</h2>
                <p>{service.lead}</p>
                <ul>{service.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
              </div>
              <b>→</b>
            </Link>
          ))}
        </div>
      </section>
      <AppointmentSection />
    </PageShell>
  );
}
