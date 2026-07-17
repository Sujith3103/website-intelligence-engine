export const config = {
    maxConcurrentWebsites: Number(process.env.MAX_CONCURRENT_WEBSITES) || 3,
    maxConcurrentPages: Number(process.env.MAX_CONCURRENT_PAGES) || 5,
};