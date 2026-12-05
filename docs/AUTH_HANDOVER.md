# Attendee onboarding — frontend handoff

PRD AUTH-1 and AUTH-3 (P0): phone OTP sign-up/login, first name, photo, age 18+ confirmation, interest tags and optional social link. AUTH-2 role permissions are backend-owned. Host profile and verification remain separate milestones. Google sign-in and data export/deletion are P1.

Profile navigation now opens a three-step development-only preview. It validates Indian mobile number format, uses an explicitly labelled six-digit sample code, allows changing the number, a sample resend countdown, profile photo selection and local preview, required first name/interests/adult confirmation, optional HTTPS social link and profile summary/edit/reset. All values are transient React state and object URLs are revoked. No SMS, image upload, account creation or authenticated session occurs. Production shows an unavailable state until integration. The demo does not grant authorization.

The AuthPort is a proposed typed interface, not the final network contract. Agree OTP challenge expiry and retry rules, error codes, server-issued session/cookie contract, role/status responses, profile validation and onboarding requirements, image upload and privacy rules, and sign-out behavior with the backend team. The 30-second preview resend interval, 5 MB image limit and displayed interest list are provisional UI choices. Server-side validation is mandatory.

Six unit test cases added. The actual npm install, typecheck, tests, production build and browser/visual verification remain pending. Do not claim they passed until executed.
