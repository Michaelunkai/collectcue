import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://collectcue.netlify.app',
      lastModified: new Date('2026-07-01'),
      changeFrequency: 'weekly',
      priority: 1
    },
    {
      url: 'https://collectcue.netlify.app/privacy.html',
      lastModified: new Date('2026-07-01'),
      changeFrequency: 'yearly',
      priority: 0.4
    },
    {
      url: 'https://collectcue.netlify.app/terms.html',
      lastModified: new Date('2026-07-01'),
      changeFrequency: 'yearly',
      priority: 0.4
    }
  ];
}
