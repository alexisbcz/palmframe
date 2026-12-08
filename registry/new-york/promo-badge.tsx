import type { ComponentProps, ReactNode } from 'react';

import { cn } from '@/lib/utils';

const colors = {
    sky: '[--tone-300:var(--color-sky-300)] [--tone-400:var(--color-sky-400)] [--tone-500:var(--color-sky-500)] [--tone-600:var(--color-sky-600)]',
    violet: '[--tone-300:var(--color-violet-300)] [--tone-400:var(--color-violet-400)] [--tone-500:var(--color-violet-500)] [--tone-600:var(--color-violet-600)]',
    rose: '[--tone-300:var(--color-rose-300)] [--tone-400:var(--color-rose-400)] [--tone-500:var(--color-rose-500)] [--tone-600:var(--color-rose-600)]',
    amber: '[--tone-300:var(--color-amber-300)] [--tone-400:var(--color-amber-400)] [--tone-500:var(--color-amber-500)] [--tone-600:var(--color-amber-600)]',
    emerald:
        '[--tone-300:var(--color-emerald-300)] [--tone-400:var(--color-emerald-400)] [--tone-500:var(--color-emerald-500)] [--tone-600:var(--color-emerald-600)]',
    zinc: '[--tone-300:var(--color-zinc-300)] [--tone-400:var(--color-zinc-400)] [--tone-500:var(--color-zinc-500)] [--tone-600:var(--color-zinc-600)]',
};

// On the same scale as shadcn's Badge (h-5) and its extra-small buttons (h-6). The
// extra right padding makes room for the italic's overhang.
const sizes = {
    sm: 'h-5 gap-1 pr-2 pl-1.5 text-xs [&_svg]:size-3',
    default: 'h-6 gap-1 pr-2.5 pl-2 text-sm [&_svg]:size-3.5',
};

export interface PromoBadgeProps extends ComponentProps<'span'> {
    color?: keyof typeof colors;
    size?: keyof typeof sizes;
    /** Shown before the label. Defaults to a gem; pass null to hide it. */
    icon?: ReactNode;
}

/**
 * A slanted, glossy label for the offer you want to push, such as the best
 * value plan. Only the background is skewed: the text is set in a real
 * italic, so its slant matches the edges without being distorted.
 */
export function PromoBadge({
    color = 'sky',
    size = 'default',
    icon = <GemIcon />,
    className,
    children,
    ...props
}: PromoBadgeProps) {
    return (
        <span
            data-slot="promo-badge"
            data-color={color}
            data-size={size}
            className={cn(
                // Barlow's tall, squared caps read like a sports sticker; any bold italic sans works as a fallback.
                'relative isolate inline-flex shrink-0 items-center [font-family:Barlow,var(--font-sans)] leading-none font-extrabold whitespace-nowrap text-white uppercase italic [&_svg]:shrink-0',
                sizes[size],
                className,
            )}
            {...props}
        >
            <span
                aria-hidden
                className={cn(
                    'absolute inset-0 -z-10 -skew-x-10 rounded-[3px]',
                    // Darkens toward the top, with a glow rising from the bottom edge.
                    'bg-[radial-gradient(60%_90%_at_55%_100%,var(--tone-300)_0%,var(--tone-400)_45%,transparent_100%),linear-gradient(to_bottom,var(--tone-600),var(--tone-500))]',
                    colors[color],
                )}
            />
            {icon}
            {children}
        </span>
    );
}

function GemIcon() {
    return (
        <svg viewBox="0 0 13 10" aria-hidden>
            <path
                fill="currentColor"
                fillRule="evenodd"
                d="M3.2 0h6.6L13 3.4 6.5 10 0 3.4zM2.3 3.2 3.8 1.3h1.2L3.7 3.2z"
            />
        </svg>
    );
}
