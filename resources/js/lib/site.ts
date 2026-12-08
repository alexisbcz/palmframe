export const SITE = {
    NAME: 'Palmframe',
    DESCRIPTION: 'Polished UI components, installed in minutes with Claude Code or Codex.',
    GITHUB: 'https://github.com/alexisbcz/palmframe',
    X: 'https://x.com/palmframe',
    DISCORD: 'https://www.palmframe.com/discord',
    AUTHOR: { NAME: 'Palmframe', URL: 'https://github.com/alexisbcz' },
} as const;

export const ROUTES = {
    HOME: '/',
    DOCS: '/docs',
    DOCS_INSTALLATION: '/docs/installation',
    DOCS_COMPONENTS: '/docs/components',
    LLMS: '/llms.txt',
    LLMS_FULL: '/llms-full.txt',
} as const;

export const NAV_ITEMS = [
    { href: ROUTES.DOCS, label: 'Documentation' },
    { href: ROUTES.DOCS_COMPONENTS, label: 'Components' },
];
