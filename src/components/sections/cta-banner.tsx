import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries/en';
import { href } from '@/lib/routes';
import { ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/ui/container';

/** Closing call to action, shared by every page. */
export function CtaBanner({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { title, text } = dict.home.finalCta;
  return (
    <section aria-labelledby="cta-title" className="py-20 sm:py-28">
      <Container>
        <div className="glow-border relative overflow-hidden rounded-[2rem] bg-linear-to-br from-ink-3 via-ink-2 to-ink px-8 py-14 sm:px-14 sm:py-16">
          <div aria-hidden className="absolute -right-24 -top-24 size-96 rounded-full bg-[radial-gradient(closest-side,rgba(108,99,255,0.28),transparent)]" />
          <div aria-hidden className="absolute -bottom-32 left-10 size-96 rounded-full bg-[radial-gradient(closest-side,rgba(50,168,255,0.18),transparent)]" />
          <div className="relative max-w-2xl">
            <h2 id="cta-title" className="text-3xl font-semibold sm:text-4xl">
              {title}
            </h2>
            <p className="mt-4 text-lg text-muted">{text}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={href(locale, 'assessment')} size="lg" arrow>
                {dict.common.requestAssessment}
              </ButtonLink>
              <ButtonLink href={href(locale, 'contact')} size="lg" variant="secondary">
                {dict.common.contactUs}
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
