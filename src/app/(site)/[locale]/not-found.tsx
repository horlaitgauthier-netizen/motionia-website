import { locale as rootLocale } from 'next/root-params';
import { defaultLocale, hasLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { href } from '@/lib/routes';
import { ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/ui/container';

// not-found pages receive no params: the locale is read as a root parameter.
export default async function NotFound() {
  const value = await rootLocale();
  const locale = value && hasLocale(value) ? value : defaultLocale;
  const dict = await getDictionary(locale);

  return (
    <Container className="flex min-h-[60vh] flex-col items-start justify-center py-24">
      <p className="font-mono text-sm text-sky">404</p>
      <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">{dict.notFound.title}</h1>
      <p className="mt-4 text-lg text-muted">{dict.notFound.text}</p>
      <ButtonLink href={href(locale, 'home')} size="lg" className="mt-10" arrow>
        {dict.notFound.back}
      </ButtonLink>
    </Container>
  );
}
