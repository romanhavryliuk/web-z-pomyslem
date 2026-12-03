// Усі тексти сайту. Рядки перенесені дослівно з plan-tresci-i-animacje.md.
//   — нерозривний пробіл: ціни й «1–2 dni» не мають розриватися між рядками.
// U+2060 (word joiner) після «–» у діапазонах: «2–4 tygodnie» не рветься на тире.

// Контакти в одному місці: їх використовують контакти, футер, політика й плаваючі кнопки.
const CONTACT_EMAIL = 'romanfest1221@gmail.com';
const PHONE_DIGITS = '48535692022';
const PHONE_DISPLAY = '+48 535 692 022';
const TELEGRAM_HANDLE = 'krokis_r';
const WHATSAPP_HREF = `https://wa.me/${PHONE_DIGITS}`;
const TELEGRAM_HREF = `https://t.me/${TELEGRAM_HANDLE}`;
const PHONE_HREF = `tel:+${PHONE_DIGITS}`;
const EMAIL_HREF = `mailto:${CONTACT_EMAIL}`;

// Ціни, що стоять і в картках послуг, і в title/description: міняти лише тут.
const LANDING_PRICE = 'od 800 zł';
const COMPANY_PRICE = 'od 2 500 zł';

export const meta = {
  title: `Strony internetowe dla firm ${LANDING_PRICE} — web z pomysłem`,
  description: `Landing page i strona wizytówka ${LANDING_PRICE}, strona firmowa ${COMPANY_PRICE}. Stała cena na piśmie, 30% zaliczki, odpowiedź w 24 h. Zdalnie w całej Polsce.`,
  skipLink: 'Przejdź do treści',
} as const;

export const nav = {
  logo: 'web z pomysłem',
  ariaLabel: 'Główna nawigacja',
  // Назва кнопки не змінюється: стан «відкрито/закрито» передає aria-expanded.
  menuLabel: 'Menu',
  links: [
    // «/#…», а не «#…»: шапка є й на сторінці політики, звідки якір має вести на головну.
    { label: 'Usługi i ceny', href: '/#uslugi' },
    { label: 'Projekty', href: '/#projekty' },
    { label: 'Jak pracuję', href: '/#proces' },
    { label: 'FAQ', href: '/#faq' },
  ],
  cta: { label: 'Wyceń projekt', href: '/#kontakt' },
} as const;

export const hero = {
  eyebrow: 'Dla firm i specjalistów · zdalnie w całej Polsce',
  // Фрагмент highlight має жовтий маркер, тому H1 розбитий на частини.
  // Після односкладового «z» — нерозривний пробіл: «z pomysłem» не рветься.
  // «Strony internetowe» — основний пошуковий запит, тому він у H1.
  title: {
    before: 'Strony internetowe ',
    highlight: 'z pomysłem',
    after: ', nie z szablonu.',
  },
  subtitle:
    'Projektuję i koduję szybkie strony, wizytówki i boty na Telegramie. Rozmawiasz bezpośrednio z osobą, która pisze kod, a cenę znasz przed startem.',
  // Назви й ціни беруться з services за id — щоб ціна в hero не розійшлася з картками.
  // Перед «·» — нерозривний пробіл: новий рядок не почнеться з крапки.
  priceServiceIds: ['landing', 'firmowa'],
  priceSeparator: ' · ',
  primaryCta: { label: 'Wyceń projekt →', href: '#kontakt' },
  secondaryCta: { label: 'Zobacz projekty ↓', href: '#projekty' },
  note: 'Odpowiadam w ciągu 24 h w dni robocze · wycena na piśmie gratis',
  imageAlt:
    'Duża żarówka w stylu retro ze świecącym żarnikiem, w mosiężnej oprawie na terakotowej podstawie',
  visualCaption: 'Od pierwszej iskry do działającej strony.',
} as const;

