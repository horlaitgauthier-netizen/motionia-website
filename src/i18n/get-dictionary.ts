import 'server-only';
import type { Locale } from './config';
import type { Dictionary } from './dictionaries/en';

// Dictionaries are loaded on the server only: they never reach the client bundle as a whole.
// Client components receive the strings they need as props.
const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import('./dictionaries/en').then((m) => m.en),
  fr: () => import('./dictionaries/fr').then((m) => m.fr),
};

export function getDictionary(locale: Locale): Promise<Dictionary> {
  return dictionaries[locale]();
}
