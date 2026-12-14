# Architecture — The Rocket Design Showreel Studio

## 1. Existing Stack & Enhancement Strategy
- **Runtime**: React 19 + Vite 8 + TypeScript + Tailwind CSS v4 + `@remotion/player` (4.0.290).
- **Preservation Guarantee**: All 9 scenes of `RocketShowreel` and 5 scenes of `MotionHighlightReel` in `src/remotion/` remain functionally untouched and frame-accurate at 60fps.
- **Design Token Pipeline**:
  - Authoritative source: `design/tokens/design-tokens.json` (DTCG 2025.10, OKLCH primitives -> semantic -> component tokens + WCAG 2.2 `tap-min: 24px`).
  - Compiled targets: `src/styles/theme.css` (`:root` + Tailwind v4 `@theme inline`) and `build/agent/tokens.json` (compact lookup index).
- **Web Shell Component Architecture**:
  - `StudioHeader.tsx`: Skip link (`#main-content`), sticky 3-zone bar (`72px` height synced to `scroll-padding-top`), responsive accessible mobile menu drawer (focus-managed, Escape to close, single-line controls).
  - `PlayerStage.tsx`: 60fps Remotion Cinema Frame with token-driven elevation, precision scrubber (`≥24px` interactive hit area), keyboard shortcuts (`Space`, `←/→`, `Shift+←/→`, `M`, `F`).
  - `StudioWorksVault.tsx` *(New)*: Asymmetric editorial showcase of the 4 Studio Pillars + real `.mp4` video portfolio reels with single-click selection and playback toggle (SC 2.5.7 compliant, `prefers-reduced-motion` aware, `minmax(0, 1fr)` grid safety).
  - `ChapterRail.tsx`: Upgraded from uniform 3-card grid to asymmetric editorial index (featured active chapter + crisp weighted breakdown).
  - `DesignSlotsPanel.tsx`: Hardened client-side image upload (strict MIME allowlist `image/png, image/jpeg, image/webp` + 8 MB size cap + accessible inline error feedback) with asymmetric blueprint hierarchy.
  - `ProposalInquirySection.tsx` *(New)*: Hardened B2B proposal inquiry section backed by `docs/api-contract.yaml`, strict DTO client validation, hidden honeypot (`tabIndex={-1}`, `aria-hidden="true"`), 30s client submission rate cooldown, and direct honest handoff to WhatsApp (`0822-5970-9316`) or Email (`hello@therocketdesign.com`) since this Vite SPA has no live SMTP backend configured.

## 2. Security Headers & Hybrid CSP Posture
- Dev/Preview server headers configured in `vite.config.ts`:
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()`
  - `Cross-Origin-Opener-Policy: same-origin`
  - `X-Frame-Options: DENY`
  - `X-XSS-Protection: 0`
  - `Content-Security-Policy-Report-Only` (no `'unsafe-eval'`, `frame-ancestors 'none'`, explicit allowlist for Google Fonts, `blob:`/`data:` for Remotion Player & local artboard upload previews).
- Production builds enforce `build.sourcemap: false`.

## 3. Technical SEO
- Single-source JSON-LD in `src/lib/seo/seo-schema.jsonld`, mirrored in `index.html`, plus `public/robots.txt`, `public/sitemap.xml`, and canonical URL metadata.
