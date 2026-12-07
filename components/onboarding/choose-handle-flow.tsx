'use client';

import { CircleCheck } from 'lucide-react';
import { useActionState, useEffect, useState } from 'react';

import { checkHandleAvailability, claimHandle } from '@/lib/actions/handle';
import type { HandleAvailability } from '@/lib/actions/handle';
import { handleSchema } from '@/lib/validation/handle';
import { suggestHandles } from '@/lib/validation/suggest-handles';

import { ProfilePreview } from './profile-preview';

const CHECK_DELAY_MS = 300;
const RULES_HINT = 'Use 3–30 lowercase letters, numbers, hyphens or underscores.';

type ChooseHandleFlowProps = {
  defaultHandle: string;
  name: string;
};

type Status =
  | { kind: 'idle' }
  | { kind: 'checking' }
  | { kind: 'result'; handle: string; result: HandleAvailability };

export function ChooseHandleFlow({ defaultHandle, name }: ChooseHandleFlowProps) {
  const [state, formAction, isPending] = useActionState(claimHandle, null);
  const failure = state && !state.ok ? state : null;
  const [handle, setHandle] = useState(failure?.values?.handle ?? defaultHandle);
  const [status, setStatus] = useState<Status>({ kind: 'idle' });

  const parsed = handleSchema.safeParse(handle);

  useEffect(() => {
    if (!handle || !parsed.success) {
      return;
    }
    let cancelled = false;
    const timer = setTimeout(async () => {
      setStatus({ kind: 'checking' });
      const result = await checkHandleAvailability(handle);
      if (!cancelled) {
        setStatus({ kind: 'result', handle, result });
      }
    }, CHECK_DELAY_MS);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [handle, parsed.success]);

  const submitError = failure?.fieldErrors?.handle?.[0] ?? failure?.formError;
  const current = status.kind === 'result' && status.handle === handle ? status.result : null;
  const isAvailable = parsed.success && current?.status === 'available';

  let message = RULES_HINT;
  let tone: 'neutral' | 'ok' | 'error' = 'neutral';
  if (handle && !parsed.success) {
    message = parsed.error.issues[0]?.message ?? RULES_HINT;
    tone = 'error';
  } else if (submitError && handle === failure?.values?.handle && !current) {
    message = submitError;
    tone = 'error';
  } else if (current?.status === 'available') {
    message = `linkbase.to/${handle} is available`;
    tone = 'ok';
  } else if (current) {
    message = current.message;
    tone = 'error';
  } else if (handle) {
    message = 'Checking…';
  }

  const suggestions = suggestHandles(handle || name);

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <main className="flex flex-col px-5 py-8 sm:px-[clamp(24px,6vw,96px)] sm:py-10">
        <div className="flex items-center justify-between gap-4">
          <span className="display text-2xl">Linkbase</span>
          <span className="text-sm text-neutral-600">Last step</span>
        </div>
        <div aria-hidden="true" className="mt-5 h-1 rounded-full bg-ink" />

        <form action={formAction} noValidate className="my-auto flex w-full max-w-[440px] flex-col py-14">
          <h1 className="display text-[clamp(36px,5vw,52px)]">Welcome to Linkbase!</h1>
          <p className="mt-4 mb-8 text-[17px] leading-[1.45] text-neutral-600">
            Choose your username. This is your public address, so pick one you’re happy to share.
          </p>

          <label htmlFor="handle" className="mb-2 text-sm font-semibold">
            Username
          </label>
          <div className="flex h-14 items-center rounded-input bg-neutral-100 px-4 text-[17px] focus-within:shadow-[inset_0_0_0_2px_#0C0C0C]">
            <span className="whitespace-nowrap text-neutral-600">linkbase.to/</span>
            <input
              id="handle"
              name="handle"
              type="text"
              value={handle}
              onChange={(event) => setHandle(event.target.value.toLowerCase().replace(/\s/g, ''))}
              autoComplete="username"
              autoCapitalize="none"
              spellCheck={false}
              maxLength={30}
              aria-describedby="handle-status"
              aria-invalid={tone === 'error'}
              className="h-full min-w-0 flex-1 bg-transparent px-0.5 text-ink outline-none focus-visible:shadow-none"
            />
            {isAvailable && <CircleCheck size={22} strokeWidth={2} className="text-success" aria-hidden />}
          </div>
          <p
            id="handle-status"
            role="status"
            className={`mt-2.5 text-sm font-medium ${
              tone === 'ok' ? 'text-success' : tone === 'error' ? 'text-danger' : 'text-neutral-600'
            }`}
          >
            {message}
          </p>

          {suggestions.length > 0 && (
            <div className="mt-6">
              <div className="mb-2.5 text-sm text-neutral-600">Suggestions</div>
              <div className="flex flex-wrap gap-2">
                {suggestions.map((idea) => (
                  <button
                    key={idea}
                    type="button"
                    onClick={() => setHandle(idea)}
                    className="h-11 cursor-pointer rounded-full border border-neutral-300 bg-neutral-0 px-[18px] text-[15px] transition duration-[120ms] ease-out hover:bg-neutral-50"
                  >
                    {idea}
                  </button>
                ))}
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={!isAvailable || isPending}
            className="mt-10 h-14 cursor-pointer rounded-full bg-ink text-[17px] font-semibold text-neutral-0 transition duration-[120ms] ease-out hover:bg-[#2E2E2C] active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-neutral-200 disabled:text-neutral-500 disabled:active:scale-100"
          >
            {isPending ? 'Saving…' : 'Continue'}
          </button>
          <p className="mt-5 text-center text-[13px] leading-normal text-neutral-600">
            By continuing, you agree to the <a href="#" className="underline">Terms</a> and{' '}
            <a href="#" className="underline">Privacy notice</a>.
          </p>
        </form>
      </main>

      <aside
        aria-hidden="true"
        className="-order-1 hidden flex-col items-center justify-center gap-10 bg-plum px-6 py-8 sm:flex lg:order-none lg:min-h-screen lg:p-14"
      >
        <ProfilePreview handle={parsed.success ? parsed.data : handle} />
        <p className="display hidden max-w-[420px] text-center text-4xl text-lime lg:block">
          Your page, live in a minute.
        </p>
      </aside>
    </div>
  );
}
