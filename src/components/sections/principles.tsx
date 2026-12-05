import { Section } from '@/components/ui/section';

type Item = { title: string; text: string };

/** A titled grid of short statements (principles, values). */
export function Principles({ id, title, items, tone }: { id: string; title: string; items: Item[]; tone?: 'default' | 'raised' }) {
  return (
    <Section tone={tone} aria-labelledby={id}>
      <h2 id={id} className="max-w-3xl text-3xl font-semibold sm:text-4xl">
        {title}
      </h2>
      <ul className={`mt-12 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 ${items.length % 3 === 0 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}>
        {items.map((item, i) => (
          <li key={item.title} className="bg-ink-2 p-7">
            <span className="font-mono text-xs text-sky">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="mt-3 text-lg font-semibold">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
