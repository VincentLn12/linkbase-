type ProfilePreviewProps = {
  handle: string;
};

/** Decorative phone on the onboarding art panel. It mirrors the handle being typed. */
export function ProfilePreview({ handle }: ProfilePreviewProps) {
  const shown = handle || 'yourname';

  return (
    <div className="w-full max-w-[220px] -rotate-4 rounded-device bg-ink p-2.5 shadow-[0_24px_64px_rgba(0,0,0,0.35)] lg:max-w-[300px]">
      <div className="flex flex-col items-center gap-2.5 rounded-panel bg-mist-100 px-[18px] pt-8 pb-7">
        <div className="flex size-[72px] items-center justify-center rounded-full bg-lime text-[26px] font-bold text-forest">
          {shown.charAt(0).toUpperCase()}
        </div>
        <div className="mt-1 max-w-full truncate text-[17px] font-bold">@{shown}</div>
        <div className="max-w-full truncate text-[13px] text-mist-600">linkbase.to/{shown}</div>
        <div className="mt-2 h-[46px] w-full rounded-link bg-neutral-0" />
        <div className="h-[46px] w-full rounded-link bg-neutral-0" />
        <div className="h-[46px] w-full rounded-link bg-neutral-0" />
      </div>
    </div>
  );
}
