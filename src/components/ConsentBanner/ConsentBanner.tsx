'use client';

import { useEffect, useRef, useState } from 'react';
import { consentBanner } from '@/content/pl';
import { Button } from '@/components/Button';
import { useConsent } from '@/hooks/useConsent';
import { saveConsent, subscribeToConsentSettings } from '@/lib/consent';
import css from './ConsentBanner.module.css';

// CSS-змінна, на яку піднімається бульбашка QuickContact, щоб не ховатися під плашкою.
const OFFSET_VARIABLE = '--consent-banner-offset';
const OFFSET_GAP = 12;

// Плашка згоди на аналітику. Не блокує сайт: без вибору Plerdy просто не вантажиться.
// «Odrzucam» і «Akceptuję» однаково помітні — так вимагають UODO та EDPB.
export const ConsentBanner = () => {
  const consent = useConsent();
  const [isReopened, setIsReopened] = useState(false);
  const bannerRef = useRef<HTMLElement>(null);

  const isVisible =
    consent === 'unset' || (isReopened && consent !== 'unknown');

  useEffect(() => subscribeToConsentSettings(() => setIsReopened(true)), []);

  // Після кнопки у футері фокус переходить на плашку, щоб її було чути й видно з клавіатури.
  useEffect(() => {
    if (isReopened) bannerRef.current?.focus();
  }, [isReopened]);

  useEffect(() => {
    const banner = bannerRef.current;
    const root = document.documentElement;
    if (!isVisible || !banner) return;

    const applyOffset = () => {
      root.style.setProperty(
        OFFSET_VARIABLE,
        `${banner.offsetHeight + OFFSET_GAP}px`,
      );
    };

    // Одразу, не чекаючи ResizeObserver: у фонових вкладках він спрацьовує із запізненням.
    applyOffset();
    const observer = new ResizeObserver(applyOffset);
    observer.observe(banner);

    return () => {
      observer.disconnect();
      root.style.removeProperty(OFFSET_VARIABLE);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  const handleChoice = (choice: 'granted' | 'denied') => {
    saveConsent(choice);
    setIsReopened(false);
  };

  return (
    <section
      ref={bannerRef}
      aria-label={consentBanner.ariaLabel}
      className={css.banner}
      tabIndex={-1}
    >
      <p className={css.text}>
        {consentBanner.text}{' '}
        <a href={consentBanner.policyLink.href} className={css.link}>
          {consentBanner.policyLink.label}
        </a>
      </p>
      <div className={css.actions}>
        <Button
          size="sm"
          className={css.action}
          onClick={() => handleChoice('denied')}
        >
          {consentBanner.rejectLabel}
        </Button>
        <Button
          size="sm"
          className={css.action}
          onClick={() => handleChoice('granted')}
        >
          {consentBanner.acceptLabel}
        </Button>
      </div>
    </section>
  );
};
