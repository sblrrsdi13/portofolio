import { siteConfig } from '@/config/site';
export function WelcomeScreen({ id }: { id: boolean }) {
  const { title, subtitle, domain, durationMs } = siteConfig.welcome;
  return (
    <aside
      className="welcome"
      style={{ animationDuration: durationMs + 'ms' }}
      aria-hidden="true"
    >
      {id ? 'Selamat datang di portofolio saya' : title + ' ' + subtitle}
      <br />
      {domain}
    </aside>
  );
}
