# WCAG 2.2 Level AA UX Specification

## 1. WCAG 2.2 Criteria Baked Into Design
- **SC 2.4.1 (Bypass Blocks)**: First focusable element is a visible-on-focus `Skip to main content` link targeting `#main-content`.
- **SC 2.4.11 (Focus Not Obscured — Minimum)**: Sticky header height locked to `72px` (`--spacing-nav-height`). Root `html` sets `scroll-padding-top: var(--spacing-nav-height)` plus `16px` breathing clearance so anchor jumps and keyboard focus never sit behind the sticky header.
- **SC 2.5.7 (Dragging Movements)**: Timeline scrubber supports keyboard arrow stepping (`Left/Right` = 1 frame, `Shift+Left/Right` = chapter jump) and explicit single-click transport buttons. Selected Works reel switcher uses single-click buttons—zero drag-only carousels.
- **SC 2.5.8 (Target Size Minimum)**: All interactive controls enforce `min-width >= 24px; min-height >= 24px` (buttons use `36px–44px` height; scrubber hit box is `32px` tall).
- **SC 3.2.6 (Consistent Help)**: Direct studio contact details (`hello@therocketdesign.com`, `0822-5970-9316`) appear consistently in `#proposal` and the site footer.
- **SC 3.3.7 (Redundant Entry)**: Proposal form preserves entered state across channel choice (Email vs WhatsApp) without re-typing.
- **Reduced Motion (`prefers-reduced-motion: reduce`)**: CSS animations and transitions collapse to `0.01ms`, smooth scroll disables, and Selected Works video previews default to paused until user clicks Play.

## 2. Keyboard & Landmark Plan
- Landmarks: `<header>`, `<nav aria-label="Primary navigation">`, `<main id="main-content">`, `<footer>`.
- Mobile navigation drawer: `aria-expanded`, `aria-controls="mobile-nav-drawer"`, closes on `Escape` or link click, restores focus to menu toggle.
- Live status announcements: Form validation errors and upload errors use `role="alert"` / `aria-live="polite"`.
