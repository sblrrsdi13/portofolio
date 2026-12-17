import SiteLayout, { metadata as base } from '../SiteLayout';
const title = 'Sabilarrusdi | Pengembang Web & Roblox';
const description =
  'Saya membuat situs web, permainan Roblox, sistem gim, dan antarmuka pengguna.';
export const metadata = {
  ...base,
  title: {
    default: title,
    template: '%s | Sabilarrusdi',
  },
  description,
  twitter: { ...base.twitter, title, description },
  openGraph: {
    ...base.openGraph,
    url: '/id',
    locale: 'id_ID',
    title,
    description,
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteLayout id={true}>{children}</SiteLayout>;
}
