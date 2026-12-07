import { Copy01Icon, Tick02Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';

import { Button } from '@/components/ui/button';
import { useCopy } from '@/hooks/use-copy';
import { cn } from '@/lib/utils';

export function CopyButton({
    value,
    className,
    ...props
}: Omit<React.ComponentProps<typeof Button>, 'value'> & { value: string | (() => string) }) {
    const { copied, copy } = useCopy();

    return (
        <Button
            data-slot="copy-button"
            size="icon"
            variant="ghost"
            className={cn('size-7', className)}
            onClick={() => copy(typeof value === 'function' ? value() : value)}
            {...props}
        >
            <span className="sr-only">Copy</span>
            <HugeiconsIcon icon={copied ? Tick02Icon : Copy01Icon} strokeWidth={2} />
        </Button>
    );
}
