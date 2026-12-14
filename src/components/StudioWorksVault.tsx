import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Clapperboard,
  Code2,
  FileSpreadsheet,
  Layers,
  Palette,
  Pause,
  Play,
  Presentation,
} from "lucide-react";
import { MotionReveal } from "./MotionReveal";
import { useViewportVisibility } from "../hooks/useViewportVisibility";
import type { CompositionId } from "../utils/timeline";

type PortfolioCategory =
  | "All Works"
  | "Web Development"
  | "Motion Graphic Animation"
  | "Dashboard & Data Management"
  | "Brand, Pitch Deck & Report";

export type StudioWorkItem = {
  id: string;
  category: Exclude<PortfolioCategory, "All Works" | "Brand, Pitch Deck & Report">;
  subCategory: string;
  title: string;
  discipline: string;
  summary: string;
  videoSrc: string;
  orientation: "landscape" | "portrait";
  targetComposition: CompositionId;
  showreelFrame: number;
};

const STUDIO_PACKAGES = [
  {
    id: "web-development",
    name: "Web Development",
    detail:
      "Custom company profile websites, WebGL interactive stages, and responsive wedding web platforms.",
    subItems: ["Compro Web", "Wedding Web"],
    targetSection: "works",
    portfolioCategory: "Web Development" as PortfolioCategory,
    actionLabel: "View web works",
    Icon: Code2,
  },
  {
    id: "dashboard-data",
    name: "Dashboard & Data Management",
    detail:
      "Decision-ready web dashboards, Excel analytics models, structured data analysis, and machine learning pipelines.",
    subItems: ["Dashboard Web", "Dashboard Excel", "Data Analysis", "Machine Learning"],
    targetSection: "works",
    portfolioCategory: "Dashboard & Data Management" as PortfolioCategory,
    actionLabel: "View data works",
    Icon: BarChart3,
  },
  {
    id: "motion-graphic",
    name: "Motion Graphic Animation",
    detail:
      "Beat-synced 3D product showcases, brand showreels, and vertical educational motion reels at 60fps.",
    subItems: ["3D & WebGL Motion", "Educational Reels", "Brand Showreel"],
    targetSection: "works",
    portfolioCategory: "Motion Graphic Animation" as PortfolioCategory,
    actionLabel: "View motion reels",
    Icon: Clapperboard,
  },
  {
    id: "brand-consultancy",
    name: "Brand Consultancy",
    detail:
      "Cohesive visual identity systems and print-to-digital collateral engineered for consistent brand recall.",
    subItems: ["Logo", "Compro", "Banner", "Flyer"],
    targetSection: "design-slots",
    portfolioCategory: "Brand, Pitch Deck & Report" as PortfolioCategory,
    actionLabel: "Test in Mockup Lab",
    Icon: Palette,
  },
  {
    id: "pitch-deck",
    name: "Pitch Deck",
    detail:
      "Narrative-driven investor decks and executive master slide systems structured for clarity and persuasion.",
    subItems: ["Investor Deck", "Master Slides", "Visual Story"],
    targetSection: "design-slots",
    portfolioCategory: "Brand, Pitch Deck & Report" as PortfolioCategory,
    actionLabel: "Preview in Mockup Lab",
    Icon: Presentation,
  },
  {
    id: "infographic-report",
    name: "Infographic & Report",
    detail:
      "Editorial annual reports, executive summaries, and structured visual infographics built from real client data.",
    subItems: ["Infographic", "Annual Report", "Editorial PDF"],
    targetSection: "proposal",
    portfolioCategory: "Brand, Pitch Deck & Report" as PortfolioCategory,
    actionLabel: "Request sample deck",
    Icon: FileSpreadsheet,
  },
];

