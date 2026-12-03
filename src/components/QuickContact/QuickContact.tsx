'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { contact, quickContact } from '@/content/pl';
import { ContactIcon } from '@/components/ContactIcon';
import css from './QuickContact.module.css';

const MENU_ID = 'quick-contact-menu';
const HIDE_ROOT_MARGIN = '0px 0px -35% 0px';
// id секції hero (Hero.tsx) — там своя кнопка «Wyceń projekt», яку бульбашка перекривала на 320–375.
const HERO_ID = 'top';

const CHANNEL_CLASS: Record<string, string> = {
  whatsapp: css.whatsapp,
  telegram: css.telegram,
  phone: css.phone,
  email: css.email,
};

// Плаваюча кнопка-бульбашка з меню каналів.
// Ховається, коли на екрані секція «Kontakt» або футер: там ті самі канали,
// і кнопка не перекриває форму чи копірайт унизу сторінки.
// Над hero лише «прибрана» (isTucked): невидима для миші, але з'являється, коли на неї
// приходить фокус з клавіатури — у DOM вона стоїть одразу після шапки (page.tsx).
export const QuickContact = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isTucked, setIsTucked] = useState(false);
  const wrapperRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const hero = document.getElementById(HERO_ID);
    const hideTargets = [
      document.getElementById(contact.id),
      document.querySelector('footer'),
    ].filter((target): target is HTMLElement => target !== null);
    const targets = hero ? [hero, ...hideTargets] : hideTargets;
    if (targets.length === 0) return;

    const visibleTargets = new Set<Element>();
    // Нижній відступ: кнопка зникає, коли блок займе помітну частину екрана, а не з першого пікселя.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleTargets.add(entry.target);
          } else {
            visibleTargets.delete(entry.target);
          }
        }
        const shouldHide = hideTargets.some((target) =>
          visibleTargets.has(target),
        );
        setIsHidden(shouldHide);
        setIsTucked(hero !== null && visibleTargets.has(hero));
        if (shouldHide) setIsOpen(false);
      },
      { rootMargin: HIDE_ROOT_MARGIN },
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setIsOpen(false);
      toggleRef.current?.focus();
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (!(event.target instanceof Node)) return;
      if (!wrapperRef.current?.contains(event.target)) setIsOpen(false);
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [isOpen]);

  // Вибір каналу закриває меню (делегування замість onClick на кожному посиланні).
  const handleMenuClick = (event: MouseEvent<HTMLUListElement>) => {
    if (event.target instanceof Element && event.target.closest('a')) {
      setIsOpen(false);
    }
  };

  return (
    <nav
      ref={wrapperRef}
      aria-label={quickContact.ariaLabel}
      className={`${css.wrapper} ${isHidden ? css.isHidden : ''} ${isTucked ? css.isTucked : ''}`}
    >
      <ul
        id={MENU_ID}
        className={`${css.menu} ${isOpen ? css.isOpen : ''}`}
        onClick={handleMenuClick}
      >
        {quickContact.items.map((item) => (
          <li key={item.channelId}>
            <a
              href={item.href}
              className={css.item}
              {...(item.isExternal && {
                target: '_blank',
                rel: 'noopener noreferrer',
              })}
            >
              <span className={css.label}>{item.label}</span>
              <span
                className={`${css.icon} ${CHANNEL_CLASS[item.channelId] ?? ''}`}
              >
                <ContactIcon channelId={item.channelId} />
              </span>
            </a>
          </li>
        ))}
      </ul>

      <button
        ref={toggleRef}
        type="button"
        className={css.toggle}
        aria-label={quickContact.toggleLabel}
        aria-expanded={isOpen}
        aria-controls={MENU_ID}
        onClick={() => setIsOpen((wasOpen) => !wasOpen)}
      >
        <svg
          className={css.toggleIcon}
          width="26"
          height="26"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          {isOpen ? (
            <path d="M6 6l12 12M18 6L6 18" />
          ) : (
            <path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8l-5 4v-4H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" />
          )}
        </svg>
      </button>
    </nav>
  );
};