export const trustBar = {
  ariaLabel: 'Co obiecuję',
  items: [
    { id: 'price', text: 'Stała cena na piśmie' },
    { id: 'reply', text: 'Odpowiadam w ciągu 24 h w dni robocze' },
    { id: 'deposit', text: 'Na start tylko 30% zaliczki' },
    // Без «kod na własność»: перехід майнових прав потребує письмової umowy (art. 53 pr. aut.).
    // Повернути, коли буде шаблон umowy з переходом прав.
    { id: 'ownership', text: 'Domena na Twoje dane, pliki strony u Ciebie' },
    { id: 'speed', text: 'Strona szybko działa na telefonie' },
    { id: 'languages', text: 'Po polsku i po ukraińsku' },
  ],
} as const;

export const servicesSection = {
  id: 'uslugi',
  eyebrow: 'Usługi i ceny',
  title: 'Co mogę dla Ciebie zrobić',
  lead: 'Cztery usługi z ceną startową podaną z góry, bez ukrytych dopłat. Dokładną sumę zapisujemy w wycenie, zanim cokolwiek zapłacisz.',
  forWhomLabel: 'Dla kogo:',
  // Дату оновлювати разом із цінами.
  pricesUpdated: 'Ceny aktualne na grudzień 2026.',
  notIncluded:
    'Poza ceną: domena (zwykle 50–⁠100 zł rocznie) i hosting do wyboru: darmowy (Cloudflare lub Netlify, 0 zł) albo polski, jeśli wolisz (zwykle 100–⁠300 zł rocznie). Płatne zdjęcia czy wtyczki — tylko jeśli będą potrzebne. Ich koszt zawsze podaję w wycenie.',
  firstClients: {
    title: 'Program na start: 3 miejsca z rabatem 30%.',
    text: 'Buduję portfolio na realnych projektach. W zamian za rabat proszę o szczerą opinię i zgodę na pokazanie Twojej strony jako przykładu.',
  },
} as const;

// id збігаються з id опцій поля «Czego potrzebujesz?» у contactForm.fields.services.
export const services = [
  {
    id: 'landing',
    title: 'Landing page / wizytówka',
    promise: 'Jedna strona, jeden cel: zapytania od klientów.',
    forWhom:
      'specjalista (np. trener, psycholog, fotograf), nowa firma albo jedna usługa do wypromowania.',
    includes: [
      'Układ i treść nastawione na jedno działanie: telefon, formularz, zapis',
      'Wersja mobilna i podstawowe SEO',
      'Formularz z powiadomieniem na e-mail',
    ],
    price: LANDING_PRICE,
    time: '7–⁠14 dni',
    cta: 'Wyceń landing →',
  },
  {
    id: 'firmowa',
    title: 'Strona firmowa',
    promise: 'Klient znajdzie odpowiedź, zanim do Ciebie zadzwoni.',
    forWhom: 'firma usługowa lub gabinet, które chcą być widoczne w swojej okolicy.',
    includes: [
      'Do 6 podstron i formularz',
      'Mapa, lokalne SEO i pomoc z profilem firmy w Google',
      'Panel do edycji tekstów i zdjęć',
    ],
    price: COMPANY_PRICE,
    time: '2–⁠4 tygodnie',
    cta: 'Wyceń stronę →',
  },
  {
    id: 'redesign',
    title: 'Redesign',
    promise:
      'Masz już stronę, ale wolno się ładuje albo źle wygląda na telefonie.',
    forWhom: 'firma ze stroną sprzed lat, która nie przynosi zapytań.',
    includes: [
      'Pomiar szybkości strony przed i po',
      'Nowy wygląd, Twoje dotychczasowe treści',
      'Przekierowania starych adresów',
    ],
    price: 'od 1 000 zł',
    time: '1–⁠3 tygodnie',
    cta: 'Wyceń redesign →',
  },
  {
    id: 'bot',
    title: 'Boty na Telegramie',
    promise: 'Odpowiada klientom, kiedy Ty pracujesz.',
    forWhom:
      'salony, gabinety, warsztaty i sklepy, które przyjmują zapisy na czacie, np. z klientami z Ukrainy.',
    includes: [
      'Zapisy i przypomnienia',
      'Powiadomienia o zamówieniach',
      'Odpowiedzi na częste pytania',
    ],
    price: 'od 999 zł',
    time: '1–⁠3 tygodnie',
    cta: 'Wyceń bota →',
  },
] as const;

