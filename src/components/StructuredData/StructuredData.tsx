import { about, contact, footer, meta, nav, services } from '@/content/pl';
import { SITE_URL } from '@/lib/site';

const EMAIL_CHANNEL_ID = 'email';
const PHONE_CHANNEL_ID = 'phone';
const TEL_PREFIX = 'tel:';
const GITHUB_LINK_LABEL = 'GitHub';
const PRICE_CURRENCY = 'PLN';
const BUSINESS_ID = `${SITE_URL}/#business`;
const FOUNDER_ID = `${SITE_URL}/#founder`;

const findChannel = (channelId: string) =>
  contact.channels.find((channel) => channel.id === channelId);

const email = findChannel(EMAIL_CHANNEL_ID)?.value;
// З href, а не з value: там номер без пробілів, у форматі E.164.
const telephone = findChannel(PHONE_CHANNEL_ID)?.href.replace(TEL_PREFIX, '');

type FooterLink = { label: string; href: string };

// Явний тип повернення: без нього flatMap не зводить кортежі `as const` до спільного типу.
const githubUrl = footer.columns
  .flatMap((column): readonly FooterLink[] => column.links)
  .find((link) => link.label === GITHUB_LINK_LABEL)?.href;

// «od 2 500 zł» → 2500: ціна на сайті й у JSON-LD береться з одного місця.
const toPriceNumber = (price: string) => Number(price.replace(/\D/g, ''));

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: nav.logo,
      url: SITE_URL,
      inLanguage: 'pl',
      publisher: { '@id': BUSINESS_ID },
    },
    {
      '@type': 'ProfessionalService',
      '@id': BUSINESS_ID,
      name: nav.logo,
      description: meta.description,
      url: SITE_URL,
      email,
      telephone,
      // Без міста: працюю на всю Польщу, тож вказуємо лише країну.
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'PL',
      },
      areaServed: { '@type': 'Country', name: 'Polska' },
      knowsLanguage: ['pl', 'uk'],
      founder: { '@id': FOUNDER_ID },
      makesOffer: services.map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.title,
          description: service.promise,
        },
        priceSpecification: {
          '@type': 'PriceSpecification',
          minPrice: toPriceNumber(service.price),
          priceCurrency: PRICE_CURRENCY,
        },
      })),
    },
    {
      '@type': 'Person',
      '@id': FOUNDER_ID,
      name: about.fullName,
      jobTitle: about.jobTitle,
      ...(githubUrl && { sameAs: [githubUrl] }),
    },
  ],
};

// Заміна «<» не дає рядку з даних закрити тег <script> (рекомендація Next.js).
const serializedData = JSON.stringify(structuredData).replace(/</g, '\\u003c');

export const StructuredData = () => {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializedData }}
    />
  );
};
