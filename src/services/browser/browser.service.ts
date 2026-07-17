// import { chromium } from "playwright";

import { Browser, chromium } from "playwright";
import { retry } from "../../utils/retry";
import { logger } from "../../utils/logger";

export class BrowserService {

    private browser!: Browser

    async launch() {
        logger.info("launching browser")
        this.browser = await chromium.launch({
            headless: false
        })
    }

    async createPage(url: string) {

        const page = await this.browser.newPage()

        await retry(
            () => page.goto(url, { waitUntil: "load" }),
            3,
            `Navigating to ${url}`
        );

        return page

    }

    async close() {
        if (this.browser) {
            await this.browser.close()
        }
    }

}