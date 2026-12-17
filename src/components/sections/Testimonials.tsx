import { testimonialsConfig as data } from '@/config/testimonials';
export function Testimonials({ id }: { id: boolean }) {
  return (
    <section id="testimonials" className="entry">
      <h2>{id ? 'Testimoni' : data.sectionLabel}</h2>
      <h3>{id ? 'Pengalaman bekerja bersama saya' : data.title}</h3>
      <p>
        {id
          ? 'Ulasan klien tentang sistem Roblox, dasbor, dan antarmuka.'
          : data.description}
      </p>
      <div className="reviews">
        {data.items.map((t) => (
          <figure lang="en" key={t.name}>
            <span aria-label={t.rating + ' stars'}>{'★'.repeat(t.rating)}</span>
            <blockquote>{t.review}</blockquote>
            <figcaption>
              {t.name}
              <small>{t.role}</small>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
