import { SiteHeader } from '@/components/site-header';
import { SupportWidget } from '@/components/support-widget';

export default function SiteLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="relative flex min-h-svh flex-col bg-background">
            <SiteHeader />
            <main className="flex flex-1 flex-col">{children}</main>
            <SupportWidget />
        </div>
    );
}
