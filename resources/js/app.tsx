import '../css/app.css';
import { createInertiaApp } from '@inertiajs/react';

import DocsLayout from '@/layouts/docs-layout';
import SiteLayout from '@/layouts/site-layout';
import { Toaster } from '@/components/ui/toast';
import { TooltipProvider } from '@/components/ui/tooltip';

void createInertiaApp({
    serverHead: true,
    progress: {
        color: 'var(--foreground)',
    },
    layout: (name) => {
        if (name === 'Error') return SiteLayout;
        if (name.startsWith('Docs/')) return [SiteLayout, DocsLayout];
        return SiteLayout;
    },
    withApp: (app) => (
        <TooltipProvider>
            <Toaster>{app}</Toaster>
        </TooltipProvider>
    ),
});
