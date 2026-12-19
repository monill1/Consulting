# Tandem Process AI website and launch settings

The homepage is for finance and operations teams with document-heavy work. It has seven sections and points visitors to a 30-minute discovery call. Service details, the DocuFig case study, the AI readiness checklist, and insights have their own pages.

Monil Panchal’s founder bio links to the public LinkedIn profile that identifies the GitHub account used for this project. The portrait is the public profile photo from that account. The DocuFig page uses one existing product screenshot that shows the document upload workspace.

## Launch settings

Configure these environment variables on the consulting project and rebuild. The current inbox is `panchalmonil22@gmail.com`. The site can use it to open a prefilled draft until online submission is configured.

| Variable | Purpose |
| --- | --- |
| `CONSULTING_BUSINESS_NAME` | Override the brand name across the website and metadata. |
| `CONSULTING_SITE_URL` | Canonical HTTPS origin. Use the custom domain once it is verified. The project’s production URL serves as the fallback when Vercel supplies it. |
| `CONSULTING_CONTACT_EMAIL` | Public contact inbox, notification recipient, and reply address. Set this to the new `hello@` inbox once it is ready. |
| `CONSULTING_BOOKING_URL` | Public scheduler URL for the 30-minute discovery call. Once set, the booking links open the scheduler and the form remains available as a fallback. |
| `CONSULTING_DISCOVERY_FROM` | Optional approved starting price for a paid discovery engagement, including currency. The price appears only after this is set. |
| `CONSULTING_FOUNDER_LINKEDIN_URL` | Optional replacement for Monil’s public LinkedIn link. |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Server-only storage connection. Use a separate database for previews. |
| `CONSULTING_RATE_SECRET` | Server-only random secret for rate limits and idempotency checks. Use at least 32 bytes of entropy. |
| `RESEND_API_KEY`, `CONSULTING_EMAIL_FROM` | Server-only email API key and a sender on a verified sending domain. Configure both to enable automated receipts and owner notifications. |

The three-field form uses the visitor’s company email for replies and derives the company identifier from its domain. It returns an on-site receipt only after durable storage succeeds. When storage is unset, the visitor opens and sends a draft in their email app.

Link the custom domain in the Vercel project and follow the DNS values it supplies. Set the new address only after the mailbox can send and receive. Before publishing a numerical case study, use results you can verify and have permission to share.

## Where to edit

- Brand and launch settings are in `src/data/site.ts`.
- Service content, FAQ, DocuFig details, and the checklist are in `src/data/minimal-site.ts`.
- The homepage is in `src/app/page.tsx`. The shared header, footer, and booking controls are in `src/components/consulting/`.
- The form posts to `src/app/api/enquiries/route.ts` when online submission is configured.
