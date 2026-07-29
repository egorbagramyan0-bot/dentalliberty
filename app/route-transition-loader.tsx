"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { LoaderVisual } from "./loader-visual";

const INITIAL_DURATION = 650;
const TRANSITION_DURATION = 420;
const FALLBACK_DURATION = 2400;

export function RouteTransitionLoader() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(true);
  const startedAt = useRef(0);
  const previousPathname = useRef(pathname);
  const fallbackTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const finishTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimers = useCallback(() => {
    if (fallbackTimer.current) clearTimeout(fallbackTimer.current);
    if (finishTimer.current) clearTimeout(finishTimer.current);
    fallbackTimer.current = null;
    finishTimer.current = null;
  }, []);

  const start = useCallback(() => {
    clearTimers();
    startedAt.current = Date.now();
    setVisible(true);
    fallbackTimer.current = setTimeout(() => {
      setVisible(false);
      startedAt.current = 0;
    }, FALLBACK_DURATION);
  }, [clearTimers]);

  const finish = useCallback((minimumDuration: number) => {
    const elapsed = startedAt.current ? Date.now() - startedAt.current : minimumDuration;
    const delay = Math.max(minimumDuration - elapsed, 0);

    if (finishTimer.current) clearTimeout(finishTimer.current);
    finishTimer.current = setTimeout(() => {
      setVisible(false);
      startedAt.current = 0;
      if (fallbackTimer.current) clearTimeout(fallbackTimer.current);
      fallbackTimer.current = null;
    }, delay);
  }, []);

  useEffect(() => {
    startedAt.current = Date.now();
    finish(INITIAL_DURATION);
    return clearTimers;
  }, [clearTimers, finish]);

  useEffect(() => {
    if (previousPathname.current === pathname) return;
    previousPathname.current = pathname;
    finish(TRANSITION_DURATION);
  }, [finish, pathname]);

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target as Element | null;
      const anchor = target?.closest("a[href]") as HTMLAnchorElement | null;
      if (!anchor || anchor.hasAttribute("download")) return;
      if (anchor.target && anchor.target !== "_self") return;

      const destination = new URL(anchor.href, window.location.href);
      if (destination.origin !== window.location.origin) return;

      const sameDocument =
        destination.pathname === window.location.pathname &&
        destination.search === window.location.search;

      if (sameDocument) return;
      start();
    }

    function handlePopState() {
      start();
    }

    function handleBeforeUnload() {
      setVisible(true);
    }

    document.addEventListener("click", handleClick, true);
    window.addEventListener("popstate", handlePopState);
    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      document.removeEventListener("click", handleClick, true);
      window.removeEventListener("popstate", handlePopState);
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [start]);

  return (
    <div
      className={visible ? "site-loader is-visible" : "site-loader"}
      role="status"
      aria-live="polite"
      aria-label="Загрузка страницы"
      aria-hidden={!visible}
    >
      <LoaderVisual />
    </div>
  );
}
