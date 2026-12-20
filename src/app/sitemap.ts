import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/data/portfolio';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/projects'].map((path) => ({ url: new URL(path, SITE_CONFIG.url).href }));
}
