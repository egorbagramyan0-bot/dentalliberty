"use client";

import Link from "next/link";
import { FormEvent, ReactNode, useState } from "react";
import { clinic, navItems, services } from "./data";
import { MobileStaggeredMenu } from "./mobile-staggered-menu";

function NavbarLogo() {
  return (
    <Link className="brand navbar-brand" href="/" aria-label="Dental Liberty — главная">
      <picture className="navbar-logo-picture">
        <source media="(max-width: 900px)" srcSet="/logomini.png" />
        <img className="navbar-logo-image" src="/logo.png" alt="" />
      </picture>
    </Link>
  );
}

export function Logo() {
  return (
    <Link className="brand footer-logo" href="/" aria-label="Dental Liberty — главная">
      <img className="footer-logo-image" src="/logo.png" alt="" />
    </Link>
  );
}

export function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <NavbarLogo />
        <nav className="main-nav" aria-label="Основная навигация">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <a className="header-phone" href={clinic.phoneHref}>
            <strong>{clinic.phone}</strong>
          </a>
          <Link className="button button-small" href="/#appointment">
            Записаться
          </Link>
          <MobileStaggeredMenu />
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
          <p>Стоматология с внимательным подходом к планированию лечения.</p>
          <a className="text-link" href={clinic.whatsapp} target="_blank" rel="noreferrer">
            Написать в WhatsApp <span>↗</span>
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
        <span>© 2026 Dental Liberty</span>
        <div>
          <Link href="/privacy">Политика конфиденциальности</Link>
          <Link href="/consent">Согласие на обработку данных</Link>
        </div>
      </div>
    </footer>
  );
}

export function AppointmentForm() {
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const message = [
      "Здравствуйте! Хочу записаться в Dental Liberty.",
      `Имя: ${form.get("name")}`,
      `Телефон: ${form.get("phone")}`,
      `Описание проблемы: ${form.get("problem")}`,
    ].filter(Boolean).join("\n");
    setSent(true);
    window.open(`${clinic.whatsapp}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <form className="appointment-form" onSubmit={submit} aria-label="Форма записи на консультацию">
      <label>
        <span>Ваше имя <b aria-hidden="true">*</b></span>
        <input name="name" autoComplete="name" placeholder="Как к вам обращаться" required />
      </label>
      <label>
        <span>Телефон <b aria-hidden="true">*</b></span>
        <input
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          minLength={10}
          placeholder="+7 (___) ___-__-__"
          required
        />
      </label>
      <label className="form-problem">
        <span>Описание проблемы <b aria-hidden="true">*</b></span>
        <textarea
          name="problem"
          rows={4}
          placeholder="Коротко опишите, что вас беспокоит"
          required
        />
      </label>
      <div className="appointment-form-footer">
        <div className="appointment-form-legal">
          <label className="consent-check">
            <input name="consent" type="checkbox" required />
            <span>Я соглашаюсь на <Link href="/consent">обработку персональных данных</Link></span>
          </label>
          <span className="form-status" aria-live="polite">
            {sent ? "WhatsApp открыт с готовым сообщением." : ""}
          </span>
        </div>
        <button className="button button-light" type="submit">
          {sent ? "Перейти в WhatsApp" : "Отправить заявку"}
        </button>
      </div>
    </form>
  );
}

export function AppointmentSection() {
  return (
    <section className="appointment-section" id="appointment">
      <div className="appointment-copy">
        <span className="eyebrow eyebrow-light">Запись на консультацию</span>
        <h2>Обсудим ваш случай спокойно и по делу</h2>
        <p>Оставьте контакты — откроется WhatsApp с готовым сообщением для администратора.</p>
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
