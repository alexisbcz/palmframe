import { CrownIcon, FavouriteIcon, FlashIcon, PercentIcon, SparklesIcon, StarIcon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';

import { PromoBadge } from '../promo-badge';

const badges = [
    { color: 'sky', icon: FlashIcon, label: 'Fastest' },
    { color: 'violet', icon: SparklesIcon, label: 'Pro' },
    { color: 'rose', icon: FavouriteIcon, label: 'Staff pick' },
    { color: 'amber', icon: CrownIcon, label: 'Most popular' },
    { color: 'emerald', icon: PercentIcon, label: 'Save 20%' },
    { color: 'zinc', icon: StarIcon, label: 'Classic' },
] as const;

export function PromoBadgeDemo() {
    return (
        <div className="grid grid-cols-2 place-items-center gap-x-10 gap-y-6 sm:grid-cols-3">
            {badges.map(({ color, icon, label }) => (
                <PromoBadge key={color} color={color} icon={<HugeiconsIcon icon={icon} strokeWidth={2.5} />}>
                    {label}
                </PromoBadge>
            ))}
        </div>
    );
}
