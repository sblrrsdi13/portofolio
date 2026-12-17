'use client';
import { Preview } from '@/components/ui/Preview';
import { entries, skillNotes } from '@/config/indonesia';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowUpRight, Folder, Layers, Award } from 'lucide-react';
import { certificatesConfig } from '@/config/certificates';
import { projectsConfig } from '@/config/projects';
import { skillsConfig } from '@/config/skills';

const tabs = [
  { id: 'projects', label: 'Projects', Icon: Folder },
  { id: 'certificates', label: 'Certificates', Icon: Award },
  { id: 'tech-stack', label: 'Tech Stack', Icon: Layers },
] as const;
type Tab = (typeof tabs)[number]['id'];
// Each sticky panel occupies one equal-height grid row. Use its original
// row position because the visible panel may already be pinned.
function showFolder(panel: HTMLElement, index: number, keyboard = false) {
  const style = getComputedStyle(panel);
  if (style.position !== 'sticky') {
    if (!keyboard) panel.scrollIntoView({ block: 'start' });
    return;
  }
  const rowHeight = panel.getBoundingClientRect().height;
  const top =
    panel.parentElement!.getBoundingClientRect().top +
    index * rowHeight -
    parseFloat(style.top);
  if (
    !keyboard ||
    top < -1 ||
    top + rowHeight + parseFloat(style.top) > window.innerHeight
  )
    window.scrollBy({ top, behavior: keyboard ? 'instant' : 'auto' });
}
export function Portfolio({ id: indo }: { id: boolean }) {
  const [tab, setTab] = useState<Tab>('projects');
  const [all, setAll] = useState(false);
  const items =
    tab === 'projects'
      ? projectsConfig.projects
      : certificatesConfig.certificates;
  return (
    <section id="portfolio" className="entry">
      <h2>{indo ? 'Karya Saya' : 'Portfolio Showcase'}</h2>
      <p>
        {indo
          ? 'Jelajahi proyek, sertifikat, dan teknologi yang saya gunakan.'
          : 'Explore my projects, certificates, and tech stack.'}
      </p>
      <div className="actions filters">
        {tabs.map(({ id, label, Icon }) => (
          <button
            key={id}
            aria-pressed={id === tab}
            className="press"
            onClick={() => {
              setTab(id);
              setAll(false);
            }}
          >
            <Icon size={16} />
            {indo
              ? {
                  projects: 'Proyek',
                  certificates: 'Sertifikat',
                  'tech-stack': 'Teknologi',
                }[id]
              : label}
          </button>
        ))}
      </div>
      {tab === 'tech-stack' ? (
        <div className="stack">
          <h3>{indo ? 'Teknologi yang saya gunakan' : skillsConfig.title}</h3>
          <p>
            {indo
              ? 'Untuk pengembangan Roblox dan aplikasi web.'
              : skillsConfig.description}
          </p>
          {skillsConfig.skills.map((skill) => (
            <article key={skill.name}>
              <h4 className="tag">
                <Image src={skill.icon.src} width={24} height={24} alt="" />
                {skill.name}
              </h4>
              <p>
                {indo
                  ? (skillNotes[skill.name] ?? skill.description)
                  : skill.description}
              </p>
            </article>
          ))}
        </div>
      ) : (
        <>
          <div className="folders">
            {items.slice(0, all ? undefined : 3).map((item, i) => {
              const href =
                (indo ? '/id' : '') + '/portfolio/' + tab + '/' + item.slug;
              return (
                <article
                  className="folder"
                  key={href}
                  onFocus={(event) => {
                    if (event.target.matches(':focus-visible'))
                      showFolder(event.currentTarget, i, true);
                  }}
                >
                  <button
                    type="button"
                    className="tab"
                    onClick={(e) =>
                      showFolder(e.currentTarget.parentElement!, i)
                    }
                  >
                    <span aria-hidden>+</span>
                    {tab === 'projects'
                      ? indo
                        ? 'Proyek'
                        : 'Project'
                      : indo
                        ? 'Sertifikat'
                        : 'Certificate'}{' '}
                    {String(i + 1).padStart(2, '0')}
                  </button>
                  <div>
                    {'issuer' in item && (
                      <small>
                        {item.issuer} · {item.issuedAt}
                      </small>
                    )}
                    <h3>{item.title}</h3>
                    <p>
                      {indo
                        ? (entries[item.slug]?.description ?? item.description)
                        : item.description}
                    </p>
                    {'tags' in item && (
                      <p className="tags">{item.tags.join(' / ')}</p>
                    )}
                    <div className="actions">
                      <Link
                        href={href}
                        prefetch={false}
                        className="view-project"
                      >
                        {indo ? 'Detail' : 'Details'} <ArrowUpRight size={18} />
                      </Link>
                      {item.url && (
                        <a href={item.url}>{indo ? 'Buka' : 'Open'} ↗</a>
                      )}
                      {'repositoryUrl' in item && item.repositoryUrl && (
                        <a href={item.repositoryUrl}>GitHub ↗</a>
                      )}
                    </div>
                  </div>
                  <Preview src={item.thumbnail} title={item.title} id={indo} />
                </article>
              );
            })}
          </div>
          {items.length > 3 && (
            <button className="press" onClick={() => setAll(!all)}>
              {indo
                ? all
                  ? 'Lebih sedikit'
                  : 'Lihat semua'
                : all
                  ? 'View Less'
                  : 'View More'}
            </button>
          )}
        </>
      )}
    </section>
  );
}
