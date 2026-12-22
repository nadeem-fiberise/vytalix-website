# Vytalix Medical

Marketing site for Vytalix Medical (D&D Healthcare / AgVa Healthcare), built with Next.js.

## Pages

- `/` Home
- `/products` and `/products/[slug]`
- `/about`
- `/careers`
- `/news` and `/news/[slug]`
- `/contact`

## Fonts

Avenir is the font for all text, including anything new. It is set once in `app/globals.css`, so components should not set their own font. Devices without Avenir get Nunito Sans. The only exception is the large "Vytalix" word on the first homepage slide, which uses Public Sans through the `font-hero-word` class.

## Text colour

Text is never black. Use `text-ink` (main) or `text-muted` (secondary), both grey, or `text-burgundy` for titles. White is for text on dark backgrounds.

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The contact form opens a draft in the visitor’s email app. Demo requests are saved in the MongoDB collection `demo_requests`. Career applications upload a PDF resume to the Vytalix folder in S3 and save the application in the MongoDB collection `careers_employee_data`.
