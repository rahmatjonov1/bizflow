const DEFAULT_API_URL = 'http://localhost:4000';

/** Normalizes the API base URL: falls back to the dev default and strips trailing slashes. */
export function resolveApiUrl(raw: string | undefined): string {
  const value = raw?.trim() || DEFAULT_API_URL;
  const url = new URL(value); // throws on malformed config — fail early
  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    throw new Error('NEXT_PUBLIC_API_URL must use http or https');
  }
  return value.replace(/\/+$/, '');
}

export const apiUrl = resolveApiUrl(process.env.NEXT_PUBLIC_API_URL);
