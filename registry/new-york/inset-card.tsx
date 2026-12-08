import type { FormEventHandler, ReactNode } from 'react';

import { cn } from '@/lib/utils';

export interface InsetCardProps {
    title: ReactNode;
    description?: ReactNode;
    /** Top-right of the header, such as a badge. */
    action?: ReactNode;
    /** The strip under the card: a hint on the left, actions on the right. */
    footer?: ReactNode;
    children?: ReactNode;
    /** Makes the whole card a form, with its submit button in the footer. */
    onSubmit?: FormEventHandler<HTMLFormElement>;
    id?: string;
    className?: string;
}

/**
 * A muted shell whose content sits in a card inset on the left, top and right,
 * with the footer on the shell below. The shell's radius is 4px larger than
 * the inner card's, so the corners stay concentric.
 */
export function InsetCard({ title, description, action, footer, children, onSubmit, id, className }: InsetCardProps) {
    const Shell = onSubmit ? 'form' : 'section';

    return (
        <Shell
            id={id}
            onSubmit={onSubmit}
            data-slot="inset-card"
            className={cn(
                'flex flex-col rounded-[calc(var(--radius)+4px)] bg-muted/70 p-1 text-sm ring-1 ring-foreground/[0.07] dark:bg-white/[0.025]',
                className,
            )}
        >
            <div className="flex flex-1 flex-col gap-5 rounded-(--radius) bg-card p-5 text-card-foreground shadow-xs ring-1 ring-foreground/[0.07] dark:bg-white/[0.06] dark:ring-white/[0.08]">
                <div className="flex items-start justify-between gap-4">
                    <div className="flex flex-col gap-1">
                        <h2 className="text-base leading-snug font-medium">{title}</h2>
                        {description && <p className="text-sm text-muted-foreground">{description}</p>}
                    </div>
                    {action}
                </div>
                {children}
            </div>
            {footer && (
                // The shell's 4px bottom padding sits under this row, so the top
                // gets 4px more to centre the content in the whole strip.
                <div className="flex min-h-12 items-center justify-between gap-3 px-5 pt-3.5 pb-2.5 text-xs text-muted-foreground">
                    {footer}
                </div>
            )}
        </Shell>
    );
}
