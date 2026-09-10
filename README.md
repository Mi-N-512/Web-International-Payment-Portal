# International Payment Portal

A React and Express prototype that records international-payment requests in MongoDB and lets employees review their status. It does not send funds or integrate with SWIFT or a bank.

## Implemented behavior and architecture

- Customer registration/sign-in and separate employee registration/sign-in endpoints with Argon2 password hashing and one-hour bearer JWTs.
- Customer payment form for amount, currency, recipient details and a SWIFT code; employee payment listing and status-update flow.
- Input validation/sanitization, HTTPS, Helmet headers, rate limiting, slowdown and cookie/header CSRF checks.
- `Backend/server.js` mounts customer, employee and payment routes. Controllers implement request behavior; `models/` access MongoDB collections.
- `frontend/src/App.js` defines browser routes; components implement the entry screens and payment forms.

JavaScript stack: React 18.2, React Router 6.14, react-scripts 5.0.1, Express 5.1, MongoDB driver 6.20, Argon2 0.44, jsonwebtoken 9, Helmet 8 and csurf 1.11. Exact resolved versions are in each lock file. The root manifest retains auxiliary tooling; backend runtime dependencies are declared in `Backend/package.json`.

## Install and configuration

Use Node.js 22+, npm, MongoDB you control, and a trusted local TLS certificate and private key. Native hashing packages may need build tools when no prebuilt binary is available.

```powershell
cd Backend
npm ci
Copy-Item .env.example .env
cd ../frontend
npm ci
Copy-Item .env.example .env
```

Supply your own values in those ignored local files:

| Location | Settings |
| --- | --- |
| Backend | `MONGODB_URI`, `MONGODB_DATABASE` (default `payment_portal`), required `JWT_SECRET` of at least 32 characters, `TLS_KEY_PATH`, `TLS_CERT_PATH`, optional `TLS_CA_PATH`, `PORT` (default 2000), comma-separated `FRONTEND_ORIGINS` (default `https://localhost:3000`). |
| Frontend | `REACT_APP_API_URL=https://localhost:2000`, `HTTPS=true`, `SSL_CRT_FILE` and `SSL_KEY_FILE` pointing to your local certificate/key. |

Generate a fresh signing secret with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` and keep it local. With mkcert installed, `mkcert -install` followed by `mkcert localhost 127.0.0.1 ::1` can provision a local certificate; point both apps to the appropriate files. Both browser and API must use trusted HTTPS for the secure CSRF cookie. Match hostnames and allowed origins exactly.

MongoDB collections `Customers`, `Employees` and `Payments` are created on write. There are no migrations or bundled account records. Customer documents include identity/account fields and password hashes; employee documents include identity fields/password hashes; payments contain amount, currency, recipient details and status. Use synthetic records, not real financial or identity information, for this prototype.

## Run, build and test

From `Backend/`: `npm start`. From a second terminal in `frontend/`: `npm start`.

From `frontend/`:

```powershell
npm run build
npm test -- --watchAll=false --runInBand
```

From `Backend/`: `npm test`.

## Verification and repairs

Dependency restore and frontend production build passed. Two direct JWT middleware tests, a local HTTP CSRF cookie/header test and a rendered home-route test passed. CSRF testing uses a temporary Express listener with synthetic cookies, not production HTTPS or MongoDB. Database-backed registration/payment/status behavior was not exercised.

Repairs: configurable TLS files, consistent default API port and allowed origins, explicit MongoDB/JWT settings and startup validation, awaiting database connection, direct declaration of cookie-parser/csurf in the backend manifest, and reuse of one CSRF token for both response cookie and JSON. Removed former TLS keys/certificates, local configuration and scanning-account binding. The unrelated CRA scaffold test was replaced; Jest maps Axios to its CommonJS entry point.

## Known limitations and versions

There is no bank API or actual payment settlement. Employee registration is not restricted to an administrator. Payment listing/status endpoints check bearer authentication but do not enforce employee roles or per-customer ownership, and status values are not constrained to a workflow. This must not be deployed as a real financial service. Session/Redis helpers and `routes/authRoutes.js` are unmounted alternative experiments; that route references a missing User model and is not a working alternative authentication system. JWT bearer authentication is the mounted flow. Some middleware experiments use CommonJS despite the package being ESM. The root auxiliary scanner setup is optional and was not run. Production security, database indexes, ownership/business rules and recovery are not comprehensively tested.

Selected the later security-focused version (November 2025). The October version has alternate JSX portal/navigation screens and an unused temp-app starter. Those differences remain in the untouched originals; they were not silently merged or published as extra repositories. The original meaningful automated test coverage was absent.

## Source preparation and security

Published as a clean snapshot. The original 81-commit history includes former TLS/configuration material and author identities. Safely retaining all historical states would require a separate content and identity rewrite, so no historical commits are published. Originals remain untouched. Only the new sanitized snapshot is published, with a GitHub noreply author; original commit hashes are not preserved. No existing remote history is rewritten.

Local environment files, old TLS certificates/private keys, personal account bindings, machine settings, dependency installations and build output are excluded. Configuration templates intentionally contain no working credentials. Supply resources belonging to you; discovered original credentials were never used. Only a credential's owner can revoke it. The presence of credential-shaped data does not establish that it is active.
