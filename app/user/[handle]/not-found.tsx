import Link from 'next/link';

export default function ProfileNotFound() {
  return (
    <div className="min-h-screen bg-mist-400 px-6 py-[clamp(16px,4vw,48px)] max-[640px]:p-0">
      <main className="mx-auto flex max-w-[580px] flex-col items-center rounded-panel bg-mist-100 px-6 py-20 text-center max-[640px]:min-h-screen max-[640px]:rounded-none">
        <h1 className="text-[22px] font-bold tracking-[-0.02em]">This page doesn’t exist</h1>
        <p className="mt-2 max-w-[380px] text-[15px] leading-[1.45] text-mist-600">
          There’s no Linkbase with that username yet. It could be yours.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          <Link
            href="/sign-up"
            className="flex h-12 items-center rounded-full bg-ink px-6 font-semibold text-neutral-0 transition duration-[120ms] ease-out hover:bg-[#2E2E2C]"
          >
            Claim your link
          </Link>
          <Link
            href="/"
            className="flex h-12 items-center rounded-full bg-neutral-0 px-6 font-semibold text-ink transition duration-[120ms] ease-out hover:bg-neutral-50"
          >
            Go to Linkbase
          </Link>
        </div>
      </main>
    </div>
  );
}
