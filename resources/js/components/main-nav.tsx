import { Link, usePage } from '@inertiajs/react';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function MainNav({
    items,
    className,
    ...props
}: React.ComponentProps<'nav'> & { items: { href: string; label: string }[] }) {
    const { url } = usePage();
    const pathname = url.split('?')[0];

    return (
        <nav className={cn('items-center gap-0.5', className)} {...props}>
            {items.map((item) => (
                <Button
                    key={item.href}
                    variant="ghost"
                    size="sm"
                    nativeButton={false}
                    render={<Link href={item.href} prefetch />}
                    className={cn(pathname === item.href && 'text-primary')}
                >
                    {item.label}
                </Button>
            ))}
        </nav>
    );
}
