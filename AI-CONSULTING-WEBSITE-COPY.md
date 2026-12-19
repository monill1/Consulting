# AI consulting website copy and launch settings

## Positioning

**Tandem Process AI** is the working name for a founder-led consultancy in Ahmedabad, India, available for international engagements. The site helps businesses assess AI opportunities, improve workflows, build and integrate tools, and train the people who use them.

**Homepage headline** · Transform how your business works.

**Supporting line** · AI strategy, implementation, and workforce training

**Primary action** · Request a discovery call

**Secondary action** · Explore our solutions

## Services and engagement formats

- **AI Strategy & Transformation** · Assess readiness, prioritize opportunities, and plan adoption.
- **Intelligent Automation** · Reduce rekeying, manual handoffs, and delays in recurring workflows.
- **Generative AI & AI Agents** · Build source-grounded assistants and define where a person must approve or take over.
- **Data Intelligence & Analytics** · Bring disconnected data together for dashboards, forecasting, and recurring reports.
- **Workforce Enablement & AI Adoption** · Use role-specific training, practice scenarios, coaching, and adoption reviews.
- **Custom AI Solutions & Integration** · Build, integrate, and support applications that fit existing systems.

Engagement formats include a scoped discovery assessment, workshops or recurring workforce training, milestone-based implementation, and monthly advisory. The site illustrates starting points in manufacturing, accounting, professional services, logistics, retail, and SaaS.

## Examples and consulting approach

DocuFig is an in-house product showcase for document intelligence and business operations. Its gallery shows selected product screens, and its demo button preselects **DocuFig product demo** in the enquiry form. Screens with unverified company and financial figures are kept outside the public directory. Publish any replacement screenshots from a demonstration workspace with synthetic records.

Onboarding, operations reporting, and lead prioritization are identified as examples. Their detail dialogs explain the challenge, proposed solution, implementation, potential value, and pilot metrics. Add client case studies when approved results and permission to share them are available.

Discovery produces a prioritized roadmap. A pilot produces a working solution, evaluation, and implementation plan. Rollout adds integration, operating documentation, role-based training, and agreed performance reviews. Projects define data access, human review points, and how exceptions are handled.

The website assistant asks about industry, workflow priorities, and existing systems to suggest a pilot and relevant measures. Visitors can open the enquiry form without re-entering the recommended service. The assistant is browser-based and its assessment answers stay in the tab.

## Hosting configuration

Set these variables on the consulting site’s Vercel project and rebuild after changes. The local repository’s linked project may have a different name from the public consulting site, so verify the target project first.

| Variable | Purpose |
| --- | --- |
| `CONSULTING_BUSINESS_NAME` | Override the working name across the site and metadata. |
| `CONSULTING_SITE_URL` | Public HTTPS site origin for the canonical URL and social metadata. |
| `CONSULTING_CONTACT_EMAIL` | Public contact address, enquiry notifications, and email reply address. The previously confirmed inbox is the default. |
| `CONSULTING_LINKEDIN_URL` | Company LinkedIn page. The link appears after configuration. |
| `CONSULTING_BOOKING_URL` | HTTPS booking page. The contact section shows **Book a time** after configuration. |
| `UPSTASH_REDIS_REST_URL` | REST URL for the Upstash database connected to the consulting project. |
| `UPSTASH_REDIS_REST_TOKEN` | Server-only database token with write access. Use a separate database for previews. |
| `CONSULTING_RATE_SECRET` | Server-only random secret with at least 32 bytes of entropy, used for short-lived abuse counters and request verification. |
| `RESEND_API_KEY` | Server-only sending API key for acknowledgement and owner notification emails. |
| `CONSULTING_EMAIL_FROM` | Resend sender address on a verified sending domain, for example `Tandem Process AI <hello@your-domain>`. |

The form appears once the storage settings are present. It accepts an enquiry only after storage confirms the write, and retries of the same request use the same reference. The email link provides a fallback. When Resend is configured, new enquiries trigger a receipt and a notification after storage succeeds.

Use the Upstash console to inspect `consulting:v1:enquiry:*` for enquiries and the date-stamped hash `consulting:v1:counts:YYYY-MM-DD` for visits, accepted enquiries, and booking-link clicks by broad source. Confirm completed bookings in the scheduler. Enquiry records expire after 180 days. Before publishing, confirm the business identity, inbox and scheduler, send a test enquiry through the deployed form, and confirm both emails. Review the privacy policy and website terms against the business’s published practices.

Provider documentation [Vercel storage](https://vercel.com/docs/storage) · [Upstash REST API](https://upstash.com/docs/redis/features/restapi) · [Resend sending](https://resend.com/docs/api-reference/emails/send-email) · [India’s Digital Personal Data Protection Rules](https://www.meity.gov.in/documents/act-and-policies/digital-personal-data-protection-rules-2025-gDOxUjMtQWa?pageTitle=Digital-Personal-Data-Protection-Rules-2025686cadad39.pdf)

## Where to edit

- Brand, public links, and contact settings are in `src/data/site.ts`.
- Services, industries, workforce examples, and pilot measures are in `src/data/consulting.ts`.
- Product and example summaries are in `src/data/portfolio.ts`.
- Homepage sections and the assistant are in `src/components/portfolio/`.
- Metadata, privacy, and website terms are in `src/app/`.
