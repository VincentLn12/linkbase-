import type { ComponentProps } from 'react';

type InputProps = Omit<ComponentProps<'input'>, 'id'> & {
  id: string;
  label: string;
  error?: string;
  hint?: string;
};

export function Input({ id, label, error, hint, className = '', ...props }: InputProps) {
  const messageId = `${id}-message`;
  const message = error ?? hint;

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-medium">
        {label}
      </label>
      <div
        className={`flex h-14 items-center rounded-input bg-neutral-100 px-4 ${
          error
            ? 'shadow-[inset_0_0_0_2px_var(--color-danger)]'
            : 'focus-within:shadow-[inset_0_0_0_2px_var(--color-ink)]'
        }`}
      >
        <input
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={message ? messageId : undefined}
          className="min-w-0 flex-1 bg-transparent text-lg outline-none placeholder:text-neutral-600 focus-visible:shadow-none"
          {...props}
        />
      </div>
      {message && (
        <p id={messageId} className={`mt-2 text-sm ${error ? 'text-danger' : 'text-neutral-600'}`}>
          {message}
        </p>
      )}
    </div>
  );
}
