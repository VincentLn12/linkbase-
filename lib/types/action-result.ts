/** Field name to its error messages, rendered inline next to the field. */
export type FieldErrors = Partial<Record<string, string[]>>;

/**
 * Result of a Server Action. Expected failures (invalid input, rate limited) are
 * returned, never thrown. `formError` is for failures that belong to no single field.
 */
export type ActionResult<T = null> =
  | { ok: true; data: T }
  | {
      ok: false;
      fieldErrors?: FieldErrors;
      formError?: string;
      /** Submitted non-secret values, so the form can refill itself. Never passwords. */
      values?: Record<string, string>;
    };
