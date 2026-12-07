import { useCallback, useEffect, useRef, useState } from 'react';

export function useCopy(timeout = 2000) {
    const [copied, setCopied] = useState(false);
    const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

    useEffect(() => () => clearTimeout(timer.current), []);

    const copy = useCallback(
        async (value: string) => {
            await navigator.clipboard.writeText(value);
            setCopied(true);
            clearTimeout(timer.current);
            timer.current = setTimeout(() => setCopied(false), timeout);
        },
        [timeout],
    );

    return { copied, copy };
}
