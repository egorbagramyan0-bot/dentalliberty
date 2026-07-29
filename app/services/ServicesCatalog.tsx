"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { priceServices } from "./price-data";

const categoryOrder = [
  "Хирургия",
  "Терапия",
  "Ортопедия",
  "Консультация",
];

const yandexPricesUrl =
  "https://yandex.ru/maps/org/stomatologiya/2225217331/prices/?ll=39.687313%2C47.226012&posts%5Buri%5D=tycoon_events%2F1.x%2Fpost%2F69454316&z=16.4";

function normalize(value: string) {
  return value.toLocaleLowerCase("ru-RU").replaceAll("ё", "е").trim();
}

function serviceWord(count: number) {
  const mod100 = count % 100;
  const mod10 = count % 10;
  if (mod100 >= 11 && mod100 <= 14) return "услуг";
  if (mod10 === 1) return "услуга";
  if (mod10 >= 2 && mod10 <= 4) return "услуги";
  return "услуг";
}

export function ServicesCatalog() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Все услуги");

  const categories = useMemo(
    () => [
      "Все услуги",
      ...categoryOrder.filter((item) => priceServices.some((service) => service.category === item)),
    ],
    [],
  );

  const filteredServices = useMemo(() => {
    const normalizedQuery = normalize(query);

    return priceServices.filter((service) => {
      const matchesCategory = category === "Все услуги" || service.category === category;
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      const searchableText = normalize([
        service.name,
        service.category,
      ].join(" "));

      return searchableText.includes(normalizedQuery);
    });
  }, [category, query]);

  function clearSearch() {
    setQuery("");
  }

  return (
    <section className="services-catalog-section" aria-label="Каталог услуг">
      <div className="catalog-toolbar">
        <div className="catalog-search">
          <span className="catalog-search-icon" aria-hidden="true">⌕</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Найдите нужную услугу"
            aria-label="Поиск по услугам"
          />
          {query && (
            <button type="button" onClick={clearSearch} aria-label="Очистить поиск">
              Очистить
            </button>
          )}
        </div>

        <div className="catalog-categories" aria-label="Категории услуг">
          {categories.map((item) => (
            <button
              className={category === item ? "is-active" : ""}
              type="button"
              key={item}
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="catalog-meta">
          <p className="catalog-count" aria-live="polite">
            Найдено: <strong>{filteredServices.length}</strong> {serviceWord(filteredServices.length)}
          </p>
          <a href={yandexPricesUrl} target="_blank" rel="noreferrer">
            Прайс-лист в Яндекс Картах <span>↗</span>
          </a>
        </div>
      </div>

      {filteredServices.length > 0 ? (
        <div className="catalog-grid">
          {filteredServices.map((service) => (
            <article className="catalog-service-card catalog-price-card" key={service.id}>
              <div className="catalog-service-copy">
                <span className="catalog-service-category">{service.category}</span>
                <h2>{service.name}</h2>
                <div className="catalog-price-value">{service.price}</div>
                <div className="catalog-card-actions">
                  <Link className="catalog-details-link" href={service.href}>
                    О направлении <span>→</span>
                  </Link>
                  <Link className="catalog-appointment-link" href="/#appointment">
                    Записаться
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="catalog-empty">
          <span>Ничего не найдено</span>
          <h2>Поможем подобрать нужное направление</h2>
          <p>Оставьте заявку — администратор уточнит ваш запрос и подскажет, к какому специалисту записаться.</p>
          <Link className="button" href="/#appointment">Записаться на консультацию</Link>
        </div>
      )}
    </section>
  );
}
