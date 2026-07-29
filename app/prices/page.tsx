import type { Metadata } from "next";
import { AppointmentSection, PageHero, PageShell } from "../components";
import { prices } from "../data";

export const metadata: Metadata = { title: "Цены" };

export default function PricesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Стоимость услуг"
        title="Понятные ориентиры до начала лечения"
        text="Цены перенесены из открытого прайс-листа. Итоговая стоимость зависит от клинической ситуации и уточняется после консультации."
        aside={<span className="hero-stat"><strong>₽</strong> цены не являются офертой</span>}
      />
      <section className="prices-page">
        <div className="price-notice">
          <span>Актуализация: июль 2026</span>
          <p>Перед визитом уточните стоимость у администратора по телефону {"+7 (993) 083-06-80"}.</p>
        </div>
        <div className="price-list large">
          {prices.map(([name, price]) => (
            <div key={name}><span>{name}</span><strong>{price}</strong></div>
          ))}
        </div>
      </section>
      <AppointmentSection />
    </PageShell>
  );
}
