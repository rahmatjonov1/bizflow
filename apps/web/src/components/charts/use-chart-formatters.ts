'use client';

import { type NumberFormatOptions, useFormatter } from 'next-intl';

/** How x-axis values (ISO date strings) are labelled. */
export type XFormat = 'month' | 'day';

/**
 * Locale-aware formatters for chart axes and tooltips. Charts receive serializable
 * format options (not functions), so they can be configured from Server Components.
 */
export function useChartFormatters(xFormat: XFormat, numberFormat?: NumberFormatOptions) {
  const format = useFormatter();

  const formatX = (value: unknown) => {
    const date = new Date(String(value));
    if (Number.isNaN(date.getTime())) return String(value);
    return format.dateTime(
      date,
      xFormat === 'month' ? { month: 'short' } : { day: 'numeric', month: 'short' },
    );
  };

  const formatValue = (value: unknown) =>
    typeof value === 'number' ? format.number(value, numberFormat ?? {}) : String(value);

  const formatAxisValue = (value: unknown) =>
    typeof value === 'number'
      ? format.number(value, { notation: 'compact', maximumFractionDigits: 1 })
      : String(value);

  return { formatX, formatValue, formatAxisValue };
}
