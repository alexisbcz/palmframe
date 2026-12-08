import bun from '../../images/package-managers/bun.svg';
import npm from '../../images/package-managers/npm.svg';
import pnpmDark from '../../images/package-managers/pnpm_dark.svg';
import pnpm from '../../images/package-managers/pnpm.svg';
import yarn from '../../images/package-managers/yarn.svg';

import type { PackageManager } from '@/hooks/use-package-manager';
import { cn } from '@/lib/utils';

const logos: Record<PackageManager, { light: string; dark: string }> = {
    pnpm: { light: pnpm, dark: pnpmDark },
    npm: { light: npm, dark: npm },
    yarn: { light: yarn, dark: yarn },
    bun: { light: bun, dark: bun },
};

export function PackageManagerIcon({ name, className }: { name: PackageManager; className?: string }) {
    const { light, dark } = logos[name];

    if (light === dark) {
        return <img src={light} alt="" aria-hidden="true" className={cn('size-3.5', className)} />;
    }

    return (
        <>
            <img src={light} alt="" aria-hidden="true" className={cn('size-3.5 dark:hidden', className)} />
            <img src={dark} alt="" aria-hidden="true" className={cn('hidden size-3.5 dark:block', className)} />
        </>
    );
}
