'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { nav } from '@/content/pl';
import { Button } from '@/components/Button';
import css from './SiteNav.module.css';

const PANEL_ID = 'site-menu';

// Кнопка-бургер і панель меню. З 768 панель стає частиною сітки шапки, кнопка ховається.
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

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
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
        <Button href={nav.cta.href} size="sm" className={css.cta}>
          {nav.cta.label}
        </Button>
      </div>
    </>
  );
};
