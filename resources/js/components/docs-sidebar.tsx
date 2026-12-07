import { Link, usePage } from '@inertiajs/react';

import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { ROUTES } from '@/lib/site';
import type { SharedProps } from '@/types';

const TOP_LEVEL_SECTIONS = [
    { href: ROUTES.DOCS, name: 'Introduction' },
    { href: ROUTES.DOCS_INSTALLATION, name: 'Installation' },
    { href: ROUTES.DOCS_COMPONENTS, name: 'Components' },
];

const MENU_BUTTON =
    'relative h-[30px] w-fit overflow-visible border border-transparent text-[0.8rem] font-medium data-active:border-accent data-active:bg-accent';

function MenuLink({ href, label, active }: { href: string; label: string; active: boolean }) {
    return (
        <SidebarMenuItem>
            <SidebarMenuButton className={MENU_BUTTON} isActive={active} render={<Link href={href} prefetch />}>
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
        <Sidebar
            collapsible="none"
            className="sticky top-[calc(var(--header-height)+0.6rem)] z-30 hidden h-[calc(100svh-10rem)] flex-col overscroll-none bg-transparent text-sidebar-foreground lg:flex"
        >
            <SidebarContent className="no-scrollbar mx-auto w-48 overflow-x-hidden px-2">
                <SidebarGroup className="pt-6">
                    <SidebarGroupLabel className="font-medium text-muted-foreground">Sections</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {TOP_LEVEL_SECTIONS.map(({ href, name }) => (
                                <MenuLink
                                    key={href}
                                    href={href}
                                    label={name}
                                    active={href === ROUTES.DOCS ? pathname === href : pathname.startsWith(href)}
                                />
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
                {sections.map((section) => (
                    <SidebarGroup key={section.title}>
                        <SidebarGroupLabel className="font-medium text-muted-foreground">
                            {section.title}
                        </SidebarGroupLabel>
                        <SidebarGroupContent>
                            <SidebarMenu>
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
