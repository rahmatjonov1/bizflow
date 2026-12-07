import { Compass } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { EmptyState } from '@/components/shared/empty-state';
import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/navigation';

export default async function NotFound() {
  const t = await getTranslations('NotFound');

  return (
    <main className="flex min-h-svh items-center justify-center p-6">
      <EmptyState
        icon={Compass}
        title={t('title')}
        description={t('body')}
        className="w-full max-w-md bg-card"
        action={
          <Button asChild>
            <Link href="/">{t('back')}</Link>
          </Button>
        }
      />
    </main>
  );
}
