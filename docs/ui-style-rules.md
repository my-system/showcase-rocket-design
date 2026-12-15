# Aturan Style UI — The Rocket Design Showreel Studio

Hanya style visual (warna, tipografi, bentuk, bayangan, motion, state). Layout, grid, container, dan spacing **tidak** diatur di sini.

**Sumber kebenaran:** `src/styles/theme.css` (token) dan `src/index.css` (kelas tipografi & efek). Kalau dokumen lain (`design/visual/visual-direction.md`, `docs/anti-slop-charter.md`) berbeda, ikuti `theme.css`.

> Video Remotion (`src/remotion/`) punya palet & font sendiri di `src/remotion/config/theme.ts`. Aturan ini berlaku untuk UI web, bukan isi video.

---

## 1. Aturan dasar

- Pakai **token**, jangan nilai mentah. Dilarang hex/rgb/oklch literal dan arbitrary value Tailwind (`bg-[#...]`, `text-[...]`, `shadow-[...]`) di luar `theme.css`.
- Butuh warna/shadow baru → tambahkan token di `theme.css` (`:root` + `@theme inline`), baru dipakai.
- Tanpa emoji di UI. Ikon hanya `lucide-react`.

## 2. Warna

### Permukaan terang (paper)
| Token Tailwind | Pakai untuk |
|---|---|
| `bg-paper` | Latar halaman |
| `bg-paper-card` | Kartu, input, panel |
| `bg-paper-elevated` | Permukaan sedikit naik / hover di atas card |
| `border-line` | Garis tipis default |
| `border-line-strong` | Garis yang perlu terlihat (input, divider tegas) |

### Teks di atas paper
| Token | Pakai untuk |
|---|---|
| `text-ink` | Judul & teks utama |
| `text-ink-secondary` | Paragraf pendukung |
| `text-ink-muted` | Caption, metadata, placeholder |

### Permukaan gelap (obsidian — hero / stage)
| Token | Pakai untuk |
|---|---|
| `bg-obsidian` | Latar area gelap |
| `bg-obsidian-surface` | Kartu/panel di area gelap |
| `border-obsidian-line` | Garis di area gelap |
| `text-obsidian-ink` | Teks utama di area gelap |
| `text-obsidian-muted` | Teks sekunder di area gelap |

### Aksen brand
| Token | Pakai untuk |
|---|---|
| `violet` | Warna aksi utama: tombol primer, link, ikon aktif, focus ring di paper |
| `violet-hover` | State hover/pressed dari violet |
| `violet-soft` | Latar badge/chip/highlight lembut di paper |
| `violet-glow` | Glow & titik aksen di area gelap |
| `lime` | Aksen sinyal **hanya di area gelap** (status, kata aksen, focus ring di obsidian) |
| `lime-dark` | Kalau lime terpaksa dipakai di atas paper |
| `crimson` | Error & validasi saja |

Aturan:
- Violet = aksi. Jangan pakai violet untuk dekorasi besar di paper.
- Lime jangan untuk teks di atas paper (kontras terlalu rendah); pakai `lime-dark`.
- Crimson hanya untuk error, bukan aksen.
- Gradasi hanya violet → lime (progress bar) dan efek hero yang sudah ada. Jangan bikin gradasi ungu-biru baru.

## 3. Tipografi

### Font
| Token | Font | Pakai untuk |
|---|---|---|
| `font-display` | SF UI Display / SF Pro Display | Judul |
| `font-sans` | SF UI Text / SF Pro Text | Body, UI |

Dilarang: Inter, Roboto, Arial, Space Grotesk.

### Skala (golden ratio, basis 16px) — pakai kelas semantik
| Kelas | Ukuran | Line-height | Tracking | Weight |
|---|---|---|---|---|
| `.type-hero-title` | `phi-3` (≈42–68px, fluid) | 1.06 | −0.03em | 700 |
| `.type-section-title` | `phi-2` (≈30–42px, fluid) | 1.14 | −0.025em | 700 |
| `.type-feature-title` | `phi-1` (≈22–26px, fluid) | 1.24 | −0.02em | 700 |
| `.type-card-title` | `phi-half` (≈20px) | 1.3 | −0.015em | 700 |
| `.type-hero-subtitle` | `phi-half` (≈20px) | 1.618 | — | 400 |
| `.type-section-subtitle` / `.type-body` | `phi-0` (16px) | 1.618 | — | 400 |
| `.type-caption` | `phi-neg` (13px) | 1.5 | — | 400 |

