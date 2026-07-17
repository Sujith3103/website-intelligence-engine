import { Page } from "playwright";
import { Metadata } from "../../types/metadata";

export class MetaDataExtractor {

    private async getAttributeOrNull(
        page: Page,
        selector: string,
        attribute: string
    ): Promise<string | null> {

        const locator = page.locator(selector).first();

        if (await locator.count() === 0) {
            return null;
        }

        return await locator.getAttribute(attribute);
    }

    async extract(page: Page): Promise<Metadata> {

        const title = await page.title();

        const description = await this.getAttributeOrNull(page, 'meta[name="description"]', "content");

        const url = page.url();

        const favicon = await this.getAttributeOrNull(page, 'link[rel*="icon"]', "href");

        const language = await this.getAttributeOrNull(page, "html", "lang");

        const canonical = await this.getAttributeOrNull(page, 'link[rel="canonical"]', "href");

        const viewport = page.viewportSize();

        return {
            title,
            description,
            url,
            favicon,
            language,
            canonical,
            viewport
        };
    }
}