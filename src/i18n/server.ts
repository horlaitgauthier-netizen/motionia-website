import 'server-only';
import { notFound } from 'next/navigation';
import { hasLocale, type Locale } from './config';
import { getDictionary } from './get-dictionary';
import type { Dictionary } from './dictionaries/en';

/** Resolves the locale of a page from its params and loads its dictionary (404 for an unknown locale). */
export async function resolveLocale(
  params: Promise<{ locale: string }>,
): Promise<{ locale: Locale; dict: Dictionary }> {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  return { locale, dict: await getDictionary(locale) };
}
