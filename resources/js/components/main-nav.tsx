import { Link, usePage } from '@inertiajs/react';

import { cn } from '@/lib/utils';

export function MainNav({
    items,
    className,
    ...props
}: React.ComponentProps<'nav'> & { items: { href: string; label: string }[] }) {
    const { url } = usePage();
    const pathname = url.split('?')[0];

    return (
        <nav className={cn('items-center gap-1', className)} {...props}>
            {items.map((item) => (
                <Link
                    key={item.href}
                    href={item.href}
                    prefetch
                    className={cn(
                        'rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground',
                        pathname === item.href && 'bg-muted text-foreground',
                    )}
                >
                    {item.label}
                </Link>
            ))}
        </nav>
    );
}
