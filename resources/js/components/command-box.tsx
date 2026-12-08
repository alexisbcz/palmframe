import { usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';

import { CopyButton } from '@/components/copy-button';
import { PackageManagerIcon } from '@/components/package-manager-icon';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PACKAGE_MANAGERS, usePackageManager, type PackageManager } from '@/hooks/use-package-manager';
import { registryItems } from '@/lib/registry';
import { cn } from '@/lib/utils';
import type { SharedProps } from '@/types';

const names = registryItems.map((item) => item.name).toSorted((a, b) => a.localeCompare(b));

export function CommandBox({ className }: { className?: string }) {
    const { url } = usePage<SharedProps>().props;
    const [packageManager, setPackageManager] = usePackageManager();
    const [index, setIndex] = useState(0);

    useEffect(() => {
        if (names.length < 2) return;
        const timer = setInterval(() => setIndex((i) => (i + 1) % names.length), 1500);
        return () => clearInterval(timer);
    }, []);

    const name = names[index] ?? 'inset-card';

    return (
        <div
            className={cn(
                'relative overflow-hidden rounded-lg bg-code text-left text-sm text-code-foreground',
                className,
            )}
        >
            <Tabs
                value={packageManager}
                onValueChange={(value) => setPackageManager(value as PackageManager)}
                className="gap-0"
            >
                <div className="flex items-center gap-2 border-b border-border/50 px-3 py-1">
                    <TabsList variant="line" className="h-8 bg-transparent p-0">
                        {Object.keys(PACKAGE_MANAGERS).map((pm) => (
                            <TabsTrigger key={pm} value={pm} className="px-2 font-mono text-xs">
                                <PackageManagerIcon name={pm as PackageManager} />
                                {pm}
                            </TabsTrigger>
                        ))}
                    </TabsList>
                </div>
            </Tabs>
            <pre className="no-scrollbar overflow-x-auto px-4 py-3.5">
                <code className="font-mono text-sm text-muted-foreground">
                    <span className="select-none">$ </span>
                    {PACKAGE_MANAGERS[packageManager]} shadcn add {url}/r/
                    <span key={name} className="animate-in text-foreground duration-300 fade-in slide-in-from-top-2">
                        {name}
                    </span>
                    .json
                </code>
            </pre>
            <CopyButton
                className="absolute top-1.5 right-2"
                value={() => `${PACKAGE_MANAGERS[packageManager]} shadcn@latest add ${url}/r/${name}.json`}
            />
        </div>
    );
}
