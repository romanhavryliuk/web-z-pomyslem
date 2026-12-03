import type { MetadataRoute } from 'next';
import { privacyPolicy } from '@/content/pl';
import { SITE_URL } from '@/lib/site';

// Google ігнорує priority і changefreq, а lastmod бере лише точний.
// Тому дати ставимо вручну, коли зміст сторінки справді змінився (не дату збірки).
const HOME_UPDATED_AT = '2026-12-03';
const PRIVACY_UPDATED_AT = '2026-12-02';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, lastModified: HOME_UPDATED_AT },
    {
      url: `${SITE_URL}${privacyPolicy.path}`,
      lastModified: PRIVACY_UPDATED_AT,
    },
  ];
}
