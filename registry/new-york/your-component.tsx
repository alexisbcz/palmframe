import type { ComponentProps } from 'react';

import { cn } from '@/lib/utils';

export type YourComponentProps = ComponentProps<'div'>;

/**
 * YOUR COMPONENT TEMPLATE
 *
 * This is a placeholder component. Replace it with your actual component.
 *
 * 1. Rename this file to match your component name (e.g. my-button.tsx)
 * 2. Update the component logic and props
 * 3. Update registry.json with your component details
 * 4. Run `npm run registry:build` to rebuild the registry
 */
export function YourComponent({ className, ...props }: YourComponentProps) {
    return (
        <div
            className={cn(
                'flex h-48 flex-col items-center justify-center space-y-2 rounded-md border border-muted bg-muted/20 p-4 text-center',
                className,
            )}
            {...props}
        >
            <p className="text-sm text-muted-foreground/70">
                Replace this placeholder with your custom shadcn component
            </p>
            <p className="text-center text-xs text-muted-foreground">
                Edit{' '}
                <code className="rounded bg-muted px-1.5 py-0.5 text-xs">registry/new-york/your-component.tsx</code> to
                get started
            </p>
        </div>
    );
}
