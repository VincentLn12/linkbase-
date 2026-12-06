/** Copies the named string fields from a form, so a failed submit can refill the form. */
export function pickValues(formData: FormData, keys: string[]): Record<string, string> {
  const values: Record<string, string> = {};
  for (const key of keys) {
    const value = formData.get(key);
    if (typeof value === 'string') {
      values[key] = value;
    }
  }
  return values;
}
