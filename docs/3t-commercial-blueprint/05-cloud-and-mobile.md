# Cloud portal and mobile application
## Boundaries
Local gateway remains authoritative for local ownership, device commands and policy. Cloud is optional for local operation. Proposed Laravel API, MySQL, Redis, React/TypeScript portal and React Native/Expo mobile app; audit existing infrastructure and approve ADRs before implementation. Public website and commerce must not destabilise edge runtime.

## Cloud surfaces
Customer portal: organisations, sites, gateways, device health, orders, warranty, subscriptions and support. Internal operations portal: catalogue/qualification, inventory, fulfilment, fleet health, release channels and audited support. Separate permissions and tenant scopes; no implicit support access. Remote commands and OTA remain gated by existing gateway architecture and explicit approval.

## Mobile
One app with permission/capability-driven modules. Home: local status, devices, cameras, alarms, events. Business: sites, devices, relevant sector modules. Onboarding: gateway discovery/QR, trust verification, scoped sign-in, device onboarding. Offline UI must distinguish cached, stale and unavailable data. Never bypass TLS or local policy. Secure OS credential storage, no secrets in logs. Remote video, push, physical control and production pairing remain gated.

## API contracts
Versioned OpenAPI and generated clients; pagination, bounded payloads, structured errors, correlation IDs, idempotency and tenant-aware authorization. Outbound authenticated gateway channel only; no public inbound gateway ports. Minimal approved telemetry; local video and sensitive school/care data remain local by default. Use fixtures for UI development and explicitly label them. No fabricated live data.

## Initial acceptance
Build responsive portal shell and mobile navigation using typed fixture providers; test tenant isolation, permissions, offline/stale states and accessibility. No production gateway integration until approved contracts and hardware/security gates.
