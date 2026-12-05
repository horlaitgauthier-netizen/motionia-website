import { Check, GitBranch, Package, ShieldCheck } from 'lucide-react';
import type { Dictionary } from '@/i18n/dictionaries/en';
import { Section, SectionHeading } from '@/components/ui/section';

const optionIcons = [Package, GitBranch];

export function DeliveryModels({ delivery }: { delivery: Dictionary['delivery'] }) {
  return (
    <Section tone="raised" aria-labelledby="delivery-title">
      <SectionHeading id="delivery-title" eyebrow={delivery.eyebrow} title={delivery.title} text={delivery.text} />
      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {delivery.options.map((option, i) => {
          const Icon = optionIcons[i] ?? Package;
          return (
            <article key={option.title} className="surface flex flex-col rounded-3xl p-8">
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-line px-3 py-1 font-mono text-xs text-sky">{option.label}</span>
                <Icon aria-hidden className="size-6 text-subtle" strokeWidth={1.5} />
              </div>
              <h3 className="mt-6 text-2xl font-semibold">{option.title}</h3>
              <p className="mt-3 text-muted">{option.text}</p>
              <ul className="mt-7 space-y-3 border-t border-line pt-7">
                {option.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm">
                    <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-sky" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
      <p className="mt-8 flex items-start gap-3 rounded-2xl border border-success/25 bg-success/5 px-5 py-4 text-sm text-fg">
        <ShieldCheck aria-hidden className="size-5 shrink-0 text-success" />
        {delivery.guarantee}
      </p>
    </Section>
  );
}
