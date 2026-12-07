import { DashboardRail } from '@/components/dashboard/dashboard-rail';

export default function DashboardLayout({ children }: LayoutProps<'/'>) {
  return (
    <div className="grid min-h-screen bg-neutral-50 pb-[72px] min-[820px]:grid-cols-[80px_minmax(0,1fr)] min-[820px]:pb-0 min-[1180px]:grid-cols-[96px_minmax(0,1fr)]">
      <DashboardRail />
      {children}
    </div>
  );
}
