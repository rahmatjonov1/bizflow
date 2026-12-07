import { ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { placeholderItems } from '@/components/layout/nav-config';
import { EmptyState } from '@/components/shared/empty-state';
import { PageHeader } from '@/components/shared/page-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { resolveLocale } from '@/i18n/locale';
import { Link } from '@/i18n/navigation';

interface Props {
  params: Promise<{ locale: string; section: string[] }>;
}

export function generateStaticParams() {
  return placeholderItems.map((i) => ({ section: i.href.slice(1).split('/') }));
}

/**
 * Catch-all on purpose: any unknown path under a locale ends here and calls notFound(),
 * so visitors get the translated 404 page inside the locale layout.
 */
function findSection(section: string[]) {
  return placeholderItems.find((i) => i.href === `/${section.join('/')}`);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const item = findSection((await params).section);
  if (!item) return {};
  const t = await getTranslations({ locale, namespace: 'Nav' });
  return { title: t(item.key) };
}

/** Temporary page for sections scheduled in later phases. Replaced by real modules. */
export default async function SectionPlaceholderPage({ params }: Props) {
  await resolveLocale(params);
  const item = findSection((await params).section);
  if (!item) notFound();

  const [tNav, tPlaceholder, tCommon] = await Promise.all([
    getTranslations('Nav'),
    getTranslations('Placeholder'),
    getTranslations('Common'),
  ]);
  const title = tNav(item.key);

  return (
    <div className="space-y-6">
      <PageHeader
        title={title}
        actions={<Badge variant="secondary">{tCommon('comingSoon')}</Badge>}
      />
      <EmptyState
        icon={item.icon}
        title={tPlaceholder('title')}
        description={tPlaceholder('body', { section: title })}
        className="bg-card py-16"
        action={
          <Button variant="outline" asChild>
            <Link href="/">
              <ArrowLeft />
              {tPlaceholder('back')}
            </Link>
          </Button>
        }
      />
    </div>
  );
}
