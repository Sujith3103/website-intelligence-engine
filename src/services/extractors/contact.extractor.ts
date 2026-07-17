import { Page } from "playwright";

export interface ContactInfo {
    emails: string[];
    phones: string[];
    contactForms: string[];
}

export class ContactExtractor {

    private readonly invalidExtensions = [
        ".png",
        ".jpg",
        ".jpeg",
        ".svg",
        ".gif",
        ".webp",
        ".ico",
        ".css",
        ".js",
        ".woff",
        ".woff2"
    ];

    private isValidEmail(email: string): boolean {

        const value = email.trim().toLowerCase();

        if (
            value.includes("?") ||
            value.includes("/") ||
            value.includes("%")
        ) {
            return false;
        }

        return !this.invalidExtensions.some(ext =>
            value.endsWith(ext)
        );
    }

    private normalizeEmail(email: string): string {
        return email.trim().toLowerCase();
    }

    private normalizePhone(phone: string): string {
        return phone
            .trim()
            .replace(/[\s()-]/g, "");
    }

    async extract(page: Page): Promise<ContactInfo> {

        const html = await page.content();

        const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}/g;

        const phoneRegex = /\+[0-9][0-9\s\-()]{7,}[0-9]/g;

        const regexEmails = (html.match(emailRegex) ?? []).map(email => this.normalizeEmail(email)).filter(email => this.isValidEmail(email));

        const regexPhones = (html.match(phoneRegex) ?? []).map(phone => this.normalizePhone(phone));

        const mailtoLinks = await page.locator('a[href^="mailto:"]')
            .evaluateAll(links =>
                links.map(link =>
                    link.getAttribute("href")
                        ?.replace("mailto:", "")
                    ?? ""
                )
            );

        const telLinks = await page.locator('a[href^="tel:"]')
            .evaluateAll(links =>
                links.map(link =>
                    link.getAttribute("href")
                        ?.replace("tel:", "")
                    ?? ""
                )
            );

        const contactForms = await page.locator("form")
            .evaluateAll(forms =>
                forms.map(form =>
                    form.getAttribute("action") ?? ""
                )
            );

        const emails = [
            ...regexEmails,
            ...mailtoLinks
                .map(email => this.normalizeEmail(email))
                .filter(email => this.isValidEmail(email))
        ];

        const phones = [
            ...regexPhones,
            ...telLinks.map(phone => this.normalizePhone(phone))
        ];

        return {

            emails: [...new Set(emails)],

            phones: [...new Set(phones)],

            contactForms: [
                ...new Set(contactForms.filter(Boolean))
            ]

        };

    }

}