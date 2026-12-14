import React, { useState } from "react";
import { ArrowRight, Check, Copy, Mail, MessageSquare } from "lucide-react";
import { MotionReveal } from "./MotionReveal";

const SERVICE_OPTIONS = [
  "Web Development",
  "Dashboard & Data Management",
  "Machine Learning",
  "Motion Graphic Animation",
  "Brand Consultancy",
  "Pitch Deck",
  "Infographic & Report",
] as const;

const TIMELINE_OPTIONS = [
  "2-4 weeks",
  "1-2 months",
  "Quarter roadmap",
  "Flexible",
] as const;

const STUDIO_EMAIL = "hello@therocketdesign.com";
const STUDIO_WHATSAPP_DISPLAY = "0822-5970-9316";
const STUDIO_WHATSAPP_INTL = "6282259709316";
const COOLDOWN_MS = 30_000;

type FormErrors = {
  contactName?: string;
  workEmail?: string;
  services?: string;
  projectScope?: string;
  rateLimit?: string;
};

export const ProposalInquirySection: React.FC = () => {
  const [contactName, setContactName] = useState("");
  const [organization, setOrganization] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>([
    "Web Development",
  ]);
  const [timeline, setTimeline] = useState<string>("1-2 months");
  const [projectScope, setProjectScope] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [lastSubmitAt, setLastSubmitAt] = useState<number>(0);

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service]
    );
  };

  const buildBriefText = () => {
    const lines = [
      "Project Proposal Brief — The Rocket Design",
      `Contact: ${contactName.trim()}${organization.trim() ? ` (${organization.trim()})` : ""}`,
      `Email: ${workEmail.trim()}`,
      `Services Needed: ${selectedServices.join(", ")}`,
      `Target Timeline: ${timeline}`,
      "",
      "Project Scope:",
      projectScope.trim(),
    ];
    return lines.join("\n");
  };

  const validateBrief = (): boolean => {
    if (honeypot.trim().length > 0) {
      setStatusMessage("Proposal brief prepared.");
      return false;
    }

    const nextErrors: FormErrors = {};
    if (contactName.trim().length < 2) {
      nextErrors.contactName = "Enter your name or organization.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(workEmail.trim())) {
      nextErrors.workEmail = "Enter a valid work email address.";
    }
    if (selectedServices.length === 0) {
      nextErrors.services = "Select at least one service category.";
    }
    if (projectScope.trim().length < 20) {
      nextErrors.projectScope = "Describe your project scope in at least 20 characters.";
    }

    const now = Date.now();
    if (lastSubmitAt > 0 && now - lastSubmitAt < COOLDOWN_MS) {
      nextErrors.rateLimit = "Wait 30 seconds before sending another brief.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleDispatch = (channel: "email" | "whatsapp") => {
    setStatusMessage(null);
    if (!validateBrief()) return;

    const briefBody = buildBriefText();
    setLastSubmitAt(Date.now());

    if (channel === "email") {
      const subject = encodeURIComponent(
        `Project Proposal — ${organization.trim() || contactName.trim()}`
      );
      const body = encodeURIComponent(briefBody);
      window.location.href = `mailto:${STUDIO_EMAIL}?subject=${subject}&body=${body}`;
      setStatusMessage(
        "Proposal brief prepared. Your email client received the structured summary."
      );
    } else {
      const text = encodeURIComponent(briefBody);
      window.open(
        `https://wa.me/${STUDIO_WHATSAPP_INTL}?text=${text}`,
        "_blank",
        "noopener,noreferrer"
      );
      setStatusMessage(
        "Proposal brief prepared. WhatsApp opened with your structured project summary."
      );
    }
  };

  const handleCopyBrief = async () => {
    setStatusMessage(null);
    if (!validateBrief()) return;
    try {
      await navigator.clipboard.writeText(buildBriefText());
      setCopied(true);
      setStatusMessage("Structured brief copied to clipboard.");
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setStatusMessage(
        "Clipboard access unavailable. Use Prepare Proposal Email or Send via WhatsApp."
      );
    }
  };

  return (
    <section id="proposal" aria-labelledby="proposal-heading" className="mt-24">
      <MotionReveal className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center rounded-full bg-violet-soft px-4 py-1 text-xs font-semibold text-violet">
          Start a Project
        </span>
        <h2
          id="proposal-heading"
          className="type-section-title mt-4 text-ink"
        >
          Send Your Project Brief
        </h2>
        <p className="type-section-subtitle mt-3 text-ink-secondary">
          Select the services you need and share your timeline. Your summary opens straight in Email or WhatsApp without re-typing.
        </p>
      </MotionReveal>

      <MotionReveal delay={0.08}>
        <div className="editorial-proposal-grid mt-10">
          {/* Left: Fluted Dark Brand-Violet Direct Dossier */}
          <aside className="fluted-canopy flex min-w-0 flex-col justify-between overflow-hidden rounded-3xl border border-obsidian-line p-7 text-obsidian-ink shadow-stage">
            <div>
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-paper-card p-1.5">
                  <img
                    src="/assets/logo.png"
                    alt="The Rocket Design logo"
                    width={32}
                    height={32}
                    className="h-8 w-8 object-contain"
                  />
                </span>
                <div className="min-w-0">
                  <div className="type-card-title text-obsidian-ink">
                    The Rocket Design
                  </div>
                  <div className="type-caption font-medium text-lime">
                    Indonesia &amp; Remote-Ready
                  </div>
                </div>
              </div>

              <dl className="mt-7 divide-y divide-obsidian-ink/15 border-t border-obsidian-ink/15 text-sm">
                <div className="py-4">
                  <dt className="text-xs font-medium text-obsidian-muted">
                    Direct WhatsApp
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={`https://wa.me/${STUDIO_WHATSAPP_INTL}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-8 items-center text-base font-semibold text-obsidian-ink underline decoration-obsidian-ink/30 underline-offset-4 transition-colors hover:text-lime focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime"
                    >
                      {STUDIO_WHATSAPP_DISPLAY}
                    </a>
                  </dd>
                </div>

                <div className="py-4">
                  <dt className="text-xs font-medium text-obsidian-muted">
                    Studio Email
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${STUDIO_EMAIL}`}
                      className="inline-flex min-h-8 items-center text-base font-semibold text-obsidian-ink underline decoration-obsidian-ink/30 underline-offset-4 transition-colors hover:text-lime focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime"
                    >
                      {STUDIO_EMAIL}
                    </a>
                  </dd>
                </div>

                <div className="pt-4">
                  <dt className="text-xs font-medium text-obsidian-muted">
                    Full IP Ownership
                  </dt>
                  <dd className="type-caption mt-1.5 text-obsidian-muted">
                    100% economic IP rights transferred upon project completion across Data, Brand, Web, and Motion deliverables.
                  </dd>
                </div>
              </dl>
            </div>

            <div className="canopy-glass mt-7 rounded-2xl p-4 text-xs text-obsidian-muted">
              <span className="font-semibold text-lime">04 Pillars · 38 Provinces</span>{" "}
              — Direct collaboration with senior designers and engineers.
            </div>
          </aside>

          {/* Right: Crisp Pure-White Proposal Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleDispatch("email");
            }}
            noValidate
            className="min-w-0 rounded-3xl border border-line/80 bg-paper-card p-6 shadow-card sm:p-8"
          >
            {/* Hidden Honeypot Trap */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="proposal-company-website">Company website</label>
              <input
                id="proposal-company-website"
                name="companyWebsite"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="min-w-0">
                <label
                  htmlFor="proposal-name"
                  className="block text-xs font-semibold text-ink"
                >
                  Your Name
                </label>
                <input
                  id="proposal-name"
                  name="contactName"
                  type="text"
                  required
                  autoComplete="name"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  aria-invalid={Boolean(errors.contactName)}
                  aria-describedby={errors.contactName ? "err-name" : undefined}
                  placeholder="Nama lengkap"
                  className="mt-1.5 h-11 w-full rounded-xl border border-line bg-paper px-3.5 text-sm text-ink transition-colors focus:border-violet focus:outline-2 focus:outline-offset-1 focus:outline-violet"
                />
                {errors.contactName && (
                  <p id="err-name" role="alert" className="mt-1 text-xs text-crimson">
                    {errors.contactName}
                  </p>
                )}
              </div>

              <div className="min-w-0">
                <label
                  htmlFor="proposal-org"
                  className="block text-xs font-semibold text-ink"
                >
                  Organization (optional)
                </label>
                <input
                  id="proposal-org"
                  name="organization"
                  type="text"
                  autoComplete="organization"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="PT / Studio / Instansi"
                  className="mt-1.5 h-11 w-full rounded-xl border border-line bg-paper px-3.5 text-sm text-ink transition-colors focus:border-violet focus:outline-2 focus:outline-offset-1 focus:outline-violet"
                />
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="min-w-0">
                <label
                  htmlFor="proposal-email"
                  className="block text-xs font-semibold text-ink"
                >
                  Work Email
                </label>
                <input
                  id="proposal-email"
                  name="workEmail"
                  type="email"
                  required
                  autoComplete="email"
                  value={workEmail}
                  onChange={(e) => setWorkEmail(e.target.value)}
                  aria-invalid={Boolean(errors.workEmail)}
                  aria-describedby={errors.workEmail ? "err-email" : undefined}
                  placeholder="nama@perusahaan.com"
                  className="mt-1.5 h-11 w-full rounded-xl border border-line bg-paper px-3.5 text-sm text-ink transition-colors focus:border-violet focus:outline-2 focus:outline-offset-1 focus:outline-violet"
                />
                {errors.workEmail && (
                  <p id="err-email" role="alert" className="mt-1 text-xs text-crimson">
                    {errors.workEmail}
                  </p>
                )}
              </div>

              <div className="min-w-0">
                <label
                  htmlFor="proposal-timeline"
                  className="block text-xs font-semibold text-ink"
                >
                  Target Timeline
                </label>
                <select
                  id="proposal-timeline"
                  name="timeline"
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-xl border border-line bg-paper px-3.5 text-sm text-ink transition-colors focus:border-violet focus:outline-2 focus:outline-offset-1 focus:outline-violet"
                >
                  {TIMELINE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <fieldset className="mt-5">
              <legend className="text-xs font-semibold text-ink">
                Services Needed
              </legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {SERVICE_OPTIONS.map((service) => {
                  const active = selectedServices.includes(service);
                  return (
                    <button
                      key={service}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleService(service)}
                      className={`inline-flex h-10 shrink-0 cursor-pointer items-center whitespace-nowrap rounded-full border px-4 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet ${
                        active
                          ? "border-violet bg-violet text-obsidian-ink"
                          : "border-line bg-paper text-ink-secondary hover:border-violet/40 hover:text-violet"
                      }`}
                    >
                      {service}
                    </button>
                  );
                })}
              </div>
              {errors.services && (
                <p role="alert" className="mt-1 text-xs text-crimson">
                  {errors.services}
                </p>
              )}
            </fieldset>

            <div className="mt-5">
              <label
                htmlFor="proposal-scope"
                className="block text-xs font-semibold text-ink"
              >
                Project Scope &amp; Deliverables
              </label>
              <textarea
                id="proposal-scope"
                name="projectScope"
                rows={4}
                required
                value={projectScope}
                onChange={(e) => setProjectScope(e.target.value)}
                aria-invalid={Boolean(errors.projectScope)}
                aria-describedby={errors.projectScope ? "err-scope" : undefined}
                placeholder="Outline goals, required pages or motion deliverables, and reference links..."
                className="mt-1.5 w-full rounded-xl border border-line bg-paper p-3.5 text-sm text-ink transition-colors focus:border-violet focus:outline-2 focus:outline-offset-1 focus:outline-violet"
              />
              {errors.projectScope && (
                <p id="err-scope" role="alert" className="mt-1 text-xs text-crimson">
                  {errors.projectScope}
                </p>
              )}
            </div>

            {errors.rateLimit && (
              <p role="alert" className="mt-3 text-xs font-medium text-crimson">
                {errors.rateLimit}
              </p>
            )}

            {statusMessage && (
              <p
                aria-live="polite"
                className="mt-3 rounded-xl border border-violet/30 bg-violet-soft px-4 py-2.5 text-xs font-medium text-violet"
              >
                {statusMessage}
              </p>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <button
                type="submit"
                className="inline-flex h-11 shrink-0 cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-full bg-violet py-1 pr-1.5 pl-5 text-xs font-semibold text-obsidian-ink shadow-pill-glow transition-colors hover:bg-violet-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Prepare Proposal Email</span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-paper-card text-violet">
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleDispatch("whatsapp")}
                className="inline-flex h-11 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-obsidian px-5 text-xs font-semibold text-obsidian-ink transition-colors hover:bg-violet focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet"
              >
                <MessageSquare className="h-3.5 w-3.5 text-lime" aria-hidden="true" />
                Send via WhatsApp
              </button>

              <button
                type="button"
                onClick={handleCopyBrief}
                className="inline-flex h-11 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-paper px-4 text-xs font-semibold text-ink-secondary transition-colors hover:border-violet hover:text-violet focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-violet" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy Brief
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </MotionReveal>
    </section>
  );
};
