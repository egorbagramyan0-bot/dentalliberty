import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppointmentSection, PageHero, PageShell } from "../../components";
import { prices, services } from "../../data";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  return { title: service?.title ?? "Услуга" };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  return (
    <PageShell>
      <PageHero
        eyebrow={`Направление ${service.number}`}
        title={service.title}
        text={service.lead}
        aside={<span className="service-hero-number">{service.number}</span>}
      />
      <section className="detail-grid">
        <div>
          <span className="eyebrow">О направлении</span>
          <h2>Сначала диагностика,<br />затем понятный план</h2>
        </div>
        <div className="detail-copy">
          <p>
            Объём и последовательность лечения врач определяет после осмотра и
            диагностики. На консультации можно обсудить варианты, сроки и
            ориентировочную стоимость именно для вашей ситуации.
          </p>
          <div className="tags">
            {service.tags.map((tag) => <span key={tag}>{tag}</span>)}
          </div>
          <div className="info-note">
            <strong>Важно</strong>
            <p>Информация на странице носит справочный характер и не заменяет консультацию специалиста.</p>
          </div>
        </div>
      </section>
      <section className="related-prices">
        <div className="section-heading">
          <div><span className="eyebrow">Стоимость</span><h2>Примеры цен</h2></div>
          <Link className="text-link" href="/prices">Полный прайс <span>→</span></Link>
        </div>
        <div className="price-list">
          {prices.slice(0, 5).map(([name, price]) => (
            <div key={name}><span>{name}</span><strong>{price}</strong></div>
          ))}
        </div>
      </section>
      <AppointmentSection />
    </PageShell>
  );
}
