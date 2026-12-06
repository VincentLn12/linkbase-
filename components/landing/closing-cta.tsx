import { InstagramIcon, LinkedInIcon, YouTubeIcon } from './social-icons';

const footerColumns = [
  {
    title: 'Product',
    links: [
      { label: 'Features', href: '#why' },
      { label: 'Pricing', href: '#' },
      { label: 'Templates', href: '#' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'FAQ', href: '#faq' },
      { label: 'Help center', href: '#' },
      { label: 'Contact', href: '#' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Terms', href: '#' },
      { label: 'Privacy', href: '#' },
      { label: 'Cookies', href: '#' },
    ],
  },
];

const socials = [
  { label: 'Instagram', Icon: InstagramIcon },
  { label: 'YouTube', Icon: YouTubeIcon },
  { label: 'LinkedIn', Icon: LinkedInIcon },
];

export function ClosingCta() {
  return (
    <section className="bg-plum px-5 pt-[104px] pb-10 sm:px-10">
      <div className="mx-auto mb-24 flex max-w-[680px] flex-col items-center text-center">
        <h2 className="display mb-5 text-[clamp(40px,6vw,64px)] text-lime">
          Claim your corner of the internet
        </h2>
        <p className="mb-8 text-lg leading-[1.45] text-blush">
          Your username is waiting. Grab it before someone else does.
        </p>
        <a
          href="#signup"
          className="inline-flex h-14 items-center rounded-full bg-lime px-8 text-[17px] font-semibold text-ink transition duration-[120ms] ease-out hover:bg-lime-600"
        >
          Get started for free
        </a>
      </div>

      <footer className="mx-auto max-w-[1200px] rounded-panel bg-neutral-0 p-[clamp(28px,4vw,48px)]">
        <div className="flex flex-wrap items-start justify-between gap-8">
          <div className="max-w-[280px]">
            <div className="display text-[28px]">Linkbase</div>
            <p className="mt-3 text-sm leading-[1.45] text-neutral-600">
              The link in bio for creators, shops and brands.
            </p>
          </div>
          <div className="flex flex-wrap gap-12 text-sm">
            {footerColumns.map((column) => (
              <div key={column.title} className="flex flex-col gap-2.5">
                <div className="text-[15px] font-semibold">{column.title}</div>
                {column.links.map((link) => (
                  <a key={link.label} href={link.href} className="text-neutral-600 hover:text-ink">
                    {link.label}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-200 pt-6 text-[13px] text-neutral-600">
          <span>© 2026 Linkbase</span>
          <div className="flex gap-2">
            {socials.map(({ label, Icon }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="flex size-11 items-center justify-center rounded-full bg-neutral-100 text-ink transition duration-[120ms] ease-out hover:bg-neutral-200"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </footer>
    </section>
  );
}
