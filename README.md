# EXAM PRO by M DOT SOFT — Starter Prototype

## Included
- Responsive dashboard and navigation
- Question paper details form
- Traditional and professional A4 print layouts
- Question editor with marks and question types
- Browser Print / Save as PDF
- Local demo question bank (browser localStorage)
- Syllabus and textbook upload placeholder
- Examination, results and settings screens

## Run locally
Open `index.html` in a modern browser. No build step is required.

## Deploy to Cloudflare Pages
1. Create a GitHub repository, for example `exam-pro`.
2. Upload the contents of this folder to the repository root.
3. In Cloudflare Pages, connect the repository.
4. Framework preset: None.
5. Build command: leave blank.
6. Build output directory: `/` (root).

## Important prototype limitations
This is a front-end starter, not a production multi-school SaaS. Data is stored only in the current browser using localStorage. Authentication, tenant isolation, Cloudflare D1, Workers APIs, AI question generation, PDF textbook extraction/OCR, approval workflow, answer-key generation, student records, marks entry, result calculations and server-side PDF generation still need implementation and testing before real school deployment.

## Product direction
Product name: EXAM PRO
Brand: EXAM PRO by M DOT SOFT
Initial languages planned: English, Hindi, Marathi, Urdu; architecture should allow more.
Boards planned: Maharashtra State Board, CBSE, ICSE/ISC, NIOS, other state and future international boards.
