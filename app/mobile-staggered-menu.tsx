"use client";

import Link from "next/link";
import { CSSProperties, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { clinic, navItems } from "./data";

export function MobileStaggeredMenu() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const panelId = useId();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 420);

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      triggerButtonRef.current?.focus();
    };
  }, [open]);

  const panel = (
    <div className={open ? "mobile-staggered-menu is-open" : "mobile-staggered-menu"} aria-hidden={!open}>
      <button
        className="mobile-menu-backdrop"
        type="button"
        aria-label="Закрыть меню"
        tabIndex={open ? 0 : -1}
        onClick={() => setOpen(false)}
      />
      <div className="mobile-menu-layer mobile-menu-layer-one" aria-hidden="true" />
      <div className="mobile-menu-layer mobile-menu-layer-two" aria-hidden="true" />
      <aside
        id={panelId}
        className="mobile-menu-panel"
        aria-label="Мобильная навигация"
        aria-modal="true"
        role="dialog"
        inert={!open}
      >
        <div className="mobile-menu-panel-header">
          <Link
            className="mobile-menu-panel-logo"
            href="/"
            aria-label="Dental Liberty — главная"
            onClick={() => setOpen(false)}
          >
            <img src="/logo.png" alt="" draggable={false} />
          </Link>
          <button
            ref={closeButtonRef}
            className="mobile-menu-close"
            type="button"
            aria-label="Закрыть меню"
            onClick={() => setOpen(false)}
          >
            <span>Закрыть</span>
            <i aria-hidden="true" />
          </button>
        </div>

        <nav className="mobile-menu-navigation" aria-label="Основная навигация">
          <ol>
            {navItems.map((item, index) => (
              <li key={item.href} style={{ "--menu-index": index } as CSSProperties}>
                <Link href={item.href} onClick={() => setOpen(false)}>
                  <span className="mobile-menu-item-number">{String(index + 1).padStart(2, "0")}</span>
                  <span className="mobile-menu-item-label">{item.label}</span>
                  <span className="mobile-menu-item-arrow" aria-hidden="true">↗</span>
                </Link>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mobile-menu-footer">
          <div>
            <span>Связаться</span>
            <a href={clinic.phoneHref}>{clinic.phone}</a>
          </div>
          <div className="mobile-menu-quick-links">
            <a href={clinic.whatsapp} target="_blank" rel="noreferrer">WhatsApp ↗</a>
            <a href={clinic.map} target="_blank" rel="noreferrer">На карте ↗</a>
          </div>
          <Link className="button mobile-menu-appointment" href="/#appointment" onClick={() => setOpen(false)}>
            Записаться на приём
          </Link>
        </div>
      </aside>
    </div>
  );

  return (
    <>
      <button
        ref={triggerButtonRef}
        className={open ? "mobile-menu-trigger is-open" : "mobile-menu-trigger"}
        type="button"
        aria-label={open ? "Закрыть меню" : "Открыть меню"}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((current) => !current)}
      >
        <span className="mobile-menu-trigger-label">Меню</span>
        <span className="mobile-menu-trigger-icon" aria-hidden="true">
          <i />
          <i />
        </span>
      </button>
      {mounted ? createPortal(panel, document.body) : null}
    </>
  );
}
