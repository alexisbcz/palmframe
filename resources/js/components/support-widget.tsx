import { LazySupport } from '@cossistant/react/lazy-support';
import { SupportProvider } from '@cossistant/react/provider';
import { usePage } from '@inertiajs/react';
import { Suspense } from 'react';

import type { SharedProps } from '@/types';

/** The Cossistant support chat, shown when the server has a public key for it. */
export function SupportWidget() {
    const { cossistantKey } = usePage<SharedProps>().props;

    if (!cossistantKey) return null;

    return (
        <SupportProvider publicKey={cossistantKey}>
            <Suspense fallback={null}>
                <LazySupport />
            </Suspense>
        </SupportProvider>
    );
}
