import { createHighlighter } from '@pierre/highlights/core';
import githubDark from '@pierre/highlights/themes/github-dark';
import githubLight from '@pierre/highlights/themes/github-light';
import * as React from 'react';

// Add the languages you need. Each one loads the first time it is used.
const languages = {
    bash: () => import('@pierre/highlights/langs/shellscript'),
    css: () => import('@pierre/highlights/langs/css'),
    diff: () => import('@pierre/highlights/langs/diff'),
    html: () => import('@pierre/highlights/langs/html'),
    javascript: () => import('@pierre/highlights/langs/javascript'),
    json: () => import('@pierre/highlights/langs/json'),
    jsx: () => import('@pierre/highlights/langs/jsx'),
    markdown: () => import('@pierre/highlights/langs/markdown'),
    python: () => import('@pierre/highlights/langs/python'),
    sql: () => import('@pierre/highlights/langs/sql'),
    tsx: () => import('@pierre/highlights/langs/tsx'),
    typescript: () => import('@pierre/highlights/langs/typescript'),
    yaml: () => import('@pierre/highlights/langs/yaml'),
};

const aliases: Record<string, keyof typeof languages> = {
    js: 'javascript',
    md: 'markdown',
    py: 'python',
    sh: 'bash',
    shell: 'bash',
    shellscript: 'bash',
    ts: 'typescript',
    yml: 'yaml',
    zsh: 'bash',
};

const highlighters = new Map<string, ReturnType<typeof createHighlighter>>();

function getLanguage(language: string) {
    const name = language.toLowerCase();

    if (name === 'ansi') {
        return name;
    }

    if (name in languages) {
        return name as keyof typeof languages;
    }

    return aliases[name] ?? null;
}

function getHighlighter(lang: keyof typeof languages | 'ansi') {
    let highlighter = highlighters.get(lang);

    if (!highlighter) {
        highlighter = (
            lang === 'ansi' ? Promise.resolve([]) : languages[lang]().then((module) => [module.default])
        ).then((langs) => createHighlighter({ langs, themes: [githubLight, githubDark] }));
        highlighters.set(lang, highlighter);
    }

    return highlighter;
}

// Loads a language and returns a highlighter for it, or null for a language
// that is not listed.
export async function loadHighlighter(language: string) {
    const lang = getLanguage(language);

    if (!lang) {
        return null;
    }

    const highlighter = await getHighlighter(lang);

    return {
        // Returns one React node per line.
        highlight(code: string) {
            const { tokens } = highlighter.codeToTokens(code, {
                lang: lang === 'bash' ? 'shellscript' : lang,
                themes: { light: 'github-light', dark: 'github-dark' },
                defaultColor: false,
            });

            return tokens.map((line) =>
                line.map((token, index) => (
                    <span
                        key={index}
                        style={token.htmlStyle as React.CSSProperties}
                        className="text-(--hls-light) dark:text-(--hls-dark)"
                    >
                        {token.content}
                    </span>
                )),
            );
        },
    };
}

// Returns one React node per line, or null for a language that is not listed.
export async function highlightCode(code: string, language: string) {
    const highlighter = await loadHighlighter(language);

    return highlighter ? highlighter.highlight(code) : null;
}
