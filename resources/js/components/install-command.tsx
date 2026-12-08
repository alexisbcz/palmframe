import { usePage } from '@inertiajs/react';

import { CopyButton } from '@/components/copy-button';
import { PackageManagerIcon } from '@/components/package-manager-icon';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PACKAGE_MANAGERS, usePackageManager, type PackageManager } from '@/hooks/use-package-manager';
import { cn } from '@/lib/utils';
import type { SharedProps } from '@/types';

/** The `shadcn add` command for one registry item, in the visitor's package manager. */
export function InstallCommand({ name, className }: { name: string; className?: string }) {
    const { url } = usePage<SharedProps>().props;
    const [packageManager, setPackageManager] = usePackageManager();
    const command = (pm: PackageManager) => `${PACKAGE_MANAGERS[pm]} shadcn@latest add ${url}/r/${name}.json`;

    return (
        <div className={cn('relative mt-6 overflow-hidden rounded-lg bg-code text-sm text-code-foreground', className)}>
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
                {Object.keys(PACKAGE_MANAGERS).map((pm) => (
                    <TabsContent key={pm} value={pm} className="no-scrollbar overflow-x-auto px-4 py-3.5">
                        <code className="font-mono text-sm whitespace-nowrap">{command(pm as PackageManager)}</code>
                    </TabsContent>
                ))}
            </Tabs>
            <CopyButton className="absolute top-1.5 right-2" value={() => command(packageManager)} />
        </div>
    );
}
