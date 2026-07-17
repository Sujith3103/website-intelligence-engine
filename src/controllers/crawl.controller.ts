import { Request, Response } from "express";
import { CrawlService } from "../services/crawl/crawl.service";
import { logger } from "../utils/logger";
import { BatchCrawlService } from "../services/crawl/batch-crawl.service";
import { BrowserService } from "../services/browser/browser.service";


const crawlService = new CrawlService()

export const crawlController = async (req: Request, res: Response) => {

    const { url, urls } = req.body

    const batchCrawlService = new BatchCrawlService()
    const browserService = new BrowserService()

    try {

        let result
        if (url) {
            await browserService.launch()
            result = await crawlService.crawl(url, browserService)
            await browserService.close()
        }

        if (urls && urls.length != 0) {
            result = await batchCrawlService.batch(urls)
        }

        res.status(200).json(result)

    } catch (err) {
        logger.error(err);

        res.status(500).json({
            message: "Something went wrong",
        });
    }

}