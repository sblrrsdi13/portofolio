import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';
import { projectsConfig } from '@/config/projects';
import { certificatesConfig } from '@/config/certificates';
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    '',
    ...projectsConfig.projects.map((p) => '/portfolio/projects/' + p.slug),
    ...certificatesConfig.certificates.map(
      (c) => '/portfolio/certificates/' + c.slug,
    ),
  ];
  return pages.flatMap((path) => {
    const languages = {
      en: siteConfig.url + (path || '/'),
      id: siteConfig.url + '/id' + path,
    };
    return Object.values(languages).map((url) => ({
      url,
      alternates: { languages },
      priority: path ? 0.8 : 1,
    }));
  });
}
