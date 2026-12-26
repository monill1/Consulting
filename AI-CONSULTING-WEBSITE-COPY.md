# Tandem Process AI website copy

## Homepage

**Audience:** Growing businesses with repetitive document, reporting, or support work.

**Headline:** Less busywork. More time for your business.

**Supporting line:** We automate repetitive tasks, build AI assistants, and train your team. Start with one task. See what improves.

**Primary action:** Request a discovery call

**Secondary action:** See what we do

## What we do

- **Find your starting point:** Choose a useful first project with a clear goal, budget, and plan.
- **Automate repetitive work:** Read invoices, move data between apps, and send items for approval.
- **Build an AI assistant:** Help staff find answers in company documents, with links to the source.
- **Make reporting easier:** Bring scattered data into one dashboard and automate recurring reports.
- **Train your team:** Practice everyday tasks with AI and learn how to check its answers.
- **Connect your tools:** Add AI to the software your team already uses.

## Show how it works

An interactive homepage example lets visitors choose invoices, team questions, or reports. Each has four steps, sample records, and a short explanation. Visitors can play, pause, replay, or select a step. Playback stops when the example leaves the screen. Reduced-motion preferences disable animated transitions and playback; the steps remain available manually.

**Invoices:** Receive a file → Read the details → Flag a mismatch → Review and approve.

**Team questions:** Ask a question → Find a source → Draft an answer → Check and use.

**Reports:** Collect records → Combine data → Check totals → Review the report.

**Caption:** AI prepares. Your team stays in control.

All examples are illustrative. They describe a possible workflow, not measured client results.

## How we work

1. **Choose one task.** Review how you work and agree what success looks like. You get a clear project plan.
2. **Test a small version.** Try real examples. Compare time, accuracy, and cost with today. You get a working pilot and measured results.
3. **Put it to work.** Connect your tools, train your team, and review performance. You get a working solution, training, and handover.

## Proof and introduction

**DocuFig:** Extract invoice data, check answers against source documents, and report on the results from one workspace. Request a product demo.

**Founder-led AI consulting:** Work directly with the person designing and building your solution. Based in Ahmedabad, India, and available for international engagements.

## Before we start

**Where should we start?** Bring one repetitive task, the tools you use, and a few sample inputs. We will discuss whether AI or simpler automation is a good fit.

**How much does it cost?** Pricing depends on the task, data, integrations, and support you need. We agree the scope and fee before work begins, including any ongoing software costs.

**How long does a project take?** We agree a timeline after reviewing your workflow and access to data. Start with a small pilot before committing to a wider rollout.

**What if AI makes a mistake?** We test with representative examples, link answers to sources where possible, and agree which steps need human approval. AI outputs still need appropriate checks.

## Contact

**What would you like to improve?** Tell us what is slowing your team down. We will discuss where AI could help and what to try first.

## Research behind the copy

Business goals, data readiness, testing, integration, and team training inform this offer. Sources: [IBM AI consulting](https://www.ibm.com/consulting/artificial-intelligence) and [Microsoft AI adoption](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai/strategy). See [AI-CONSULTING-LAUNCH-RESEARCH.md](AI-CONSULTING-LAUNCH-RESEARCH.md) for the proposed audience, packages, pilot measures, and launch plan. Research reviewed 24 December 2026.

---

The remaining sections are internal implementation notes.

## Consulting assistant

The assistant answers from a curated knowledge base built around published services, process, engagement formats, project examples, and common commercial questions. It can answer multiple topics at once, suggest follow-ups, and point visitors to relevant sections. Project-specific pricing, timelines, certifications, and commitments go to discovery.

A guided assessment suggests a first pilot and useful measures based on a visitor's industry, workflow, and current systems. The final link preselects the relevant service. The assessment runs in the browser and the conversation can be cleared with the reset button.

When an OpenAI API key and the existing Redis configuration are present, eligible questions can receive a generated reply using retrieved passages from the public knowledge base. The browser has a curated answer ready if generation fails or is unavailable. The API receives the current question and topic ID. Guided assessment replies stay in the browser.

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
| `OPENAI_API_KEY` | Optional server-only key. Enables generated answers when enquiry storage and rate limiting are configured. |
| `CONSULTING_CHAT_MODEL` | Optional Responses API model supporting structured output. Defaults to `gpt-4.1-mini`. |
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

- Chat retrieval and approved answers are in `local-consulting-publish/src/lib/chatbot/`. The generation route is in `local-consulting-publish/src/app/api/chat/route.ts`.
