# StrangerCircle frontend

Phase 1 foundation. Responsive React / TypeScript / Vite web frontend only. See [AGENTS.md](AGENTS.md) for mandatory engineering guidelines.

## Run

Use Node 22 LTS and npm. Run `npm install`, then `npm run dev`. Development mode contains explicitly labelled example events. No live API or backend is implemented. `npm run test`, `npm run typecheck`, and `npm run build` are the verification commands. The initial dependency install requires network access; commit a generated package lock after successful installation.

## Current scope

Approved logo and illustrations are reused from the interactive design reference. Homepage, city selection, category-first discovery, search, price filter, sample event details and navigation scaffolding are included. Bengaluru alone is the launch market. Other cities are previews marked coming soon. The existing interactive demo is the visual reference, not a source of production booking or payment logic.

Production catalog remains explicitly unavailable until backend API contracts are agreed. Booking, authentication, host, admin and PWA installation flows are not implemented in this milestone. Do not represent this as production-ready. No Figma modifications.

## Verification status

Source and test files added; dependency installation and full React build/test/browser checks are pending because the authoring environment cannot resolve registry.npmjs.org. Do not claim the tests passed until they run. See docs/ROADMAP.md and docs/API_CONTRACT.md.
