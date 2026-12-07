import { Link } from '@inertiajs/react';

import { Item, ItemContent, ItemDescription, ItemGroup, ItemTitle } from '@/components/ui/item';
import { registryItems } from '@/lib/registry';

export function ComponentsList() {
    return (
        <ItemGroup className="mt-6 grid gap-3 sm:grid-cols-2">
            {registryItems.map((item) => (
                <Item
                    key={item.name}
                    variant="outline"
                    render={<Link href={`/docs/components/${item.name}`} prefetch />}
                >
                    <ItemContent>
                        <ItemTitle>{item.title}</ItemTitle>
                        <ItemDescription>{item.description}</ItemDescription>
                    </ItemContent>
                </Item>
            ))}
        </ItemGroup>
    );
}