export const care = {
  title: 'Opieka nad stroną — od 99 zł / mies.',
  text: 'Aktualizacje, kopie zapasowe i do 30 minut drobnych zmian treści w miesiącu. Możesz zrezygnować w dowolnym miesiącu.',
  cta: { label: 'Zapytaj o opiekę →', href: '#kontakt' },
} as const;

export const projectsSection = {
  id: 'projekty',
  eyebrow: 'Projekty',
  title: 'Projekty, które możesz kliknąć',
  lead: 'Projekt pokazowy dla fikcyjnej firmy usługowej — tak może wyglądać Twoja strona. Niżej kilka moich aplikacji. Wszystkie działają, sprawdź je na telefonie.',
  otherTitle: 'Inne moje projekty',
} as const;

export const featuredProject = {
  id: 'od-nowa',
  badge: 'Projekt pokazowy · marka fikcyjna',
  title: 'OD NOWA',
  lead: 'Landing page usługi prania kanap z dojazdem do klienta.',
  description:
    'Kompletna strona: wygodna na telefonie, szybko się ładuje, ma jasną ofertę i formularz zapytania (w trybie demo). Tak może wyglądać Twoja.',
  demo: {
    label: 'Zobacz demo →',
    href: 'https://romanhavryliuk.github.io/od-nowa/',
  },
  // Скріни першого екрана демо: 1440×900 і 375×812.
  screens: {
    desktop: {
      src: '/images/projects/od-nowa-desktop.webp',
      width: 1200,
      height: 750,
      alt: 'Strona OD NOWA na komputerze: hasło „Twoja kanapa. Jeszcze raz na świeżo.” na tle prania kanapy',
    },
    mobile: {
      src: '/images/projects/od-nowa-mobile.webp',
      width: 360,
      height: 780,
      alt: 'Ta sama strona na telefonie',
    },
  },
  // Цифри виміряні на демо 02.12.2026 (Chrome, без кешу). Оновити, якщо демо зміниться.
  //   — нерозривний пробіл: число й «KB» не розриваються.
  facts: [
    {
      id: 'weight',
      value: '340 KB',
      label: 'cała strona — lżejsza niż jedno zdjęcie z telefonu',
    },
    {
      id: 'js',
      value: '2 KB',
      label: 'skryptów — działa płynnie nawet na starszym telefonie',
    },
    {
      id: 'tracking',
      value: '0',
      label: 'cookies — bez wyskakującego okienka zgody',
    },
  ],
} as const;

export const projects = [
  {
    id: 'cosmogram',
    type: 'Aplikacja',
    title: 'Cosmogram',
    description:
      'Aplikacja astrologiczna w 3 językach, z kontami użytkowników.',
    href: 'https://cosmogram-front.vercel.app',
    linkLabel: 'Zobacz projekt →',
    ariaLabel: 'Zobacz projekt Cosmogram',
    screenshot: {
      src: '/images/projects/cosmogram.webp',
      alt: 'Strona główna Cosmogram: nagłówek o mapie nieba w chwili urodzenia i koło zodiaku',
    },
  },
  {
    id: 'mindterms',
    type: 'Serwis wiedzy',
    title: 'mindterms',
    description:
      '48 pojęć psychologicznych wyjaśnionych prostym językiem — po polsku, ukraińsku i angielsku.',
    // Одразу польська версія: без /pl сайт перенаправляє на українську.
    href: 'https://mindterms.vercel.app/pl',
    linkLabel: 'Zobacz projekt →',
    ariaLabel: 'Zobacz projekt mindterms',
    screenshot: {
      src: '/images/projects/mindterms.webp',
      alt: 'Strona główna mindterms po polsku: „Zrozumieć słowa. Dostrzec różnicę.”',
    },
  },
  {
    id: 'pixasearch',
    type: 'Projekt zespołowy',
    title: 'PixaSearch',
    description: 'Wyszukiwarka zdjęć, zbudowana w zespole.',
    href: 'https://pixa-search-ruddy.vercel.app',
    linkLabel: 'Zobacz projekt →',
    ariaLabel: 'Zobacz projekt PixaSearch',
    screenshot: {
      src: '/images/projects/pixasearch.webp',
      alt: 'Strona główna PixaSearch z wyszukiwarką zdjęć i filmów',
    },
  },
] as const;

