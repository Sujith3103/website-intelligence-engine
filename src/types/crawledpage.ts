import { ContactInfo } from "../services/extractors/contact.extractor";
import { SocialLinks } from "../services/extractors/social.extractor";
import { TechnologyInfo } from "../services/extractors/technology.extractor";
import { Metadata } from "./metadata";

export type CrawledPage = {
    url: string;

    metadata: Metadata;

    contact: ContactInfo;

    social: SocialLinks;

    technology: TechnologyInfo;

    screenShotPath: string;

    screenshotsTaken: number

    screenshotsFailed: number

    durationMs: number;
};