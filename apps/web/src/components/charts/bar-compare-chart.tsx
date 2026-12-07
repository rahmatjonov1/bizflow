'use client';

import type { NumberFormatOptions } from 'next-intl';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { cn } from '@/lib/utils';
import { useChartFormatters, type XFormat } from './use-chart-formatters';

type Row = Record<string, string | number>;

export interface BarSeries {
  key: string;
  label: string;
  /** Categorical slot — assign in fixed order (1, 2, 3...) and keep it stable per entity. */
  colorSlot: 1 | 2 | 3 | 4 | 5;
}

interface BarCompareChartProps {
  data: Row[];
  xKey: string;
  series: BarSeries[];
  xFormat?: XFormat;
  numberFormat?: NumberFormatOptions;
  className?: string;
}

/** Grouped bars for comparing up to 5 series. Always shows a legend (identity is never color-only). */
export function BarCompareChart({
  data,
  xKey,
  series,
  xFormat = 'month',
  numberFormat,
  className,
}: BarCompareChartProps) {
  const { formatX, formatValue, formatAxisValue } = useChartFormatters(xFormat, numberFormat);
  const config = Object.fromEntries(
    series.map((s) => [s.key, { label: s.label, color: `var(--chart-${s.colorSlot})` }]),
  ) satisfies ChartConfig;
  // Recharts 3 sorts legend/tooltip items alphabetically by default; keep the series order instead.
  const seriesOrder = (item: { dataKey?: unknown }) =>
    series.findIndex((s) => s.key === item.dataKey);

  return (
    <ChartContainer config={config} className={cn('aspect-auto h-64 w-full', className)}>
      <BarChart data={data} margin={{ left: 4, right: 12, top: 8 }} barGap={2} accessibilityLayer>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis
          dataKey={xKey}
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={formatX}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          tickMargin={4}
          width={44}
          tickFormatter={formatAxisValue}
        />
        <ChartTooltip
          itemSorter={seriesOrder}
          cursor={{ fill: 'var(--muted)', opacity: 0.6 }}
          content={
            <ChartTooltipContent
              labelFormatter={(_, payload) => formatX(payload?.[0]?.payload?.[xKey])}
              valueFormatter={formatValue}
            />
          }
        />
        <ChartLegend itemSorter={null} content={<ChartLegendContent />} />
        {series.map((s) => (
          <Bar
            key={s.key}
            dataKey={s.key}
            fill={`var(--color-${s.key})`}
            radius={[4, 4, 0, 0]}
            maxBarSize={28}
          />
        ))}
      </BarChart>
    </ChartContainer>
  );
}
