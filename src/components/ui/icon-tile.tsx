import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/cn';

/** A small square tile holding an icon, used on cards. */
export function IconTile({ icon: Icon, className }: { icon: LucideIcon; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex size-11 items-center justify-center rounded-xl border border-line bg-linear-to-br from-sky/15 to-violet/15 text-sky',
        className,
      )}
    >
      <Icon aria-hidden className="size-5" strokeWidth={1.75} />
    </span>
  );
}
