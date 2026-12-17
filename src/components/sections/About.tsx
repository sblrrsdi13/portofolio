import { skillsConfig } from '@/config/skills';
import { aboutConfig as about } from '@/config/about';
import { heroConfig } from '@/config/hero';
import { statsConfig } from '@/config/stats';
import { Polaroid } from '@/components/ui/Polaroid';
import { Download, ArrowDown } from 'lucide-react';
import { existsSync } from 'node:fs';
import { contactConfig } from '@/config/contact';
export function About({ id }: { id: boolean }) {
  const cv = about.cvButton;
  return (
    <section id="about" className="entry">
      <Polaroid
        {...about.avatar}
        caption={id ? 'Sistem gim' : 'Game systems'}
        alt={id ? 'Ilustrasi karakter Nestleee' : about.avatar.alt}
      />
      <div>
        <h2>{id ? 'Tentang Saya' : about.title}</h2>
        <p>
          {id
            ? 'Saya pengembang junior yang fokus membuat situs web dan pengalaman interaktif di Roblox. Saya menggunakan AI untuk mempercepat proses pengembangan dan senang mempelajari teknologi baru agar produk yang saya buat semakin nyaman digunakan.'
            : about.description}
        </p>
        <details>
          <summary>{id ? 'Cara saya bekerja' : 'My workflow'}</summary>
          {id
            ? 'Saya menggunakan AI saat merancang, membangun, dan mengoptimalkan produk digital. Saya terus belajar agar produk tersebut bisa berkembang sesuai kebutuhan pengguna.'
            : heroConfig.workflow}
        </details>
        <div className="actions">
          <a className="press secondary" href={about.button.href}>
            {id ? 'Pengalaman' : about.button.label}
            <ArrowDown size={17} />
          </a>
          {existsSync('public' + cv.href) ? (
            <a className="press" download={cv.filename} href={cv.href}>
              {id ? 'Unduh CV' : cv.label}
              <Download size={17} />
            </a>
          ) : (
            <a
              className="press"
              href={'mailto:' + contactConfig.email + '?subject=CV%20request'}
            >
              {id ? 'Minta CV' : 'Request CV'}
            </a>
          )}
        </div>
      </div>
      <div className="stats">
        {statsConfig.slice(0, 3).map((s) => (
          <p
            key={
              id
                ? {
                    briefcase: 'Pengalaman',
                    folder: 'Proyek',
                    users: 'Klien',
                    check: 'Status',
                  }[s.icon]
                : s.label
            }
          >
            <strong>
              {id ? s.value.replace('1.5 Years', '1,5 Tahun') : s.value}
            </strong>{' '}
            {s.label}
          </p>
        ))}
      </div>
      <ul className="skills" aria-label={skillsConfig.sectionLabel}>
        {skillsConfig.skills.map((skill) => (
          <li key={skill.name} className="tag">
            {skill.name}
          </li>
        ))}
      </ul>
    </section>
  );
}
