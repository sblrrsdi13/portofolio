import { ArrowDown, Mail } from 'lucide-react';
import { heroConfig as hero } from '@/config/hero';
import { statsConfig } from '@/config/stats';
import { SocialLinks } from '@/components/ui/SocialLinks';
import { Polaroid } from '@/components/ui/Polaroid';
export function Hero({ id }: { id: boolean }) {
  return (
    <section id="home">
      <div className="mast">
        <svg className="code-sketch" viewBox="0 0 100 62" aria-hidden="true">
          <path d="M29 12L7 29l21 15M61 6L40 55M72 18l20 13-23 19" />
        </svg>
        <svg className="block-sketch" viewBox="0 0 70 70" aria-hidden="true">
          <path d="M5 19L34 5l30 14-29 15zM5 19l2 29 28 16 28-15 1-30M35 34v30M23 18l11-5 12 6-11 6z" />
        </svg>
        <p className="hello">{id ? 'Halo, saya' : hero.greeting}</p>
        <h1>
          {hero.name}
          <svg viewBox="0 0 620 40" aria-hidden="true">
            <path d="M6 29 Q231 -7 613 15 Q342 10 125 34" />
          </svg>
        </h1>
        <Polaroid
          {...hero.avatar}
          alt={id ? 'Sabilarrusdi memotret diri di cermin' : hero.avatar.alt}
          caption={id ? 'ini saya!' : "that's me!"}
          hero
        />
        <div className="note">
          <svg viewBox="0 0 60 60" aria-hidden="true">
            <path d="M32 4C1 1 -6 53 25 55C63 59 66 1 29 5 M22 18l-1 7M38 18l-1 7M15 32Q29 55 45 31" />
          </svg>
          {id ? 'Siap bekerja' : statsConfig[3].value}
        </div>
        <svg className="scribble" viewBox="0 0 125 100" aria-hidden="true">
          <path d="M119 83C75 101 30 70 54 46C76 24 83 65 51 61Q20 59 10 9M6 32L10 7L32 17" />
        </svg>
        <svg className="stars" viewBox="0 0 90 85" aria-hidden="true">
          <path
            fill="var(--yellow)"
            d="M54 8L62 33L86 39L64 49L59 77L48 52L23 46L46 34Z"
          />
          <path d="M14 4L16 27M4 17L28 13" />
        </svg>
        <p className="role">
          {id ? 'Pengembang Junior & Kreator Roblox' : hero.title}
        </p>
        <p className="intro">
          {id
            ? 'Saya membuat situs web dan gim Roblox, dari tampilan awal hingga sistem di baliknya.'
            : hero.description}
        </p>
        <div className="actions">
          {hero.buttons.map((b, i) => (
            <a className={'press ' + b.variant} key={b.href} href={b.href}>
              {id ? (i ? 'Hubungi Saya' : 'Lihat Karya') : b.label}
              {i ? <Mail size={18} /> : <ArrowDown size={18} />}
            </a>
          ))}
        </div>
        <div className="follow">
          {id ? 'Ikuti saya' : hero.followLabel}
          <SocialLinks id={id} />
        </div>
      </div>
    </section>
  );
}
