import { experienceConfig as data } from '@/config/experience';
export function Experience({ id }: { id: boolean }) {
  return (
    <section className="entry" id="experience">
      <h2>{id ? 'Pengalaman' : data.sectionLabel}</h2>
      <h3>{id ? 'Perjalanan saya sebagai pengembang' : data.title}</h3>
      <p>
        {id
          ? 'Pengembangan gim Roblox, aplikasi web, dan proyek klien.'
          : data.description}
      </p>
      {data.items.map((item) => (
        <article className="timeline" key={item.company + item.period}>
          <span className="tag">
            {id ? item.period.replace('Present', 'Sekarang') : item.period}
          </span>
          <h3>{item.role}</h3>
          <strong>{item.company}</strong>
          <p>
            {id
              ? 'Saya mengembangkan dan memelihara pengalaman klub malam Roblox dengan interaksi pemain, efek visual, dan optimasi performa multipemain.'
              : item.description}
          </p>
          <p className="tags">
            {id
              ? 'Skrip Luau / Arsitektur modular / Pengembangan mandiri di Roblox Studio / Sistem permainan / UI dan UX / Pencahayaan dan efek visual / Optimasi performa'
              : item.highlights.join(' / ')}
          </p>
        </article>
      ))}
    </section>
  );
}
