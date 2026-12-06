'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';

export function ClaimForm() {
  const [claimed, setClaimed] = useState(false);

  // Sign-up isn't built yet (see docs/auth.md), so the form only confirms locally.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setClaimed(true);
  }

  return (
    <div>
      <form
        id="signup"
        onSubmit={handleSubmit}
        className="flex max-w-[500px] flex-col gap-2 rounded-[20px] bg-neutral-0 p-2 focus-within:shadow-[0_0_0_2px_#fff,0_0_0_4px_#2665D6] sm:flex-row sm:rounded-full sm:p-1.5"
      >
        <label
          htmlFor="claim-handle"
          className="flex min-w-0 flex-1 items-center pl-[18px] text-base text-neutral-600"
        >
          <span className="whitespace-nowrap">linkbase.to/</span>
          <input
            id="claim-handle"
            name="handle"
            type="text"
            placeholder="yourname"
            aria-label="Choose your username"
            autoComplete="off"
            className="h-12 min-w-0 flex-1 bg-transparent px-1 text-ink outline-none focus-visible:shadow-none"
          />
        </label>
        <button
          type="submit"
          className="h-[52px] w-full cursor-pointer rounded-full bg-forest px-[26px] font-semibold whitespace-nowrap text-neutral-0 transition duration-[120ms] ease-out hover:bg-forest-700 active:scale-[0.98] sm:w-auto"
        >
          Claim your link
        </button>
      </form>
      {claimed && (
        <p role="status" className="mt-3.5 ml-[18px] text-sm font-semibold text-forest">
          Nice — check your inbox to finish signing up.
        </p>
      )}
      <p className="mt-3.5 ml-[18px] text-sm text-forest">Free forever. No card needed.</p>
    </div>
  );
}
