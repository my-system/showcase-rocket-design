/**
 * ============================================================================
 * SLOT MODULAR DESAIN & BRAND IDENTITY (SCENE 06 — 02 SHAPE)
 * ============================================================================
 * Panduan Pengisian Karya Desain:
 * 1. Saat bernilai `null`, Scene 06 merender artboard kanvas arsitektural Swiss
 *    yang bersih dan interaktif (crop marks, grid 8px, kilau cahaya diagonal,
 *    label status "SLOT SIAP ISI") sambil mempertahankan seluruh animasi 3D.
 * 2. Ketika aset gambar dari tim desain sudah siap:
 *    - Letakkan file PNG / JPG beresolusi tinggi ke folder:
 *      `showreel-studio/public/design/`
 *    - Ganti nilai `null` di bawah menjadi nama filenya, contoh:
 *      `brandIdentity: "brand-kit.png",`
 *      `pitchDeck: "pitch-deck.png",`
 *      `companyProfile: "company-profile.png",`
 *    - Jalankan ulang render Remotion: animasi artboard 3D otomatis menampilkan
 *      karya desain tersebut dengan efek glass sheen dan parallax pan!
 * ============================================================================
 */
export const DESIGN_SLOTS = {
  brandIdentity: null as string | null,
  pitchDeck: null as string | null,
  companyProfile: null as string | null,
};
