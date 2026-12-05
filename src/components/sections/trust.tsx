import type { Dictionary } from '@/i18n/dictionaries/en';
import { Section, SectionHeading } from '@/components/ui/section';
import { IconTile } from '@/components/ui/icon-tile';
import { iconAt, trustIcons } from './icons';

export function Trust({ trust }: { trust: Dictionary['home']['trust'] }) {
  return (
    <Section tone="raised" aria-labelledby="trust-title">
      <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <SectionHeading id="trust-title" eyebrow={trust.eyebrow} title={trust.title} text={trust.text} />
        <ul className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2">
          {trust.items.map((item, i) => (
            <li key={item.title} className="bg-ink-2 p-7">
              <IconTile icon={iconAt(trustIcons, i)} />
              <h3 className="mt-5 text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
