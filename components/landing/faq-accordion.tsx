'use client';

import { useState } from 'react';

const faqs = [
  {
    q: 'What is Linkbase?',
    a: 'A single page that holds all your links, products and media. You share one short URL, linkbase.to/yourname, anywhere you have a bio.',
  },
  {
    q: 'Is it really free?',
    a: 'Yes. The core page, unlimited links and basic analytics are free forever. Pro adds custom themes and deeper insights for [YOUR PRICE].',
  },
  {
    q: 'Do I need a website?',
    a: 'No. Your Linkbase works on its own as a lightweight website, and you can connect your own domain later if you want one.',
  },
  {
    q: 'Which platforms does it work with?',
    a: 'Any of them. Paste your link into Instagram, TikTok, YouTube, X, LinkedIn, email signatures or a QR code.',
  },
  {
    q: 'Can I change my username later?',
    a: 'Yes. You can change it anytime from your settings; the old link redirects for 30 days.',
  },
  {
    q: 'Can I sell things from my page?',
    a: 'Yes. Add physical products or digital downloads and accept payments directly on your page.',
  },
];

export function FaqAccordion() {
  const [open, setOpen] = useState(0);

  return (
    <div className="flex flex-col gap-3">
      {faqs.map(({ q, a }, i) => {
        const isOpen = open === i;
        const panelId = `faq-panel-${i}`;
        return (
          <div key={q} className="overflow-hidden rounded-card bg-neutral-0">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex min-h-16 w-full cursor-pointer items-center justify-between gap-4 px-7 py-[22px] text-left text-lg font-semibold text-ink"
              >
                <span>{q}</span>
                <span
                  aria-hidden="true"
                  className="flex size-8 flex-none items-center justify-center rounded-full bg-neutral-100 text-xl font-medium"
                >
                  {isOpen ? '−' : '+'}
                </span>
              </button>
            </h3>
            {isOpen && (
              <p id={panelId} className="px-7 pb-6 leading-normal text-neutral-700">
                {a}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
