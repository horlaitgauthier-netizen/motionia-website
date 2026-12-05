import type { ReactNode } from 'react';
import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/ui/section';

/** Hero for inner pages: eyebrow, h1 and intro on a subtle engineering grid. */
export function PageHero({ eyebrow, title, text, children }: { eyebrow?: string; title: string; text?: string; children?: ReactNode }) {
  return (
    <section aria-labelledby="page-title" className="relative overflow-hidden border-b border-line-soft">
      <div aria-hidden className="bg-grid absolute inset-0 -z-10" />
      <div aria-hidden className="absolute -right-40 -top-40 -z-10 size-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(108,99,255,0.16),transparent)]" />
      <Container className="animate-fade-up pb-16 pt-16 sm:pb-20 sm:pt-24">
        <SectionHeading as="h1" id="page-title" eyebrow={eyebrow} title={title} text={text} className="max-w-4xl" />
        {children}
      </Container>
    </section>
  );
}
