'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { nav } from '@/content/pl';
import css from './SiteNav.module.css';

const PANEL_ID = 'site-menu';
// Має збігатися з брейкпоінтом у SiteNav.module.css, де бургер ховається.
const DESKTOP_NAV_QUERY = '(min-width: 768px)';

// Кнопка-бургер і панель меню. З 768 панель стає частиною сітки шапки, кнопка ховається.
// CTA в шапці свідомо немає: «Wyceń projekt» є в hero і в кожній картці послуг.
export const SiteNav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setIsOpen(false);
      toggleRef.current?.focus();
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (!(event.target instanceof Node)) return;
      const isInside =
        panelRef.current?.contains(event.target) ||
        toggleRef.current?.contains(event.target);
      if (!isInside) setIsOpen(false);
    };

    // З 768 бургер зникає; без цього після звуження вікна меню знову було б розкрите.
    const desktopNav = window.matchMedia(DESKTOP_NAV_QUERY);
    const handleBreakpointChange = (event: MediaQueryListEvent) => {
      if (event.matches) setIsOpen(false);
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    desktopNav.addEventListener('change', handleBreakpointChange);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
      desktopNav.removeEventListener('change', handleBreakpointChange);
    };
  }, [isOpen]);

  // Перехід за будь-яким посиланням меню закриває панель (делегування замість onClick на кожному).
  const handlePanelClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target instanceof Element && event.target.closest('a')) {
      setIsOpen(false);
    }
  };

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        className={css.toggle}
        aria-label={nav.menuLabel}
        aria-expanded={isOpen}
        aria-controls={PANEL_ID}
        onClick={() => setIsOpen((wasOpen) => !wasOpen)}
      >
        <span className={css.bars} aria-hidden="true" />
      </button>

      <div
        ref={panelRef}
        id={PANEL_ID}
        className={`${css.panel} ${isOpen ? css.isOpen : ''}`}
        onClick={handlePanelClick}
      >
        <nav aria-label={nav.ariaLabel} className={css.nav}>
          <ul className={css.list}>
            {nav.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={css.link}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
};
