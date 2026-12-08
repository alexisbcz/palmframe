import { useVisitor } from '@cossistant/react/hooks';
import { LazySupport } from '@cossistant/react/lazy-support';
import { SupportProvider, useSupport } from '@cossistant/react/provider';
import { usePage } from '@inertiajs/react';
import { type FormEvent, Suspense, useMemo, useState } from 'react';

import type { SharedProps } from '@/types';

/** The Cossistant support chat, shown when the server has a public key for it. */
export function SupportWidget() {
    const { cossistantKey } = usePage<SharedProps>().props;

    if (!cossistantKey) return null;

    return (
        <SupportProvider publicKey={cossistantKey}>
            <Support />
        </SupportProvider>
    );
}

// Visitors must leave an email before they can write, so every conversation can be answered.
function Support() {
    const { visitor } = useVisitor();
    const [identified, setIdentified] = useState(false);
    const needsEmail = !visitor?.contact && !identified;
    const gate = useMemo(() => ({ composer: () => <EmailGate onIdentified={() => setIdentified(true)} /> }), []);

    return (
        <Suspense fallback={null}>
            <LazySupport slots={needsEmail ? gate : undefined} />
        </Suspense>
    );
}

function EmailGate({ onIdentified }: { onIdentified: () => void }) {
    const { identify } = useVisitor();
    const { client } = useSupport();
    const [email, setEmail] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);

    async function submit(event: FormEvent) {
        event.preventDefault();
        setSubmitting(true);
        setError(null);

        const result = await identify({ email: email.trim() });

        setSubmitting(false);

        if (!result) {
            setError("We couldn't save your email. Please try again.");
            return;
        }

        onIdentified();
        client?.fetchWebsite({ force: true }).catch(() => {});
    }

    return (
        <form
            className="flex flex-col gap-3 rounded-co border border-co-border bg-co-background p-4 dark:bg-co-background-200"
            data-slot="composer"
            onSubmit={submit}
        >
            <div className="flex flex-col gap-1">
                <p className="text-sm font-semibold text-co-foreground">Before we start</p>
                <p className="text-xs text-co-muted-foreground">
                    Leave your email so we can reply even after you close this page.
                </p>
            </div>
            <div className="flex gap-2">
                <input
                    aria-label="Email address"
                    autoComplete="email"
                    autoFocus
                    className="h-10 w-full rounded-co border border-co-border bg-transparent px-3 py-2 text-sm text-co-foreground outline-none focus:border-co-primary focus:ring-2 focus:ring-co-primary/20"
                    disabled={submitting}
                    inputMode="email"
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    required
                    type="email"
                    value={email}
                />
                <button
                    className="h-10 shrink-0 rounded-co bg-co-primary px-4 text-sm font-medium text-co-primary-foreground disabled:opacity-50"
                    disabled={submitting}
                    type="submit"
                >
                    {submitting ? 'Saving…' : 'Continue'}
                </button>
            </div>
            {error && (
                <p className="text-xs text-co-destructive" role="alert">
                    {error}
                </p>
            )}
        </form>
    );
}
