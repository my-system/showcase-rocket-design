# IA & Responsive Wireframes — The Rocket Design Showreel Studio

## 1. Sitemap & Anchor Hierarchy
- `#main-content` (Skip-link target)
- `#stage` — **Cinema Stage**: Live 60fps Remotion Showreel (`RocketShowreel` 42s / `MotionHighlightReel` 18s), precision frame scrubber, transport bar, keyboard controls.
- `#works` — **Selected Works & 4-Pillar Vault**: Asymmetric 2-column editorial layout (`7fr / 5fr` on desktop, stacked on mobile) pairing a live preview player of verified `.mp4` portfolio reels (`Waroeng Kopi Sedap`, `KalaNikah Studio`, `Nusantara Pulse 3D`, `Kamera 35mm`, `Buku Monograf 3D`, `Gerbang Pintu & VN`) with an interactive work index and the 4 verified studio pillars (`01 Decode`, `02 Shape`, `03 Build`, `04 Amplify`).
- `#scenes` — **Beat-Locked Scene Breakdown**: Asymmetric editorial index featuring a full-width / 2-column active-scene spotlight card paired with a scannable `minmax(0, 1fr)` chapter index (breaks monotonous uniform 3-card SaaS rhythm).
- `#design-slots` — **Scene 06 Modular Artboard Sandbox**: Live client image injection for `01 Brand Identity`, `02 Investor Pitch Deck`, and `03 Company Profile` with strict MIME/size validation and instant jump to Scene 06.
- `#proposal` — **Project Proposal Dossier**: Asymmetric 2-column conversion layout pairing verified studio credentials & direct contact ledger (`0822-5970-9316`, `hello@therocketdesign.com`, `100% Hak Ekonomi Penuh`, `38 Provinsi`) with a structured, low-friction B2B proposal brief builder.

## 2. Semantic Heading Tree
- `h1`: Active showreel title (`Flagship Showreel` / `Motion Highlight Reel`)
- `h2`: `Selected Works & Capabilities` (`#works`), `Scene Breakdown` (`#scenes`), `Scene 06 Modular Design Slots` (`#design-slots`), `Start a Project Proposal` (`#proposal`)
- `h3`: Individual work titles, chapter titles, slot names, and studio pillar ledger entries.

## 3. Responsive Breakpoints (Mobile-First)
- `320px / 375px / 414px`: Single-column stack, collapsible mobile navigation drawer (`Menu` button >= 40x40px), single-line clickable labels (`whitespace-nowrap`), zero horizontal overflow.
- `768px / 1024px`: 2-column asymmetric splits (`minmax(0, 1fr)`), visible desktop header links, inline transport metadata.
- `1440px`: Centered editorial measure (`--container-stage: 1040px`, `--container-wide: 1200px`) with generous side margins.
