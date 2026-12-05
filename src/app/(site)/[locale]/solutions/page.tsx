import { resolveLocale } from '@/i18n/server';
import { pageMetadata } from '@/lib/seo';
import { Container } from '@/components/ui/container';
import { PageHero } from '@/components/sections/page-hero';
import { SolutionDetail } from '@/components/sections/solutions';
import { AssessmentOverview } from '@/components/sections/assessment-overview';
import { DeliveryModels } from '@/components/sections/delivery-models';
import { CtaBanner } from '@/components/sections/cta-banner';

export async function generateMetadata({ params }: PageProps<'/[locale]/solutions'>) {
  const { locale, dict } = await resolveLocale(params);
  return pageMetadata(locale, 'solutions', dict);
}

export default async function SolutionsPage({ params }: PageProps<'/[locale]/solutions'>) {
  const { locale, dict } = await resolveLocale(params);
  const { solutions } = dict;

  return (
    <>
      <PageHero {...solutions.hero}>
        <nav aria-label={solutions.hero.eyebrow} className="mt-10">
          <ul className="flex flex-wrap gap-2">
            {solutions.items.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="inline-flex rounded-full border border-line bg-ink-2/60 px-4 py-2 text-sm text-muted transition hover:border-sky/50 hover:text-fg">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      <Container className="space-y-6 py-20 sm:py-24">
        {solutions.items.map((solution, i) => (
          <SolutionDetail key={solution.id} solution={solution} index={i} capabilitiesLabel={solutions.capabilitiesLabel} />
        ))}
      </Container>

      <AssessmentOverview locale={locale} dict={dict} />
      <DeliveryModels delivery={dict.delivery} />
      <CtaBanner locale={locale} dict={dict} />
    </>
  );
}
