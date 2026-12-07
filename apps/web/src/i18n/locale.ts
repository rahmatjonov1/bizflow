import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { type Locale, routing } from './routing';

export interface LocaleParams {
  params: Promise<{ locale: string }>;
}

/**
 * Narrows the `[locale]` route param to a supported Locale (404 otherwise) and enables
 * static rendering for the request. Call at the top of every page / generateMetadata.
 */
export async function resolveLocale(params: Promise<{ locale: string }>): Promise<Locale> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  return locale;
}
