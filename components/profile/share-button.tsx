'use client';

import { Share } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const TOAST_MS = 1800;

export function ShareButton({ handle }: { handle: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function share() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: `@${handle} on Linkbase`, url });
        return;
      } catch {
        // Cancelled or blocked: fall back to copying.
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), TOAST_MS);
    } catch {
      // Clipboard blocked; nothing else to do.
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={share}
        aria-label="Share this page"
        className="absolute top-4 right-4 flex size-11 cursor-pointer items-center justify-center rounded-full bg-neutral-0 shadow-[0_1px_3px_rgba(12,12,12,0.06)]"
      >
        <Share size={18} strokeWidth={1.75} aria-hidden />
      </button>
      <div role="status" className="absolute top-[68px] right-4">
        {copied && (
          <span className="block rounded-full bg-ink px-3.5 py-2 text-[13px] font-medium text-neutral-0">Link copied</span>
        )}
      </div>
    </>
  );
}