const STUDIO_WORKS: StudioWorkItem[] = [
  // Web Development — Compro Web & Wedding Web
  {
    id: "waroeng-kopi",
    category: "Web Development",
    subCategory: "Compro Web",
    title: "Waroeng Kopi Sedap",
    discipline: "Compro Web · WebGL 60fps & GSAP Scroll",
    summary:
      "Interactive brand company profile pairing scroll-choreographed cinematography with responsive storytelling.",
    videoSrc: "/media/waroeng-kopi.mp4",
    orientation: "landscape",
    targetComposition: "RocketShowreel",
    showreelFrame: 1259,
  },
  {
    id: "kalanikah",
    category: "Web Development",
    subCategory: "Wedding Web",
    title: "KalaNikah Studio",
    discipline: "Wedding Web · 4 Cultural Themes, Mobile-First",
    summary:
      "Modular wedding web platform engineered for smooth mobile browsing across four distinct Indonesian cultural themes.",
    videoSrc: "/media/kalanikah.mp4",
    orientation: "landscape",
    targetComposition: "RocketShowreel",
    showreelFrame: 1445,
  },
  {
    id: "kamera-35mm",
    category: "Web Development",
    subCategory: "Compro Web",
    title: "Kamera 35mm",
    discipline: "Compro Web · Director's Lens & Filmstrip UI",
    summary:
      "Bespoke creative studio web profile modeled on analog rangefinder ergonomics and tactile contact-sheet inspection.",
    videoSrc: "/media/port-35mm.mp4",
    orientation: "landscape",
    targetComposition: "RocketShowreel",
    showreelFrame: 1546,
  },
  {
    id: "buku-monograf",
    category: "Web Development",
    subCategory: "Compro Web",
    title: "Buku Monograf 3D",
    discipline: "Compro Web · Editorial 3D Catalog",
    summary:
      "Architectural catalog web experience translating print monograph pagination and tactile surface depth into the browser.",
    videoSrc: "/media/port-monograph.mp4",
    orientation: "landscape",
    targetComposition: "RocketShowreel",
    showreelFrame: 1622,
  },
  {
    id: "gerbang-pintu",
    category: "Web Development",
    subCategory: "Compro Web",
    title: "Gerbang Pintu & VN",
    discipline: "Compro Web · Eye-Tracking & Interactive Portal",
    summary:
      "Interactive showcase website blending reactive character framing, 3D portal transitions, and custom navigation.",
    videoSrc: "/media/port-door-vn.mp4",
    orientation: "landscape",
    targetComposition: "RocketShowreel",
    showreelFrame: 1698,
  },

  // Dashboard & Data Management — Dashboard Web
  {
    id: "nusantara-pulse",
    category: "Dashboard & Data Management",
    subCategory: "Dashboard Web",
    title: "Nusantara Pulse 3D",
    discipline: "Dashboard Web · Spatial BI & SVG Data Conduits",
    summary:
      "Archipelago-wide web intelligence dashboard mapping regional datasets across 38 provinces with clear HUD layers.",
    videoSrc: "/media/nusantara-pulse.mp4",
    orientation: "landscape",
    targetComposition: "RocketShowreel",
    showreelFrame: 630,
  },

  // Motion Graphic Animation — 3D & WebGL Motion + Educational Reels
  {
    id: "advan-3d",
    category: "Motion Graphic Animation",
    subCategory: "3D & WebGL Motion",
    title: "Advan 3D Product Cut",
    discipline: "3D Motion · Beat-Synced Product Film",
    summary:
      "High-contrast 3D hardware motion sequence cut to a 125.91 BPM master mix for product launch campaigns.",
    videoSrc: "/media/advan-3d.mp4",
    orientation: "landscape",
    targetComposition: "MotionHighlightReel",
    showreelFrame: 700,
  },
  {
    id: "nusa-meridian",
    category: "Motion Graphic Animation",
    subCategory: "3D & WebGL Motion",
    title: "Nusa Meridian",
    discipline: "3D Motion · Spatial Architectural Lighting",
    summary:
      "Kinetic 3D brand sequence illustrating architectural geometry and directional camera choreography at 60fps.",
    videoSrc: "/media/nusa-meridian.mp4",
    orientation: "landscape",
    targetComposition: "MotionHighlightReel",
    showreelFrame: 760,
  },
  {
    id: "zero-hour",
    category: "Motion Graphic Animation",
    subCategory: "3D & WebGL Motion",
    title: "Zero Hour",
    discipline: "3D Motion · WebGL Rapid Cut Montage",
    summary:
      "Fast-paced motion study combining dark-stage typography, volumetric light accents, and rhythmic cuts.",
    videoSrc: "/media/zero-hour.mp4",
    orientation: "landscape",
    targetComposition: "MotionHighlightReel",
    showreelFrame: 815,
  },
  {
    id: "edukasi-bpjs",
    category: "Motion Graphic Animation",
    subCategory: "Educational Reels",
    title: "BPJS Educational Motion",
    discipline: "Educational Reel · Vertical Motion Explainer",
    summary:
      "Public-facing vertical motion graphic explainer designed for rapid mobile comprehension and clear visual hierarchy.",
    videoSrc: "/media/edukasi-bpjs.mp4",
    orientation: "portrait",
    targetComposition: "MotionHighlightReel",
    showreelFrame: 114,
  },
  {
    id: "edukasi-gemini",
    category: "Motion Graphic Animation",
    subCategory: "Educational Reels",
    title: "Gemini AI Explainer Reel",
    discipline: "Educational Reel · Tech Storytelling",
    summary:
      "Vertical motion explainer breaking down AI workflows into crisp kinetic cards and concise visual cues.",
    videoSrc: "/media/edukasi-gemini.mp4",
    orientation: "portrait",
    targetComposition: "MotionHighlightReel",
    showreelFrame: 205,
  },
  {
    id: "edukasi-silika",
    category: "Motion Graphic Animation",
    subCategory: "Educational Reels",
    title: "Silika Educational Reel",
    discipline: "Educational Reel · Illustrated Motion Graphic",
    summary:
      "Short-form vertical motion piece combining kinetic typography and clean educational sequencing.",
    videoSrc: "/media/edukasi-silika.mp4",
    orientation: "portrait",
    targetComposition: "MotionHighlightReel",
    showreelFrame: 300,
  },
];

