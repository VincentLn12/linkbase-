import { ClosingCta } from '@/components/landing/closing-cta';
import { Faq } from '@/components/landing/faq';
import { Features } from '@/components/landing/features';
import { Hero } from '@/components/landing/hero';
import { SiteNav } from '@/components/landing/site-nav';

export default function Home() {
  return (
    <div className="overflow-x-hidden">
      <SiteNav />
      <main>
        <Hero />
        <Features />
        <Faq />
      </main>
      <ClosingCta />
    </div>
  );
}
