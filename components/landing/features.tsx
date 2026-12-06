import { ChartLine, ShoppingBag, Zap } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

type Feature = {
  title: string;
  body: string;
  icon: LucideIcon;
  badge: string;
};

const features: Feature[] = [
  {
    title: 'Live in a minute',
    body: 'Pick a username, add your links, and your page is ready to share. No website or code needed.',
    icon: Zap,
    badge: 'bg-lime text-forest',
  },
  {
    title: 'Sell from your bio',
    body: 'Add products and digital downloads, and get paid without sending fans somewhere else.',
    icon: ShoppingBag,
    badge: 'bg-blush text-plum',
  },
  {
    title: 'See what works',
    body: 'Track clicks and views on every link, so you know what your audience actually taps.',
    icon: ChartLine,
    badge: 'bg-cobalt text-neutral-0',
  },
];

export function Features() {
  return (
    <section id="why" aria-label="Why Linkbase" className="bg-neutral-0 px-5 py-[88px] sm:px-10">
      <div className="mx-auto grid max-w-[1200px] gap-4 lg:grid-cols-3 lg:gap-6">
        {features.map(({ title, body, icon: Icon, badge }) => (
          <div
            key={title}
            className="flex flex-col gap-3 rounded-card border border-neutral-200 bg-neutral-50 p-8"
          >
            <div className={`flex size-12 items-center justify-center rounded-full ${badge}`}>
              <Icon size={22} strokeWidth={1.75} aria-hidden />
            </div>
            <h2 className="mt-2 text-[22px] font-bold tracking-[-0.02em]">{title}</h2>
            <p className="leading-[1.45] text-neutral-600">{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
