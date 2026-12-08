export interface DocPage {
    slug: string;
    title: string;
    description: string;
    url: string;
}

export interface DocSection {
    title: string;
    pages: DocPage[];
}

export interface SharedProps {
    name: string;
    url: string;
    status?: string | null;
    docs: DocSection[];
    githubStars: number | null;
    cossistantKey: string;
    [key: string]: unknown;
}
