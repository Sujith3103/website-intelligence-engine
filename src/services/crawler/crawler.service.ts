import { Page } from "playwright";

export class CrawlerService {

    async extractLinks(page: Page): Promise<string[]> {

        return await page.evaluate(() => {

            const anchors = document.querySelectorAll("a");

            return Array.from(anchors).map(anchor => anchor.href);

        });

    }

    // we mus look into this function--------------------------------------------------------------
    filterInternalLinks(links: string[], baseUrl: string): string[] {

        const origin = new URL(baseUrl).origin;

        const filtered = links.filter(link => {

            if (
                link.startsWith("mailto:") ||
                link.startsWith("tel:") ||
                link.startsWith("javascript:") ||
                link === "#"
            ) {
                return false;
            }

            try {

                return new URL(link).origin === origin;

            } catch {

                return false;

            }

        });

        return [...new Set(filtered)];

    }

    prioritizeLinks(links: string[]): string[] {

        const priority = [
            "about",
            "contact",
            "products",
            "services",
            "pricing",
            "careers",
            "team",
            "blog",
            "support",
            "resources"
        ];

        return links.filter(link =>

            priority.some(keyword =>
                link.toLowerCase().includes(keyword)
            )

        );

    }

}