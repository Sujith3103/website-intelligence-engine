import { Page } from "playwright";

export interface SocialLinks {

    linkedin: string[];

    twitter: string[];

    github: string[];

    facebook: string[];

    instagram: string[];

    youtube: string[];

}

export class SocialExtractor {

    async extract(page: Page): Promise<SocialLinks> {

        const links = await page.evaluate(() => {

            const anchors = document.querySelectorAll("a")

            return Array.from(anchors).map(anchor => anchor.href)

        })

        const linkedin = links.filter(link => link.includes("linkedin.com"))
        const twitter = links.filter(link => link.includes("twitter.com"))
        const github = links.filter(link => link.includes("github.com"))
        const facebook = links.filter(link => link.includes("facebook.com"))
        const instagram = links.filter(link => link.includes("instagram.com"))
        const youtube = links.filter(link => link.includes("youtube.com"))

        return {
            linkedin, twitter, github, facebook, instagram, youtube
        }

    }
}
