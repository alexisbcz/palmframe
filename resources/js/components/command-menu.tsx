import {
    AiBrain01Icon,
    ArrowRight01Icon,
    File01Icon,
    Moon02Icon,
    Search01Icon,
    Sun03Icon,
} from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { router, usePage } from '@inertiajs/react';
import { useCallback, useEffect, useState } from 'react';

import { Button } from '@/components/ui/button';
import {
    Command,
    CommandDialog,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
    CommandSeparator,
} from '@/components/ui/command';
import { Kbd, KbdGroup } from '@/components/ui/kbd';
import { useTheme } from '@/hooks/use-theme';
import { ROUTES } from '@/lib/site';
import { cn } from '@/lib/utils';
import type { SharedProps } from '@/types';

export function CommandMenu({
    navItems,
    label,
    className,
}: {
    navItems: { href: string; label: string }[];
    label?: string;
    className?: string;
}) {
    const { docs } = usePage<SharedProps>().props;
    const { setTheme } = useTheme();
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const onKeyDown = (event: KeyboardEvent) => {
            if ((event.key === 'k' && (event.metaKey || event.ctrlKey)) || event.key === '/') {
                const target = event.target as HTMLElement;
                if (event.key === '/' && (target.isContentEditable || ['INPUT', 'TEXTAREA'].includes(target.tagName))) {
                    return;
                }
                event.preventDefault();
                setOpen((value) => !value);
            }
        };
        document.addEventListener('keydown', onKeyDown);
        return () => document.removeEventListener('keydown', onKeyDown);
    }, []);

    const run = useCallback((command: () => void) => {
        setOpen(false);
        command();
    }, []);

    return (
        <>
            <Button
                variant="secondary"
                className={cn(
                    'relative h-8 w-full justify-start bg-surface pl-2.5 font-normal text-muted-foreground shadow-none sm:pr-12 md:w-48 lg:w-56 xl:w-64 dark:bg-card',
                    className,
                )}
                onClick={() => setOpen(true)}
            >
                <HugeiconsIcon icon={Search01Icon} strokeWidth={2} />
                {label ?? (
                    <>
                        <span className="hidden lg:inline-flex">Search documentation...</span>
                        <span className="inline-flex lg:hidden">Search...</span>
                    </>
                )}
                <KbdGroup className="absolute top-1.5 right-1.5 hidden sm:flex">
                    <Kbd>⌘</Kbd>
                    <Kbd>K</Kbd>
                </KbdGroup>
            </Button>
            <CommandDialog
                open={open}
                onOpenChange={setOpen}
                title="Search documentation"
                description="Search for a page or run a command"
            >
                <Command>
                    <CommandInput placeholder="Type a command or search..." />
                    <CommandList>
                        <CommandEmpty>No results found.</CommandEmpty>
                        <CommandGroup heading="Pages">
                            {navItems.map((item) => (
                                <CommandItem
                                    key={item.href}
                                    value={`Navigation ${item.label}`}
                                    onSelect={() => run(() => router.visit(item.href))}
                                >
                                    <HugeiconsIcon icon={ArrowRight01Icon} strokeWidth={2} />
                                    {item.label}
                                </CommandItem>
                            ))}
                        </CommandGroup>
                        {docs.map((section) => (
                            <CommandGroup key={section.title} heading={section.title}>
                                {section.pages.map((page) => (
                                    <CommandItem
                                        key={page.url}
                                        value={`${section.title} ${page.title}`}
                                        keywords={[page.description]}
                                        onSelect={() => run(() => router.visit(page.url))}
                                    >
                                        <HugeiconsIcon icon={File01Icon} strokeWidth={2} />
                                        {page.title}
                                    </CommandItem>
                                ))}
                            </CommandGroup>
                        ))}
                        <CommandGroup heading="For LLMs">
                            {[ROUTES.LLMS, ROUTES.LLMS_FULL].map((href) => (
                                <CommandItem
                                    key={href}
                                    value={`For LLMs ${href.slice(1)}`}
                                    keywords={['llm', 'ai', 'agent', 'markdown']}
                                    onSelect={() => run(() => window.open(href, '_blank', 'noopener'))}
                                >
                                    <HugeiconsIcon icon={AiBrain01Icon} strokeWidth={2} />
                                    {href.slice(1)}
                                </CommandItem>
                            ))}
                        </CommandGroup>
                        <CommandSeparator />
                        <CommandGroup heading="Theme">
                            <CommandItem onSelect={() => run(() => setTheme('light'))}>
                                <HugeiconsIcon icon={Sun03Icon} strokeWidth={2} />
                                Light
                            </CommandItem>
                            <CommandItem onSelect={() => run(() => setTheme('dark'))}>
                                <HugeiconsIcon icon={Moon02Icon} strokeWidth={2} />
                                Dark
                            </CommandItem>
                        </CommandGroup>
                    </CommandList>
                </Command>
            </CommandDialog>
        </>
    );
}
