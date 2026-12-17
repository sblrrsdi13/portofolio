import Home from '@/components/Home';
export const metadata = {
  alternates: { canonical: '/id', languages: { en: '/', id: '/id' } },
};
export default function Page() {
  return <Home id={true} />;
}
