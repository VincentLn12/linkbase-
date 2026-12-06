import type { ComponentProps } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'accent' | 'forest' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

type ButtonProps = ComponentProps<'button'> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-ink text-neutral-0 hover:bg-[#2E2E2C]',
  secondary: 'bg-neutral-100 text-ink hover:bg-neutral-200',
  outline: 'border-neutral-300 bg-neutral-0 text-ink hover:bg-neutral-50',
  accent: 'bg-lime text-ink hover:bg-lime-600',
  forest: 'bg-forest text-neutral-0 hover:bg-forest-700',
  ghost: 'bg-transparent text-ink hover:bg-neutral-100',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-sm gap-1.5',
  md: 'h-12 px-6 text-base gap-2',
  lg: 'h-[60px] px-8 text-lg gap-2.5',
};

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  type = 'button',
  className = '',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex cursor-pointer items-center justify-center rounded-full border-[1.5px] border-transparent font-medium whitespace-nowrap transition duration-[120ms] ease-out active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 ${variantClasses[variant]} ${sizeClasses[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    />
  );
}
