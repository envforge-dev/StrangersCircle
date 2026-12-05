# API handoff — draft, not an agreed backend specification

Frontend catalog interface: EventSummary { id, category, title, area, date, time, price, seats, art }. This is a view model, not a wire format. Final mapping will be agreed with backend team (IDs, time zones, amounts in minor units, currency, image/illustration key, status, public area vs restricted location).

Backend owns authoritative authentication, host KYC, payout verification, user permissions, one active seat per user/event, atomic 10-minute seat holds, policy eligibility, payment verification, signed QR codes, attendance, refund and payout processing, privacy permissions, chat timing and safety/audit state. Frontend displays responses and handles errors; no local success substitutes.

Before integration confirm base URL, CORS, session/cookie or token contract, CSRF if applicable, response schemas, pagination, validation field errors, access-denied responses, idempotency and hold expiration semantics, status enums, privacy redaction, upload limits and test credentials. No secret is stored in browser code. No endpoints assumed or implemented yet.


## Owner update: payment model deferred
Financial interfaces, amounts, settlement and payout gating remain undecided; prior PRD financial examples are not implementation approval. Host identity provider direction is Cashfree Secure ID with DigiLocker or alternative eligible document, liveness and Trust review. See src/api/hostVerification.ts for the proposed frontend port. Production still requires backend authorization and payment-policy approval before live publishing.
