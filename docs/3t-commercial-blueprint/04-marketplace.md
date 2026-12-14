# Hardware commerce and compatibility
## Scope
Start as first-party retail, not multi-vendor marketplace. Categories: gateways, PoE/Wi-Fi cameras, solar/battery cameras, sensors, switches, RFID, LoRaWAN, vehicle/trailer trackers, storage, UPS, networking and accessories. Supplier marketplace is later ADR.

## Data model
Product, SKU/variant, manufacturer, model, hardware revision, firmware range, protocol, power, network medium, capabilities, qualification record, evidence reference, stock location, inventory movement, price/currency/tax, order, order line, payment reference, shipment, serial number, warranty, return and audit event. Separate product marketing from qualification evidence and sale eligibility. Use integer minor units for money. Immutable order snapshots. Unique serials and transactional stock reservations with expiry.

## Compatibility
Search exact model/revision/firmware; return qualified, conditional, untested or incompatible, with evidence and limitations. No blanket manufacturer compatibility. System builder validates power budget, ports, storage, network coverage assumptions, required accessories and qualified adapters. Unknowns trigger survey/enquiry rather than a false guarantee.

## Checkout
Server-authoritative prices, stock and tax; Stripe hosted checkout proposed, signed webhook verification, idempotent payment processing, reconciliation and refund controls. Never trust browser payment success. Guest checkout and account linking subject to approval. Test mode only until compliance and owner release. No card storage. Handle cancellation, failed payment, duplicate webhook, stock races, partial shipment and returns.

## UK launch gates
Review applicable consumer rights, VAT, delivery and returns, product safety, radio/electrical conformity, PSTI connected-product security, WEEE/battery duties, privacy and supplier documentation with qualified advisers. Maintain recall and security update processes. No live sales of unqualified products. No invented stock or prices.
