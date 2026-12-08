import { codeToTokens, isSupportedLanguage } from '@pierre/highlights';
import { githubDark, githubLight } from '@pierre/highlights/themes';
import type { Element, ElementContent, Root, RootContent, Text } from 'hast';

// Highlights fenced code blocks in MDX at build time. The output keeps the
// markup of rehype-pretty-code, which the docs styles and MDX components use.
export default function rehypeHighlights() {
    return (tree: Root) => walk(tree);
}

function walk(node: Root | Element) {
    node.children = node.children.map((child) => {
        if (isCodeBlock(child)) {
            return highlight(child);
        }

        if (child.type === 'element') {
            walk(child);
        }

        return child;
    });
}

function isCodeBlock(node: RootContent): node is Element & { children: [Element] } {
    return (
        node.type === 'element' &&
        node.tagName === 'pre' &&
        node.children.length === 1 &&
        node.children[0].type === 'element' &&
        node.children[0].tagName === 'code'
    );
}

function highlight(pre: Element & { children: [Element] }): Element {
    const code = pre.children[0];
    const classes = [code.properties.className ?? []].flat().map(String);
    const language = classes.find((name) => name.startsWith('language-'))?.slice('language-'.length) ?? 'text';
    const lang = isSupportedLanguage(language) ? language : 'text';
    const title = /title="([^"]*)"/.exec(String(code.data?.meta ?? ''))?.[1];
    const source = textOf(code).replace(/\n$/, '');

    const { tokens } = codeToTokens(source, {
        lang,
        themes: { light: githubLight, dark: githubDark },
        defaultColor: false,
    });

    const lines = tokens.map((line): Element => ({
        type: 'element',
        tagName: 'span',
        properties: { dataLine: '' },
        children: line.map((token) => ({
            type: 'element',
            tagName: 'span',
            properties: { style: styleOf(token.htmlStyle) },
            children: [{ type: 'text', value: token.content }],
        })),
    }));

    const children: ElementContent[] = lines.flatMap((line, index) =>
        index === 0 ? [line] : [{ type: 'text', value: '\n' } satisfies Text, line],
    );

    const figure: Element = {
        type: 'element',
        tagName: 'figure',
        properties: { dataRehypePrettyCodeFigure: '' },
        children: [
            {
                type: 'element',
                tagName: 'pre',
                properties: { dataLanguage: lang },
                children: [
                    {
                        type: 'element',
                        tagName: 'code',
                        properties: { dataLanguage: lang, ...lineNumbersOf(lines.length) },
                        children,
                    },
                ],
            },
        ],
    };

    if (title) {
        figure.children.unshift({
            type: 'element',
            tagName: 'figcaption',
            properties: { dataRehypePrettyCodeTitle: '', dataLanguage: lang },
            children: [{ type: 'text', value: title }],
        });
    }

    return figure;
}

function textOf(node: ElementContent): string {
    if (node.type === 'text') {
        return node.value;
    }

    return node.type === 'element' ? node.children.map(textOf).join('') : '';
}

function styleOf(style: Record<string, string> | undefined) {
    return Object.entries(style ?? {})
        .map(([property, value]) => `${property}:${value}`)
        .join(';');
}

function lineNumbersOf(count: number) {
    return count > 1
        ? {
              dataLineNumbers: '',
              style: `--line-number-width:${String(count).length}ch`,
          }
        : {};
}
