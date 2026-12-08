import { useState, type FormEvent } from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { InsetCard } from '../inset-card';

export function InsetCardDemo() {
    const [saved, setSaved] = useState('Ada Lovelace');
    const [name, setName] = useState(saved);
    const changed = name.trim() !== saved && name.trim().length > 0;

    function onSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setSaved(name.trim());
    }

    return (
        <InsetCard
            title="Profile"
            description="How you appear across the app."
            onSubmit={onSubmit}
            className="w-full max-w-md"
            footer={
                <>
                    <p>Member since March 2026</p>
                    <Button type="submit" size="sm" disabled={!changed}>
                        Save
                    </Button>
                </>
            }
        >
            <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                    <Label htmlFor="inset-card-name">Name</Label>
                    <Input
                        id="inset-card-name"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        autoComplete="name"
                        className="h-9"
                    />
                </div>
                <div className="flex flex-col gap-2">
                    <Label htmlFor="inset-card-email">Email</Label>
                    <Input
                        id="inset-card-email"
                        value="ada@example.com"
                        readOnly
                        className="h-9 cursor-default bg-muted/60 text-muted-foreground focus-visible:border-input focus-visible:ring-0 dark:bg-muted/40"
                    />
                </div>
            </div>
        </InsetCard>
    );
}
