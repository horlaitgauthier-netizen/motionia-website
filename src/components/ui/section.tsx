import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Container } from './container';

type SectionProps = ComponentProps<'section'> & { tone?: 'default' | 'raised' };

/** A page section with consistent vertical rhythm. */
export function Section({ tone = 'default', className, children, ...props }: SectionProps) {
  return (
    <section
      className={cn(
        'relative py-20 sm:py-28',
        tone === 'raised' && 'border-y border-line-soft bg-ink-2/50',
        className,
      )}
      {...props}
    >
      <Container>{children}</Container>
    </section>
  );
}

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  text?: ReactNode;
  id?: string;
  align?: 'left' | 'center';
  as?: 'h1' | 'h2';
  className?: string;
};

/** Eyebrow + title + intro. The title id can label its section (aria-labelledby). */
export function SectionHeading({ eyebrow, title, text, id, align = 'left', as: Tag = 'h2', className }: SectionHeadingProps) {
  return (
    <div className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Tag
        id={id}
        className={cn(
          'font-semibold text-fg',
          Tag === 'h1' ? 'text-4xl leading-[1.05] sm:text-5xl lg:text-6xl' : 'text-3xl leading-tight sm:text-4xl',
        )}
      >
        {title}
      </Tag>
      {text && <p className="mt-5 text-lg leading-relaxed text-muted">{text}</p>}
    </div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-4 inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-sky">
      <span aria-hidden className="h-px w-6 bg-linear-to-r from-sky to-violet" />
      {children}
    </p>
  );
}
