import {
  ChartColumn,
  LayoutDashboard,
  type LucideIcon,
  Package,
  Palette,
  Settings,
  ShoppingCart,
  UserCog,
  Users,
  Wallet,
  Warehouse,
} from 'lucide-react';

/** Keys double as translation keys in the `Nav` namespace. */
export type NavKey =
  | 'dashboard'
  | 'products'
  | 'inventory'
  | 'sales'
  | 'customers'
  | 'expenses'
  | 'reports'
  | 'employees'
  | 'settings'
  | 'design';

export type NavGroupKey = 'groupMain' | 'groupOperations' | 'groupManagement' | 'groupSystem';

export interface NavItem {
  key: NavKey;
  href: `/${string}`;
  icon: LucideIcon;
  /** Roadmap phase that implements this section; set while it is still a placeholder. */
  plannedPhase?: number;
}

export interface NavGroup {
  key: NavGroupKey;
  items: NavItem[];
}

export const navGroups: NavGroup[] = [
  {
    key: 'groupMain',
    items: [{ key: 'dashboard', href: '/', icon: LayoutDashboard }],
  },
  {
    key: 'groupOperations',
    items: [
      { key: 'products', href: '/products', icon: Package, plannedPhase: 3 },
      { key: 'inventory', href: '/inventory', icon: Warehouse, plannedPhase: 3 },
      { key: 'sales', href: '/sales', icon: ShoppingCart, plannedPhase: 4 },
      { key: 'customers', href: '/customers', icon: Users, plannedPhase: 4 },
    ],
  },
  {
    key: 'groupManagement',
    items: [
      { key: 'expenses', href: '/expenses', icon: Wallet, plannedPhase: 5 },
      { key: 'reports', href: '/reports', icon: ChartColumn, plannedPhase: 5 },
      { key: 'employees', href: '/employees', icon: UserCog, plannedPhase: 2 },
    ],
  },
  {
    key: 'groupSystem',
    items: [
      { key: 'settings', href: '/settings', icon: Settings, plannedPhase: 2 },
      { key: 'design', href: '/design', icon: Palette },
    ],
  },
];

export const navItems: NavItem[] = navGroups.flatMap((g) => g.items);

/** Sections that render the "coming soon" placeholder page. */
export const placeholderItems = navItems.filter((i) => i.plannedPhase !== undefined);

/** `/` matches only itself; other items also match their sub-routes. */
export function isNavItemActive(pathname: string, href: string): boolean {
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function findActiveNavItem(pathname: string): NavItem | undefined {
  return navItems.find((i) => isNavItemActive(pathname, i.href));
}
