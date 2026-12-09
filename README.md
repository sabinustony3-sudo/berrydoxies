# Berry's Doxies

A Dachshund puppy discovery and inquiry website.

## Development

You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS

## Content

There is no database, login, checkout or payment processing.

- Edit verified puppy listings and featured IDs in `src/lib/pups.ts`; the current records are clearly labeled development samples, not real availability.
- Owner-supplied photographs are stored locally under `src/assets/images` and mapped through `src/lib/images.ts`. Supply a logo and any remaining portraits when available.
- Puppy inquiries are sent by the server to the email configured in `src/config/site.ts` using Resend. To enable delivery:
  1. Verify a sender domain in Resend and create an API key.
  2. Add `RESEND_API_KEY` as a deployment secret and `INQUIRY_FROM_EMAIL` as a verified sender, for example `Berry's Doxies <inquiries@your-verified-domain.com>`.
  3. For local development, create the ignored `.dev.vars` file in the project root with these values. `npm run dev` loads it for server-side requests; Wrangler is not required:
     ```ini
     RESEND_API_KEY=re_your_api_key
     INQUIRY_FROM_EMAIL="Berry's Doxies <inquiries@your-verified-domain.com>"
     TO_EMAIL=berrydoxies@gmail.com
     ```
     `TO_EMAIL` defaults to the recipient in `src/config/site.ts`. If you use Resend's `onboarding@resend.dev` sender, set it to the verified email address on the Resend account.
     Never commit secret values.
- Update the introduction in `src/config/site.ts`, FAQs in `src/data/faq.ts`, and draft story, care and review text on the corresponding pages before publishing.
- Favorites stay in the visitor's browser; matching, filtering and statistics operate entirely on static data.

Reference inspection notes are in `.project/reference-analysis.md`. No reference branding, photos, customer reviews or business content were copied.
