import { useEffect, useState } from 'react';

import { cn } from '@/lib/utils';

interface Heading {
    id: string;
    text: string;
    depth: number;
}

/** Builds the table of contents from the rendered article's h2 and h3 headings. */
export function DocsTableOfContents({ contentKey, className }: { contentKey: string; className?: string }) {
    const [headings, setHeadings] = useState<Heading[]>([]);
    const [active, setActive] = useState<string | null>(null);

    useEffect(() => {
        const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-docs-content] :is(h2, h3)[id]'));
        setHeadings(elements.map((el) => ({ id: el.id, text: el.textContent ?? '', depth: Number(el.tagName[1]) })));

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries.find((entry) => entry.isIntersecting);
                if (visible) setActive(visible.target.id);
            },
            { rootMargin: '0% 0% -80% 0%' },
        );
        elements.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, [contentKey]);

    if (headings.length === 0) return null;

    return (
        <div className={cn('flex flex-col gap-2 p-4 pt-0 text-sm', className)}>
            <p className="sticky top-0 h-6 bg-background text-xs font-medium text-muted-foreground">On This Page</p>
            {headings.map((heading) => (
                <a
                    key={heading.id}
                    href={`#${heading.id}`}
                    data-active={heading.id === active}
                    className={cn(
                        'text-[0.8rem] text-muted-foreground no-underline transition-colors hover:text-foreground data-[active=true]:text-foreground',
                        heading.depth === 3 && 'pl-4',
                    )}
                >
                    {heading.text}
                </a>
            ))}
        </div>
    );
}