const COLLATERAL_SHOWCASE_ITEMS = [
  {
    group: "Brand Consultancy",
    items: ["Logo", "Company Profile (Compro)", "Banner", "Flyer"],
    note: "Test your own Logo or Company Profile artwork directly inside our interactive Scene 06 Mockup Lab.",
    ctaLabel: "Open Mockup Lab",
    href: "#design-slots",
  },
  {
    group: "Pitch Deck",
    items: ["Investor Pitch Deck", "Master Slide System", "Visual Story"],
    note: "Preview how a 640×410 Investor Pitch Deck renders inside our live 3D showreel stage.",
    ctaLabel: "Test Pitch Deck Slot",
    href: "#design-slots",
  },
  {
    group: "Infographic & Report",
    items: ["Executive Infographic", "Annual Report", "Data Storytelling"],
    note: "Request our curated editorial PDF samples directly via Email or WhatsApp.",
    ctaLabel: "Request Editorial Samples",
    href: "#proposal",
  },
];

const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  "All Works",
  "Web Development",
  "Motion Graphic Animation",
  "Dashboard & Data Management",
  "Brand, Pitch Deck & Report",
];

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

type StudioWorksVaultProps = {
  onOpenInShowreel: (frame: number, targetComposition?: CompositionId) => void;
};

