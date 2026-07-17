import { config } from "../../config/env";
import { CrawlReport } from "../crawl/crawl.service";

export class ReportFormatter {

    format(report: CrawlReport) {

        // Contacts
        const emails = new Set<string>();
        const phones = new Set<string>();

        // Socials
        const linkedin = new Set<string>();
        const twitter = new Set<string>();
        const github = new Set<string>();
        const facebook = new Set<string>();
        const instagram = new Set<string>();
        const youtube = new Set<string>();

        // Technologies
        const technologies = new Set<string>();

        let screenshotsTaken = 0;
        let screenshotsFailed = 0;

        const pages = report.pages.map(page => {

            page.contact.emails
                .map((email:any) => email.trim())
                .forEach((email: any) => emails.add(email));

            page.contact.phones
                .map((phone:any) => phone.trim())
                .forEach((phone: any) => phones.add(phone));

            page.social.linkedin.forEach((link:any) => linkedin.add(link));
            page.social.twitter.forEach((link: any) => twitter.add(link));
            page.social.github.forEach((link: any) => github.add(link));
            page.social.facebook.forEach((link: any) => facebook.add(link));
            page.social.instagram.forEach((link: any) => instagram.add(link));
            page.social.youtube.forEach((link: any) => youtube.add(link));

            page.technology.technologies.forEach((tech: any) =>
                technologies.add(tech)
            );

            screenshotsTaken += page.screenshotsTaken;
            screenshotsFailed += page.screenshotsFailed;

            return {

                url: page.url,

                title: page.metadata.title,

                description: page.metadata.description,

                screenshot: page.screenShotPath,

                durationMs: page.durationMs

            };

        });

        const totalPageDuration = report.pages.reduce(
            (sum, page) => sum + page.durationMs,
            0
        );

        const averagePageDurationMs =
            report.pages.length > 0
                ? Math.round(totalPageDuration / report.pages.length)
                : 0;

        const fastestPage =
            report.pages.length > 0
                ? report.pages.reduce((fastest, page) =>
                    page.durationMs < fastest.durationMs
                        ? page
                        : fastest
                )
                : null;

        const slowestPage =
            report.pages.length > 0
                ? report.pages.reduce((slowest, page) =>
                    page.durationMs > slowest.durationMs
                        ? page
                        : slowest
                )
                : null;

        return {

            website: {

                title: report.metadata.title,

                url: report.metadata.url,

                language: report.metadata.language,

                description: report.metadata.description,

                favicon: report.metadata.favicon

            },

            contacts: {

                emails: [...emails],

                phones: [...phones]

            },

            socials: {

                linkedin: [...linkedin],

                twitter: [...twitter],

                github: [...github],

                facebook: [...facebook],

                instagram: [...instagram],

                youtube: [...youtube]

            },

            technologies: [...technologies],

            pages,

            performance: {

                totalDurationMs: report.totalDurationMs,

                pagesCrawled: report.pages.length,

                averagePageDurationMs,

                websiteConcurrency: config.maxConcurrentWebsites,

                pageConcurrency: config.maxConcurrentPages,

                screenshotsTaken,

                screenshotsFailed,

                fastestPage: fastestPage
                    ? {
                        url: fastestPage.url,
                        durationMs: fastestPage.durationMs
                    }
                    : null,

                slowestPage: slowestPage
                    ? {
                        url: slowestPage.url,
                        durationMs: slowestPage.durationMs
                    }
                    : null

            },

            summary: {

                crawledAt: report.crawledAt

            }

        };

    }

}