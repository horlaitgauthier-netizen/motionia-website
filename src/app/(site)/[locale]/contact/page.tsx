import { MapPin } from 'lucide-react';
import { resolveLocale } from '@/i18n/server';
import { pageMetadata } from '@/lib/seo';
import { href } from '@/lib/routes';
import { ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { PageHero } from '@/components/sections/page-hero';
import { ContactForm } from '@/components/forms/contact-form';

export async function generateMetadata({ params }: PageProps<'/[locale]/contact'>) {
  const { locale, dict } = await resolveLocale(params);
  return pageMetadata(locale, 'contact', dict);
}

export default async function ContactPage({ params }: PageProps<'/[locale]/contact'>) {
  const { locale, dict } = await resolveLocale(params);
  const { contact } = dict;

  return (
    <>
      <PageHero {...contact.hero} />
      <Container className="grid gap-10 py-16 sm:py-20 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
        <div className="surface rounded-3xl p-6 sm:p-10">
          <ContactForm texts={{ contact, forms: dict.forms }} privacyHref={href(locale, 'privacy')} />
        </div>
        <aside className="space-y-6">
          <div className="glow-border rounded-3xl bg-linear-to-b from-ink-3 to-ink-2 p-7">
            <h2 className="text-xl font-semibold">{contact.aside.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">{contact.aside.text}</p>
            <ButtonLink href={href(locale, 'assessment')} className="mt-6" arrow>
              {contact.aside.cta}
            </ButtonLink>
          </div>
          <div className="surface rounded-3xl p-7">
            <h2 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-subtle">
              <MapPin aria-hidden className="size-4 text-sky" />
              {contact.aside.areaTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">{contact.aside.area}</p>
          </div>
        </aside>
      </Container>
    </>
  );
}
