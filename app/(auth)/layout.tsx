import Link from 'next/link';

export default function AuthLayout({ children }: LayoutProps<'/'>) {
  return (
    <div className="flex min-h-screen flex-col items-center bg-lime px-5 py-10 sm:px-10">
      <Link href="/" className="display mb-8 text-3xl text-ink no-underline">
        Linkbase
      </Link>
      <main className="w-full max-w-[460px]">{children}</main>
    </div>
  );
}
