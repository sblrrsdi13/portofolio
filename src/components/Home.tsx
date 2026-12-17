import { About } from '@/components/sections/About';
import { Contact } from '@/components/sections/Contact';
import { Experience } from '@/components/sections/Experience';
import { Hero } from '@/components/sections/Hero';
import { Portfolio } from '@/components/sections/Portfolio';
import { Testimonials } from '@/components/sections/Testimonials';

export default function Home({ id }: { id: boolean }) {
  return (
    <main>
      <Hero id={id} />
      <About id={id} />
      <Portfolio id={id} />
      <Experience id={id} />
      <Testimonials id={id} />
      <Contact id={id} />
    </main>
  );
}
