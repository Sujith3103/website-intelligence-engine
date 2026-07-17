# Website Intelligence Engine

A modular website intelligence engine built with **TypeScript**, **Express**, and **Playwright** for concurrent website crawling, metadata extraction, contact discovery, technology detection, screenshot capture, and structured report generation.

---

## Overview

Website Intelligence Engine is a backend application that automates website analysis by crawling one or more websites and extracting valuable information from each page.

The engine supports configurable concurrency, allowing multiple websites and multiple pages within each website to be processed efficiently. It generates structured JSON reports containing metadata, detected technologies, contact information, social media links, screenshots, and crawl performance metrics.

The project is designed with a modular architecture where each responsibility—browser management, crawling, extraction, reporting, and screenshot capture—is implemented as an independent service, making it easy to extend and maintain.

---

## Features

### Website Crawling

- Crawl a single website
- Batch crawl multiple websites
- Internal link discovery
- Link prioritization
- Configurable page limits

### Data Extraction

- Website metadata
- Contact information
- Social media profiles
- Technology detection
- Screenshots

### Reporting

- Raw crawl report
- Formatted report
- Performance report
- Timestamped output folders
- Automatic report formatting

### Performance

- Configurable website concurrency
- Configurable page concurrency
- Retry mechanism
- Structured logging
- Parallel page processing

### Reliability

- Fault-tolerant batch crawling
- Retry on navigation failures
- Graceful handling of screenshot failures
- Duplicate removal
- Report formatting and cleanup

## Architecture

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│                         Website Intelligence Engine                          │
│                                                                              │
│  TypeScript • Express • Playwright • Pino • p-limit • Modular Services       │
└──────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│                              Express Backend                                 │
│                                                                              │
│  REST API • Controllers • Services • Configurable Concurrency                │
└──────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│                             Crawl Controller                                 │
└──────────────────────────────────────────────────────────────────────────────┘
                                      │
                  ┌───────────────────┴───────────────────┐
                  │                                       │
                  ▼                                       ▼
        Single Website Crawl                  Batch Crawl Service
                                               (Concurrent Websites)
                  │                                       │
                  └───────────────────┬───────────────────┘
                                      ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│                              Crawl Service                                   │
│                                                                              │
│  Homepage Crawl • Link Discovery • Page Processing • Report Generation       │
└──────────────────────────────────────────────────────────────────────────────┘
                                      │
         ┌──────────────┬─────────────┼─────────────┬──────────────┐
         ▼              ▼             ▼             ▼              ▼
 ┌────────────┐  ┌────────────┐ ┌────────────┐ ┌────────────┐ ┌────────────┐
 │ Browser    │  │ Crawler    │ │ Extractors │ │ Screenshot │ │ Reporting  │
 │ Service    │  │ Service    │ │            │ │ Service    │ │            │
 └────────────┘  └────────────┘ └────────────┘ └────────────┘ └────────────┘
       │               │               │               │               │
       ▼               ▼               ▼               ▼               ▼
 Chromium      Internal Links    Metadata        PNG Capture     JSON Reports
 Playwright    Prioritization    Contacts                         Raw Report
 Browser        Filtering        Social Links                     Formatted
                                Technologies                     Performance
```

| Service | Responsibility |
|----------|----------------|
| **Browser Service** | Launches the browser and creates new pages. |
| **Batch Crawl Service** | Coordinates crawling of multiple websites with configurable concurrency. |
| **Crawl Service** | Crawls a single website and orchestrates page processing. |
| **Crawler Service** | Discovers, filters, and prioritizes internal links. |
| **Metadata Extractor** | Extracts page metadata such as title, description, language, favicon, canonical URL, and viewport. |
| **Contact Extractor** | Extracts emails, phone numbers, and contact forms. |
| **Social Extractor** | Detects social media profiles such as LinkedIn, GitHub, Twitter, Facebook, Instagram, and YouTube. |
| **Technology Extractor** | Detects technologies used by the website. |
| **Screenshot Service** | Captures screenshots for crawled pages. |
| **Report Formatter** | Cleans and formats raw crawl data into a readable report. |
| **Report Service** | Saves raw, formatted, and performance reports. |

## Tech Stack

### Backend

- Node.js
- TypeScript
- Express

### Browser Automation

- Playwright

### Logging

- Pino

### Concurrency

- p-limit

### Environment Management

- dotenv

### Development

- ts-node-dev

## Project Structure

```text

website-intelligence-engine/
│
├──output/
│   ├── website/
│           └── run-id/
│               ├── screenshots/
│               ├── raw-report.json
│               ├── formatted-report.json
│               └── performance-report.json
│
├── src/
│   ├── config/
│   │   └── env.ts
│   │
│   ├── controllers/
│   │   └── crawl.controller.ts
│   │
│   ├── routes/
│   │   └── crawl.route.ts
│   │
│   ├── services/
│   │   ├── browser/
│   │   │   └── browser.service.ts
│   │   │
│   │   ├── crawl/
│   │   │   ├── batch-crawl.service.ts
│   │   │   └── crawl.service.ts
│   │   │
│   │   ├── crawler/
│   │   │   └── crawler.service.ts
│   │   │
│   │   ├── extractors/
│   │   │   ├── metadata.extractor.ts
│   │   │   ├── contact.extractor.ts
│   │   │   ├── social.extractor.ts
│   │   │   └── technology.extractor.ts
│   │   │
│   │   ├── report/
│   │   │   ├── report.service.ts
│   │   │   └── report-formatter.service.ts
│   │   │
│   │   └── screenshot/
│   │       └── screenshot.service.ts
│   │
│   ├── types/
│   │   ├── crawledpage.ts
│   │   └── metadata.ts
│   │
│   ├── utils/
│   │   ├── logger.ts
│   │   └── retry.ts
│   │
│   └── server.ts
│
│
├── .env
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## Installation

Clone the repository

```bash
git clone https://github.com/Sujith3103/website-intelligence-engine.git
```

Install dependencies

```bash
npm install
```

Configure environment variables

Start the development server

```bash
npm run dev
```

## Configuration

Example `.env`

```env
PORT=8080

MAX_CONCURRENT_WEBSITES=3

MAX_CONCURRENT_PAGES=5

HEADLESS=false
```

## API

### Single Website

```http
POST /api/crawl
```

Request

```json
{
    "url":"https://openai.com"
}
```

---

### Multiple Websites

```http
POST /api/crawl
```

Request

```json
{
    "urls":[
        "https://openai.com",
        "https://github.com",
        "https://microsoft.com"
    ]
}
```

## Output

Each crawl creates a timestamped directory.

```text
output/

└── openai.com/

    └── 2026-07-17T19-42-15/

        ├── screenshots/

        ├── raw-report.json

        ├── formatted-report.json

        └── performance-report.json
```

## Engineering Decisions

- Modular service-based architecture for separation of concerns.
- Configurable concurrency using `p-limit` for both website and page processing.
- Retry mechanism for transient navigation failures.
- Timestamp-based output folders to isolate crawl runs.
- Separate raw, formatted, and performance reports for easier analysis.
- Structured logging using Pino for debugging and monitoring.

## Future Improvements

- BrowserContext isolation
- Distributed crawling using RabbitMQ
- AI-generated website summaries
- Export reports to HTML/PDF
- Dashboard for crawl history