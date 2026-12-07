'use client';

import { useId } from 'react';
import type { NumberFormatOptions } from 'next-intl';
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { cn } from '@/lib/utils';
import { useChartFormatters, type XFormat } from './use-chart-formatters';

type Row = Record<string, string | number>;

interface AreaTrendChartProps {
  data: Row[];
  /** Key of the ISO-date x value in each row. */
  xKey: string;
  /** Key of the numeric y value in each row. */
  yKey: string;
  /** Series name shown in the tooltip. */
  label: string;
  /** Categorical slot 1–5 (see globals.css). Single series default: 1. */
  colorSlot?: 1 | 2 | 3 | 4 | 5;
  xFormat?: XFormat;
  numberFormat?: NumberFormatOptions;
  className?: string;
}

/** Single-series trend over time: 2px line, soft gradient fill, crosshair tooltip. */
export function AreaTrendChart({
  data,
  xKey,
  yKey,
  label,
  colorSlot = 1,
  xFormat = 'day',
  numberFormat,
  className,
}: AreaTrendChartProps) {
  const gradientId = `fill-${useId().replace(/:/g, '')}`;
  const { formatX, formatValue, formatAxisValue } = useChartFormatters(xFormat, numberFormat);
  const config = { [yKey]: { label, color: `var(--chart-${colorSlot})` } } satisfies ChartConfig;

  return (
    <ChartContainer config={config} className={cn('aspect-auto h-64 w-full', className)}>
      <AreaChart data={data} margin={{ left: 4, right: 12, top: 8 }} accessibilityLayer>
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={`var(--color-${yKey})`} stopOpacity={0.28} />
            <stop offset="95%" stopColor={`var(--color-${yKey})`} stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis
          dataKey={xKey}
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          minTickGap={24}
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
          cursor={{ strokeDasharray: '4 4' }}
          content={
            <ChartTooltipContent
              indicator="line"
              labelFormatter={(_, payload) => formatX(payload?.[0]?.payload?.[xKey])}
              valueFormatter={formatValue}
            />
          }
        />
        <Area
          dataKey={yKey}
          type="monotone"
          stroke={`var(--color-${yKey})`}
          strokeWidth={2}
          fill={`url(#${gradientId})`}
          activeDot={{ r: 4, strokeWidth: 2, stroke: 'var(--card)' }}
        />
      </AreaChart>
    </ChartContainer>
  );
}
