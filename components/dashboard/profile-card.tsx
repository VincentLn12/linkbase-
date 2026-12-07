type ProfileCardProps = {
  name: string;
  handle: string;
};

export function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const letters = parts.length > 1 ? `${parts[0]?.[0] ?? ''}${parts.at(-1)?.[0] ?? ''}` : (parts[0]?.slice(0, 2) ?? '');
  return letters.toUpperCase() || '?';
}

export function ProfileCard({ name, handle }: ProfileCardProps) {
  return (
    <div className="flex items-center gap-4 rounded-card border border-neutral-200 bg-neutral-0 p-5">
      <div
        aria-hidden="true"
        className="flex size-16 flex-none items-center justify-center rounded-full bg-blush text-[22px] font-bold text-plum"
      >
        {initialsOf(name)}
      </div>
      <div className="min-w-0 flex-1">
        <div className="truncate text-lg font-bold">@{handle}</div>
        <div className="truncate text-sm text-neutral-600">{name}</div>
      </div>
    </div>
  );
}
