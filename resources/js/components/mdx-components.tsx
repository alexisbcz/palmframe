import { Link } from '@inertiajs/react';
import type { MDXComponents } from 'mdx/types';

import { ComponentPreview } from '@/components/component-preview';
import { ComponentsList } from '@/components/components-list';
import { CopyButton } from '@/components/copy-button';
import { InstallCommand } from '@/components/install-command';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { cn } from '@/lib/utils';

function textOf(node: React.ReactNode): string {
    if (typeof node === 'string' || typeof node === 'number') return String(node);
    if (Array.isArray(node)) return node.map(textOf).join('');
    if (node && typeof node === 'object' && 'props' in node) {
        return textOf((node.props as { children?: React.ReactNode }).children);
    }
    return '';
}

export const mdxComponents: MDXComponents = {
    h2: ({ className, ...props }) => (
        <h2
            className={cn(
                'mt-10 scroll-m-28 text-xl font-medium tracking-tight first:mt-0 lg:mt-12 [&+p]:mt-4!',
                className,
            )}
            {...props}
        />
    ),
    h3: ({ className, ...props }) => (
        <h3 className={cn('mt-12 scroll-m-28 text-lg font-medium tracking-tight [&+p]:mt-4!', className)} {...props} />
    ),
    h4: ({ className, ...props }) => (
        <h4 className={cn('mt-8 scroll-m-28 text-base font-medium tracking-tight', className)} {...props} />
    ),
    a: ({ className, href = '', ...props }) => {
        const classes = cn(
            'font-medium text-amber-600 underline decoration-amber-600/40 underline-offset-4 transition-colors hover:decoration-amber-600 dark:text-amber-400 dark:decoration-amber-400/40 dark:hover:decoration-amber-400',
            className,
        );
        return href.startsWith('/') && !/\.(md|txt|json)(#.*)?$/.test(href) ? (
            <Link href={href} className={classes} {...props} />
        ) : (
            <a
                href={href}
                className={classes}
                target={href.startsWith('#') ? undefined : '_blank'}
                rel="noreferrer"
                {...props}
            />
        );
    },
    p: ({ className, ...props }) => (
        <p className={cn('leading-relaxed [&:not(:first-child)]:mt-6', className)} {...props} />
    ),
    strong: ({ className, ...props }) => <strong className={cn('font-medium', className)} {...props} />,
    ul: ({ className, ...props }) => <ul className={cn('my-6 ml-6 list-disc', className)} {...props} />,
    ol: ({ className, ...props }) => <ol className={cn('my-6 ml-6 list-decimal', className)} {...props} />,
    li: ({ className, ...props }) => <li className={cn('mt-2', className)} {...props} />,
    hr: (props) => <hr className="my-4 md:my-8" {...props} />,
    blockquote: ({ className, ...props }) => (
        <blockquote className={cn('mt-6 border-l-2 pl-6 italic', className)} {...props} />
    ),
    table: ({ className, ...props }) => (
        <div className="no-scrollbar my-6 w-full overflow-y-auto rounded-lg border">
            <table className={cn('relative w-full overflow-hidden border-none text-sm', className)} {...props} />
        </div>
    ),
    th: ({ className, ...props }) => <th className={cn('px-4 py-2 text-left font-bold', className)} {...props} />,
    td: ({ className, ...props }) => (
        <td className={cn('px-4 py-2 text-left whitespace-nowrap', className)} {...props} />
    ),
    code: ({ className, ...props }) => {
        if ('data-language' in props) return <code className={className} {...props} />;
        return (
            <code
                className={cn(
                    'relative rounded-md bg-muted px-[0.3rem] py-[0.2rem] font-mono text-[0.8rem] break-words outline-none',
                    className,
                )}
                {...props}
            />
        );
    },
    pre: ({ className, children, ...props }) => (
        <>
            <pre className={cn('no-scrollbar min-w-0 overflow-x-auto px-4 py-3.5 outline-none', className)} {...props}>
                {children}
            </pre>
            <CopyButton className="absolute top-2 right-2 z-10 opacity-70 hover:opacity-100" value={textOf(children)} />
        </>
    ),
    Accordion,
    AccordionItem,
    AccordionTrigger: ({ className, ...props }: React.ComponentProps<typeof AccordionTrigger>) => (
        <AccordionTrigger className={cn('text-base', className)} {...props} />
    ),
    AccordionContent: ({ className, ...props }: React.ComponentProps<typeof AccordionContent>) => (
        <AccordionContent className={cn('[&_p]:mt-0!', className)} {...props} />
    ),
    Alert,
    AlertTitle,
    AlertDescription,
    ComponentPreview,
    ComponentsList,
    InstallCommand,
};
