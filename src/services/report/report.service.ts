import fs from "fs";
import path from "path";
import { CrawlReport } from "../crawl/crawl.service";


export class ReportService {

    save(report: any, hostName: string, runId: any, fileName:string) {

        const filePath = path.join(
            "output",
            hostName,
            runId,
            fileName
        );

        fs.writeFileSync(
            filePath,
            JSON.stringify(report, null, 2),
            "utf-8"
        );

        return filePath;
    }

}