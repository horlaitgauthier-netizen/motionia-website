'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Menu, X } from 'lucide-react';
import { buttonClasses } from '@/components/ui/button';

type Props = {
  links: { href: string; label: string }[];
  cta: { href: string; label: string };
  labels: { open: string; close: string };
  languageSwitcher: ReactNode;
};

/**
 * Collapsible navigation for small screens. Closes on navigation and with Escape.
 * The panel is rendered in a portal: the header's backdrop-filter would otherwise become
 * the containing block of this fixed panel and squeeze it to the header's height.
 */
export function MobileNav({ links, cta, labels, languageSwitcher }: Props) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close the menu whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? labels.close : labels.open}
        className="inline-flex size-10 items-center justify-center rounded-full border border-line text-fg"
      >
        {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
      </button>
      {open && createPortal(
        <div
          id="mobile-menu"
          className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto border-t border-line bg-ink lg:hidden px-5 pb-10 pt-6 backdrop-blur-xl"
        >
          <ul className="flex flex-col">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={pathname === link.href ? 'page' : undefined}
                  className="block border-b border-line-soft py-4 text-lg text-fg aria-[current=page]:text-sky"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href={cta.href} className={buttonClasses('primary', 'lg', 'mt-8 w-full')}>
            {cta.label}
          </Link>
          <div className="mt-8">{languageSwitcher}</div>
        </div>,
        document.body,
      )}
    </div>
  );
}
