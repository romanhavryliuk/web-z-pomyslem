import type { MetadataRoute } from 'next';
import { privacyPolicy } from '@/content/pl';
import { SITE_URL } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: 'monthly', priority: 1 },
    {
      url: `${SITE_URL}${privacyPolicy.path}`,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];
}
