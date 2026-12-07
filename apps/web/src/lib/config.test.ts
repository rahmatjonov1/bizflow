import { describe, expect, it } from 'vitest';
import { resolveApiUrl } from './config';

describe('resolveApiUrl', () => {
  it('falls back to the local API by default', () => {
    expect(resolveApiUrl(undefined)).toBe('http://localhost:4000');
    expect(resolveApiUrl('  ')).toBe('http://localhost:4000');
  });

  it('strips trailing slashes', () => {
    expect(resolveApiUrl('https://api.bizflow.test///')).toBe('https://api.bizflow.test');
  });

  it('rejects malformed or non-http URLs', () => {
    expect(() => resolveApiUrl('not a url')).toThrow();
    expect(() => resolveApiUrl('ftp://files.test')).toThrow(/http or https/);
  });
});
