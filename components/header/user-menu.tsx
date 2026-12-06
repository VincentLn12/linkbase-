'use client';

import { ChevronDown, LayoutDashboard, LogOut } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';

import { signOutUser } from '@/lib/actions/auth';

type UserMenuProps = {
  name: string | null;
  handle: string | null;
  email: string;
};

const itemClasses =
  'flex h-11 w-full cursor-pointer items-center gap-3 rounded-input px-3 text-left text-[15px] font-medium transition duration-[120ms] ease-out hover:bg-neutral-100';

function getMenuItems(container: HTMLElement | null): HTMLElement[] {
  return Array.from(container?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []);
}

export function UserMenu({ name, handle, email }: UserMenuProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  const displayName = name?.trim() || email.split('@')[0] || 'Account';
  const initial = displayName.charAt(0).toUpperCase();

  // Listeners exist only while the menu is open.
  useEffect(() => {
    if (!open) {
      return;
    }

    function handlePointerDown(event: PointerEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [open]);

  // Move focus into the menu when it opens.
  useEffect(() => {
    if (open) {
      getMenuItems(containerRef.current)[0]?.focus();
    }
  }, [open]);

  function closeAndRestoreFocus() {
    setOpen(false);
    triggerRef.current?.focus();
  }

  function handleMenuKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const items = getMenuItems(containerRef.current);
    const currentIndex = items.indexOf(document.activeElement as HTMLElement);

    switch (event.key) {
      case 'Escape':
        event.preventDefault();
        closeAndRestoreFocus();
        break;
      case 'ArrowDown':
        event.preventDefault();
        items[(currentIndex + 1) % items.length]?.focus();
        break;
      case 'ArrowUp':
        event.preventDefault();
        items[(currentIndex - 1 + items.length) % items.length]?.focus();
        break;
      case 'Home':
        event.preventDefault();
        items[0]?.focus();
        break;
      case 'End':
        event.preventDefault();
        items[items.length - 1]?.focus();
        break;
      case 'Tab':
        setOpen(false);
        break;
    }
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-label="Account menu"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => setOpen((isOpen) => !isOpen)}
        onKeyDown={(event) => {
          if (event.key === 'Escape' && open) {
            setOpen(false);
          }
        }}
        className="flex h-11 cursor-pointer items-center gap-2 rounded-full bg-neutral-100 py-1 pr-3 pl-1 transition duration-[120ms] ease-out hover:bg-neutral-200"
      >
        <span
          aria-hidden
          className="flex size-9 items-center justify-center rounded-full bg-forest text-[15px] font-bold text-neutral-0"
        >
          {initial}
        </span>
        <ChevronDown
          aria-hidden
          size={16}
          className={`transition-transform duration-[120ms] ease-out ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div
          id={menuId}
          role="menu"
          aria-label="Account"
          onKeyDown={handleMenuKeyDown}
          className="absolute top-full right-0 z-50 mt-2 w-64 rounded-link bg-neutral-0 p-2 shadow-xl"
        >
          <div className="mb-1 border-b border-neutral-200 px-3 pt-2 pb-3">
            <p className="truncate text-[15px] font-semibold">{displayName}</p>
            {handle && <p className="truncate text-sm text-neutral-600">@{handle}</p>}
            <p className="truncate text-sm text-neutral-600">{email}</p>
          </div>
          <Link
            href="/dashboard"
            role="menuitem"
            onClick={() => setOpen(false)}
            className={itemClasses}
          >
            <LayoutDashboard aria-hidden size={18} />
            Dashboard
          </Link>
          <form action={signOutUser}>
            <button type="submit" role="menuitem" className={itemClasses}>
              <LogOut aria-hidden size={18} />
              Sign out
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
