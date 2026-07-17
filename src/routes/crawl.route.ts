import { Router, RequestHandler } from "express";
import { crawlController } from "../controllers/crawl.controller";

const router = Router()

router.post("/", crawlController as unknown as RequestHandler)

export default router