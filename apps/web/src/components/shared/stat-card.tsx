import { ArrowDownRight, ArrowUpRight, type LucideIcon } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export interface StatTrend {
  direction: 'up' | 'down';
  /** Already formatted, e.g. "+12.4%". */
  value: string;
  /** Whether this direction is good for the metric (expenses going down is good). */
  positive: boolean;
}

interface StatCardProps {
  label: string;
  /** Already formatted for the current locale. Use "—" when there is no data. */
  value: string;
  icon: LucideIcon;
  hint?: string;
  trend?: StatTrend;
  className?: string;
}

/** KPI tile. Status color never carries meaning alone: the trend always has an icon + text. */
export function StatCard({ label, value, icon: Icon, hint, trend, className }: StatCardProps) {
  const TrendIcon = trend?.direction === 'down' ? ArrowDownRight : ArrowUpRight;

  return (
    <Card className={cn('gap-3', className)}>
      <CardHeader className="flex flex-row items-center justify-between gap-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{label}</CardTitle>
        <span className="flex size-8 items-center justify-center rounded-lg bg-accent text-accent-foreground">
          <Icon className="size-4" aria-hidden />
        </span>
      </CardHeader>
      <CardContent className="space-y-1.5">
        <p className="text-2xl font-semibold tracking-tight break-words">{value}</p>
        {(trend || hint) && (
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
            {trend && (
              <span
                className={cn(
                  'inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 font-medium',
                  trend.positive
                    ? 'bg-success/12 text-success'
                    : 'bg-destructive/12 text-destructive',
                )}
              >
                <TrendIcon className="size-3.5" aria-hidden />
                {trend.value}
              </span>
            )}
            {hint && <span className="text-muted-foreground">{hint}</span>}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
