import { resolveLocale } from '@/i18n/server';
import { pageMetadata } from '@/lib/seo';
import { href } from '@/lib/routes';
import { Container } from '@/components/ui/container';
import { PageHero } from '@/components/sections/page-hero';
import { AssessmentForm } from '@/components/forms/assessment-form';

export async function generateMetadata({ params }: PageProps<'/[locale]/request-an-assessment'>) {
  const { locale, dict } = await resolveLocale(params);
  return pageMetadata(locale, 'assessment', dict);
}

export default async function AssessmentPage({ params }: PageProps<'/[locale]/request-an-assessment'>) {
  const { locale, dict } = await resolveLocale(params);
  const { assessmentForm } = dict;

  return (
    <>
      <PageHero {...assessmentForm.hero}>
        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-subtle">
          {dict.assessment.outputs.slice(0, 4).map((output) => (
            <li key={output} className="flex items-center gap-2">
              <span aria-hidden className="size-1.5 rounded-full bg-sky" />
              {output}
            </li>
          ))}
        </ul>
      </PageHero>
      <Container className="py-16 sm:py-20">
        <AssessmentForm texts={{ assessment: assessmentForm, forms: dict.forms }} privacyHref={href(locale, 'privacy')} locale={locale} />
      </Container>
    </>
  );
}
