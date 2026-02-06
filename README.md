# Cody's Solar — Lead Generation Website

A production-ready, mobile-first marketing website for **Cody's Solar**, built to generate residential solar leads through a multi-step quote wizard.

## Tech Stack

- **Next.js 16** (App Router, TypeScript)
- **Tailwind CSS v4** with custom design tokens
- **shadcn/ui** (Button, Card, Accordion, Dialog, Tabs, Input, Checkbox, etc.)
- **React Hook Form** + **Zod** for multi-step form validation
- **Resend** for transactional email
- **Google Apps Script** webhook for Google Sheets integration
- **Lucide React** for icons

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
npm install
```

### Environment Variables

Copy the example env file and configure:

```bash
cp .env.example .env.local
```

Required variables:

| Variable | Description |
|---|---|
| `LEAD_SINK` | Where to send leads: `email`, `webhook`, or `both` |
| `RESEND_API_KEY` | Your [Resend](https://resend.com) API key |
| `RESEND_FROM` | Verified sender address (e.g. `Cody's Solar <leads@yourdomain.com>`) |
| `LEAD_EMAIL_TO` | Email address to receive lead notifications |
| `GOOGLE_SHEETS_WEBHOOK_URL` | Google Apps Script web app URL |
| `NEXT_PUBLIC_SITE_URL` | Your site's public URL |
| `NEXT_PUBLIC_PHONE` | Phone number displayed site-wide |

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
npm run build
npm start
```

## Lead Capture Architecture

### Multi-Step Quote Form

The quote wizard collects data in four steps:

1. **Contact** — First name, last name, email, phone (US format validated)
2. **Home** — Street, city, state (dropdown), ZIP, homeowner status, roof type (optional)
3. **Energy** — Utility provider, average monthly bill, shading, timeframe
4. **Confirm** — Summary review, consent checkbox, submit

The form is available in three places:
- Modal (triggered from navbar CTA, hero CTA, sticky mobile bar, floating pill)
- Dedicated `/get-quote` page
- The same `QuoteFormWizard` component powers both

### Lead Sinks

Controlled by the `LEAD_SINK` environment variable:

| Value | Behavior |
|---|---|
| `email` | Send lead via Resend email only |
| `webhook` | POST to Google Sheets webhook only |
| `both` | Send to both (default) |

If a sink's credentials aren't configured, it logs a warning and skips gracefully.

## Configuring Resend (Email Sink)

1. Create an account at [resend.com](https://resend.com)
2. Verify your sending domain
3. Create an API key
4. Set `RESEND_API_KEY`, `RESEND_FROM`, and `LEAD_EMAIL_TO` in `.env.local`

## Configuring Google Sheets Webhook

1. Create a Google Sheet with columns matching the lead fields:
   `firstName | lastName | email | phone | street | city | state | zip | homeowner | roofType | utilityProvider | avgMonthlyBill | shading | timeframe | submittedAt`

2. Open **Extensions → Apps Script** and paste:

```javascript
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const data = JSON.parse(e.postData.contents);

  sheet.appendRow([
    data.firstName,
    data.lastName,
    data.email,
    data.phone,
    data.street,
    data.city,
    data.state,
    data.zip,
    data.homeowner,
    data.roofType,
    data.utilityProvider,
    data.avgMonthlyBill,
    data.shading,
    data.timeframe,
    data.submittedAt,
  ]);

  return ContentService.createTextOutput(
    JSON.stringify({ status: "ok" })
  ).setMimeType(ContentService.MimeType.JSON);
}
```

3. Deploy: **Deploy → New Deployment → Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Copy the web app URL and set it as `GOOGLE_SHEETS_WEBHOOK_URL`

## Analytics

Lightweight event tracking is built in:

- Events push to `window.dataLayer` (GTM-compatible)
- Events POST to `/api/event` (logged to stdout)
- No external analytics SaaS required

**Tracked events:**

| Event | Trigger |
|---|---|
| `view_homepage` | Homepage loads |
| `click_nav_quote` | Any "Get a Quote" CTA clicked |
| `open_quote_modal` | Quote modal opens |
| `start_quote` | /get-quote page loads |
| `step_complete_1` through `step_complete_3` | Form step completed |
| `submit_quote_success` | Lead submitted successfully |
| `submit_quote_error` | Lead submission failed |

## SEO

- Full `<meta>` tags, OpenGraph, and Twitter Card support
- JSON-LD `LocalBusiness` schema in root layout
- Semantic HTML throughout
- `next/image`-ready (swap gradient placeholders for real photos)

## Deployment (Vercel)

1. Push to a Git repository
2. Import in [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy — Vercel auto-detects Next.js

## Project Structure

```
├── app/
│   ├── layout.tsx              # Root layout (metadata, JSON-LD, providers)
│   ├── page.tsx                # Homepage (all sections)
│   ├── globals.css             # Tailwind + brand design tokens
│   ├── get-quote/page.tsx      # Dedicated quote form page
│   ├── privacy/page.tsx        # Privacy policy
│   ├── thank-you/page.tsx      # Post-submission page
│   └── api/
│       ├── lead/route.ts       # POST /api/lead — validates + sinks
│       └── event/route.ts      # POST /api/event — analytics logging
├── components/
│   ├── ui/                     # shadcn/ui primitives
│   ├── TopBar.tsx              # Utility bar (phone, links)
│   ├── Navbar.tsx              # Main navigation + dropdown
│   ├── Hero.tsx                # Hero with lead capture entry
│   ├── ValueProps.tsx          # 3 value proposition cards
│   ├── RiskSplit.tsx           # Split: bullets left, image right
│   ├── TrustSplitVideo.tsx     # Split: video left, trust right
│   ├── Testimonials.tsx        # Carousel with category tabs
│   ├── ProcessSteps.tsx        # 3-step process tiles
│   ├── FAQ.tsx                 # Accordion inside rounded card
│   ├── ResourcesCarousel.tsx   # Horizontal scroll cards
│   ├── FinalCTA.tsx            # Blue gradient CTA banner
│   ├── Footer.tsx              # Full footer with columns
│   ├── QuoteFormWizard.tsx     # Multi-step form wizard
│   ├── QuoteModal.tsx          # Dialog wrapper + context provider
│   ├── StickyMobileBar.tsx     # Mobile bottom bar
│   └── FloatingQuotePill.tsx   # Desktop floating pill
├── lib/
│   ├── utils.ts                # cn() utility (shadcn)
│   ├── schema.ts               # Zod schemas + types
│   ├── analytics.ts            # Event tracking
│   └── leadSinks.ts            # Email + webhook adapters
├── .env.example
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

## License

Private — all rights reserved.
