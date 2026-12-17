import { experienceConfig as data } from '@/config/experience';
export function Experience({ id }: { id: boolean }) {
  return (
    <section className="entry" id="experience">
      <h2>{id ? 'Pengalaman' : data.sectionLabel}</h2>
      <h3>{id ? 'Riwayat kerja saya' : data.title}</h3>
      <p>
        {id
          ? 'Saya memiliki pengalaman di bidang administrasi logistik, pengembangan Roblox, dan penjualan melalui telepon.'
          : data.description}
      </p>
      {data.items.map((entry) => {
        const item = id ? { ...entry, ...entry.id } : entry;
        return (
          <article className="timeline" key={item.company + item.period}>
            <span className="tag">{item.period}</span>
            <h3>{item.role}</h3>
            <p>
              <strong>{item.company}</strong>
              {item.employmentType && ' · ' + item.employmentType}
            </p>
            {item.location && <p>{item.location}</p>}
            {item.description && <p>{item.description}</p>}
            <p className="tags">{item.highlights.join(' / ')}</p>
          </article>
        );
      })}
    </section>
  );
}
