# Moova Prototype Verification

Date: 2026-12-05

## Build and local deployment

- `npm.cmd run build`: passed (Next.js 15.5.23 production build, type checks and static page generation).
- Production app started from the build at `http://localhost:3004`.
- Existing JSON database was copied to `storage/backups/moova-db-pre-final-deploy-20261205.json` before deployment. The backup SHA-256 matched the source at copy time: `5C81899526172785E95EF810A186D95DFDC9D788B46D2B1A043188ACEB660A4A`.
- The normal production database was not used for end-to-end test writes. A disposable `storage/audit-test-db.json` was used and removed after the run.

## Verified workflows

- Registration, session persistence, role mismatch rejection and logout.
- Protected operations access; synthetic configured admin approved a synthetic driver application.
- Driver application, availability, request visibility, accept, start and complete.
- Ride input validation, rider request persistence and completed ride history.
- Profile update; sample matatu route discovery; saved route and journey history persistence.
- Mobile browser views inspected for home, ride, login, registration and driver onboarding. Dark theme remained selected after page navigation and refresh. The unauthenticated `/app` route redirected to sign-in.
- Homepage, login and driver photographs rendered in the browser; image sources and author links are listed in `public/images/credits.md`.

## Remaining limits

- No public hosting provider, domain, or deployment credentials are configured. Metadata and sitemap URLs remain unset until `NEXT_PUBLIC_SITE_URL` is provided.
- Production driver approvals require setting `MOOVA_ADMIN_EMAIL` to the intended administrator. No existing user was granted admin access.
- Payments, GPS/maps, live dispatch, driver identity checks, email delivery, app-store builds and real public-transport operator data are not connected.
- Browser screenshots were inspected during QA, but this computer-use session does not provide a supported way to save those screenshots into the project. No screenshot files are claimed here.
- Desktop viewport QA was not completed in the available browser surface; mobile layouts were inspected.
- Browser console logs were not available through the connected browser surface. The production server reported a clean startup, but there is no persistent backend log capture configured.
