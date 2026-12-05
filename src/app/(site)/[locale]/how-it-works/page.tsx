import { resolveLocale } from '@/i18n/server';
import { pageMetadata } from '@/lib/seo';
import { Container } from '@/components/ui/container';
import { PageHero } from '@/components/sections/page-hero';
import { ProcessDetailed } from '@/components/sections/process';
import { Principles } from '@/components/sections/principles';
import { DeliveryModels } from '@/components/sections/delivery-models';
import { CtaBanner } from '@/components/sections/cta-banner';

export async function generateMetadata({ params }: PageProps<'/[locale]/how-it-works'>) {
  const { locale, dict } = await resolveLocale(params);
  return pageMetadata(locale, 'howItWorks', dict);
}

export default async function HowItWorksPage({ params }: PageProps<'/[locale]/how-it-works'>) {
  const { locale, dict } = await resolveLocale(params);
  const { process } = dict;

  return (
    <>
      <PageHero {...process.hero} />
      <Container className="py-20 sm:py-24">
        <ProcessDetailed steps={process.steps} stepLabel={dict.common.step} />
      </Container>
      <Principles id="principles-title" tone="raised" title={process.principles.title} items={process.principles.items} />
      <DeliveryModels delivery={dict.delivery} />
      <CtaBanner locale={locale} dict={dict} />
    </>
  );
}
