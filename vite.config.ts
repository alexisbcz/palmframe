import mdx from '@mdx-js/rollup';
import inertia from '@inertiajs/vite';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import laravel from 'laravel-vite-plugin';
import rehypePrettyCode from 'rehype-pretty-code';
import rehypeSlug from 'rehype-slug';
import remarkFrontmatter from 'remark-frontmatter';
import remarkGfm from 'remark-gfm';
import remarkMdxFrontmatter from 'remark-mdx-frontmatter';
import { defineConfig, lazyPlugins } from 'vite-plus';

export default defineConfig({
    lint: {
        ignorePatterns: ['public/**', 'bootstrap/ssr/**', 'storage/**', 'resources/js/components/ui/**'],
        options: { denyWarnings: true, typeAware: true, typeCheck: true },
    },
    fmt: {
        printWidth: 120,
        tabWidth: 4,
        singleQuote: true,
        ignorePatterns: ['**/*.md', '**/*.mdx', 'resources/views/**', 'resources/js/components/ui/**'],
    },
    plugins: lazyPlugins(() => [
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.tsx'],
            refresh: ['resources/content/**'],
            detectTls: false,
        }),
        inertia(),
        {
            enforce: 'pre',
            ...mdx({
                providerImportSource: '@mdx-js/react',
                remarkPlugins: [remarkGfm, remarkFrontmatter, remarkMdxFrontmatter],
                rehypePlugins: [
                    rehypeSlug,
                    [
                        rehypePrettyCode,
                        { theme: { light: 'github-light', dark: 'github-dark' }, keepBackground: false },
                    ],
                ],
            }),
        },
        react({ include: /\.(mdx|js|jsx|ts|tsx)$/ }),
        tailwindcss(),
    ]),
    server: {
        host: 'localhost',
        watch: { ignored: ['**/storage/**'] },
    },
});
