import { entries } from '@/config/indonesia';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { certificatesConfig } from '@/config/certificates';
import { projectsConfig } from '@/config/projects';

type DetailType = 'projects' | 'certificates';

export interface DetailPageProps {
  params: Promise<{
    type: DetailType;
    slug: string;
  }>;
}

const allItems = [
  ...projectsConfig.projects.map((project) => ({
    type: 'projects' as const,
    slug: project.slug,
    title: project.title,
    description: project.detailDescription,
    thumbnail: project.thumbnail,
    tags: project.tags,
    url: project.url,
    repositoryUrl: project.repositoryUrl,
    features: project.features,
    statLabel: 'Technologies Used',
    statValue: project.tags.length,
  })),
  ...certificatesConfig.certificates.map((certificate) => ({
    type: 'certificates' as const,
    slug: certificate.slug,
    title: certificate.title,
    description: certificate.detailDescription,
    thumbnail: certificate.thumbnail,
    tags: certificate.skills,
    url: certificate.url,
    repositoryUrl: undefined,
    features: certificate.features,
    statLabel: 'Skills Covered',
    statValue: certificate.skills.length,
  })),
];

export function generateStaticParams() {
  return allItems.map((item) => ({
    type: item.type,
    slug: item.slug,
  }));
}

export async function detailMetadata({ params }: DetailPageProps, id: boolean) {
  const { type, slug } = await params;
  const item = allItems.find((x) => x.type === type && x.slug === slug);
  if (!item) return {};
  const route = '/portfolio/' + type + '/' + slug;
  const canonical = (id ? '/id' : '') + route;
  const description = (id && entries[slug]?.description) || item.description;
  return {
    title: item.title,
    description,
    alternates: { canonical, languages: { en: route, id: '/id' + route } },
    openGraph: {
      title: item.title,
      description,
      url: canonical,
      images: [item.thumbnail],
    },
    twitter: {
      card: 'summary_large_image' as const,
      title: item.title,
      description,
      images: [item.thumbnail],
    },
  };
}
export default async function PortfolioDetailPage({
  params,
  id,
}: DetailPageProps & { id: boolean }) {
  const { type, slug } = await params;
  const item = allItems.find(
    (entry) => entry.type === type && entry.slug === slug,
  );

  if (!item) {
    notFound();
  }

  const translated = id ? entries[slug] : undefined;
  const features = translated?.features ?? item.features;
  return (
    <main className="entry detail">
      <Link href={id ? '/id#portfolio' : '/#portfolio'} className="press">
        <ArrowLeft size={18} /> {id ? 'Kembali' : 'Back'}
      </Link>
      <div className="spread">
        <div>
          <h1>{item.title}</h1>
          <p>{translated?.detailDescription ?? item.description}</p>
          <h2>
            {item.statValue}{' '}
            {id
              ? type === 'projects'
                ? 'Teknologi'
                : 'Keahlian'
              : item.statLabel}
          </h2>
          <p className="tags">{item.tags.join(' / ')}</p>
          <div className="actions">
            {item.url && (
              <a href={item.url} className="press">
                {id ? 'Buka' : 'Open'} <ExternalLink size={18} />
              </a>
            )}
            {item.repositoryUrl && <a href={item.repositoryUrl}>GitHub</a>}
          </div>
        </div>
        <div>
          <Image
            src={item.thumbnail}
            alt={item.title}
            width={960}
            height={540}
            sizes="(max-width:760px) 88vw,510px"
            loading="eager"
          />
          <h2>
            {features.length} {id ? 'Poin Utama' : 'Key Features'}
          </h2>
          <ul>
            {features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}
