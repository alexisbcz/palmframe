import { cn } from '@/lib/utils';

export function LogoMark({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={cn('size-5', className)}>
            <rect x="3" y="3" width="8" height="8" rx="1.5" fill="currentColor" />
            <rect x="13" y="3" width="8" height="8" rx="1.5" fill="currentColor" opacity="0.4" />
            <rect x="3" y="13" width="8" height="8" rx="1.5" fill="currentColor" opacity="0.4" />
            <rect x="13" y="13" width="8" height="8" rx="1.5" fill="currentColor" />
        </svg>
    );
}