export const audit = {
  title: 'Masz już stronę?',
  text: 'Sprawdzę ją za darmo i wyślę Ci 3 konkretne rzeczy do poprawy razem z pomiarem szybkości. Bez zobowiązań.',
  // Поки веде лише до форми; автоматичне відмічання «Mini-audyt» — окрема задача.
  cta: { label: 'Poproś o mini-audyt', href: '#kontakt' },
} as const;

export const processSection = {
  id: 'proces',
  eyebrow: 'Jak pracuję',
  title: 'Od rozmowy do publikacji w 4 krokach',
  lead: 'Łączny czas podaję w wycenie: landing zwykle 7–⁠14 dni, strona firmowa 2–⁠4 tygodnie.',
  steps: [
    {
      id: 'rozmowa',
      label: 'Krok 1 · 15 min',
      title: 'Rozmowa',
      text: 'Online albo przez telefon. Wycenę na piśmie dostajesz w 1–⁠2 dni.',
    },
    {
      id: 'projekt',
      label: 'Krok 2 · zwykle 2–⁠4 dni',
      title: 'Projekt',
      text: 'Makieta i styl, 2 rundy poprawek, zanim napiszę kod. Nie pasuje? Kończymy — zapłacisz tylko 30% zaliczki.',
    },
    {
      id: 'kodowanie',
      label: 'Krok 3 · zwykle 1–⁠2 tygodnie',
      title: 'Kodowanie',
      text: 'Postęp widzisz na bieżąco pod linkiem testowym.',
    },
    {
      id: 'start',
      label: 'Krok 4 · 30 dni poprawek gratis',
      title: 'Start i opieka',
      text: 'Podpinam domenę i analitykę, publikuję stronę. Przez 30 dni drobne poprawki robię bez dopłat.',
    },
  ],
} as const;

export const about = {
  id: 'o-mnie',
  eyebrow: 'O mnie',
  title: 'Cześć, jestem Roman',
  // Для структурованих даних (JSON-LD), на сторінці не показуються.
  fullName: 'Roman Havryliuk',
  jobTitle: 'Frontend developer',
  text: 'Jestem frontend developerem: robię strony i boty dla małych firm. Rozmawiam po polsku i po ukraińsku. Prowadzę jeden projekt naraz, żeby dostał moją pełną uwagę.',
  chips: [
    'Polski i ukraiński',
    'React · Next.js · TypeScript',
    'Node.js · boty na Telegramie',
  ],
  // Квадрат 680×680 — 2× від ширини блоку (340px).
  photo: {
    src: '/images/about/roman-portrait.webp',
    width: 680,
    height: 680,
  },
  photoAlt:
    'Roman, twórca web z pomysłem, w czarnej bluzie na ulicy Warszawy, w tle Pałac Kultury',
} as const;

export const faqSection = {
  id: 'faq',
  eyebrow: 'FAQ',
  title: 'Częste pytania',
} as const;

