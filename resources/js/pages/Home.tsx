import { CommandBox } from '@/components/command-box';
import { HomeCtas } from '@/components/home-ctas';
import { SITE } from '@/lib/site';
import { YourComponent } from '../../../registry/new-york/your-component';

export default function Home() {
    return (
        <>
            <section className="container-wrapper relative">
                <div className="container flex flex-col items-center gap-4 py-16 text-center md:py-20 lg:py-24">
                    <h1 className="max-w-7xl bg-linear-to-b from-foreground via-foreground to-foreground/65 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl md:text-6xl">
                        Tasteful UI for agents
                    </h1>
                    <p className="max-w-2xl text-lg text-muted-foreground sm:text-xl">{SITE.DESCRIPTION}</p>
                    <CommandBox className="mt-4 w-full max-w-xl" />
                    <HomeCtas className="mt-4" />
                </div>
            </section>
            <section className="container-wrapper pb-8 lg:pb-12">
                <div className="container flex flex-col items-center gap-6">
                    <YourComponent className="w-full max-w-md" />
                </div>
            </section>
        </>
    );
}
