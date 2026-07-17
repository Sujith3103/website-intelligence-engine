import { Page } from "playwright";
import path from "path";
import fs from "fs";

export class ScreenshotService {

    async capture(page: Page, hostName: string, runId: string) {

        const url = new URL(page.url());

        let fileName = url.pathname.replace(/\//g, "_").replace(/^_/, "");

        if (!fileName) {
            fileName = "homepage";
        }

        fileName += ".png";

        const filePath = path.join(
            "output",
            hostName,
            runId,
            "screenshots",
            fileName
        );

        await page.screenshot({

            path: filePath,

            fullPage: true

        });

        return filePath;

    }

}