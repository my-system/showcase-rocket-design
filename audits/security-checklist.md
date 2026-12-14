# AppSec Pre-Release Audit Report (Gate 4 — Security Track)

- **Project**: The Rocket Design — Showreel Studio
- **Auditor**: Security Specialist (Read-Only on `src/`)
- **Risk Level**: **LOW**
- **Verdict**: **PASS (Local Dev/Build Scope)**

## 1. HTTP Security Headers & CSP Verification (`http://localhost:3000/`)
Verified live via `validate_seo_and_headers.py --jsonld src/lib/seo/seo-schema.jsonld --url http://localhost:3000/` (**EXIT 0**):
- `Strict-Transport-Security`: `max-age=31536000; includeSubDomains; preload`
- `X-Content-Type-Options`: `nosniff`
- `Referrer-Policy`: `strict-origin-when-cross-origin`
- `Permissions-Policy`: `camera=(), microphone=(), geolocation=(), payment=()`
- `Cross-Origin-Opener-Policy`: `same-origin`
- `X-Frame-Options`: `DENY` + CSP `frame-ancestors 'none'`
- `X-XSS-Protection`: `0`
- `Content-Security-Policy-Report-Only`: Active, zero `'unsafe-eval'`, `object-src 'none'`, `base-uri 'self'`.

## 2. Application & Input Hardening
- **Upload Hardening (`DesignSlotsPanel.tsx`)**: Enforces strict MIME allowlist (`image/png`, `image/jpeg`, `image/webp`) and 8 MB browser upload limit with safe inline error feedback.
- **Lead Form Hygiene (`ProposalInquirySection.tsx` & `docs/api-contract.yaml`)**: Hidden honeypot field (`companyWebsite`, `tabIndex={-1}`, `aria-hidden="true"`), 30s client rate cooldown, strict DTO specification with Fetch Metadata CSRF & Cloudflare Turnstile contract documented for future server endpoint deployment.
- **DOM XSS & Source Maps**: Zero `dangerouslySetInnerHTML` usage across web shell; `vite.config.ts` enforces `build.sourcemap: false`; zero secrets exposed in client code.

## 3. Skipped / Pending CI Pipeline Scans
- External CLI scanners (`gitleaks`, `semgrep`, `osv-scanner`, OWASP ZAP against public staging) were not executed in this local workspace session and should run in CI before switching `Content-Security-Policy-Report-Only` to enforced `Content-Security-Policy` in production.
