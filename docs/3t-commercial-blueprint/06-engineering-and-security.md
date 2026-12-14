# Engineering standards and delivery controls
Audit repositories, AGENTS.md, dependencies, deployment, DNS, existing gateway contracts and open PRs. Do not assume repo names or create new repos without owner approval. Proposed separate deployable website, API, portal and mobile boundaries; document tradeoffs in ADRs. Reuse accepted infrastructure boilerplate only after its own gates.

## Standards
SOLID, typed boundaries, dependency inversion where useful, modular components, no duplicated business logic. Lock dependencies, format/lint/typecheck, unit/integration/contract/browser tests, dependency and secret scanning, migration and rollback tests. CI must report exact commit SHA. Use isolated staging, least privilege, secret manager, no secrets in source or browser. Backups and restore verification; monitoring with redacted logs. Threat model commerce, authentication, tenant boundaries, device identity, supply chain and OTA.

## Gateway constraints
Preserve canonical registry, local-first operation, scoped policy, verified identities and fail-closed production routes. Network medium, power, IP addressing and application protocol are independent. PoE and Wi-Fi support are model-qualified; sleeping battery devices need evidence-aware status. Do not alter Pi networking or SSH. Do not merge existing gateway PRs or resolve hardware gates by assertion. Track intermittent SQLite Storage(Insecure) separately.

## Review
Draft PRs only; exact-head independent review and explicit owner approval. No unrelated refactors. Document decisions, risks, tests, screenshots, known limitations and deferred gates. Never claim fixture acceptance equals production readiness.
