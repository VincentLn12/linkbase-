import type { FieldErrors } from '@/lib/types/action-result';
import { LINK_TITLE_MAX, LINK_URL_MAX } from '@/lib/validation/link';

type LinkFieldsProps = {
  idPrefix: string;
  defaults: { title?: string; url?: string };
  errors: FieldErrors;
  compact?: boolean;
};

const fieldClasses = (hasError: boolean, compact: boolean) =>
  `w-full min-w-0 rounded-input border bg-neutral-0 px-4 text-base outline-none focus-visible:shadow-[inset_0_0_0_2px_var(--color-ink)] ${
    compact ? 'h-11' : 'h-[52px]'
  } ${hasError ? 'border-danger' : 'border-neutral-300'}`;

/** Title and URL inputs, shared by the add dialog and the inline row editor. */
export function LinkFields({ idPrefix, defaults, errors, compact = false }: LinkFieldsProps) {
  const titleError = errors.title?.[0];
  const urlError = errors.url?.[0];

  return (
    <>
      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${idPrefix}-title`} className={compact ? 'sr-only' : 'text-sm font-semibold'}>
          Title
        </label>
        <input
          id={`${idPrefix}-title`}
          name="title"
          type="text"
          defaultValue={defaults.title}
          placeholder="Link title, e.g. My podcast"
          maxLength={LINK_TITLE_MAX}
          required
          aria-invalid={titleError ? true : undefined}
          aria-describedby={titleError ? `${idPrefix}-title-error` : undefined}
          className={fieldClasses(Boolean(titleError), compact)}
        />
        {titleError && (
          <p id={`${idPrefix}-title-error`} className="text-sm text-danger">
            {titleError}
          </p>
        )}
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${idPrefix}-url`} className={compact ? 'sr-only' : 'text-sm font-semibold'}>
          URL
        </label>
        <input
          id={`${idPrefix}-url`}
          name="url"
          type="url"
          inputMode="url"
          defaultValue={defaults.url}
          placeholder="https://"
          maxLength={LINK_URL_MAX}
          required
          autoCapitalize="none"
          spellCheck={false}
          aria-invalid={urlError ? true : undefined}
          aria-describedby={urlError ? `${idPrefix}-url-error` : undefined}
          className={fieldClasses(Boolean(urlError), compact)}
        />
        {urlError && (
          <p id={`${idPrefix}-url-error`} className="text-sm text-danger">
            {urlError}
          </p>
        )}
      </div>
    </>
  );
}
