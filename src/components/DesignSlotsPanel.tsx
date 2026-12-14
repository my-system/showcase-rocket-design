import React from "react";
import { ImagePlus, Play, RotateCcw, X } from "lucide-react";
import type { DesignSlotsInput } from "../remotion/compositions/RocketShowreel";

type SlotKey = keyof DesignSlotsInput;

type SlotDescriptor = {
  key: SlotKey;
  index: string;
  label: string;
  spec: string;
  ratio: string;
};

const SLOT_ITEMS: SlotDescriptor[] = [
  {
    key: "brandIdentity",
    index: "01",
    label: "Brand Identity",
    spec: "Logo System & Guidelines",
    ratio: "360 × 440",
  },
  {
    key: "pitchDeck",
    index: "02",
    label: "Investor Pitch Deck",
    spec: "Master Slide System & Visual Story",
    ratio: "640 × 410",
  },
  {
    key: "companyProfile",
    index: "03",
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
  const filledCount = Object.values(designSlots).filter(Boolean).length;

  const handleFileChange = (key: SlotKey, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onUploadSlot(key, reader.result);
      }
    };
    reader.readAsDataURL(file);
    event.target.value = "";
  };

  return (
    <section id="design-slots" aria-labelledby="slots-heading" className="mt-14">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-line pb-4">
        <div>
          <h2
            id="slots-heading"
            className="font-display text-2xl font-bold tracking-tight text-ink"
          >
            Scene 06 Modular Design Slots
          </h2>
          <p className="mt-1 text-sm text-ink-secondary">
            Upload local PNG or JPG artwork to test live inside the 3D fanned artboards of chapter 02 Shape.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {filledCount > 0 && (
            <button
              type="button"
              onClick={onResetAll}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-line bg-paper-card px-3.5 text-xs font-medium text-ink-secondary transition-colors hover:border-line-strong hover:text-ink cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset Blueprints
            </button>
          )}

          <button
            type="button"
            onClick={onPreviewScene06}
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-ink px-4 text-xs font-semibold text-white transition-colors hover:bg-violet cursor-pointer whitespace-nowrap shrink-0"
          >
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
            Preview in Scene 06
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
        {SLOT_ITEMS.map((item) => {
          const value = designSlots[item.key];
          const inputId = `slot-upload-${item.key}`;

          return (
            <div
              key={item.key}
              className="flex flex-col justify-between rounded-xl border border-line bg-paper-card p-5"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-ink-muted">
                  <span>
                    {item.index} · {item.ratio}
                  </span>
                  <span>{value ? "Custom Artwork" : "Swiss Blueprint"}</span>
                </div>

                <h3 className="mt-2 font-display text-base font-bold text-ink">
                  {item.label}
                </h3>
                <p className="mt-0.5 text-xs text-ink-secondary">{item.spec}</p>

                <div className="mt-4 relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-line bg-paper">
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
                        className="absolute top-2 right-2 inline-flex h-8 w-8 items-center justify-center rounded-md bg-ink/85 text-white hover:bg-ink cursor-pointer"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </>
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 text-center px-4 text-xs text-ink-muted">
                      <span className="font-mono text-[11px] text-ink-secondary">
                        Empty Artboard Slot
                      </span>
                      <span>Default architectural wireframe active</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => document.getElementById(inputId)?.click()}
                  className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-line bg-paper px-4 text-xs font-semibold text-ink transition-colors hover:border-violet hover:text-violet cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet"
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
          );
        })}
      </div>
    </section>
  );
};
