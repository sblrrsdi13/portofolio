import SiteLayout, { metadata as base } from '../SiteLayout';
export const metadata = base;
export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteLayout id={false}>{children}</SiteLayout>;
}
