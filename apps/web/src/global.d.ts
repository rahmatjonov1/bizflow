import type { routing } from '@/i18n/routing';
import type messages from '@/messages/en.json';

// Type-safe translations: unknown keys and wrong locales are compile errors.
declare module 'next-intl' {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    Messages: typeof messages;
  }
}
