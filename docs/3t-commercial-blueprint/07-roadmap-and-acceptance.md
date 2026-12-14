# Incremental delivery roadmap

## Owner-approved design-first override
Public website and marketplace frontend work proceeds in meaningful batches
without intermediate owner approval for minor visual changes. The current
priority is a complete, navigable and professionally designed frontend.

During this phase:
- retain basic build, TypeScript, lint and essential accessibility practices;
- perform basic desktop/mobile smoke checks and critical interaction checks;
- preserve existing working tests;
- defer exhaustive screenshot matrices, repeated Lighthouse reports and
  comprehensive acceptance documentation until the design is substantially
  complete.

Fixture-only marketplace pages may be developed alongside the public website.
Live purchases, real stock reservations, payment processing and sales of
unqualified hardware remain disabled. Backend commerce, payment security,
transactional inventory and regulatory acceptance retain their original gates.

The complete frontend is reviewed as one design phase. Final responsive,
accessibility, browser-regression, performance, SEO, security, content and
production-build verification follows.

| Increment | Deliverable | Gate |
|---|---|---|
| 0 | Repository and reference audit, sitemap, ADR proposals | Owner approves scope and stack |
| 1 | Design tokens, navigation, homepage and representative solution/product pages | Screenshot and accessibility review |
| 2 | Remaining sector pages, company/services, support, SEO | Content and availability review |
| 3 | Catalogue, qualification model, compatibility checker and system builder | Contract and negative tests |
| 4 | Inventory, basket, sandbox checkout, orders and returns | Security and commerce review |
| 5 | Cloud API and portal fixture foundation | Tenant isolation and API review |
| 6 | Mobile fixture foundation | Offline and permission tests |
| 7 | Qualified hardware and approved integration | Physical, security and commercial gates |

Hardware qualification can run independently throughout. Do not estimate dates without repository audit and resource plan.

## Acceptance register
W01 existing site preserved until approved cutover; W02 original design and reusable components; W03 all sector routes and honest status; W04 responsive/accessibility checks; W05 SEO metadata, sitemap, canonical URLs and redirects; M01 qualification gating; M02 server pricing and inventory; M03 idempotent payment sandbox; C01 tenant isolation; C02 local authority preserved; A01 mobile offline states; S01 scans and tests; R01 exact-head independent review. Each criterion needs evidence link, status, owner and unresolved dependency. Initial status: proposed/not tested for all.
