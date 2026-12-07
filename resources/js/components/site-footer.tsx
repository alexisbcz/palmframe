import { SITE } from '@/lib/site';

export function SiteFooter() {
    return (
        <footer className="group-has-[.docs-nav]/body:pb-20 sm:group-has-[.docs-nav]/body:pb-0">
            <div className="container-wrapper px-4 xl:px-6">
                <div className="flex h-(--footer-height) items-center justify-between">
                    <div className="w-full px-1 text-center text-xs leading-loose text-muted-foreground sm:text-sm">
                        Built with{' '}
                        <a
                            href="https://laravel.com/go/docs"
                            target="_blank"
                            rel="noreferrer"
                            className="font-medium text-amber-600 underline decoration-amber-600/40 underline-offset-4 transition-colors hover:decoration-amber-600 dark:text-amber-400 dark:decoration-amber-400/40 dark:hover:decoration-amber-400"
                        >
                            Laravel for Go
                        </a>{' '}
                        and{' '}
                        <a
                            href="https://ui.shadcn.com"
                            target="_blank"
                            rel="noreferrer"
                            className="font-medium text-amber-600 underline decoration-amber-600/40 underline-offset-4 transition-colors hover:decoration-amber-600 dark:text-amber-400 dark:decoration-amber-400/40 dark:hover:decoration-amber-400"
                        >
                            shadcn/ui
                        </a>
                        . The source code is available on{' '}
                        <a
                            href={SITE.GITHUB}
                            target="_blank"
                            rel="noreferrer"
                            className="font-medium text-amber-600 underline decoration-amber-600/40 underline-offset-4 transition-colors hover:decoration-amber-600 dark:text-amber-400 dark:decoration-amber-400/40 dark:hover:decoration-amber-400"
                        >
                            GitHub
                        </a>
                        .
                    </div>
                </div>
            </div>
        </footer>
    );
}
