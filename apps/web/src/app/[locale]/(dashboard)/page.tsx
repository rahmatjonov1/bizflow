import { CircleDollarSign, PackageMinus, ShoppingBag, TrendingUp, Users } from 'lucide-react';
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { EmptyState } from '@/components/shared/empty-state';
import { PageHeader } from '@/components/shared/page-header';
import { StatCard } from '@/components/shared/stat-card';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { type LocaleParams, resolveLocale } from '@/i18n/locale';

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: 'Dashboard' });
  return { title: t('title') };
}

/**
 * Dashboard shell. Real figures arrive with Sales (Phase 4) and Reports (Phase 5);
 * until then every tile shows an honest empty state instead of invented numbers.
 */
export default async function DashboardPage({ params }: LocaleParams) {
  await resolveLocale(params);
  const t = await getTranslations('Dashboard');

  const kpis = [
    { label: t('revenue'), icon: CircleDollarSign },
    { label: t('orders'), icon: ShoppingBag },
    { label: t('customers'), icon: Users },
    { label: t('lowStock'), icon: PackageMinus },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title={t('title')} description={t('subtitle')} />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((k) => (
          <StatCard
            key={k.label}
            label={k.label}
            icon={k.icon}
            value="—"
            hint={t('emptyKpiHint')}
          />
        ))}
      </section>

      <Card>
        <CardHeader>
          <CardTitle>{t('salesTrend')}</CardTitle>
          <CardDescription>{t('salesTrendHint')}</CardDescription>
        </CardHeader>
        <CardContent>
          <EmptyState
            icon={TrendingUp}
            title={t('emptyChartTitle')}
            description={t('emptyChartBody')}
          />
        </CardContent>
      </Card>
    </div>
  );
}
