import { resolveLocale } from '@/i18n/server';
import { pageMetadata } from '@/lib/seo';
import { Container } from '@/components/ui/container';
import { PageHero } from '@/components/sections/page-hero';

export async function generateMetadata({ params }: PageProps<'/[locale]/privacy'>) {
  const { locale, dict } = await resolveLocale(params);
  return { ...pageMetadata(locale, 'privacy', dict), robots: { index: false } };
}

export default async function PrivacyPage({ params }: PageProps<'/[locale]/privacy'>) {
  const { dict } = await resolveLocale(params);
  const { privacy } = dict;

  return (
    <>
      <PageHero title={privacy.title} />
      <Container className="max-w-3xl py-16 sm:py-20">
        <div className="space-y-10">
          {privacy.sections.map((section) => (
            <section key={section.title} aria-label={section.title}>
              <h2 className="text-xl font-semibold">{section.title}</h2>
              <p className="mt-3 leading-relaxed text-muted">{section.text}</p>
            </section>
          ))}
        </div>
      </Container>
    </>
  );
}
