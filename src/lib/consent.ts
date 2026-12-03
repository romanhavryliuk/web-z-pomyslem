// Згода на аналітику (ст. 399 PKE, ст. 7 RODO). Сам вибір зберігаємо в localStorage —
// це технічно необхідний запис, без нього довелося б питати на кожній сторінці.

export type ConsentChoice = 'granted' | 'denied' | 'unset';

// На сервері вибору не знаємо: плашку малюємо лише після гідрації.
export type ConsentSnapshot = ConsentChoice | 'unknown';

const CONSENT_STORAGE_KEY = 'wzp-analytics-consent';
const CONSENT_CHANGE_EVENT = 'wzp:consent-change';
const CONSENT_OPEN_EVENT = 'wzp:consent-open';
// Сліди Plerdy, які прибираємо після відкликання згоди. Перевірено на сайті:
// Plerdy пише лише в localStorage — ключі з «plerdy» або з суфіксом «:::/»
// (id_page:::/, _suid:::/ тощо). Cookies не ставить, але чистимо й їх про запас.
const TRACKER_KEY_PATTERN = /plerdy|:::/i;

const isChoice = (value: string | null): value is 'granted' | 'denied' =>
  value === 'granted' || value === 'denied';

export const readConsent = (): ConsentChoice => {
  try {
    const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    return isChoice(value) ? value : 'unset';
  } catch {
    // Приватний режим Safari або заборонене сховище: питаємо знову при кожному візиті.
    return 'unset';
  }
};

export const readServerConsent = (): ConsentSnapshot => 'unknown';

const removeTrackerData = () => {
  for (const key of Object.keys(window.localStorage)) {
    if (TRACKER_KEY_PATTERN.test(key)) window.localStorage.removeItem(key);
  }
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.split('=')[0].trim();
    if (TRACKER_KEY_PATTERN.test(name)) {
      document.cookie = `${name}=; max-age=0; path=/`;
    }
  }
};

export const saveConsent = (choice: 'granted' | 'denied') => {
  const previous = readConsent();
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    // Сховище недоступне — вибір діятиме лише до перезавантаження сторінки.
  }
  window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT));

  // Завантажений скрипт не вивантажити: після відкликання чистимо його сліди
  // й перезавантажуємо сторінку, щоб він більше не працював.
  if (previous === 'granted' && choice === 'denied') {
    removeTrackerData();
    window.location.reload();
  }
};

export const subscribeToConsent = (onChange: () => void) => {
  // storage — зміна вибору в іншій вкладці.
  window.addEventListener(CONSENT_CHANGE_EVENT, onChange);
  window.addEventListener('storage', onChange);
  return () => {
    window.removeEventListener(CONSENT_CHANGE_EVENT, onChange);
    window.removeEventListener('storage', onChange);
  };
};

// Кнопка «Ustawienia cookies» у футері знову відкриває плашку.
export const requestConsentSettings = () => {
  window.dispatchEvent(new Event(CONSENT_OPEN_EVENT));
};

export const subscribeToConsentSettings = (onOpen: () => void) => {
  window.addEventListener(CONSENT_OPEN_EVENT, onOpen);
  return () => window.removeEventListener(CONSENT_OPEN_EVENT, onOpen);
};
