import { describe, expect, it } from 'vitest';
import { parseEnv } from '../src/config/env.js';

const valid = { DATABASE_URL: 'postgresql://u:p@localhost:5432/db' };

describe('parseEnv', () => {
  it('applies defaults', () => {
    const env = parseEnv(valid);
    expect(env.PORT).toBe(4000);
    expect(env.NODE_ENV).toBe('development');
    expect(env.CORS_ORIGINS).toEqual(['http://localhost:3000']);
  });

  it('parses a comma-separated CORS list', () => {
    const env = parseEnv({ ...valid, CORS_ORIGINS: 'http://a.test, http://b.test' });
    expect(env.CORS_ORIGINS).toEqual(['http://a.test', 'http://b.test']);
  });

  it('fails fast when DATABASE_URL is missing', () => {
    expect(() => parseEnv({})).toThrow(/DATABASE_URL/);
  });

  it('rejects a non-PostgreSQL DATABASE_URL', () => {
    expect(() => parseEnv({ DATABASE_URL: 'mysql://x' })).toThrow(/PostgreSQL/);
  });

  it('does not leak secret values in the error message', () => {
    const secret = 'mysql://user:SUPERSECRET@host/db';
    expect(() => parseEnv({ DATABASE_URL: secret })).toThrow(
      expect.not.objectContaining({ message: expect.stringContaining('SUPERSECRET') }),
    );
  });
});
