# EXAM PRO — Cloudflare Backend Starter

This is the next backend foundation for the EXAM PRO frontend prototype. It provides a Cloudflare Worker API and a multi-school D1 database schema.

## Included
- `src/index.js` — Worker API routes: health check, create/list schools, create/list question bank entries.
- `db/schema.sql` — D1 schema for schools, users, classes, subjects, questions, exams, paper sets, paper-question mapping, and audit logs.
- `wrangler.toml` — Worker and D1 binding configuration.

## 1. Create the D1 database
In Cloudflare dashboard, open Workers & Pages → D1 SQL Database → Create database. Name it `exam-pro-db`.

Copy the database ID into `wrangler.toml`, replacing `REPLACE_WITH_YOUR_D1_DATABASE_ID`.

## 2. Create the tables
Open the new D1 database → Console → paste and execute the full contents of `db/schema.sql`.

## 3. Deploy the Worker
From this folder using Wrangler:

```bash
npm install -g wrangler
wrangler login
wrangler deploy
```

## API routes
- `GET /api/health`
- `GET /api/schools`
- `POST /api/schools` with JSON `{ "name": "Example School", "board": "Maharashtra State Board" }`
- `GET /api/questions?school_id=SCHOOL_ID`
- `POST /api/questions` with JSON containing `school_id` and `question_text`.

## Important security note
This is a development starter, not a production-ready SaaS backend. Authentication, tenant authorization, rate limiting, strict CORS, approval workflows, file upload security, and audit enforcement must be implemented before real schools or student data are onboarded. Do not expose this API publicly with real data until those controls are added. AI generation and textbook PDF extraction are not included yet.
