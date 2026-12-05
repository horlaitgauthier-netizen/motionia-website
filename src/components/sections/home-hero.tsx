import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries/en';
import { href } from '@/lib/routes';
import { ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Eyebrow } from '@/components/ui/section';
import { WorkflowVisual } from './workflow-visual';

/** Highlights the part of a headline after its first comma: "Quality Engineering, *powered by AI.*" */
function Headline({ text }: { text: string }) {
  const cut = text.indexOf(', ');
  if (cut === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, cut + 1)} <span className="text-gradient">{text.slice(cut + 2)}</span>
    </>
  );
}

export function HomeHero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { hero, workflow } = dict.home;
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div aria-hidden className="bg-grid absolute inset-0 -z-10" />
      <div aria-hidden className="absolute left-1/2 top-0 -z-10 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(50,168,255,0.12),transparent)]" />

      <Container className="grid items-center gap-16 pb-20 pt-16 sm:pt-24 lg:grid-cols-[1.08fr_0.92fr] lg:pb-28">
        <div className="animate-fade-up">
          <Eyebrow>{hero.eyebrow}</Eyebrow>
          <h1 id="hero-title" className="text-[2.6rem] font-semibold leading-[1.04] sm:text-6xl lg:text-[4.1rem]">
            <Headline text={hero.title} />
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{hero.text}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href={href(locale, 'assessment')} size="lg" arrow>
              {dict.common.requestAssessment}
            </ButtonLink>
            <ButtonLink href={href(locale, 'solutions')} size="lg" variant="secondary">
              {dict.common.exploreSolutions}
            </ButtonLink>
          </div>
          <p className="mt-10 border-l-2 border-sky/50 pl-4 text-sm text-subtle">{hero.support}</p>
        </div>

        <WorkflowVisual workflow={workflow} />
      </Container>
    </section>
  );
}
