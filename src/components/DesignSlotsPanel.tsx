import React, { useState } from "react";
import { ImagePlus, Play, RotateCcw, X } from "lucide-react";
import { MotionReveal } from "./MotionReveal";
import type { DesignSlotsInput } from "../remotion/compositions/RocketShowreel";

type SlotKey = keyof DesignSlotsInput;

type SlotDescriptor = {
  key: SlotKey;
  label: string;
  spec: string;
  ratio: string;
};

const ALLOWED_MIME_TYPES = new Set(["image/png", "image/jpeg", "image/webp"]);
const MAX_UPLOAD_BYTES = 8 * 1024 * 1024; // 8 MB

const SLOT_ITEMS: SlotDescriptor[] = [
  {
    key: "brandIdentity",
    label: "Brand Identity",
    spec: "Logo System & Guidelines",
    ratio: "360 × 440",
  },
  {
    key: "pitchDeck",
    label: "Investor Pitch Deck",
    spec: "Master Slide System & Visual Story",
    ratio: "640 × 410",
  },
  {
    key: "companyProfile",
    label: "Company Profile",
    spec: "Editorial Print & Interactive PDF",
    ratio: "400 × 360",
  },
];

type DesignSlotsPanelProps = {
  designSlots: DesignSlotsInput;
  onUploadSlot: (key: SlotKey, dataUrl: string) => void;
  onClearSlot: (key: SlotKey) => void;
  onResetAll: () => void;
  onPreviewScene06: () => void;
};

export const DesignSlotsPanel: React.FC<DesignSlotsPanelProps> = ({
  designSlots,
  onUploadSlot,
  onClearSlot,
  onResetAll,
  onPreviewScene06,
}) => {
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [dragSlot, setDragSlot] = useState<SlotKey | null>(null);
  const filledCount = Object.values(designSlots).filter(Boolean).length;

  const processFile = (key: SlotKey, file: File | undefined) => {
    if (!file) return;

    if (!ALLOWED_MIME_TYPES.has(file.type)) {
      setUploadError("Upload a PNG, JPG, or WebP image file.");
      return;
    }

    if (file.size > MAX_UPLOAD_BYTES) {
      setUploadError(
        "File exceeds the 8 MB browser preview limit. Compress the image and try again."
      );
      return;
    }

    setUploadError(null);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onUploadSlot(key, reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (key: SlotKey, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    processFile(key, file);
  };

  const handleDrop = (key: SlotKey, event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragSlot(null);
    const file = event.dataTransfer.files?.[0];
    processFile(key, file);
  };

  return (
    <section id="design-slots" aria-labelledby="slots-heading" className="mt-24">
      <MotionReveal className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center rounded-full bg-violet-soft px-4 py-1 text-xs font-semibold text-violet">
          Interactive Mockup Lab
        </span>
        <h2
          id="slots-heading"
          className="type-section-title mt-4 text-ink"
        >
          Preview Your Own Brand In Scene 06
        </h2>
        <p className="type-section-subtitle mt-3 text-ink-secondary">
          Drag and drop PNG, JPG, or WebP files (max 8 MB) to inject your Brand Identity, Pitch Deck, or Company Profile directly into the live 3D showreel.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={onPreviewScene06}
            className="inline-flex h-11 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-violet px-6 text-xs font-semibold text-obsidian-ink shadow-pill-glow transition-colors hover:bg-violet-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet"
          >
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
            Preview in Scene 06
          </button>

          {filledCount > 0 && (
            <button
              type="button"
              onClick={() => {
                setUploadError(null);
                onResetAll();
              }}
              className="inline-flex h-11 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-paper-card px-5 text-xs font-semibold text-ink-secondary transition-colors hover:border-violet hover:text-violet focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset Blueprints
            </button>
          )}
        </div>
      </MotionReveal>

      {uploadError && (
        <div
          role="alert"
          className="mx-auto mt-5 max-w-xl rounded-2xl border border-crimson/30 bg-paper-card px-4 py-3 text-center text-xs font-medium text-crimson"
        >
          {uploadError}
        </div>
      )}

      <div className="editorial-slots-grid mt-10">
        {SLOT_ITEMS.map((item, idx) => {
          const value = designSlots[item.key];
          const inputId = `slot-upload-${item.key}`;
          const isDragging = dragSlot === item.key;

          return (
            <MotionReveal key={item.key} delay={idx * 0.06}>
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragSlot(item.key);
                }}
                onDragLeave={() => setDragSlot(null)}
                onDrop={(e) => handleDrop(item.key, e)}
                className={`flex h-full min-w-0 flex-col justify-between rounded-2xl border p-6 shadow-card transition-colors ${
                  isDragging
                    ? "border-violet bg-violet-soft/50"
                    : "border-line/80 bg-paper-card"
                }`}
              >
                <div className="min-w-0">
                  <h3 className="type-card-title text-ink">{item.label}</h3>
                  <p className="type-caption mt-1 text-ink-secondary">
                    {item.spec}
                  </p>

                  <div className="blueprint-surface relative mt-4 aspect-video w-full overflow-hidden rounded-xl border border-line">
                    {value ? (
                      <>
                        <img
                          src={value}
                          alt={`${item.label} custom artboard preview`}
                          className="h-full w-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => onClearSlot(item.key)}
                          aria-label={`Remove ${item.label} artwork`}
                          className="absolute top-2 right-2 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-obsidian/90 text-obsidian-ink transition-colors hover:bg-obsidian focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
                        >
                          <X className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </>
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 px-4 text-center text-xs text-ink-muted">
                        <span className="rounded-full border border-line bg-paper-card px-3 py-0.5 text-xs font-medium text-ink-secondary">
                          {item.ratio}
                        </span>
                        <span>Drop artwork here or upload below</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => document.getElementById(inputId)?.click()}
                    className="inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border border-line bg-paper px-4 text-xs font-semibold text-ink transition-colors hover:border-violet hover:bg-violet-soft hover:text-violet focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet"
                  >
                    <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
                    {value ? `Replace ${item.label}` : `Upload ${item.label}`}
                  </button>
                  <input
                    id={inputId}
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={(e) => handleFileChange(item.key, e)}
                    tabIndex={-1}
                    aria-hidden="true"
                    className="hidden"
                  />
                </div>
              </div>
            </MotionReveal>
          );
        })}
      </div>
    </section>
  );
};
