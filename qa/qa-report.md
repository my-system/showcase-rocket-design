# QA Verification Report (Gate 4 — QA Track)

- **Project**: The Rocket Design — Showreel Studio
- **Auditor**: QA & Bug Tester (Read-Only on `src/`)
- **Verdict**: **PASS (Local Dev/Build Scope)**

## 1. Automated Verification Summary
| Check | Result | Evidence |
| :--- | :--- | :--- |
| TypeScript Strict Typecheck (`npm run lint`) | **PASS** | `tsc --noEmit` exited with code `0`. |
| Production Bundle (`npm run build`) | **PASS** | `vite build` succeeded in 577ms (`dist/index.html`, CSS 6.81 kB gzip, JS 150.09 kB gzip, `sourcemap: false`). |
| Unit Tests (`src/utils/timeline.test.ts`) | **PASS** | 7 / 7 assertions passed (`clampFrame`, `formatTimecode`, `formatDurationSeconds`, contiguous chapters, boundary lookup, adjacent chapter stepping, design slot resolver). |
| Live HTTP Dev Server Check | **PASS** | `http://localhost:3000/` returned HTTP `200 OK` with verified OWASP headers. |
| DTCG Token & WCAG Contrast Validator | **PASS** | 42 tokens & 4 WCAG contrast pairs verified (`>= 4.5:1` text, `>= 3:1` focus ring, `tap-min >= 24px`). |

## 2. Structural & Behavioral Accessibility Audit (WCAG 2.2 AA)
*Automated scans alone miss ~43–70% of real WCAG 2.2 defects; structural & keyboard behaviors verified at code level:*
- **SC 2.4.1 (Bypass Blocks)**: Visible-on-focus `Skip to main content` link targeting `<main id="main-content" tabIndex={-1}>` implemented in `StudioHeader.tsx`.
- **SC 2.4.11 (Focus Not Obscured)**: `html { scroll-padding-top: calc(var(--spacing-nav-height) + 16px); }` matches sticky header height (`72px`).
- **SC 2.5.7 (Dragging Movements)**: Timeline scrubber supports keyboard stepping (`Left`/`Right`, `Shift+Left`/`Right`) and button controls; Selected Works reel switcher uses single-click `role="option"` buttons.
- **SC 2.5.8 (Target Size Minimum)**: All interactive controls are `>= 32px–44px` height (`min-height: 24px` floor on scrubber).
- **SC 3.2.6 (Consistent Help)**: Direct email and WhatsApp contacts consistently placed in `#proposal` and `<footer>`.
- **SC 3.3.7 (Redundant Entry)**: Proposal form preserves entered fields across Email, WhatsApp, and Copy channels.
- **Keyboard Escape & Reduced Motion**: Mobile drawer closes on `Escape` and restores focus to toggle button; `prefers-reduced-motion: reduce` collapses animations and pauses Selected Works reel autoplay.

## 3. Skipped / Pending Live Staging Checks
- Headless Playwright visual regression (`toHaveScreenshot` across 320–1440px), `@axe-core/playwright`, and Lighthouse CI multi-run CWV are not installed in this repository's `package.json`; run them in CI before public production launch.
