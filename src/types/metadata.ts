export interface Metadata {

    title: string | null;

    description: string | null;

    url: string;

    favicon: string | null;

    language: string | null;

    canonical: string | null;

    viewport: {
        width: number;
        height: number;
    } | null;
}