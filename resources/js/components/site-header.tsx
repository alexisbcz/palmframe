import { Link } from '@inertiajs/react';

import { CommandMenu } from '@/components/command-menu';
import { DiscordLink } from '@/components/discord-link';
import { GithubLink } from '@/components/github-link';
import { LogoMark } from '@/components/logo';
import { MainNav } from '@/components/main-nav';
import { MobileNav } from '@/components/mobile-nav';
import { ModeSwitcher } from '@/components/mode-switcher';
import { Separator } from '@/components/ui/separator';
import { XLink } from '@/components/x-link';
import { NAV_ITEMS, ROUTES, SITE } from '@/lib/site';

export function SiteHeader() {
    return (
        <header className="sticky top-0 z-50 w-full bg-background">
            <div className="container-wrapper px-6">
                <div className="flex h-(--header-height) items-center gap-2">
                    <MobileNav items={NAV_ITEMS} className="flex lg:hidden" />
                    <Link
                        href={ROUTES.HOME}
                        className="mr-4 hidden items-center gap-2 font-semibold tracking-tight lg:flex"
                    >
                        <LogoMark className="size-5" />
                        {SITE.NAME}
                    </Link>
                    <MainNav items={NAV_ITEMS} className="hidden lg:flex" />
                    <div className="ml-auto flex items-center gap-2 md:flex-1 md:justify-end">
                        <div className="hidden w-full flex-1 md:flex md:w-auto md:flex-none">
                            <CommandMenu navItems={NAV_ITEMS} />
                        </div>
                        <Separator orientation="vertical" className="mx-1 hidden h-4 md:block" />
                        <GithubLink />
                        <XLink />
                        <DiscordLink />
                        <ModeSwitcher />
                    </div>
                </div>
            </div>
        </header>
    );
}
