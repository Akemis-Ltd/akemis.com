# Akemis — first two-offer design preview

Review draft, 8 September 2026. Branch: codex/two-offers-preview.

## Direction

Two commercial paths: custom business applications assisted by AI for SMEs,
and administrative support for independent consultants. ERP experience supports
the business application offer. The former standalone freelancer SaaS and generic
BPO propositions are not lead offers in this draft.

Visual system: ink #182846, blue #335bea, apricot #ffc7a4, paper #f6f8fc,
mint #d8eee4. Manrope display type and DM Sans body type, locally served by
Next.js. Preserve the supplied Akemis logo. The hero assembly echoes its puzzle
symbol; a large asymmetric composition carries the visual identity. Service
pages use a restrained layout around illustrative workflows.

Home layout: logo/navigation → headline + assembly illustration → two offers →
interactive quote illustration → Ledger experience → contact.

## Content boundaries

Quote figures are fictional and explicitly labelled. The consultant portal is a
concept preview in development. No client names, confidential data, invented
results, pricing promises, grant eligibility or automatic deployment claims.
Copy is a working proposal, not a validated service catalogue or legal model.
Contact emails still require configured delivery credentials and a real inbox
check before commercial launch. The form now preselects AI for AI service leads.
No qualification bot added in this first visual iteration.

## Validation

ES/FR/EN pages; lint; production build and TypeScript; existing contact tests;
HTTP, H1 and HTML language checks across 15 primary pages; browser inspection of
French desktop home and Spanish mobile service; interactive demo toggle;
mobile navigation and AI contact selection. Preview deployments are noindex.

## Deployment

Vercel preview: https://akemis-5q4fvgdnb-akemis-dev-projects.vercel.app/fr
Deployment dpl_GGAHYhkxK3MPvwMcE8n5ZYM7nJyk independently inspected: Ready,
target preview. Existing Vercel authentication protects browser access. Production
and domain configuration unchanged. Log in to Vercel to review the hosted preview.

## Second iteration — fuller service content

Feedback: keep white backgrounds and typography, enlarge offer/navigation labels,
remove arrows from contact buttons, develop content using the earlier dnv/etha
versions as inspiration while retaining the current service boundaries.

Added ES/FR/EN service catalogues (need, intervention, deliverable), industrial
quoting discovery and validation workflow, independent engagement setup workflow,
project terms and delivery sections, contextual enquiries, and fuller home copy.
No fixed delivery guarantees or availability claims copied from old previews.

Validation: lint and production build/TypeScript pass; 15 primary locale pages
return 200 with one H1 and matching HTML language. Browser review of English
navigation and desktop catalogue; Spanish catalogue at 390px.

Second preview URL: https://akemis-lbr2rd21r-akemis-dev-projects.vercel.app/en

## Third iteration — section contrast and team story

- Added pale-blue service benefits, a white expandable service catalogue, and a dark industrial process section to distinguish adjacent sections.
- Preserved substantive service content while reducing its initial visual density with native accessible disclosures.
- Rewrote Our story in English, French and Spanish around engineering, senior development and industry expertise, without individual names. Added consulting origins, Ledger experience, international context and a second illustrative photograph.
- Chinese remains a proposed future locale, conditional on an active Hong Kong audience and the ability to handle enquiries.
- Validation: lint and production build passed; all 15 primary locale routes returned 200 with one H1 and the correct language. Desktop and 390px mobile layouts visually checked; service disclosure expands correctly.
- Preview: https://akemis-m8raca893-akemis-dev-projects.vercel.app

## Fourth iteration — readable text and Traditional Chinese

- Increased standard body copy to 19px desktop / 18px mobile and desktop navigation to 18–19px. Enlarged forms, service outcomes and supporting labels.
- Added Traditional Chinese at /zh-Hant across all marketing pages, both service catalogues, FAQs, story and contact interface. Added language switching, metadata, hreflang, sitemap and backend locale acceptance.
- Added Chinese font fallbacks and comfortable CJK heading spacing. Existing Creator legal documents remain clearly labelled English.
- Validation: lint and production build passed; all 20 primary pages returned 200 with correct language, one H1 and Chinese alternate links. Five contact tests pass, including a Traditional Chinese enquiry using a mocked provider; no real messages sent.
- Preview: https://akemis-oczi8j6cn-akemis-dev-projects.vercel.app

## Production navigation fix

Reproduced header navigation retaining scroll position: AI to About landed at
scrollY 3201, with the H1 above the viewport. Header links now use native document
navigation, including logo, language links and mobile menu. Browser checks from
deep scroll to About and Freelancers both returned scrollY 0. Lint/build passed.