export const faq = [
  {
    id: 'sam',
    question: 'Pracujesz sam? Co, jeśli zachorujesz?',
    answer:
      'Tak, rozmawiasz z osobą, która pisze kod. Jeśli zachoruję, od razu dam Ci znać i razem ustalimy nowy termin — postęp i tak widzisz na bieżąco pod linkiem testowym. Domena i hosting są na Twoje dane, a komplet plików strony przekazuję Tobie, więc stronę zawsze może przejąć ktoś inny.',
  },
  {
    id: 'faktura',
    question: 'Wystawiasz fakturę?',
    answer:
      'Pracuję w ramach działalności nierejestrowanej i nie jestem płatnikiem VAT, więc na życzenie wystawiam rachunek. Jeśli Twoja firma potrzebuje faktury VAT, rozliczymy się przez Useme — wtedy fakturę wystawia serwis.',
  },
  {
    id: 'czas',
    question: 'Ile trwa stworzenie strony?',
    answer:
      'Landing page zwykle 7–⁠14 dni, strona firmowa 2–⁠4 tygodnie. Termin zapisujemy w wycenie.',
  },
  {
    id: 'google',
    question: 'Czy strona będzie widoczna w Google?',
    answer:
      'Ma podstawowe SEO i szybko się ładuje. Pomogę założyć profil firmy w Google. Konkretnej pozycji w wynikach nikt uczciwie nie zagwarantuje.',
  },
  {
    id: 'wlasnosc',
    question: 'Czy strona będzie moja?',
    answer:
      // Без «Tak» і обіцянки прав: перехід прав потребує письмової umowy (art. 53 pr. aut.) — шаблону ще немає.
      'Domenę kupujesz na swoje dane, a po odbiorze przekazuję Ci komplet plików strony. Wszystkie warunki zapisujemy na piśmie w wycenie, zanim cokolwiek zapłacisz. Opieka jest opcjonalna.',
  },
  {
    id: 'platnosc',
    question: 'Jak wygląda płatność?',
    answer:
      '30% zaliczki na start — za makietę. Jeśli po 2 rundach poprawek makieta Ci nie odpowiada, kończymy współpracę i nic więcej nie płacisz. Pozostałe 70% po odbiorze, przed publikacją. Cena się nie zmienia, chyba że razem rozszerzymy zakres.',
  },
  {
    id: 'zdalnie',
    question: 'Pracujesz tylko lokalnie?',
    answer:
      'Nie, pracuję zdalnie z klientami z całej Polski. Rozmawiamy online albo przez telefon, a postęp widzisz pod linkiem testowym.',
  },
] as const;

export const contact = {
  id: 'kontakt',
  // Один проєкт за раз: якість + ліміт działalności nierejestrowanej — 10 813,50 zł доходу на квартал (2026).
  status: 'Przyjmuję zapytania · 1 projekt naraz',
  title: 'Bezpłatna wycena albo mini-audyt Twojej strony',
  text: 'Napisz kilka słów o firmie. Odpowiem w ciągu 24 h w dni robocze z wyceną albo pytaniami, a jeśli masz już stronę — także z mini-audytem.',
  // Заглушки в [дужках] Роман заповнює сам.
  // Порядок: спершу канали, якими користується більшість поляків, Telegram — останнім.
  channels: [
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      value: PHONE_DISPLAY,
      href: WHATSAPP_HREF,
    },
    {
      id: 'email',
      label: 'E-mail',
      value: CONTACT_EMAIL,
      href: EMAIL_HREF,
    },
    {
      id: 'phone',
      label: 'Telefon',
      value: PHONE_DISPLAY,
      href: PHONE_HREF,
    },
    {
      id: 'telegram',
      label: 'Telegram (też po ukraińsku)',
      value: `@${TELEGRAM_HANDLE}`,
      href: TELEGRAM_HREF,
    },
  ],
} as const;

// Плаваюча кнопка-бульбашка справа внизу: розкриває меню з усіма каналами.
// Назва кнопки не змінюється: стан «відкрито/закрито» передає aria-expanded.
export const quickContact = {
  ariaLabel: 'Szybki kontakt',
  toggleLabel: 'Kontakt',
  items: [
    {
      channelId: 'whatsapp',
      label: 'WhatsApp',
      href: WHATSAPP_HREF,
      isExternal: true,
    },
    {
      channelId: 'telegram',
      label: 'Telegram',
      href: TELEGRAM_HREF,
      isExternal: true,
    },
    {
      // Номер, а не «Zadzwoń»: на комп'ютері tel: нічого не робить, а номер можна переписати.
      channelId: 'phone',
      label: PHONE_DISPLAY,
      href: PHONE_HREF,
      isExternal: false,
    },
    {
      channelId: 'email',
      label: 'E-mail',
      href: EMAIL_HREF,
      isExternal: false,
    },
  ],
} as const;

