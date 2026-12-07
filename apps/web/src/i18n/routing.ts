import { defineRouting } from 'next-intl/routing';

export const locales = ['uz', 'ru', 'en'] as const;
export type Locale = (typeof locales)[number];

export const routing = defineRouting({
  locales,
  defaultLocale: 'uz',
  // Every URL carries its locale (/uz, /ru, /en) — explicit, cacheable, shareable.
  localePrefix: 'always',
});
