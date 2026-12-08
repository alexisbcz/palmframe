import { DiscordLink } from '@/components/discord-link';
import { GithubLink } from '@/components/github-link';
import { ModeSwitcher } from '@/components/mode-switcher';
import { HeaderSeparator } from '@/components/header-separator';
import { XLink } from '@/components/x-link';

export function HeaderActions() {
    return (
        <>
            <GithubLink />
            <XLink />
            <DiscordLink />
            <HeaderSeparator />
            <ModeSwitcher />
        </>
    );
}
