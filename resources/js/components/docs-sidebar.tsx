import { Link, usePage } from '@inertiajs/react';

import { CommandMenu } from '@/components/command-menu';
import { LogoMark } from '@/components/logo';
import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarTrigger,
} from '@/components/ui/sidebar';
import { NAV_ITEMS, ROUTES, SITE } from '@/lib/site';
import type { SharedProps } from '@/types';

const TOP_LEVEL_SECTIONS = [
    { href: ROUTES.DOCS, name: 'Introduction' },
    { href: ROUTES.DOCS_INSTALLATION, name: 'Installation' },
    { href: ROUTES.DOCS_COMPONENTS, name: 'Components' },
];

function MenuLink({ href, label, active }: { href: string; label: string; active: boolean }) {
    return (
        <SidebarMenuItem>
            <SidebarMenuButton
                className="h-8 text-muted-foreground data-active:font-normal data-active:text-foreground"
                isActive={active}
                render={<Link href={href} prefetch />}
            >
                {label}
            </SidebarMenuButton>
        </SidebarMenuItem>
    );
}

export function DocsSidebar() {
    const page = usePage<SharedProps>();
    const pathname = page.url.split('?')[0];
    const topLevel = new Set<string>(TOP_LEVEL_SECTIONS.map(({ href }) => href));
    const sections = page.props.docs
        .map((section) => ({ ...section, pages: section.pages.filter((doc) => !topLevel.has(doc.url)) }))
        .filter((section) => section.pages.length > 0);

    return (
        <Sidebar variant="inset">
            <SidebarHeader className="gap-3">
                <div className="flex items-center justify-between pl-2">
                    <Link href={ROUTES.HOME} className="flex items-center gap-2 font-semibold tracking-tight">
                        <LogoMark className="size-5" />
                        {SITE.NAME}
                    </Link>
                    <SidebarTrigger className="hidden text-muted-foreground md:flex" />
                </div>
                <CommandMenu
                    navItems={NAV_ITEMS}
                    label="Search..."
                    className="bg-background ring-1 ring-foreground/10 hover:bg-background/60 md:w-full lg:w-full xl:w-full dark:bg-sidebar-accent dark:ring-0 dark:hover:bg-sidebar-accent/80 [&_kbd]:bg-muted dark:[&_kbd]:bg-sidebar"
                />
            </SidebarHeader>
            <SidebarContent className="no-scrollbar">
                <SidebarGroup>
                    <SidebarGroupLabel>Documentation</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu className="gap-1">
                            {TOP_LEVEL_SECTIONS.map(({ href, name }) => (
                                <MenuLink key={href} href={href} label={name} active={pathname === href} />
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
                {sections.map((section) => (
                    <SidebarGroup key={section.title}>
                        <SidebarGroupLabel>{section.title}</SidebarGroupLabel>
                        <SidebarGroupContent>
                            <SidebarMenu className="gap-1">
                                {section.pages.map((doc) => (
                                    <MenuLink
                                        key={doc.url}
                                        href={doc.url}
                                        label={doc.title}
                                        active={doc.url === pathname}
                                    />
                                ))}
                            </SidebarMenu>
                        </SidebarGroupContent>
                    </SidebarGroup>
                ))}
            </SidebarContent>
        </Sidebar>
    );
}
