import { ArrowLeft01Icon, ArrowRight01Icon, Copy01Icon, Tick02Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { Link } from '@inertiajs/react';
import { MDXProvider } from '@mdx-js/react';
import type { MDXContent } from 'mdx/types';
import { useEffect } from 'react';

import { DocsTableOfContents } from '@/components/docs-toc';
import { mdxComponents } from '@/components/mdx-components';
import { Button } from '@/components/ui/button';
import { useCopy } from '@/hooks/use-copy';
import { ROUTES } from '@/lib/site';
import type { DocPage } from '@/types';

const files = import.meta.glob<MDXContent>('../../../content/docs/**/*.mdx', { eager: true, import: 'default' });

function contentFor(slug: string) {
    const base = '../../../content/docs/';
    return files[`${base}${slug || 'index'}.mdx`] ?? files[`${base}${slug}/index.mdx`];
}

interface Props {
    page: DocPage;
    previous: DocPage | null;
    next: DocPage | null;
}

export default function Show({ page, previous, next }: Props) {
    const Content = contentFor(page.slug);
    const { copied, copy } = useCopy();
    const markdownUrl = `${page.url}.md`;

    useEffect(() => {
        const onKeyDown = (event: KeyboardEvent) => {
            if (!(event.metaKey || event.ctrlKey)) return;
            if (event.key === 'ArrowLeft' && previous) document.getElementById('docs-previous')?.click();
            if (event.key === 'ArrowRight' && next) document.getElementById('docs-next')?.click();
        };
        document.addEventListener('keydown', onKeyDown);
        return () => document.removeEventListener('keydown', onKeyDown);
    }, [previous, next]);

    return (
        <div data-slot="docs" className="flex items-stretch text-[1.05rem] sm:text-[15px] xl:w-full">
            <div className="flex min-w-0 flex-1 flex-col">
                <div className="mx-auto flex w-full max-w-2xl min-w-0 flex-1 flex-col gap-8 px-4 pt-2 pb-6 text-neutral-800 md:px-0 lg:pb-8 dark:text-neutral-300">
                    <div className="flex flex-col gap-2">
                        <nav
                            aria-label="Breadcrumb"
                            className="flex items-center gap-1.5 text-sm text-muted-foreground"
                        >
                            <Link href={ROUTES.DOCS} className="transition-colors hover:text-foreground">
                                Docs
                            </Link>
                            <HugeiconsIcon icon={ArrowRight01Icon} strokeWidth={2} className="size-3.5" />
                            <span className="text-foreground">{page.title}</span>
                        </nav>
                        <div className="flex items-center justify-between">
                            <h1 className="scroll-m-20 text-4xl font-semibold tracking-tight text-foreground sm:text-3xl xl:text-4xl">
                                {page.title}
                            </h1>
                            <div className="docs-nav fixed inset-x-0 bottom-0 isolate z-50 flex items-center gap-2 border-t bg-background/80 px-6 py-4 backdrop-blur-sm sm:static sm:z-0 sm:border-t-0 sm:bg-transparent sm:px-0 sm:pt-1.5 sm:backdrop-blur-none">
                                <Button
                                    variant="secondary"
                                    size="sm"
                                    className="hidden shadow-none sm:flex"
                                    onClick={async () => copy(await (await fetch(markdownUrl)).text())}
                                >
                                    <HugeiconsIcon icon={copied ? Tick02Icon : Copy01Icon} strokeWidth={2} />
                                    Copy Page
                                </Button>
                                <div className="ml-auto flex gap-2">
                                    {previous && (
                                        <Button
                                            id="docs-previous"
                                            variant="secondary"
                                            size="icon"
                                            className="size-8 shadow-none md:size-7"
                                            nativeButton={false}
                                            render={<Link href={previous.url} prefetch />}
                                        >
                                            <HugeiconsIcon icon={ArrowLeft01Icon} strokeWidth={2} />
                                            <span className="sr-only">Previous</span>
                                        </Button>
                                    )}
                                    {next && (
                                        <Button
                                            id="docs-next"
                                            variant="secondary"
                                            size="icon"
                                            className="size-8 shadow-none md:size-7"
                                            nativeButton={false}
                                            render={<Link href={next.url} prefetch />}
                                        >
                                            <HugeiconsIcon icon={ArrowRight01Icon} strokeWidth={2} />
                                            <span className="sr-only">Next</span>
                                        </Button>
                                    )}
                                </div>
                            </div>
                        </div>
                        {page.description && (
                            <p className="text-[1.05rem] text-balance text-muted-foreground sm:text-base">
                                {page.description}
                            </p>
                        )}
                    </div>
                    <div data-docs-content className="w-full flex-1">
                        <MDXProvider components={mdxComponents}>{Content ? <Content /> : null}</MDXProvider>
                    </div>
                </div>
                <div className="mx-auto hidden h-16 w-full max-w-2xl items-center gap-2 px-4 sm:flex md:px-0">
                    {previous && (
                        <Button
                            variant="secondary"
                            size="sm"
                            className="shadow-none"
                            nativeButton={false}
                            render={<Link href={previous.url} prefetch />}
                        >
                            <HugeiconsIcon icon={ArrowLeft01Icon} strokeWidth={2} data-icon="inline-start" />
                            {previous.title}
                        </Button>
                    )}
                    {next && (
                        <Button
                            variant="secondary"
                            size="sm"
                            className="ml-auto shadow-none"
                            nativeButton={false}
                            render={<Link href={next.url} prefetch />}
                        >
                            {next.title}
                            <HugeiconsIcon icon={ArrowRight01Icon} strokeWidth={2} data-icon="inline-end" />
                        </Button>
                    )}
                </div>
            </div>
            <div className="sticky top-14 z-30 ml-auto hidden h-[calc(100svh-5.5rem)] w-72 flex-col gap-4 overflow-hidden overscroll-none pt-2 pb-8 xl:flex">
                <div className="no-scrollbar mx-8 overflow-y-auto">
                    <DocsTableOfContents contentKey={page.slug} />
                </div>
            </div>
        </div>
    );
}
