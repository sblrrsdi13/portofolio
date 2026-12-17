'use client';
import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import {
  Menu,
  X,
  Sun,
  Moon,
  House,
  UserRound,
  Folder,
  BriefcaseBusiness,
  Mail,
  ArrowUpRight,
  ArrowUp,
} from 'lucide-react';
import { siteConfig as site } from '@/config/site';
import { SocialLinks } from '@/components/ui/SocialLinks';
const icons = [House, UserRound, Folder, BriefcaseBusiness, Mail];
export function Navbar({ id }: { id: boolean }) {
  const home = id ? '/id' : '/';
  const bar = useRef<HTMLSpanElement>(null);
  const back = useRef<HTMLAnchorElement>(null);
  const labels = ['Beranda', 'Tentang', 'Portofolio', 'Pengalaman', 'Kontak'];
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#home');
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const links = site.nav.map((item) => document.querySelector(item.href));
    function sync() {
      const distance = document.documentElement.scrollHeight - innerHeight;
      if (bar.current)
        bar.current.style.transform =
          'scaleX(' +
          Math.max(0, Math.min(1, scrollY / Math.max(1, distance))) +
          ')';
      if (back.current) back.current.hidden = scrollY < innerHeight * 0.8;
      const end =
        window.scrollY + innerHeight >=
        document.documentElement.scrollHeight - 2;
      let current = '#home';
      links.forEach((section, i) => {
        if (section && (end || section.getBoundingClientRect().top < 150))
          current = site.nav[i].href;
      });
      setActive(current);
    }
    function close() {
      setOpen(false);
    }
    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(document.body);
    window.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', close);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', sync);
      window.removeEventListener('resize', close);
    };
  }, [path]);
  function changeTheme() {
    const root = document.documentElement;
    root.dataset.theme = root.classList.toggle('dark') ? 'dark' : 'light';
    try {
      localStorage.setItem('theme', root.dataset.theme);
    } catch {
      /* Private browsing */
    }
  }
  return (
    <>
      <header
        onKeyDown={(e) => {
          if (e.key === 'Escape' && open) {
            setOpen(false);
            toggle.current?.focus();
          }
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
        }}
        onClick={(e) => {
          if ((e.target as Element).closest('a')) setOpen(false);
        }}
      >
        <Link className="brand" href={home + '#home'}>
          {site.brand}
        </Link>
        <button
          className="menu"
          ref={toggle}
          aria-expanded={open}
          aria-controls="links"
          aria-label={
            id
              ? open
                ? 'Tutup menu'
                : 'Buka menu'
              : open
                ? 'Close menu'
                : 'Open menu'
          }
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="links"
          aria-label={id ? 'Utama' : 'Primary'}
          className={open ? 'expanded' : ''}
        >
          {site.nav.map(({ href, label }, i) => {
            const Icon = icons[i] ?? Folder;
            return (
              <a
                key={href}
                href={home + href}
                aria-current={
                  (path === home ? active : '#portfolio') === href
                    ? 'location'
                    : undefined
                }
              >
                <Icon size={16} />
                {id ? labels[i] : label}
              </a>
            );
          })}
          <SocialLinks id={id} />
        </nav>
        <a
          className="language"
          href={id ? path.slice(3) || '/' : '/id' + (path === '/' ? '' : path)}
          hrefLang={id ? 'en' : 'id'}
          lang={id ? 'en' : 'id'}
          aria-label={id ? 'Switch to English' : 'Beralih ke bahasa Indonesia'}
          onClick={(e) => {
            e.currentTarget.hash = location.hash;
          }}
        >
          {id ? 'EN' : 'ID'}
        </a>
        <button
          className="theme"
          aria-label={id ? 'Ganti tema' : 'Toggle light and dark mode'}
          onClick={changeTheme}
        >
          <Sun size={21} />
          <Moon size={21} />
        </button>
        <a className="press" href={home + site.navCta.href}>
          {id ? 'Hubungi' : site.navCta.label}
          <ArrowUpRight size={18} />
        </a>
        <span ref={bar} aria-hidden className="pencil" />
      </header>
      <a
        ref={back}
        hidden
        href="#top"
        className="back-top"
        aria-label={id ? 'Ke atas' : 'Back to top'}
      >
        <ArrowUp />
      </a>
    </>
  );
}
