import { Workflow } from 'lucide-react';
import { cn } from '@/lib/utils';

/** Brand mark: gradient tile with the product glyph. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        'flex size-8 shrink-0 items-center justify-center rounded-lg text-primary-foreground shadow-sm',
        'bg-gradient-to-br from-primary to-[oklch(0.55_0.22_300)] ring-1 ring-black/5 ring-inset',
        className,
      )}
    >
      <Workflow className="size-4" strokeWidth={2.25} />
    </span>
  );
}
