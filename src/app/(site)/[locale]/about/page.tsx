import { resolveLocale } from '@/i18n/server';
import { pageMetadata } from '@/lib/seo';
import { Badge } from '@/components/ui/badge';
import { Section } from '@/components/ui/section';
import { PageHero } from '@/components/sections/page-hero';
import { Principles } from '@/components/sections/principles';
import { CtaBanner } from '@/components/sections/cta-banner';

export async function generateMetadata({ params }: PageProps<'/[locale]/about'>) {
  const { locale, dict } = await resolveLocale(params);
  return pageMetadata(locale, 'about', dict);
}

export default async function AboutPage({ params }: PageProps<'/[locale]/about'>) {
  const { locale, dict } = await resolveLocale(params);
  const { about } = dict;

  return (
    <>
      <PageHero {...about.hero} />

      <Section aria-label={about.hero.eyebrow}>
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <div className="space-y-6 text-xl leading-relaxed text-fg/90 sm:text-2xl sm:leading-relaxed">
            {about.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <aside aria-labelledby="markets-title" className="surface h-fit rounded-3xl p-7">
            <h2 id="markets-title" className="font-mono text-xs uppercase tracking-[0.16em] text-subtle">
              {about.marketsTitle}
            </h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {about.markets.map((market) => (
                <li key={market}>
                  <Badge className="text-sm text-fg">{market}</Badge>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Section>

      <Principles id="values-title" tone="raised" title={about.valuesTitle} items={about.values} />
      <CtaBanner locale={locale} dict={dict} />
    </>
  );
}
