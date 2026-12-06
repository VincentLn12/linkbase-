import Link from 'next/link';

export function SignedOutActions() {
  return (
    <div className="flex gap-2">
      <Link
        href="/sign-in"
        className="flex h-11 items-center rounded-full bg-neutral-100 px-5 text-[15px] font-semibold transition duration-[120ms] ease-out hover:bg-neutral-200"
      >
        Log in
      </Link>
      <Link
        href="/sign-up"
        className="flex h-11 items-center rounded-full bg-ink px-5 text-[15px] font-semibold whitespace-nowrap text-neutral-0 transition duration-[120ms] ease-out hover:bg-[#2E2E2C]"
      >
        Sign up free
      </Link>
    </div>
  );
}
