import { describe, expect, it } from 'vitest';
import en from '@/messages/en.json';
import { findActiveNavItem, isNavItemActive, navGroups, navItems } from './nav-config';

describe('isNavItemActive', () => {
  it('matches the dashboard only on the exact root path', () => {
    expect(isNavItemActive('/', '/')).toBe(true);
    expect(isNavItemActive('/products', '/')).toBe(false);
  });

  it('matches a section and its sub-routes, but not lookalike prefixes', () => {
    expect(isNavItemActive('/sales', '/sales')).toBe(true);
    expect(isNavItemActive('/sales/123', '/sales')).toBe(true);
    expect(isNavItemActive('/sales-archive', '/sales')).toBe(false);
  });
});

describe('navigation config', () => {
  it('has unique keys and hrefs', () => {
    expect(new Set(navItems.map((i) => i.key)).size).toBe(navItems.length);
    expect(new Set(navItems.map((i) => i.href)).size).toBe(navItems.length);
  });

  it('has a translation for every item and group', () => {
    const nav = en.Nav as Record<string, string>;
    for (const g of navGroups) expect(nav[g.key], g.key).toBeTruthy();
    for (const i of navItems) expect(nav[i.key], i.key).toBeTruthy();
  });

  it('finds the active item for a nested path', () => {
    expect(findActiveNavItem('/inventory/movements')?.key).toBe('inventory');
    expect(findActiveNavItem('/unknown')).toBeUndefined();
  });
});
