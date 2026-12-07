import { useEffect, useState } from 'react';

import { CopyButton } from '@/components/copy-button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { highlightCode } from '@/lib/highlighter';
import { previewOf, sourceOf } from '@/lib/registry';
import { cn } from '@/lib/utils';

export function ComponentPreview({ name, className }: { name: string; className?: string }) {
    const Preview = previewOf(name);
    const source = sourceOf(name) ?? '';
    const [lines, setLines] = useState<React.ReactNode[] | null>(null);

    useEffect(() => {
        let cancelled = false;
        void highlightCode(source, 'tsx').then((result) => !cancelled && setLines(result));
        return () => {
            cancelled = true;
        };
    }, [source]);

    if (!Preview) {
        return <p className="text-sm text-destructive">Unknown registry item “{name}”.</p>;
    }

    return (
        <Tabs defaultValue="preview" className={cn('mt-4 gap-4', className)}>
            <TabsList variant="line">
                <TabsTrigger value="preview">Preview</TabsTrigger>
                <TabsTrigger value="code">Code</TabsTrigger>
            </TabsList>
            <TabsContent value="preview">
                <div className="flex min-h-[350px] w-full items-center justify-center rounded-lg border p-10">
                    <Preview />
                </div>
            </TabsContent>
            <TabsContent value="code">
                <div className="relative overflow-hidden rounded-lg bg-code text-code-foreground">
                    <CopyButton className="absolute top-2 right-2 z-10" value={source} />
                    <pre className="no-scrollbar max-h-[450px] overflow-auto px-4 py-3.5 font-mono text-sm">
                        <code>
                            {(lines ?? source.split('\n')).map((line, i) => (
                                <span key={i} className="block min-h-5">
                                    {line}
                                </span>
                            ))}
                        </code>
                    </pre>
                </div>
            </TabsContent>
        </Tabs>
    );
}
