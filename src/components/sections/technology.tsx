import type { Dictionary } from '@/i18n/dictionaries/en';
import { Badge } from '@/components/ui/badge';

type Groups = Dictionary['technology']['groups'];

/** Home page: the technology ecosystem as clean text badges (no logos, no implied partnership). */
export function TechnologyBadges({ groups }: { groups: Groups }) {
  const names = groups.flatMap((group) => group.items.map((item) => item.name));
  return (
    <ul className="mt-12 flex flex-wrap gap-3">
      {names.map((name) => (
        <li key={name}>
          <Badge className="px-4 py-2 font-mono text-sm text-fg">{name}</Badge>
        </li>
      ))}
    </ul>
  );
}

/** Technology page: grouped technologies with a short description each. */
export function TechnologyGroups({ groups }: { groups: Groups }) {
  return (
    <div className="space-y-14">
      {groups.map((group) => (
        <section key={group.title} aria-label={group.title}>
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-subtle">{group.title}</h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {group.items.map((item) => (
              <li key={item.name} className="surface rounded-2xl p-6">
                <p className="font-mono text-base font-medium text-fg">{item.name}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
