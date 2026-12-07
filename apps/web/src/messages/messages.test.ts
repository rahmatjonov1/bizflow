import { describe, expect, it } from 'vitest';
import en from './en.json';
import ru from './ru.json';
import uz from './uz.json';

type Tree = { [key: string]: string | Tree };

function flatten(tree: Tree, prefix = ''): Record<string, string> {
  return Object.entries(tree).reduce<Record<string, string>>((acc, [k, v]) => {
    const key = prefix ? `${prefix}.${k}` : k;
    return typeof v === 'string' ? { ...acc, [key]: v } : { ...acc, ...flatten(v, key) };
  }, {});
}

const placeholders = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

const source = flatten(en);
const locales = { uz: flatten(uz), ru: flatten(ru) };

describe('translation catalogs', () => {
  for (const [name, catalog] of Object.entries(locales)) {
    it(`${name} has exactly the same keys as en`, () => {
      expect(Object.keys(catalog).sort()).toEqual(Object.keys(source).sort());
    });

    it(`${name} has no empty strings`, () => {
      expect(Object.entries(catalog).filter(([, v]) => v.trim() === '')).toEqual([]);
    });

    it(`${name} keeps the same {placeholders} as en`, () => {
      for (const [key, value] of Object.entries(source)) {
        expect(placeholders(catalog[key] ?? ''), key).toEqual(placeholders(value));
      }
    });
  }
});
