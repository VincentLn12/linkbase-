import Link from 'next/link';

export function SiteNav() {
  return (
    <header className="bg-lime px-5 pt-5 sm:px-10">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 rounded-full bg-neutral-0 py-2.5 pr-2.5 pl-7 shadow-md"
      >
        <a href="#top" className="display text-2xl text-ink no-underline">
          Linkbase
        </a>
        <div className="hidden gap-7 text-[15px] font-medium lg:flex">
          <a href="#why" className="hover:text-neutral-700">
            Why Linkbase
          </a>
          <a href="#faq" className="hover:text-neutral-700">
            FAQ
          </a>
        </div>
        <div className="flex gap-2">
          <Link
            href="/sign-in"
            className="flex h-11 items-center rounded-full bg-neutral-100 px-5 text-[15px] font-semibold transition duration-[120ms] ease-out hover:bg-neutral-200"
          >
            Log in
          </Link>
          <a
            href="#signup"
            className="flex h-11 items-center rounded-full bg-ink px-5 text-[15px] font-semibold whitespace-nowrap text-neutral-0 transition duration-[120ms] ease-out hover:bg-[#2E2E2C]"
          >
            Sign up free
          </a>
        </div>
      </nav>
    </header>
  );
}
