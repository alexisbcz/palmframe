import { useCallback, useSyncExternalStore } from 'react';

export const PACKAGE_MANAGERS = {
    pnpm: 'pnpm dlx',
    npm: 'npx',
    yarn: 'yarn',
    bun: 'bunx --bun',
} as const;

export type PackageManager = keyof typeof PACKAGE_MANAGERS;

const listeners = new Set<() => void>();

function read(): PackageManager {
    const stored = localStorage.getItem('package-manager');
    return stored && stored in PACKAGE_MANAGERS ? (stored as PackageManager) : 'pnpm';
}

function subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
}

/** The visitor's package manager, shared by every install command on the page. */
export function usePackageManager() {
    const current = useSyncExternalStore(subscribe, read, () => 'pnpm' as PackageManager);

    const set = useCallback((next: PackageManager) => {
        localStorage.setItem('package-manager', next);
        listeners.forEach((listener) => listener());
    }, []);

    return [current, set] as const;
}
