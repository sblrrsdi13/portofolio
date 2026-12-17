import { siteConfig } from '@/config/site';

export function Footer({ id }: { id: boolean }) {
  return (
    <footer>
      <p>
        &copy; {siteConfig.copyrightYear} {siteConfig.name}.{' '}
        {id ? 'Hak cipta dilindungi.' : 'All rights reserved.'}
      </p>
    </footer>
  );
}
