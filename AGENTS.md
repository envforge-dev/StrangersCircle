# StrangerCircle frontend — agent instructions

## Scope and sources
Frontend only. The separate backend team owns databases, authentication/OTP, identity verification, authorization, booking concurrency, payments, signed tickets, chat transport, refunds, payouts and business rules. Never add a backend, real credentials or a production fallback to simulated success.

Source of truth: StrangerCircle PRD v2.0, Lean MVP, dated 6 November 2026 (draft for agency estimation). Bengaluru is the launch market. Other cities may be displayed as coming soon, not live inventory. P0 before P1; P2 and overnight trips are out of MVP scope. Use the approved illustrated homepage, not the earlier photo-heavy or corporate concepts.

## Engineering rules
Adapted from the MIT-licensed [Karpathy Guidelines](https://github.com/multica-ai/andrej-karpathy-skills/blob/main/skills/karpathy-guidelines/SKILL.md), by the upstream contributors.
1. Think before coding. State assumptions, clarify API uncertainties with the backend team, and choose the simplest approach.
2. Simplicity first. Do not invent features, abstractions or dependencies. Prefer small, readable components.
3. Surgical changes. Change only what the task requires, preserve approved designs and unrelated code, remove only unused code introduced by your change.
4. Goal-driven execution. Define acceptance criteria before writing code; run tests and report actual results, including blockers. Do not claim a build, browser test or integration passed unless it ran.

## UI requirements
- Original StrangerCircle logo in a 180 x 72 CSS-pixel box, preserving its aspect ratio.
- Apple-inspired system font stack; no redistributed Apple font files.
- Clean white, black and acid lime; hand-drawn black line artwork for events and landmark illustrations for cities. No synthetic lifestyle photography.
- Mobile-first scrollable homepage, category-first browsing, purposeful navigation and accessible controls.
- Preserve attendee, host and admin workflows specified in the PRD. Do not treat the previous standalone demo as production business logic.

## API boundary
Use typed request/response models; agree contracts with backend team before integration. Fixtures are development/test-only and must be explicitly labelled. Production must not claim a payment, booking, identity check or permission is successful without a trusted backend response. Authorization is enforced on the server, never solely by the UI.

## Verification
Check type checking, tests, production build, keyboard access and responsive widths. Report missing dependencies, API contracts and unexecuted tests honestly. No Figma changes without an explicit request.

## Owner decision — payment deferred
Continue non-payment frontend only. Do not decide reservation-first vs full payment, commission, advances, refund amounts, payout timing or provider settlement. No fake payment actions. Keep finance routes explicitly deferred. Identity verification direction: Cashfree Secure ID / DigiLocker, alternate eligible document and liveness. No live provider or backend integration in this repo.

## Owner addition — custom covers and advertising
Allow moderated custom event covers and separate paid homepage event placements directly below the hero. Only approved active campaigns with server-confirmed advance ad payment may appear. No browser-controlled paid status or ticket-payment change. Ad prices, duration, billing provider and commercial terms are not approved yet.

## CircleBoost owner correction
Separate advertising fee paid in advance. Match only the host-selected neighbourhood, no fallback to other areas. Completed eligible campaigns with zero genuine attributed confirmed bookings receive full ad-fee refund; actual attribution/refunds enforced by backend. Do not finalize ticket payments or hardcode actual ad prices/duration.

Approved homepage refinement: sponsored strip immediately below unchanged hero, only for exact selected area; neighbourhood discovery uses illustrated cards/search, original city assets, no external city photography or fabricated event counts. Preserve original header logo and navigation.

Owner-approved latest event reference: warm off-white background, lime illustrated hero, black price/Join event strip, horizontal icon itinerary, host card and highlights. Same layout across categories; original category artwork or approved host-uploaded cover. Supersedes dark Design 2. Preserve the homepage and all payment constraints.