Aturan:
- Judul selalu pakai kelas `.type-*`, jangan rakit sendiri dari utilitas ukuran.
- Weight UI: `font-medium` (500) untuk label, `font-semibold` (600) untuk tombol/nav, `font-bold` (700) untuk judul saja.
- Angka yang berubah (timecode, counter) pakai `tabular-nums`.
- ALL-CAPS eyebrow maksimal 1–2 per halaman.
- Jangan sorot satu kata judul dengan italic berwarna.

## 4. Bentuk (radius)

| Kelas | Pakai untuk |
|---|---|
| `rounded-full` | Tombol, pill, chip, badge, avatar, ikon bulat |
| `rounded-xl` | Input, kartu kecil, item list |
| `rounded-2xl` | Kartu & panel standar |
| `rounded-3xl` | Panel besar / stage video |

Elemen yang bersarang: radius dalam lebih kecil dari radius luar.

## 5. Garis & bayangan

- Border selalu 1px, warna token (`border-line`, `border-line-strong`, `border-obsidian-line`).
- Bayangan hanya dari token:

| Kelas | Pakai untuk |
|---|---|
| `shadow-card` | Kartu di paper (halus) |
| `shadow-active-card` | Kartu aktif/terpilih (bayangan violet) |
| `shadow-pill-glow` | Tombol/pill primer violet |
| `shadow-stage` | Player/stage video gelap |

## 6. Efek permukaan

| Kelas | Pakai untuk |
|---|---|
| `.fluted-canopy` | Latar hero gelap bergaris (reeded glass) + glow violet/lime |
| `.canopy-glass` | Kartu kaca buram di atas area gelap |
| `.blueprint-surface` | Latar kosong bergrid 20px (artboard/slot desain) |
| `.kinetic-accent-word` | Kata aksen berkilau di hero (hanya di area gelap) |
| `.scroll-progress-bar` | Garis progres scroll violet → lime |

Efek ini khusus untuk tempatnya; jangan ditempel ke section lain.

## 7. Ikon

- Hanya `lucide-react`, stroke 1.5–2px.
- Warna ikon ikut warna teks di sekitarnya (`currentColor`), atau `text-violet` kalau ikon menandai aksi/aktif.

## 8. State interaksi

- **Hover:** ganti warna, bukan ukuran. Pakai `transition-colors`. Violet → `violet-hover`.
- **Focus (wajib di semua elemen interaktif):** `focus-visible:outline-2 focus-visible:outline-offset-2` dengan
  - `focus-visible:outline-violet` di paper,
  - `focus-visible:outline-lime` di area gelap.
  Jangan hapus outline tanpa pengganti.
- **Aktif/terpilih:** `bg-violet text-obsidian-ink` atau `bg-violet-soft text-violet`, plus `shadow-active-card` untuk kartu.
- **Error:** `text-crimson` + pesan teks (jangan hanya warna).
- **Disabled:** turunkan opacity, `cursor-not-allowed`, tanpa hover.

## 9. Motion

| Token | Nilai | Pakai untuk |
|---|---|---|
| `--duration-micro-fast` | 150ms | Hover, thumb slider |
| `--duration-micro-base` | 240ms | Toggle, perubahan state |
| `--duration-reveal-enter` | 300ms | Animasi masuk (`.studio-reveal`) |

- Easing default: `cubic-bezier(0.16, 1, 0.3, 1)` (ease-out halus).
- Animasi masuk maksimal 300ms, geser ≤10px + fade.
- Hindari `transition-all`; sebutkan properti (`transition-colors`, `transition-transform`).
- `prefers-reduced-motion` sudah mematikan animasi global di `index.css` — jangan dilawan dengan `!important`.

## 10. Checklist sebelum merge

- [ ] Tidak ada hex/rgb/oklch atau `[...]` arbitrary di komponen
- [ ] Judul pakai kelas `.type-*`
- [ ] Lime hanya di area gelap, crimson hanya untuk error
- [ ] Semua elemen interaktif punya focus-visible ring
- [ ] Tidak ada emoji, ikon selain lucide, atau font terlarang
