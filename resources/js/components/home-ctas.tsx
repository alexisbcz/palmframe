import { ArrowRight02Icon, CubeIcon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { Link } from '@inertiajs/react';

import { Button } from '@/components/ui/button';
import { ROUTES } from '@/lib/site';
import { cn } from '@/lib/utils';

export function HomeCtas({ className }: { className?: string }) {
    return (
        <div className={cn('flex flex-wrap items-center justify-center gap-4', className)}>
            <Button
                className="group px-4"
                nativeButton={false}
                render={<Link href={ROUTES.DOCS_INSTALLATION} prefetch />}
            >
                Get Started
                <HugeiconsIcon
                    icon={ArrowRight02Icon}
                    strokeWidth={2}
                    data-icon="inline-end"
                    className="hidden transition-transform group-hover:translate-x-0.5 sm:inline"
                />
            </Button>
            <Button
                variant="outline"
                className="group px-4"
                nativeButton={false}
                render={<Link href={ROUTES.DOCS_COMPONENTS} prefetch />}
            >
                <HugeiconsIcon
                    icon={CubeIcon}
                    strokeWidth={2}
                    data-icon="inline-start"
                    className="hidden transition-transform group-hover:rotate-12 sm:inline"
                />
                Browse Components
            </Button>
        </div>
    );
}
