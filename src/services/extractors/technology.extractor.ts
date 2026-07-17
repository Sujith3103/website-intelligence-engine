import { Page } from "playwright";

export interface TechnologyInfo {

    technologies: string[];

}

const fingerprints = [

    {
        keyword: "_next",
        technology: "Next.js"
    },

    {
        keyword: "__NEXT_DATA__",
        technology: "Next.js"
    },

    {
        keyword: "wp-content",
        technology: "WordPress"
    },

    {
        keyword: "react",
        technology: "React"
    },

    {
        keyword: "googletagmanager",
        technology: "Google Tag Manager"
    },

    {
        keyword: "google-analytics",
        technology: "Google Analytics"
    },

    {
        keyword: "cloudflare",
        technology: "Cloudflare"
    }

];

export class TechnologyExtractor {

    async extract(page: Page): Promise<TechnologyInfo> {

        const html = await page.content()

        let technologies: string[] = []

        for (const fingerprint of fingerprints) {
            if (html.toLowerCase().includes(fingerprint.keyword.toLowerCase())) {

                technologies.push(fingerprint.technology);

            }
        }

        return {
            technologies: [... new Set(technologies)]
        }

    }

}