import  express from "express";
import crawlRoute from "./routes/crawl.route"

const app = express()

app.use(express.json())

app.use('/api/crawl', crawlRoute)

app.listen(8080, () => {
    console.log("server running on port 8080")
})