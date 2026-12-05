import { cn } from '@/lib/cn';

/** MotionIA mark: two offset strokes suggesting motion converging into a validated path. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={cn('size-8', className)}>
      <defs>
        <linearGradient id="motionia-mark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#32A8FF" />
          <stop offset="1" stopColor="#6C63FF" />
        </linearGradient>
      </defs>
      <rect x="0.5" y="0.5" width="31" height="31" rx="9" fill="#111C2E" stroke="#25334A" />
      <path d="M7 21.5 12.5 10l4.5 9 4.5-9L25 21.5" fill="none" stroke="url(#motionia-mark)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <LogoMark />
      <span className="text-[1.05rem] font-semibold tracking-tight text-fg">
        Motion<span className="text-sky">IA</span>
      </span>
    </span>
  );
}
