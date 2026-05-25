# BridgeForm

Administrative assistance for **government forms** — immigration, passport, tax, business, benefits, and more. Not legal or tax advice.

BridgeForm guides users through structured questionnaires, maps answers to official PDF fields, generates completed forms, and assembles document checklists. **$5 per form download.** Answers stay on your device — we keep none of your records.

## Available Forms

| Form | Agency | Description |
|------|--------|-------------|
| **N-400** | USCIS | Application for Naturalization (149 guided steps, Part 12 moral character) |
| **DS-82** | State Dept | Passport renewal by mail |
| **DS-11** | State Dept | New passport / minors (apply in person) |

Browse more categories (tax, business, benefits) in the catalog — many marked coming soon.

## Features

- Guided step-by-step questionnaires with conditional logic
- Official PDF autofill (pdf-lib + AcroForm field mapping)
- Document checklist generation per form
- Client-side progress (localStorage only — no server-side record storage)
- Demo checkout gate ($5/form; Stripe integration planned)

## Stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 16, React 19, Tailwind CSS 4 |
| Forms | React Hook Form + Zod |
| PDF | pdf-lib |
| Hosting | Vercel (planned) |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### PDF Templates

Prepared official PDFs are included in `public/forms/`. To re-download from government sources:

```bash
npm run prepare:forms    # N-400 + DS-82 + DS-11
npm run prepare:n400     # N-400 only (requires qpdf for USCIS decrypt)
```

N-400 requires [qpdf](https://github.com/qpdf/qpdf) to decrypt the USCIS PDF before filling.

List AcroForm fields for mapping work:

```bash
npx tsx scripts/extract-pdf-fields.ts public/forms/n400.pdf
```

## Project Structure

```
src/
├── app/
│   ├── forms/                     # Browse + dynamic form flows
│   ├── checkout/                  # Payment gate (demo mode)
│   └── api/forms/[formId]/generate/
├── components/
│   ├── forms/                     # Questionnaire, review, download gate
│   ├── layout/                    # Header, footer, privacy notice
│   └── ui/                        # Design system primitives
└── lib/
    ├── forms/
    │   ├── catalog.ts             # Form registry + categories
    │   ├── registry.ts            # Generic form engine
    │   └── n400/                  # N-400 questions + Part 12
    ├── checklist/                 # Document checklist logic
    ├── pdf/                       # PDF fill + field mappings
    ├── schemas/                   # Zod validation
    └── storage/                   # Client-side answer persistence

scripts/
├── prepare-forms.sh               # Download + prepare all PDFs
├── prepare-n400-pdf.sh            # N-400 only
└── extract-pdf-fields.ts          # Inspect PDF AcroForm fields

public/forms/                      # Official PDF templates (prepared)
```

### Adding a New Form

1. Add entry to `src/lib/forms/catalog.ts`
2. Create schema in `src/lib/schemas/`
3. Define questions in `src/lib/forms/[formId]/`
4. Add PDF mapping in `src/lib/pdf/`
5. Register in `src/lib/forms/init-registry.ts`
6. Add PDF to `public/forms/` and update `scripts/prepare-forms.sh`

## Legal Notice

BridgeForm provides **document preparation and workflow assistance only**. It does not provide legal, tax, or financial advice, and does not guarantee any outcome with any government agency.

## Roadmap

| Phase | Scope |
|-------|-------|
| 1 | Form catalog, N-400, DS-82, DS-11, PDF autofill, $5 download |
| 2 | Stripe checkout, W-4, SS-4, Supabase auth |
| 3 | Multilingual support, AI assistant, deadline reminders |
