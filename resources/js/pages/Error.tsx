import { Link } from '@inertiajs/react';

import { Button } from '@/components/ui/button';
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from '@/components/ui/empty';

interface Props {
    error: {
        status: number;
        message: string;
    };
}

export default function Error({ error }: Props) {
    return (
        <Empty className="flex-1">
            <EmptyHeader>
                <EmptyTitle className="text-4xl font-bold tracking-tight">{error.status}</EmptyTitle>
                <EmptyDescription>{error.message}</EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
                <Button nativeButton={false} render={<Link href="/" />}>
                    Back home
                </Button>
            </EmptyContent>
        </Empty>
    );
}
