export function ClaimForm() {
  return (
    <div>
      {/* A plain GET form: it sends the handle to the sign-up page, no JavaScript needed. */}
      <form
        id="signup"
        action="/sign-up"
        method="get"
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
            autoCapitalize="none"
            spellCheck={false}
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
      <p className="mt-3.5 ml-[18px] text-sm text-forest">Free forever. No card needed.</p>
    </div>
  );
}
