import type { ComponentType } from 'react';

import registry from '../../../registry.json';

export interface RegistryItem {
    name: string;
    title: string;
    description: string;
    files: { path: string }[];
}

export const registryItems: RegistryItem[] = registry.items;

const modules = import.meta.glob<Record<string, unknown>>('../../../registry/**/*.tsx', { eager: true });
const sources = import.meta.glob<string>('../../../registry/**/*.tsx', {
    eager: true,
    query: '?raw',
    import: 'default',
});

export function findItem(name: string) {
    return registryItems.find((item) => item.name === name);
}

/** The component an item's first file exports, used for live previews. */
export function previewOf(name: string): ComponentType | undefined {
    const path = findItem(name)?.files[0]?.path;
    const mod = path ? modules[`../../../${path}`] : undefined;

    return Object.values(mod ?? {}).find((value): value is ComponentType => typeof value === 'function');
}

export function sourceOf(name: string): string | undefined {
    const path = findItem(name)?.files[0]?.path;

    return path ? sources[`../../../${path}`] : undefined;
}