export const contactForm = {
  ariaLabel: 'Formularz kontaktowy',
  optionalHint: '(opcjonalnie)',
  // isRequired — що бачить відвідувач: атрибут required і позначка «*» або «(opcjonalnie)».
  // Сервер перевіряє окремо (lib/contactSchema.ts) — тримати обидва місця узгодженими.
  fields: {
    name: {
      label: 'Imię',
      placeholder: 'Jak masz na imię?',
      isRequired: true,
    },
    contact: {
      label: 'E-mail lub telefon',
      // Короткий приклад: довша фраза обрізалась у полі на 1440.
      placeholder: 'np. anna@firma.pl',
      isRequired: true,
    },
    services: {
      label: 'Czego potrzebujesz?',
      isRequired: false,
      options: [
        { id: 'landing', label: 'Landing page / wizytówka' },
        { id: 'firmowa', label: 'Strona firmowa' },
        { id: 'redesign', label: 'Redesign' },
        { id: 'bot', label: 'Bot na Telegramie' },
        { id: 'audyt', label: 'Mini-audyt' },
      ],
    },
    message: {
      label: 'Kilka słów o firmie',
      placeholder: 'Np. salon fryzjerski, chcę zapisy przez stronę',
      isRequired: false,
    },
  },
  consent: {
    before:
      'Twoje dane wykorzystam tylko do odpowiedzi na zapytanie. Szczegóły: ',
    linkLabel: 'Polityka prywatności',
    href: '/polityka-prywatnosci',
    after: '.',
  },
  submit: 'Wyślij zapytanie',
  note: 'Odpowiadam w ciągu 24 h w dni robocze.',
  // Приховане поле-пастка для ботів (honeypot). Людина його не бачить.
  honeypotLabel: 'Nie wypełniaj tego pola',
  // Повідомлення Server Action sendContact. Потребують вичитки носієм.
  messages: {
    sending: 'Wysyłam…',
    success: 'Dziękuję! Twoje zapytanie dotarło. Odpowiem w ciągu 24 h w dni robocze.',
    error:
      'Coś poszło nie tak. Spróbuj ponownie albo napisz na WhatsAppie lub e-mailem.',
    rateLimited: 'Za dużo prób. Spróbuj ponownie za kilka minut.',
    nameInvalid: 'Podaj swoje imię.',
    contactInvalid: 'Podaj e-mail lub numer telefonu, żebym mógł odpowiedzieć.',
  },
} as const;

export const footer = {
  logoLines: ['web z', 'pomysłem'],
  bulbLabel: 'Rozświetl pomysł',
  columns: [
    {
      id: 'uslugi',
      title: 'Usługi',
      links: [
        { label: 'Landing page / wizytówka', href: '/#uslugi' },
        { label: 'Strona firmowa', href: '/#uslugi' },
        { label: 'Redesign i opieka', href: '/#uslugi' },
        { label: 'Boty na Telegramie', href: '/#uslugi' },
      ],
    },
    {
      id: 'strona',
      title: 'Strona',
      links: [
        { label: 'Projekty', href: '/#projekty' },
        { label: 'Jak pracuję', href: '/#proces' },
        { label: 'FAQ', href: '/#faq' },
        { label: 'Kontakt', href: '/#kontakt' },
      ],
    },
    {
      id: 'kontakt',
      title: 'Kontakt',
      links: [
        { label: 'WhatsApp', href: WHATSAPP_HREF },
        { label: 'Telegram', href: TELEGRAM_HREF },
        { label: CONTACT_EMAIL, href: EMAIL_HREF },
        { label: 'GitHub', href: 'https://github.com/romanhavryliuk' },
      ],
    },
  ],
  copyright:
    '© 2026 web z pomysłem — strony internetowe i boty na Telegramie dla firm i specjalistów.',
  // Окремої сторінки cookies немає: усе описано в політиці, а вибір змінює
  // кнопка «Ustawienia cookies» (ConsentSettingsButton) поруч із цими посиланнями.
  legalLinks: [
    { label: 'Polityka prywatności', href: '/polityka-prywatnosci' },
  ],
} as const;

// Плашка згоди на аналітику Plerdy (ConsentBanner) і кнопка у футері.
export const consentBanner = {
  ariaLabel: 'Zgoda na analitykę',
  text: 'Za Twoją zgodą używam narzędzia Plerdy, żeby zobaczyć, gdzie klikasz i jak przewijasz stronę — to pomaga mi ją ulepszać. Bez zgody strona działa tak samo.',
  policyLink: {
    label: 'Polityka prywatności',
    href: '/polityka-prywatnosci#cookies',
  },
  rejectLabel: 'Odrzucam',
  acceptLabel: 'Akceptuję',
  settingsLabel: 'Ustawienia cookies',
} as const;

