# Review every page — frontend preview
Run Node 22, npm install, npm run typecheck, npm run test, npm run build, npm run dev -- --host 0.0.0.0. Open the forwarded URL with /#/review. This directory is the central review page; it links to the homepage, five city examples, six category views, seven sample event details, profile's three-step onboarding, thumbnail creator, not-found state, attendee workflows, host workflow pages and admin workspace. The development-only state is resettable and not persisted. Never use real personal, payment or safety data.

Suggested walkthrough:
1. Check approved homepage and mobile scrolling. Explore all categories and combine area, date, price, format, vibe and search. Verify empty filter result and clear filters.
2. Profile: invalid phone, code format and wrong code, valid preview code 123456, image validation, missing adult consent/interests, profile preview. 
3. Checkout trips-1: accept sample policy, select method, simulate; confirm ticket, prevent duplicate seat, cancel, then retry. Timer is a sample only. No real gateway or QR generation.
4. Review index → timing scenario. Test reveal/chat gates, rating opening, private report, admin safety queue. 
5. Host verification starts in NEEDS_REVIEW. Admin KYC approve with a reason; host verification → load verified payout scenario; create or edit event, select thumbnail, preview publish. Check-in DEMO-SC-001 twice; duplicate is rejected if booking remains confirmed.
6. Admin users/events/finance actions require reason; inspect local audit. Reset examples to repeat.

Known limitations: only development preview. Auth API not connected; checkout, QR, refund, check-in, KYC, payments, safety reports and financial actions are explicitly illustrative. Actual privacy and permission enforcement, role-specific admin access, moderation/attachments, support contacts, referral attribution, SEO/social previews, notification delivery, real chat timing, PWA/install/offline behavior, CSV/PDF exports, host profile persistence and some P1 workflows remain pending. The sample timing selector is not a clock or security mechanism. The thumbnail selector uses stable IDs. The public homepage visual design remains unchanged; shared header may need narrow-screen QA. All source-level changes require actual build/browser review before release. No real backend, Figma modifications or deployment.

Unit tests have been authored; runtime verification remains pending until dependencies can be installed. Do not mark pages verified merely because routes exist.

Browser suite: npm run test:e2e after npx playwright install chromium. It checks all concrete review URLs at desktop, mobile and narrow 320px widths; image loading, document overflow and page exceptions; and booking, check-in, verification and thumbnail interactions. Tests are authored, not executed here. CI is not assumed to have passed. Current fixed source issues: 320px header wrap, event loading flash, duplicate fixture catalog, explicit clipboard fallback, missing community acceptance. Further changes require browser results.
