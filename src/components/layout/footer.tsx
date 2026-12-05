import Link from 'next/link';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries/en';
import { href, type PageKey } from '@/lib/routes';
import { Container } from '@/components/ui/container';
import { Logo } from './logo';

/** Copyright year, computed when the page is prerendered and cached with it. */
async function copyrightYear() {
  'use cache';
  return new Date().getFullYear();
}

export async function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const columns: { title: string; pages: PageKey[] }[] = [
    { title: dict.footer.explore, pages: ['solutions', 'howItWorks', 'technology'] },
    { title: dict.footer.company, pages: ['about', 'contact', 'privacy'] },
    { title: dict.footer.getStarted, pages: ['assessment'] },
  ];

  return (
    <footer className="border-t border-line-soft bg-ink-2/40">
      <Container className="grid gap-12 py-16 md:grid-cols-[1.4fr_3fr]">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-5 text-sm leading-relaxed text-muted">{dict.footer.summary}</p>
          <p className="mt-4 font-mono text-xs text-subtle">{dict.meta.tagline}</p>
        </div>
        <nav aria-label={dict.footer.navLabel} className="grid gap-10 sm:grid-cols-3">
        {columns.map((column) => (
          <div key={column.title}>
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-subtle">{column.title}</h2>
            <ul className="mt-4 space-y-3">
              {column.pages.map((page) => (
                <li key={page}>
                  <Link href={href(locale, page)} className="text-sm text-muted transition-colors hover:text-fg">
                    {dict.nav[page]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        </nav>
      </Container>
      <Container className="border-t border-line-soft py-6 text-xs text-subtle">
        © {await copyrightYear()} MotionIA. {dict.footer.rights}
      </Container>
    </footer>
  );
}
