import Home from '@/components/Home';
export const metadata = {
  alternates: { canonical: '/', languages: { en: '/', id: '/id' } },
};
export default function Page() {
  return <Home id={false} />;
}
