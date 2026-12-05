import Link from 'next/link';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries/en';
import { href, mainNav } from '@/lib/routes';
import { ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { LanguageSwitcher } from './language-switcher';
import { Logo } from './logo';
import { MobileNav } from './mobile-nav';
import { NavLink } from './nav-link';

export function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const links = mainNav.map((page) => ({ href: href(locale, page), label: dict.nav[page] }));
  const cta = { href: href(locale, 'assessment'), label: dict.nav.assessment };
  const switcher = (
    <LanguageSwitcher current={locale} label={dict.nav.language} switchTo={dict.nav.switchTo} />
  );

  return (
    <header className="sticky top-0 z-50 border-b border-line-soft bg-ink/75 backdrop-blur-xl">
      <Container className="flex h-16 items-center justify-between gap-6">
        <Link href={href(locale, 'home')} aria-label={`MotionIA, ${dict.nav.home}`} className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label={dict.nav.mainLabel} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <NavLink href={link.href}>{link.label}</NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          {switcher}
          <ButtonLink href={cta.href}>{cta.label}</ButtonLink>
        </div>

        <MobileNav
          links={links}
          cta={cta}
          labels={{ open: dict.nav.openMenu, close: dict.nav.closeMenu }}
          languageSwitcher={switcher}
        />
      </Container>
    </header>
  );
}
