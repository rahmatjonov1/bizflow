import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

// Next.js 16 "proxy" (formerly middleware): detects the locale and redirects / → /uz etc.
export default createMiddleware(routing);

export const config = {
  // Skip Next internals, API routes and files with an extension (images, favicon...).
  matcher: '/((?!api|_next|_vercel|.*\\..*).*)',
};
