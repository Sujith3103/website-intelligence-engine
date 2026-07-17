import pLimit from "p-limit";
import { Metadata } from "../../types/metadata";
import { logger } from "../../utils/logger";
import { BrowserService } from "../browser/browser.service";
import { CrawlerService } from "../crawler/crawler.service";
import { ContactExtractor, ContactInfo } from "../extractors/contact.extractor";
import { MetaDataExtractor } from "../extractors/metadata.extractor";
import { SocialExtractor, SocialLinks } from "../extractors/social.extractor";
import { TechnologyExtractor, TechnologyInfo } from "../extractors/technology.extractor";
import { ReportFormatter } from "../report/report-formatter.service";
import { ReportService } from "../report/report.service";
import { ScreenshotService } from "../screenshot/screenshot.service";
import { config } from "../../config/env";
import { CrawledPage } from "../../types/crawledpage";


export interface CrawlReport {
    metadata: Metadata;

    links: string[];

    pages: CrawledPage[];

    totalDurationMs: number;

    crawledAt: string;
}

export class CrawlService {

    private metadataExtractor = new MetaDataExtractor();

    private crawlerService = new CrawlerService();

    private contactExtractor = new ContactExtractor();

    private socialExtractor = new SocialExtractor();

    private technologyExtractor = new TechnologyExtractor();

    private screenshotService = new ScreenshotService();

    private reportService = new ReportService();

    private reportFormatterService = new ReportFormatter()

    private pageLimit = pLimit(config.maxConcurrentPages);

    async crawl(url: string, browserService: BrowserService): Promise<any> {

        let homepage;

        const crawlStart = Date.now();

        const runId = new Date().toISOString().replace(/[:.]/g, "-");

        try {

            logger.info(`Opening ${url}`);

            homepage = await browserService.createPage(url);

            const parsedUrl = new URL(url);

            logger.info("Extracting homepage metadata");

            const metadata = await this.metadataExtractor.extract(homepage);

            let links = await this.crawlerService.extractLinks(homepage);

            links = this.crawlerService.filterInternalLinks(links, url);

            links = this.crawlerService.prioritizeLinks(links);

            await this.screenshotService.capture(
                homepage,
                parsedUrl.hostname,
                runId
            );

            const pages = await Promise.all(

                links.map(link =>

                    this.pageLimit(async () => {

                        try {

                            return await this.processPage(
                                link,
                                parsedUrl.hostname,
                                runId,
                                browserService
                            );

                        } catch (err) {

                            logger.error(
                                { err, url: link },
                                "Failed to process page"
                            );

                            return null;

                        }

                    })

                )

            );

            const successfulPages = pages.filter(
                (page): page is CrawledPage => page !== null
            );

            const report: CrawlReport = {

                metadata,

                links,

                pages: successfulPages,

                totalDurationMs: Date.now() - crawlStart,

                crawledAt: new Date().toISOString()

            };

            const reportPath = this.reportService.save(
                report,
                parsedUrl.hostname,
                runId,
                "raw-report.json"
            );

            const { performance, ...formattedReportWithoutPerformance } = this.reportFormatterService.format(report);

            this.reportService.save(
                formattedReportWithoutPerformance,
                parsedUrl.hostname,
                runId,
                "formatted-report.json"
            );

            this.reportService.save(
                performance,
                parsedUrl.hostname,
                runId,
                "performance-report.json"
            );

            logger.info(`Report saved to ${reportPath}`);

            return formattedReportWithoutPerformance;

        }

        catch (err) {

            logger.error({ err, url }, "Crawl Failed");

            throw err;

        }

        finally {

            if (homepage) {

                logger.info(`Closing ${url}`);

                await homepage.close();

            }

        }

    }

    private async processPage(link: string, hostname: string, runId: string, browserService: BrowserService): Promise<CrawledPage> {

        let childPage;

        let screenshotPath = "";

        let screenshotsTaken = 0;

        let screenshotsFailed = 0;

        const pageStart = Date.now();

        try {

            logger.info(`Processing ${link}`);

            childPage = await browserService.createPage(link);

            const [metadata, contact, social, technology] = await Promise.all([

                this.metadataExtractor.extract(childPage),

                this.contactExtractor.extract(childPage),

                this.socialExtractor.extract(childPage),

                this.technologyExtractor.extract(childPage)

            ]);
            try {

                screenshotPath = await this.screenshotService.capture(
                    childPage,
                    hostname,
                    runId
                );

                screenshotsTaken++;

            } catch (err) {

                logger.warn({ err, url: link }, "Screenshot failed");

                screenshotsFailed++;

            }

            const durationMs = Date.now() - pageStart;

            logger.info(`Finished ${link} in ${durationMs} ms`);

            return {

                url: link,

                metadata,

                contact,

                social,

                technology,

                screenShotPath: screenshotPath,

                screenshotsTaken,

                screenshotsFailed,

                durationMs

            };

        }

        finally {

            if (childPage) {

                logger.info(`Closing ${link}`);

                await childPage.close();

            }

        }

    }

}