import { resolveLocale } from '@/i18n/server';
import { pageMetadata } from '@/lib/seo';
import { Container } from '@/components/ui/container';
import { PageHero } from '@/components/sections/page-hero';
import { TechnologyGroups } from '@/components/sections/technology';
import { Principles } from '@/components/sections/principles';
import { CtaBanner } from '@/components/sections/cta-banner';

export async function generateMetadata({ params }: PageProps<'/[locale]/technology'>) {
  const { locale, dict } = await resolveLocale(params);
  return pageMetadata(locale, 'technology', dict);
}

export default async function TechnologyPage({ params }: PageProps<'/[locale]/technology'>) {
  const { locale, dict } = await resolveLocale(params);
  const { technology } = dict;

  return (
    <>
      <PageHero {...technology.hero} />
      <Container className="py-20 sm:py-24">
        <TechnologyGroups groups={technology.groups} />
      </Container>
      <Principles id="tech-principles-title" tone="raised" title={technology.principlesTitle} items={technology.principles} />
      <Container>
        <p className="mx-auto max-w-3xl pt-12 text-center text-xs leading-relaxed text-subtle">{technology.note}</p>
      </Container>
      <CtaBanner locale={locale} dict={dict} />
    </>
  );
}
