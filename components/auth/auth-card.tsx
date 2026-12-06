import type { ReactNode } from 'react';

type AuthCardProps = {
  title: string;
  description: string;
  children: ReactNode;
};

export function AuthCard({ title, description, children }: AuthCardProps) {
  return (
    <div className="rounded-card bg-neutral-0 p-6 shadow-md sm:p-10">
      <h1 className="display text-4xl text-forest">{title}</h1>
      <p className="mt-3 mb-8 text-base text-neutral-600">{description}</p>
      {children}
    </div>
  );
}
