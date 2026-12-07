import { ChartLine, Link2, LogOut, Palette, ShoppingBag } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Link from 'next/link';

import { signOutUser } from '@/lib/actions/auth';

type NavItem = { label: string; icon: LucideIcon; href?: string };

// Only Links exists today. The others are shown, as in the design, but can't be used yet.
const navItems: NavItem[] = [
  { label: 'Links', icon: Link2, href: '/dashboard' },
  { label: 'Shop', icon: ShoppingBag },
  { label: 'Design', icon: Palette },
  { label: 'Insights', icon: ChartLine },
];

const itemClasses = 'flex min-w-14 flex-col items-center gap-1 rounded-link px-1 py-2 text-ink';
const labelClasses = 'text-[11px] font-medium min-[820px]:max-[1179px]:sr-only';

export function DashboardRail() {
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-10 flex h-[72px] items-center justify-around border-t border-neutral-200 bg-neutral-0 px-2 min-[820px]:sticky min-[820px]:top-0 min-[820px]:h-screen min-[820px]:flex-col min-[820px]:justify-start min-[820px]:gap-1.5 min-[820px]:border-t-0 min-[820px]:border-r min-[820px]:px-0 min-[820px]:py-5"
    >
      <Link href="/dashboard" className="display mb-[18px] hidden text-[22px] text-ink no-underline min-[820px]:block">
        Lb
      </Link>

      {navItems.map(({ label, icon: Icon, href }) =>
        href ? (
          <Link key={label} href={href} aria-current="page" className={`${itemClasses} bg-neutral-100`}>
            <Icon size={22} strokeWidth={1.75} aria-hidden />
            <span className={labelClasses}>{label}</span>
          </Link>
        ) : (
          <span key={label} aria-disabled="true" title={`${label} is coming soon`} className={`${itemClasses} opacity-40`}>
            <Icon size={22} strokeWidth={1.75} aria-hidden />
            <span className={labelClasses}>{label}</span>
            <span className="sr-only">(coming soon)</span>
          </span>
        ),
      )}

      <form action={signOutUser} className="min-[820px]:mt-auto">
        <button type="submit" className={`${itemClasses} cursor-pointer transition duration-[120ms] ease-out hover:bg-neutral-100`}>
          <LogOut size={22} strokeWidth={1.75} aria-hidden />
          <span className={labelClasses}>Sign out</span>
        </button>
      </form>
    </nav>
  );
}
