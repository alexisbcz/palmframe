import { useCallback, useEffect, useSyncExternalStore } from 'react';

export type Theme = 'light' | 'dark' | 'system';

const listeners = new Set<() => void>();
const media = () => window.matchMedia('(prefers-color-scheme: dark)');

function read(): Theme {
    return (localStorage.getItem('theme') as Theme | null) ?? 'system';
}

function apply(theme: Theme) {
    const dark = theme === 'dark' || (theme === 'system' && media().matches);
    document.documentElement.classList.toggle('dark', dark);
}

function subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
}

export function useTheme() {
    const theme = useSyncExternalStore(subscribe, read, () => 'system' as Theme);

    useEffect(() => {
        const sync = () => apply(read());
        media().addEventListener('change', sync);
        return () => media().removeEventListener('change', sync);
    }, []);

    const setTheme = useCallback((next: Theme) => {
        localStorage.setItem('theme', next);
        apply(next);
        listeners.forEach((listener) => listener());
    }, []);

    const resolved = theme === 'system' ? (typeof window !== 'undefined' && media().matches ? 'dark' : 'light') : theme;

    return { theme, resolvedTheme: resolved, setTheme };
}
