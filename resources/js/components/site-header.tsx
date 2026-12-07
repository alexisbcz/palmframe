import { Link } from '@inertiajs/react';

import { CommandMenu } from '@/components/command-menu';
import { GithubLink } from '@/components/github-link';
import { LogoMark } from '@/components/logo';
import { MainNav } from '@/components/main-nav';
import { MobileNav } from '@/components/mobile-nav';
import { ModeSwitcher } from '@/components/mode-switcher';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { NAV_ITEMS, ROUTES, SITE } from '@/lib/site';

export function SiteHeader() {
    return (
        <header className="sticky top-0 z-50 w-full bg-background">
            <div className="container-wrapper px-6">
                <div className="flex h-(--header-height) items-center gap-2">
                    <MobileNav items={NAV_ITEMS} className="flex lg:hidden" />
                    <Button
                        variant="ghost"
                        size="icon"
                        className="hidden size-8 lg:flex"
                        nativeButton={false}
                        render={<Link href={ROUTES.HOME} />}
                    >
                        <LogoMark className="size-5" />
                        <span className="sr-only">{SITE.NAME}</span>
                    </Button>
                    <MainNav items={NAV_ITEMS} className="hidden lg:flex" />
                    <div className="ml-auto flex items-center gap-2 md:flex-1 md:justify-end">
                        <div className="hidden w-full flex-1 md:flex md:w-auto md:flex-none">
                            <CommandMenu navItems={NAV_ITEMS} />
                        </div>
                        <Separator orientation="vertical" className="mx-1 hidden h-4 md:block" />
                        <GithubLink />
                        <ModeSwitcher />
                    </div>
                </div>
            </div>
        </header>
    );
}
