import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../components";
import { ServicesCatalog } from "./ServicesCatalog";

export const metadata: Metadata = {
  title: "Услуги",
  description: "Услуги и цены Dental Liberty: поиск по опубликованному прайс-листу и удобные фильтры.",
};

export default function ServicesPage() {
  return (
    <PageShell>
      <section className="services-catalog-hero">
        <div className="catalog-hero-line" aria-hidden="true"><span /><span /></div>
        <span className="eyebrow">Услуги</span>
        <h1>Все направления лечения</h1>
        <p>
          Найдите нужную услугу с помощью поиска и категорий. Названия и цены
          перенесены из опубликованного прайс-листа Dental Liberty в Яндекс Картах.
        </p>
      </section>

      <ServicesCatalog />

      <section className="catalog-consultation">
        <div>
          <span className="eyebrow eyebrow-light">Консультация</span>
          <h2>Не знаете, какая услуга вам нужна?</h2>
          <p>Администратор уточнит ваш запрос и поможет выбрать направление и специалиста.</p>
        </div>
        <Link className="button button-light" href="/#appointment">
          Записаться на консультацию
        </Link>
      </section>
    </PageShell>
  );
}
