import { Menu01Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import type { SharedProps } from '@/types';

export function MobileNav({ items, className }: { items: { href: string; label: string }[]; className?: string }) {
    const page = usePage<SharedProps>();
    const { docs } = page.props;
    const url = page.url;
    const [open, setOpen] = useState(false);

    const link = (href: string, label: string) => (
        <Link
            key={href}
            href={href}
            onClick={() => setOpen(false)}
            className={cn(
                'text-lg font-medium',
                url.split('?')[0] === href ? 'text-foreground' : 'text-muted-foreground',
            )}
        >
            {label}
        </Link>
    );

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger render={<Button variant="ghost" size="icon" className={cn('size-8', className)} />}>
                <HugeiconsIcon icon={Menu01Icon} strokeWidth={2} />
                <span className="sr-only">Toggle menu</span>
            </SheetTrigger>
            <SheetContent side="left" className="w-full overflow-y-auto sm:max-w-sm">
                <SheetHeader>
                    <SheetTitle>Menu</SheetTitle>
                </SheetHeader>
                <div className="flex flex-col gap-8 px-4 pb-8">
                    <div className="flex flex-col gap-3">
                        <div className="text-sm font-medium text-muted-foreground">Menu</div>
                        {link('/', 'Home')}
                        {items.map((item) => link(item.href, item.label))}
                    </div>
                    {docs.map((section) => (
                        <div key={section.title} className="flex flex-col gap-3">
                            <div className="text-sm font-medium text-muted-foreground">{section.title}</div>
                            {section.pages.map((page) => link(page.url, page.title))}
                        </div>
                    ))}
                </div>
            </SheetContent>
        </Sheet>
    );
}
