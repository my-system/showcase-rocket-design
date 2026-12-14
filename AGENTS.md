# AGENTS.md — Root Constitution (The Rocket Design — Showreel Studio)

## Precedence Rules
1. **Root safety & secrets rules ALWAYS win** and cannot be overridden by any lower file.
2. **Direct task instructions from Head Project** beat static convention files.
3. **Role boundaries** beat local scope conventions (Reviewers: Enforcer, QA, Security NEVER edit `src/`).
4. **Directory scope rules** beat root defaults on local engineering conventions.

## Global Non-Negotiables
- **Secrets Hygiene**: NEVER commit `.env`, API keys, or tokens. Keep `build.sourcemap: false` in production builds.
- **Content Honesty (Gate 56)**: NEVER fabricate client metrics, awards, testimonials, or unverified logos. Every statistic, project title, media asset, and contact channel MUST originate from verified files in `public/` and `src/remotion/`.
- **Locked Design Tokens (Gate 58)**: All web shell colors, fonts, spacing floors, and shadows MUST resolve from `src/styles/theme.css` (compiled from `design/tokens/design-tokens.json` DTCG 2025.10). Zero Tailwind arbitrary values (`bg-[#...]`, `p-[17px]`, `max-w-[...]`) or inline hex/font styles in web shell components (`src/App.tsx`, `src/components/`, `src/index.css`). Note: `src/remotion/` video canvas compositions remain frame-accurate React video renders and must not be broken.
- **Pre-Handoff Verification**: Run `npm run lint && npm run build` and `web-company-profile-team` validator scripts before advancing any Quality Gate.