// Сторінка /polityka-prywatnosci (RODO, ст. 13).
// Сторінка 404 (src/app/not-found.tsx). Потребує вичитки носієм.
export const notFound = {
  metaTitle: 'Nie znaleziono strony — web z pomysłem',
  code: '404',
  title: 'Tej strony nie ma',
  text: 'Adres mógł się zmienić albo zawiera literówkę. Wszystko, co ważne, znajdziesz na stronie głównej.',
  homeLink: { label: '← Wróć na stronę główną', href: '/' },
} as const;

// Сторінка неочікуваної помилки (app/error.tsx) — той самий макет, що й 404.
export const errorPage = {
  code: 'Ups',
  title: 'Coś poszło nie tak',
  text: 'Strona nie załadowała się poprawnie. Spróbuj ponownie albo napisz do mnie na WhatsApp lub e-mail — odpowiem w ciągu 24 h w dni robocze.',
  retryLabel: 'Spróbuj ponownie',
} as const;

// Заглушки в [дужках] Роман заповнює сам. Текст — не юридична консультація:
// перед запуском варто дати вичитати юристу й носію мови.
// Перевіряти при змінах: нові сервіси (аналітика, CRM), cookies, інший хостинг.
export const privacyPolicy = {
  path: '/polityka-prywatnosci',
  meta: {
    title: 'Polityka prywatności — web z pomysłem',
    description:
      'Jakie dane zbiera strona web z pomysłem, po co, komu je przekazuję i jakie masz prawa.',
  },
  title: 'Polityka prywatności',
  updated: 'Ostatnia aktualizacja: 3 grudnia 2026 r.',
  lead: 'Ta strona wyjaśnia, co dzieje się z Twoimi danymi, kiedy piszesz do mnie przez formularz albo bezpośrednio. Zbieram tylko to, czego potrzebuję, żeby odpowiedzieć i przygotować wycenę.',
  backLink: { label: '← Wróć na stronę główną', href: '/' },
  sections: [
    {
      id: 'administrator',
      title: 'Kto jest administratorem danych',
      paragraphs: [
        'Administratorem Twoich danych osobowych jest Roman Havryliuk, prowadzący działalność nierejestrowaną (art. 5 ustawy — Prawo przedsiębiorców).',
        'We wszystkich sprawach dotyczących danych napisz na adres:',
      ],
      items: [],
      link: { label: CONTACT_EMAIL, href: EMAIL_HREF },
    },
    {
      id: 'dane',
      title: 'Jakie dane zbieram',
      paragraphs: [],
      items: [
        'Z formularza: imię, e-mail lub numer telefonu, wybrane usługi i treść wiadomości.',
        'Gdy piszesz lub dzwonisz bezpośrednio (e-mail, telefon, WhatsApp, Telegram): dane, które sam podasz, w tym numer telefonu lub nazwę konta.',
        'Automatycznie: hosting zapisuje w logach serwera adres IP, typ przeglądarki i czas wizyty.',
        'Tylko za Twoją zgodą: jak korzystasz ze strony — kliknięcia, przewijanie, ruch kursora, typ urządzenia i przeglądarki oraz nagranie przebiegu wizyty. Zbiera je narzędzie Plerdy.',
      ],
      link: null,
    },
    {
      id: 'cel',
      title: 'Po co i na jakiej podstawie',
      paragraphs: [],
      items: [
        'Odpowiedź na zapytanie i przygotowanie wyceny — to działania przed zawarciem umowy, podejmowane na Twoje żądanie (art. 6 ust. 1 lit. b RODO).',
        'Ochrona strony przed spamem i nadużyciami, w tym ograniczenie liczby wysyłanych zapytań — mój prawnie uzasadniony interes (art. 6 ust. 1 lit. f RODO).',
        'Jeśli zaczniemy współpracę: realizacja umowy (art. 6 ust. 1 lit. b RODO) i obowiązki podatkowe (art. 6 ust. 1 lit. c RODO).',
        'Analiza, jak odwiedzający korzystają ze strony, żeby ją ulepszać — na podstawie Twojej zgody (art. 6 ust. 1 lit. a RODO). Zgodę możesz w każdej chwili wycofać przyciskiem „Ustawienia cookies” na dole strony. Wycofanie nie wpływa na zgodność z prawem przetwarzania sprzed jej wycofania.',
      ],
      link: null,
    },
    {
      id: 'odbiorcy',
      title: 'Komu przekazuję dane',
      paragraphs: [
        'Nie sprzedaję danych i nie wysyłam newslettera. Dane trafiają tylko do usług, bez których strona i formularz nie działają:',
      ],
      items: [
        'Vercel Inc. — hosting strony i obsługa formularza.',
        'Telegram — powiadomienie o nowym zapytaniu na moim telefonie.',
        'Resend — przesłanie zapytania na moją skrzynkę e-mail.',
        'Plerdy — analiza kliknięć i przewijania oraz nagrania wizyt, tylko po Twojej zgodzie.',
      ],
      link: null,
    },
    // Де Plerdy зберігає дані й на якій підставі передає за межі ЄЕЗ, у відкритих
    // джерелах не знайдено. Уточнити в Plerdy (DPA) і, якщо треба, дописати сюди.
    {
      id: 'transfer',
      title: 'Przekazywanie danych poza EOG',
      paragraphs: [
        'Część tych usług działa poza Europejskim Obszarem Gospodarczym, m.in. w USA. Dane są wtedy przekazywane na podstawie decyzji Komisji Europejskiej stwierdzającej odpowiedni stopień ochrony (EU-U.S. Data Privacy Framework) albo standardowych klauzul umownych zatwierdzonych przez Komisję.',
      ],
      items: [],
      link: null,
    },
    {
      id: 'okres',
      title: 'Jak długo przechowuję dane',
      paragraphs: [],
      items: [
        'Zapytanie, po którym nie zaczęliśmy współpracy — do 6 miesięcy od ostatniego kontaktu.',
        'Dane klienta — przez czas trwania umowy, a potem przez okres przedawnienia roszczeń i tak długo, jak wymagają tego przepisy podatkowe.',
        'Logi serwera — przez krótki okres ustalony przez dostawcę hostingu.',
        'Dane z Plerdy — przez okres przechowywania ustawiony w moim koncie Plerdy. Po wycofaniu zgody nie zbieram nowych danych.',
      ],
      link: null,
    },
    {
      id: 'prawa',
      title: 'Twoje prawa',
      paragraphs: [
        'Masz prawo do dostępu do swoich danych, ich sprostowania, usunięcia, ograniczenia przetwarzania i przeniesienia. Możesz też wnieść sprzeciw wobec przetwarzania opartego na moim prawnie uzasadnionym interesie.',
        'Jeśli uważasz, że przetwarzam dane niezgodnie z prawem, możesz złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa).',
      ],
      items: [],
      link: null,
    },
    {
      id: 'dobrowolnosc',
      title: 'Czy muszę podać dane',
      paragraphs: [
        'Podanie danych jest dobrowolne, ale bez imienia i sposobu kontaktu nie będę mógł odpowiedzieć na zapytanie. Nie podejmuję wobec Ciebie zautomatyzowanych decyzji i nie profiluję Cię.',
      ],
      items: [],
      link: null,
    },
    {
      id: 'cookies',
      title: 'Pliki cookies',
      paragraphs: [
        'Bez Twojej zgody strona zapisuje w przeglądarce tylko informację o Twoim wyborze w okienku zgody — to niezbędne, żeby nie pytać Cię na każdej stronie. Nie używam narzędzi reklamowych.',
        'Jeśli klikniesz „Akceptuję”, uruchamiam Plerdy — narzędzie analityczne, które zapisuje w przeglądarce identyfikator i dane o tym, jak korzystasz ze strony (w plikach cookies lub w pamięci przeglądarki). Jeśli klikniesz „Odrzucam”, Plerdy się nie uruchamia.',
        'Swój wybór możesz zmienić w każdej chwili przyciskiem „Ustawienia cookies” na dole strony.',
      ],
      items: [],
      link: null,
    },
  ],
} as const;
