import { DiscordLink } from '@/components/discord-link';
import { DocsSidebar } from '@/components/docs-sidebar';
import { GithubLink } from '@/components/github-link';
import { ModeSwitcher } from '@/components/mode-switcher';
import { SidebarInset, SidebarProvider, SidebarTrigger, useSidebar } from '@/components/ui/sidebar';
import { XLink } from '@/components/x-link';
import { cn } from '@/lib/utils';

export default function DocsLayout({ children }: { children: React.ReactNode }) {
    return (
        <SidebarProvider className="h-svh overflow-hidden [--sidebar-width:16rem]">
            <DocsSidebar />
            <SidebarInset scroll-region="" className="overflow-y-auto md:border">
                <DocsToolbar />
                <div className="flex-1 pb-20 sm:pb-0">{children}</div>
            </SidebarInset>
        </SidebarProvider>
    );
}

function DocsToolbar() {
    const { state } = useSidebar();

    return (
        <header className="sticky top-0 z-40 flex h-14 shrink-0 items-center gap-2 bg-background/80 px-4 backdrop-blur-sm">
            <SidebarTrigger className={cn('text-muted-foreground', state === 'expanded' && 'md:hidden')} />
            <div className="ml-auto flex items-center gap-1">
                <ModeSwitcher />
                <GithubLink />
                <XLink />
                <DiscordLink />
            </div>
        </header>
    );
}