export const StudioWorksVault: React.FC<StudioWorksVaultProps> = ({
  onOpenInShowreel,
}) => {
  const [activePackageIdx, setActivePackageIdx] = useState<number>(0);
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>("All Works");
  const [activeSubCategory, setActiveSubCategory] = useState<string>("All");
  const [selectedId, setSelectedId] = useState<string>(STUDIO_WORKS[0].id);
  const [previewPlaying, setPreviewPlaying] = useState<boolean>(false);

  const previewCardRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const userPausedPreviewRef = useRef<boolean>(false);

  // Auto-pause portfolio preview video when scrolled out of viewport or tab hidden
  const isPreviewVisible = useViewportVisibility(previewCardRef, 0.35);

  const categoryWorks = useMemo(() => {
    if (activeCategory === "All Works") return STUDIO_WORKS;
    if (activeCategory === "Brand, Pitch Deck & Report") return [];
    return STUDIO_WORKS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const subCategories = useMemo(() => {
    if (activeCategory === "All Works" || activeCategory === "Brand, Pitch Deck & Report") {
      return [];
    }
    const unique = Array.from(new Set(categoryWorks.map((item) => item.subCategory)));
    return unique.length > 1 ? ["All", ...unique] : [];
  }, [activeCategory, categoryWorks]);

  const filteredWorks = useMemo(() => {
    if (activeSubCategory === "All" || subCategories.length === 0) {
      return categoryWorks;
    }
    return categoryWorks.filter((item) => item.subCategory === activeSubCategory);
  }, [activeSubCategory, categoryWorks, subCategories.length]);

  const activeWork =
    filteredWorks.find((item) => item.id === selectedId) ??
    filteredWorks[0] ??
    STUDIO_WORKS[0];

  const handleCategoryChange = (category: PortfolioCategory) => {
    setActiveCategory(category);
    setActiveSubCategory("All");
    userPausedPreviewRef.current = false;
    if (category === "Brand, Pitch Deck & Report") return;
    const nextList =
      category === "All Works"
        ? STUDIO_WORKS
        : STUDIO_WORKS.filter((item) => item.category === category);
    if (nextList.length > 0 && !nextList.some((item) => item.id === selectedId)) {
      setSelectedId(nextList[0].id);
    }
  };

  const handleSubCategoryChange = (sub: string) => {
    setActiveSubCategory(sub);
    userPausedPreviewRef.current = false;
    const nextList =
      sub === "All"
        ? categoryWorks
        : categoryWorks.filter((item) => item.subCategory === sub);
    if (nextList.length > 0 && !nextList.some((item) => item.id === selectedId)) {
      setSelectedId(nextList[0].id);
    }
  };

  const handleSelectWork = (id: string) => {
    userPausedPreviewRef.current = false;
    setSelectedId(id);
    previewCardRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    });
  };

  // Visibility-aware playback controller for HTML5 preview video
  useEffect(() => {
    const video = videoRef.current;
    if (!video || activeCategory === "Brand, Pitch Deck & Report") return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!isPreviewVisible || prefersReduced || userPausedPreviewRef.current) {
      video.pause();
      setPreviewPlaying(false);
      return;
    }

    video
      .play()
      .then(() => setPreviewPlaying(true))
      .catch(() => setPreviewPlaying(false));
  }, [isPreviewVisible, activeWork.videoSrc, activeCategory]);

  const handleTogglePreview = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      userPausedPreviewRef.current = false;
      video
        .play()
        .then(() => setPreviewPlaying(true))
        .catch(() => setPreviewPlaying(false));
    } else {
      userPausedPreviewRef.current = true;
      video.pause();
      setPreviewPlaying(false);
    }
  };

  const getCategoryCount = (cat: PortfolioCategory): number => {
    if (cat === "All Works") return STUDIO_WORKS.length;
    if (cat === "Brand, Pitch Deck & Report") return COLLATERAL_SHOWCASE_ITEMS.length;
    return STUDIO_WORKS.filter((item) => item.category === cat).length;
  };

  return (
    <>
      {/* ============================================================ */}
      {/* STUDIO PACKAGES SECTION (6 ACTIVE PACKAGES FROM WORKFLOW)    */}
      {/* ============================================================ */}
      <section id="capabilities" aria-labelledby="capabilities-heading" className="pt-10">
        <MotionReveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full bg-violet-soft px-4 py-1 text-xs font-semibold text-violet">
            Studio Packages
          </span>
          <h2 id="capabilities-heading" className="type-section-title mt-4 text-ink">
            Six Specialized Packages, One Workflow
          </h2>
          <p className="type-section-subtitle mt-3 text-ink-secondary">
            Select a package below to explore matching portfolio works, test collateral in the Mockup Lab, or start a brief.
          </p>
        </MotionReveal>

        <div className="cue-cards-grid mt-10">
          {STUDIO_PACKAGES.map((pkg, idx) => {
            const Icon = pkg.Icon;
            const isHighlighted = idx === activePackageIdx;
            return (
              <MotionReveal key={pkg.id} delay={(idx % 3) * 0.06}>
                <button
                  type="button"
                  onClick={() => {
                    setActivePackageIdx(idx);
                    if (pkg.targetSection === "works") {
                      handleCategoryChange(pkg.portfolioCategory);
                    }
                    document.getElementById(pkg.targetSection)?.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    });
                  }}
                  aria-pressed={isHighlighted}
                  className={`group flex h-full w-full min-w-0 cursor-pointer flex-col justify-between rounded-2xl p-6 text-left transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet ${
                    isHighlighted
                      ? "bg-violet text-obsidian-ink shadow-active-card"
                      : "border border-line/80 bg-paper-card text-ink shadow-card hover:border-violet/40"
                  }`}
                >
                  <div>
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${
                        isHighlighted
                          ? "bg-obsidian-ink/15 text-lime"
                          : "bg-violet-soft text-violet"
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>

                    <h3
                      className={`type-card-title mt-5 ${
                        isHighlighted ? "text-obsidian-ink" : "text-ink"
                      }`}
                    >
                      {pkg.name}
                    </h3>
                    <p
                      className={`type-caption mt-2 ${
                        isHighlighted ? "text-obsidian-muted" : "text-ink-secondary"
                      }`}
                    >
                      {pkg.detail}
                    </p>

                    {/* Exact Sub-Deliverables from Studio Workflow */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {pkg.subItems.map((sub) => (
                        <span
                          key={sub}
                          className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                            isHighlighted
                              ? "bg-obsidian-ink/15 text-obsidian-ink"
                              : "bg-paper text-ink-secondary"
                          }`}
                        >
                          {sub}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div
                    className={`mt-6 inline-flex items-center gap-1.5 text-xs font-semibold ${
                      isHighlighted
                        ? "text-obsidian-ink"
                        : "text-ink group-hover:text-violet"
                    }`}
                  >
                    <span>{pkg.actionLabel}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              </MotionReveal>
            );
          })}
        </div>
      </section>

      {/* ============================================================ */}
      {/* PORTFOLIO SECTION (STRUCTURED CATEGORIES + SUB-FILTERS)      */}
      {/* ============================================================ */}
      <section id="works" aria-labelledby="works-heading" className="mt-24">
        <MotionReveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full bg-violet-soft px-4 py-1 text-xs font-semibold text-violet">
            Portfolio
          </span>
          <h2 id="works-heading" className="type-section-title mt-4 text-ink">
            Categorized Studio Works
          </h2>
          <p className="type-section-subtitle mt-3 text-ink-secondary">
            Browse verified reels grouped by package and deliverable type, or jump directly to the synchronized showreel scene.
          </p>
        </MotionReveal>

        {/* Primary Portfolio Category Tabs */}
        <MotionReveal delay={0.05}>
          <div
            role="group"
            aria-label="Filter portfolio by package category"
            className="mt-7 flex flex-wrap items-center justify-center gap-2"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              const count = getCategoryCount(category);
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleCategoryChange(category)}
                  className={`inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-4 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet ${
                    active
                      ? "bg-violet text-obsidian-ink shadow-pill-glow"
                      : "border border-line bg-paper-card text-ink-secondary hover:border-violet/40 hover:text-violet"
                  }`}
                >
                  <span>{category}</span>
                  <span className={active ? "text-lime" : "text-ink-muted"}>
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </MotionReveal>

        {/* Secondary Deliverable Sub-Filter Bar (e.g., Compro Web / Wedding Web) */}
        {subCategories.length > 0 && (
          <div
            role="group"
            aria-label="Filter by deliverable type"
            className="mt-3 flex flex-wrap items-center justify-center gap-1.5"
          >
            {subCategories.map((sub) => {
              const active = activeSubCategory === sub;
              const subCount =
                sub === "All"
                  ? categoryWorks.length
                  : categoryWorks.filter((item) => item.subCategory === sub).length;
              return (
                <button
                  key={sub}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleSubCategoryChange(sub)}
                  className={`inline-flex h-8 shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-full px-3.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet ${
                    active
                      ? "bg-violet-soft font-semibold text-violet"
                      : "bg-paper-elevated text-ink-secondary hover:text-ink"
                  }`}
                >
                  <span>{sub}</span>
                  <span className="text-ink-muted">({subCount})</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Branch A: Honest Brand / Pitch Deck / Infographic Showcase (No Fabricated Videos) */}
        {activeCategory === "Brand, Pitch Deck & Report" ? (
          <div className="cue-cards-grid mt-8">
            {COLLATERAL_SHOWCASE_ITEMS.map((block, idx) => (
              <MotionReveal key={block.group} delay={idx * 0.06}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-line/80 bg-paper-card p-6 shadow-card">
                  <div>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-violet-soft text-violet">
                      <Layers className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="type-card-title mt-4 text-ink">{block.group}</h3>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {block.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full bg-paper px-2.5 py-0.5 text-xs font-medium text-ink-secondary"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                    <p className="type-caption mt-3 text-ink-secondary">{block.note}</p>
                  </div>

                  <a
                    href={block.href}
                    className="mt-6 inline-flex h-10 w-fit items-center gap-1.5 rounded-full bg-violet px-4 text-xs font-semibold text-obsidian-ink transition-colors hover:bg-violet-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet"
                  >
                    <span>{block.ctaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </MotionReveal>
            ))}
          </div>
        ) : (
          <>
            {/* Featured Active Work Cinema Preview Card (Auto-Pauses Out of View) */}
            <MotionReveal delay={0.08}>
              <div
                ref={previewCardRef}
                data-video-visible={String(isPreviewVisible)}
                className="mt-8 overflow-hidden rounded-3xl border border-line/80 bg-paper-card p-4 shadow-card sm:p-6"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeWork.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18, ease: SMOOTH_EASE }}
                    className="editorial-proposal-grid items-center"
                  >
                    <div className="flex min-w-0 flex-col justify-between">
                      <div>
                        <h3 className="type-feature-title text-ink">
                          {activeWork.title}
                        </h3>
                        <div className="type-caption mt-1 font-medium text-violet">
                          {activeWork.category} · {activeWork.subCategory}
                        </div>
                        <p className="type-body mt-3 text-ink-secondary">
                          {activeWork.summary}
                        </p>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={handleTogglePreview}
                          className="inline-flex h-11 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-violet px-5 text-xs font-semibold text-obsidian-ink shadow-pill-glow transition-colors hover:bg-violet-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet"
                        >
                          {previewPlaying ? (
                            <>
                              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                              Pause Preview
                            </>
                          ) : (
                            <>
                              <Play className="h-3.5 w-3.5" aria-hidden="true" />
                              Play Preview
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            onOpenInShowreel(
                              activeWork.showreelFrame,
                              activeWork.targetComposition
                            )
                          }
                          className="inline-flex h-11 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-paper px-5 text-xs font-semibold text-ink transition-colors hover:border-violet hover:text-violet focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet"
                        >
                          <span>Open in Showreel</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    <div className="min-w-0 overflow-hidden rounded-2xl border border-line bg-obsidian">
                      <div className="aspect-video w-full">
                        <video
                          ref={videoRef}
                          src={activeWork.videoSrc}
                          muted
                          loop
                          playsInline
                          preload="metadata"
                          aria-label={`${activeWork.title} production reel preview`}
                          className={`h-full w-full ${
                            activeWork.orientation === "portrait"
                              ? "object-contain"
                              : "object-cover"
                          }`}
                        />
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </MotionReveal>

            {/* Dashboard & Data Management Scope Strip (Honest Deliverable Note incl. Excel/Data Analysis/ML) */}
            {activeCategory === "Dashboard & Data Management" && (
              <div className="mt-5 rounded-2xl border border-line/80 bg-paper-card px-5 py-4 text-xs text-ink-secondary shadow-card">
                <span className="font-semibold text-ink">
                  Package Scope:
                </span>{" "}
                Dashboard Web, Dashboard Excel, Data Analysis, and Machine Learning. Additional Excel &amp; Machine Learning case studies are available on request during project scoping.
              </div>
            )}

            {/* Project Selector Cards */}
            <div
              role="listbox"
              aria-label="Select production reel"
              className="cue-cards-grid mt-6"
            >
              {filteredWorks.map((item, idx) => {
                const isSelected = item.id === activeWork.id;
                return (
                  <MotionReveal key={item.id} delay={(idx % 3) * 0.05}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => handleSelectWork(item.id)}
                      className={`group flex h-full w-full min-w-0 cursor-pointer flex-col justify-between rounded-2xl p-5 text-left transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet ${
                        isSelected
                          ? "bg-violet text-obsidian-ink shadow-active-card"
                          : "border border-line/80 bg-paper-card text-ink shadow-card hover:border-violet/40"
                      }`}
                    >
                      <div>
                        <div
                          className={`type-card-title ${
                            isSelected
                              ? "text-obsidian-ink"
                              : "text-ink group-hover:text-violet"
                          }`}
                        >
                          {item.title}
                        </div>
                        <div
                          className={`type-caption mt-1 ${
                            isSelected ? "text-obsidian-muted" : "text-ink-secondary"
                          }`}
                        >
                          {item.subCategory} · {item.category}
                        </div>
                      </div>

                      <div
                        className={`mt-4 inline-flex items-center gap-1 text-xs font-semibold ${
                          isSelected
                            ? "text-obsidian-ink"
                            : "text-ink-muted group-hover:text-violet"
                        }`}
                      >
                        <span>{isSelected ? "Active reel" : "Watch reel"}</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </div>
                    </button>
                  </MotionReveal>
                );
              })}
            </div>
          </>
        )}
      </section>
    </>
  );
};
