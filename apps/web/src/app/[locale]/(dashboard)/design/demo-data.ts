/**
 * Illustrative, deterministic values for previewing chart styles on the design-system page.
 * Not business data — the page labels these charts as demo data.
 */

const BASE_DATE = Date.UTC(2026, 10, 1); // 1 Nov 2026
const DAY = 86_400_000;

export const demoDailyRevenue = Array.from({ length: 30 }, (_, i) => ({
  date: new Date(BASE_DATE + i * DAY).toISOString().slice(0, 10),
  revenue: Math.round(4_000_000 + 1_200_000 * Math.sin(i / 3.2) + 45_000 * i),
}));

export const demoMonthlyRevenue = Array.from({ length: 12 }, (_, m) => ({
  month: `2026-${String(m + 1).padStart(2, '0')}-01`,
  thisYear: Math.round(95 + 30 * Math.sin(m / 1.8) + 4 * m) * 1_000_000,
  lastYear: Math.round(80 + 22 * Math.sin(m / 1.8 + 0.6) + 3 * m) * 1_000_000,
}));
