import { logger } from "./logger";

export async function retry<T>(
    operation: () => Promise<T>,
    retries = 3,
    task = "Operation"
): Promise<T> {

    let lastError: unknown;

    for (let attempt = 1; attempt <= retries; attempt++) {

        try {

            logger.info(`${task} (Attempt ${attempt})`);

            return await operation();

        } catch (error) {

            lastError = error;

            logger.warn(`${task} failed (Attempt ${attempt})`);

        }

    }

    logger.error(`${task} failed after ${retries} attempts`);

    throw lastError;
}