import { resolveLocale } from '@/i18n/server';
import { pageMetadata } from '@/lib/seo';
import { href } from '@/lib/routes';
import { ButtonLink } from '@/components/ui/button';
import { Section, SectionHeading } from '@/components/ui/section';
import { HomeHero } from '@/components/sections/home-hero';
import { Trust } from '@/components/sections/trust';
import { SolutionsGrid } from '@/components/sections/solutions';
import { ProcessTimeline } from '@/components/sections/process';
import { AssessmentOverview } from '@/components/sections/assessment-overview';
import { DeliveryModels } from '@/components/sections/delivery-models';
import { TechnologyBadges } from '@/components/sections/technology';
import { CtaBanner } from '@/components/sections/cta-banner';

export async function generateMetadata({ params }: PageProps<'/[locale]'>) {
  const { locale, dict } = await resolveLocale(params);
  return pageMetadata(locale, 'home', dict);
}

export default async function HomePage({ params }: PageProps<'/[locale]'>) {
  const { locale, dict } = await resolveLocale(params);
  const { home } = dict;

  return (
    <>
      <HomeHero locale={locale} dict={dict} />
      <Trust trust={home.trust} />

      <Section aria-labelledby="solutions-title">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id="solutions-title" {...home.solutions} />
          <ButtonLink href={href(locale, 'solutions')} variant="secondary" arrow>
            {dict.common.exploreSolutions}
          </ButtonLink>
        </div>
        <SolutionsGrid locale={locale} dict={dict} />
      </Section>

      <Section tone="raised" aria-labelledby="process-title">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id="process-title" {...home.process} />
          <ButtonLink href={href(locale, 'howItWorks')} variant="secondary" arrow>
            {dict.common.seeHowItWorks}
          </ButtonLink>
        </div>
        <ProcessTimeline steps={dict.process.steps} stepLabel={dict.common.step} />
      </Section>

      <AssessmentOverview locale={locale} dict={dict} />
      <DeliveryModels delivery={dict.delivery} />

      <Section aria-labelledby="technology-title">
        <SectionHeading id="technology-title" {...home.technology} />
        <TechnologyBadges groups={dict.technology.groups} />
        <ButtonLink href={href(locale, 'technology')} variant="ghost" arrow className="mt-8 px-0">
          {dict.common.learnMore}
        </ButtonLink>
      </Section>

      <CtaBanner locale={locale} dict={dict} />
    </>
  );
}
