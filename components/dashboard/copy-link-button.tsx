'use client';

import { Check, Copy } from 'lucide-react';
import { useState } from 'react';

const RESET_MS = 2000;

export function CopyLinkButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), RESET_MS);
    } catch {
      // Clipboard access can be blocked; the address stays visible to copy by hand.
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? 'Copied' : 'Copy link'}
      className="flex size-8 flex-none cursor-pointer items-center justify-center rounded-full bg-neutral-0 transition duration-[120ms] ease-out hover:bg-neutral-50"
    >
      {copied ? <Check size={15} strokeWidth={2} aria-hidden /> : <Copy size={15} strokeWidth={1.75} aria-hidden />}
      <span role="status" className="sr-only">
        {copied ? 'Link copied' : ''}
      </span>
    </button>
  );
}
