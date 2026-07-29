"use client";

import Link from "next/link";
import { FormEvent, ReactNode, useState } from "react";
import { clinic, navItems, services } from "./data";

export function Logo() {
  return (
    <Link className="brand" href="/" aria-label="Dental Liberty — главная">
      <span className="brand-mark" aria-hidden="true">
        <span>D</span>
        <span>L</span>
      </span>
      <span className="brand-copy">
        <strong>DENTAL LIBERTY</strong>
        <small>стоматологическая клиника</small>
      </span>
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="header-inner">
        <Logo />
        <nav className={open ? "main-nav is-open" : "main-nav"} aria-label="Основная навигация">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
          <a className="mobile-phone" href={clinic.phoneHref}>{clinic.phone}</a>
        </nav>
        <div className="header-actions">
          <a className="header-phone" href={clinic.phoneHref}>
            <strong>{clinic.phone}</strong>
            <small>Пн—Сб, 09:00–20:00</small>
          </a>
          <Link className="button button-small" href="/#appointment">
            Записаться
          </Link>
          <button
            className={open ? "menu-toggle is-open" : "menu-toggle"}
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <Logo />
          <p>Стоматология с внимательным подходом к планированию лечения.</p>
          <a className="text-link" href={clinic.whatsapp} target="_blank" rel="noreferrer">
            Написать в WhatsApp <span>↗</span>
          </a>
        </div>
        <div>
          <p className="footer-title">Навигация</p>
          <div className="footer-links">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>{item.label}</Link>
            ))}
          </div>
        </div>
        <div>
          <p className="footer-title">Направления</p>
          <div className="footer-links">
            {services.slice(0, 5).map((service) => (
              <Link key={service.slug} href={`/services/${service.slug}`}>{service.title}</Link>
            ))}
          </div>
        </div>
        <div className="footer-contacts">
          <p className="footer-title">Контакты</p>
          <a href={clinic.phoneHref}>{clinic.phone}</a>
          <p>{clinic.address}</p>
          <p>{clinic.hours[0]}<br />{clinic.hours[1]}</p>
          <a href={`mailto:${clinic.email}`}>{clinic.email}</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Dental Liberty</span>
        <div>
          <Link href="/privacy">Политика конфиденциальности</Link>
          <Link href="/consent">Согласие на обработку данных</Link>
        </div>
      </div>
    </footer>
  );
}

export function AppointmentForm({ compact = false }: { compact?: boolean }) {
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const message = [
      "Здравствуйте! Хочу записаться в Dental Liberty.",
      `Имя: ${form.get("name")}`,
      `Телефон: ${form.get("phone")}`,
      `Услуга: ${form.get("service")}`,
      form.get("comment") ? `Комментарий: ${form.get("comment")}` : "",
    ].filter(Boolean).join("\n");
    setSent(true);
    window.open(`${clinic.whatsapp}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <form className={compact ? "appointment-form compact" : "appointment-form"} onSubmit={submit}>
      <label>
        <span>Ваше имя</span>
        <input name="name" autoComplete="name" placeholder="Как к вам обращаться" required />
      </label>
      <label>
        <span>Телефон</span>
        <input name="phone" type="tel" autoComplete="tel" placeholder="+7 (___) ___-__-__" required />
      </label>
      <label>
        <span>Направление</span>
        <select name="service" defaultValue="Консультация">
          <option>Консультация</option>
          {services.map((service) => <option key={service.slug}>{service.title}</option>)}
        </select>
      </label>
      {!compact && (
        <label className="form-comment">
          <span>Комментарий</span>
          <textarea name="comment" rows={3} placeholder="Коротко опишите ваш вопрос — при необходимости" />
        </label>
      )}
      <label className="consent-check">
        <input name="consent" type="checkbox" required />
        <span>Согласен(на) на <Link href="/consent">обработку персональных данных</Link></span>
      </label>
      <button className="button button-light" type="submit">
        {sent ? "Перейти в WhatsApp" : "Отправить заявку"}
      </button>
    </form>
  );
}

export function AppointmentSection() {
  return (
    <section className="appointment-section" id="appointment">
      <div className="appointment-copy">
        <span className="eyebrow eyebrow-light">Запись на консультацию</span>
        <h2>Обсудим ваш случай спокойно и по делу</h2>
        <p>Оставьте контакты — откроется WhatsApp с готовым сообщением для администратора.</p>
        <a href={clinic.phoneHref}>{clinic.phone}</a>
      </div>
      <AppointmentForm />
      <div className="tooth-sculpture small" aria-hidden="true">
        <span />
      </div>
    </section>
  );
}

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}

export function PageHero({
  eyebrow,
  title,
  text,
  aside,
}: {
  eyebrow: string;
  title: string;
  text: string;
  aside?: ReactNode;
}) {
  return (
    <section className="page-hero">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
      {aside && <div className="page-hero-aside">{aside}</div>}
    </section>
  );
}
