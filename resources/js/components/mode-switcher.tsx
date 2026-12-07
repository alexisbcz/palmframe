import { Moon02Icon, Sun03Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { useEffect } from 'react';

import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { useTheme } from '@/hooks/use-theme';

export function ModeSwitcher() {
    const { resolvedTheme, setTheme } = useTheme();
    const toggle = () => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');

    useEffect(() => {
        const onKeyDown = (event: KeyboardEvent) => {
            const target = event.target as HTMLElement;
            if (event.key !== 'd' || event.metaKey || event.ctrlKey || event.altKey) return;
            if (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
            toggle();
        };
        document.addEventListener('keydown', onKeyDown);
        return () => document.removeEventListener('keydown', onKeyDown);
    });

    return (
        <Tooltip>
            <TooltipTrigger render={<Button variant="ghost" size="icon" className="size-8" onClick={toggle} />}>
                <HugeiconsIcon icon={resolvedTheme === 'dark' ? Sun03Icon : Moon02Icon} strokeWidth={2} />
                <span className="sr-only">Toggle theme</span>
            </TooltipTrigger>
            <TooltipContent>
                Toggle theme <kbd className="ml-1 font-mono">D</kbd>
            </TooltipContent>
        </Tooltip>
    );
}
