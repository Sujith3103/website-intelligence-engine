import pLimit from "p-limit";
import { CrawlReport, CrawlService } from "../crawl/crawl.service";
import { logger } from "../../utils/logger";
import { config } from "../../config/env";
import { BrowserService } from "../browser/browser.service";

export class BatchCrawlService {

    private limit = pLimit(
        Number(config.maxConcurrentWebsites) || 3
    );

    private browserService = new BrowserService()

    async batch(urls: string[]): Promise<(CrawlReport | null)[]> {

        logger.info(
            `Starting batch crawl (${urls.length} websites)`
        );

        logger.info(
            `Concurrency limit: ${config.maxConcurrentWebsites}`
        );

        await this.browserService.launch()

        const reports = await Promise.all(
            urls.map(url =>
                this.limit(async () => {

                    const crawlService = new CrawlService()

                    try {

                        return await crawlService.crawl(url, this.browserService);
                    } catch (err) {
                        logger.error({ err, url }, `Failed to crawl ${url}`);
                        return null;
                    }
                })
            )
        );

        await this.browserService.close()

        return reports.filter(report => report != null)

    }

}