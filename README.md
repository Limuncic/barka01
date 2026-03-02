# Private Boat Day Tours Website (Vite + React + Tailwind)

Modern, minimal, mobile-first marketing site for private boat day tours from **Marina Vrsar, Croatia** with a strong inquiry-first conversion flow.

## Quick start commands
- install:
  ```bash
  npm install
  ```
- run dev:
  ```bash
  npm run dev
  ```
- build:
  ```bash
  npm run build
  ```
- preview:
  ```bash
  npm run preview
  ```

## Run locally
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start dev server:
   ```bash
   npm run dev
   ```
3. Build production:
   ```bash
   npm run build
   ```

## Where to edit content
- **Business config (single source of truth):** `src/data/businessConfig.ts`
  - Business name, contacts, season, meeting point, max guests, tours/prices, timeline, inclusions, policy text, urgency note, theme toggle.
- **Translations (EN/HR/IT/DE):** `src/data/translations.ts`
  - All UI copy and section text comes from translation keys.

## WhatsApp and inquiry configuration
- Set your WhatsApp number in `businessConfig.whatsappNumber` (international format).
- Inquiry form behavior:
  - Primary: opens WhatsApp with prefilled inquiry message.
  - Secondary (optional): integrate Formspree/Netlify by replacing form `submit` handler in `InquiryPanel` (`src/App.tsx`).
  - Fallback: generated `mailto:` link is included.

### Optional Formspree
- Create a Formspree endpoint.
- In `InquiryPanel`, post form values to your endpoint and keep WhatsApp CTA available as primary.

### Optional Netlify Forms
- Add `data-netlify="true"` + hidden `form-name` input, then deploy to Netlify.

## Replacing photos and reviews
- Placeholder images are in `public/images/`.
- Replace with optimized real photos while keeping filenames or update paths in:
  - `src/pages/HomePage.tsx`
  - `src/pages/GalleryPage.tsx`
- Placeholder review quotes are in `src/pages/HomePage.tsx` (`reviews` array).

## Notes
- No online payment.
- No booking calendar complexity.
- Focus is on fast request flow and repeated WhatsApp CTA.

## Codex preview environment note
When npm registry access is restricted, Codex preview may not be able to install dependencies.
This repository includes a static `index.html` fallback that renders correctly via a basic static server (`python -m http.server`) so preview is not blank.

