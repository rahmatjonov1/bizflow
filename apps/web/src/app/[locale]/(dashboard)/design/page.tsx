import { CircleDollarSign, Plus, ShoppingBag, Trash2, Wallet } from 'lucide-react';
import type { Metadata } from 'next';
import type { NumberFormatOptions } from 'next-intl';
import { getFormatter, getTranslations } from 'next-intl/server';
import type { ReactNode } from 'react';
import { AreaTrendChart } from '@/components/charts/area-trend-chart';
import { BarCompareChart } from '@/components/charts/bar-compare-chart';
import { PageHeader } from '@/components/shared/page-header';
import { StatCard } from '@/components/shared/stat-card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { type LocaleParams, resolveLocale } from '@/i18n/locale';
import { demoDailyRevenue, demoMonthlyRevenue } from './demo-data';

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: 'Design' });
  return { title: t('title') };
}

const swatches = [
  'background',
  'card',
  'primary',
  'secondary',
  'muted',
  'accent',
  'border',
  'success',
  'warning',
  'destructive',
  'chart-1',
  'chart-2',
  'chart-3',
  'chart-4',
  'chart-5',
] as const;

const UZS: NumberFormatOptions = {
  style: 'currency',
  currency: 'UZS',
  maximumFractionDigits: 0,
};

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
      {children}
    </section>
  );
}

/** Living style guide: every token and shared component, for checking light/dark and locales. */
export default async function DesignSystemPage({ params }: LocaleParams) {
  await resolveLocale(params);
  const [t, tc, tDash, tNav, format] = await Promise.all([
    getTranslations('Design'),
    getTranslations('Common'),
    getTranslations('Dashboard'),
    getTranslations('Nav'),
    getFormatter(),
  ]);

  return (
    <div className="space-y-10">
      <PageHeader title={t('title')} description={t('subtitle')} />

      <Section title={t('colors')}>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-8">
          {swatches.map((name) => (
            <div key={name} className="space-y-1.5">
              <div
                className="h-12 rounded-lg ring-1 ring-border ring-inset"
                style={{ background: `var(--${name})` }}
              />
              <p className="truncate font-mono text-xs text-muted-foreground">{name}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title={t('buttons')}>
        <Card>
          <CardContent className="flex flex-wrap items-center gap-2">
            <Button>
              <Plus />
              {t('primary')}
            </Button>
            <Button variant="secondary">{t('secondary')}</Button>
            <Button variant="outline">{t('outline')}</Button>
            <Button variant="ghost">{t('ghost')}</Button>
            <Button variant="destructive">
              <Trash2 />
              {t('destructive')}
            </Button>
            <Button variant="link">{t('link')}</Button>
            <Button size="icon" variant="outline" aria-label={t('primary')}>
              <Plus />
            </Button>
          </CardContent>
        </Card>
      </Section>

      <Section title={t('badges')}>
        <div className="flex flex-wrap gap-2">
          <Badge>{t('primary')}</Badge>
          <Badge variant="secondary">{t('secondary')}</Badge>
          <Badge variant="outline">{t('outline')}</Badge>
          <Badge variant="destructive">{t('destructive')}</Badge>
          <Badge variant="secondary">{tc('comingSoon')}</Badge>
        </div>
      </Section>

      <Section title={t('cards')}>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label={tDash('revenue')}
            icon={CircleDollarSign}
            value={format.number(128_400_000, UZS)}
            trend={{ direction: 'up', value: '+12.4%', positive: true }}
            hint={tc('demoData')}
          />
          <StatCard
            label={tDash('orders')}
            icon={ShoppingBag}
            value={format.number(1_284)}
            trend={{ direction: 'down', value: '−3.1%', positive: false }}
            hint={tc('demoData')}
          />
          <StatCard
            label={tNav('expenses')}
            icon={Wallet}
            value={format.number(18_900_000, UZS)}
            trend={{ direction: 'down', value: '−8.0%', positive: true }}
            hint={tc('demoData')}
          />
          <Card className="gap-3">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {t('loading')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Skeleton className="h-8 w-2/3" />
              <Skeleton className="h-4 w-1/2" />
            </CardContent>
          </Card>
        </div>
      </Section>

      <Section title={t('charts')}>
        <p className="-mt-1 text-sm text-muted-foreground">{t('chartsHint')}</p>
        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>{t('areaChart')}</CardTitle>
              <CardDescription className="flex items-center gap-2">
                <Badge variant="outline">{tc('demoData')}</Badge>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <AreaTrendChart
                data={demoDailyRevenue}
                xKey="date"
                yKey="revenue"
                label={t('monthlyRevenue')}
                numberFormat={UZS}
              />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>{t('barChart')}</CardTitle>
              <CardDescription className="flex items-center gap-2">
                <Badge variant="outline">{tc('demoData')}</Badge>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <BarCompareChart
                data={demoMonthlyRevenue}
                xKey="month"
                numberFormat={UZS}
                series={[
                  { key: 'thisYear', label: t('thisYear'), colorSlot: 1 },
                  { key: 'lastYear', label: t('lastYear'), colorSlot: 2 },
                ]}
              />
            </CardContent>
          </Card>
        </div>
      </Section>
    </div>
  );
}
