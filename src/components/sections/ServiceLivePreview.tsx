import { Check, CheckCircle2, Cloud, Cpu, Layers, RefreshCw, Sparkles, Wifi, WifiOff } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import type { ServiceItem } from "@/types";

interface ServiceLivePreviewProps {
  service: ServiceItem;
  compact?: boolean;
}

/**
 * Interactive micro-UI screen inside the capability console tailored to each of the 8 services.
 */
export function ServiceLivePreview({ service, compact = false }: ServiceLivePreviewProps) {
  const [toggleA, setToggleA] = useState(false);

  useEffect(() => {
    setToggleA(false);
  }, [service.slug]);

  const cardPad = compact ? "p-2.5" : "p-3";

  switch (service.slug) {
    case "custom-software": {
      const mainOnly = toggleA;
      const bars = mainOnly
        ? [
            { label: "POS", pct: 92 },
            { label: "Stock", pct: 84 },
            { label: "GST", pct: 96 },
          ]
        : [
            { label: "POS", pct: 78 },
            { label: "Stock", pct: 66 },
            { label: "GST", pct: 91 },
          ];

      return (
        <div className="space-y-2">
          <div className={`rounded-[6px] bg-[var(--phone-metric)] ${cardPad}`}>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--quiet)]">
                ERP Ledger Live
              </span>
              <div className="inline-flex gap-1 rounded-[5px] border border-[var(--line)] bg-[var(--paper)] p-0.5 text-[10px] font-semibold">
                <button
                  type="button"
                  aria-pressed={!toggleA}
                  onClick={() => setToggleA(false)}
                  className={`inline-flex min-h-6 min-w-7 cursor-pointer items-center justify-center rounded-[3px] px-2 py-0.5 ${
                    !mainOnly ? "bg-[var(--ink)] text-[var(--paper)]" : "text-[var(--quiet)]"
                  }`}
                >
                  All
                </button>
                <button
                  type="button"
                  aria-pressed={toggleA}
                  onClick={() => setToggleA(true)}
                  className={`inline-flex min-h-6 min-w-7 cursor-pointer items-center justify-center rounded-[3px] px-2 py-0.5 ${
                    mainOnly ? "bg-[var(--ink)] text-[var(--paper)]" : "text-[var(--quiet)]"
                  }`}
                >
                  Main
                </button>
              </div>
            </div>

            <div className="mt-2.5 grid grid-cols-3 gap-1.5">
              <div className="rounded-[4px] border border-[var(--line)] bg-[var(--paper)] p-1.5">
                <div className="text-[9px] text-[var(--quiet)]">Invoices</div>
                <div className="font-display text-sm font-medium text-[var(--ink)]">
                  {mainOnly ? "148" : "412"}
                </div>
              </div>
              <div className="rounded-[4px] border border-[var(--line)] bg-[var(--paper)] p-1.5">
                <div className="text-[9px] text-[var(--quiet)]">Low SKU</div>
                <div className="font-display text-sm font-medium text-[var(--signal-text)]">
                  {mainOnly ? "1" : "3"}
                </div>
              </div>
              <div className="rounded-[4px] border border-[var(--line)] bg-[var(--paper)] p-1.5">
                <div className="text-[9px] text-[var(--quiet)]">Branch Sync</div>
                <div className="font-display text-sm font-medium text-[var(--success-text)]">OK</div>
              </div>
            </div>

            <div className="mt-2.5 space-y-1.5">
              {bars.map((bar) => (
                <div key={bar.label} className="flex items-center gap-2 text-[10px]">
                  <span className="w-9 shrink-0 font-semibold text-[var(--quiet)]">{bar.label}</span>
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--line)]">
                    <motion.div
                      initial={false}
                      animate={{ width: `${bar.pct}%` }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full rounded-full bg-[var(--signal)]"
                    />
                  </div>
                  <span className="w-7 text-right font-semibold tabular-nums text-[var(--ink)]">
                    {bar.pct}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    case "saas-development": {
      const showBilling = toggleA;
      return (
        <div className="space-y-2">
          <div className={`rounded-[6px] bg-[var(--phone-metric)] ${cardPad}`}>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--quiet)]">
                <Layers className="h-3 w-3 text-[var(--signal-text)]" />
                <span>Multi-Tenant Console</span>
              </span>
              <div className="inline-flex gap-1 rounded-[5px] border border-[var(--line)] bg-[var(--paper)] p-0.5 text-[10px] font-semibold">
                <button
                  type="button"
                  aria-pressed={!toggleA}
                  onClick={() => setToggleA(false)}
                  className={`inline-flex min-h-6 min-w-7 cursor-pointer items-center justify-center rounded-[3px] px-2 py-0.5 ${
                    !showBilling ? "bg-[var(--ink)] text-[var(--paper)]" : "text-[var(--quiet)]"
                  }`}
                >
                  Tenants
                </button>
                <button
                  type="button"
                  aria-pressed={toggleA}
                  onClick={() => setToggleA(true)}
                  className={`inline-flex min-h-6 min-w-7 cursor-pointer items-center justify-center rounded-[3px] px-2 py-0.5 ${
                    showBilling ? "bg-[var(--ink)] text-[var(--paper)]" : "text-[var(--quiet)]"
                  }`}
                >
                  Billing
                </button>
              </div>
            </div>

            {!showBilling ? (
              <div className="mt-2.5 space-y-1.5">
                {[
                  { name: "MedAxis Workspace", plan: "Pro · RBAC", status: "99.98%" },
                  { name: "Prime Compliance", plan: "Enterprise · SSO", status: "Healthy" },
                ].map((row) => (
                  <div
                    key={row.name}
                    className="flex items-center justify-between rounded-[4px] border border-[var(--line)] bg-[var(--paper)] px-2.5 py-2 text-[11px]"
                  >
                    <div className="min-w-0">
                      <div className="truncate font-semibold text-[var(--ink)]">{row.name}</div>
                      <div className="text-[10px] text-[var(--quiet)]">{row.plan}</div>
                    </div>
                    <span className="shrink-0 rounded-[3px] border border-[var(--signal-tint-border)] bg-[var(--signal-tint)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--signal-text)]">
                      {row.status}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-2.5 space-y-1.5">
                <div className="flex items-center justify-between rounded-[4px] border border-[var(--line)] bg-[var(--paper)] px-2.5 py-2 text-[11px]">
                  <span className="font-semibold text-[var(--ink)]">Stripe &amp; Razorpay</span>
                  <span className="text-[10px] font-semibold text-[var(--success-text)]">
                    Webhooks Live
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-[4px] border border-[var(--line)] bg-[var(--paper)] px-2.5 py-2 text-[11px]">
                  <span className="text-[var(--quiet)]">Automated dunning &amp; GST</span>
                  <span className="font-semibold text-[var(--ink)]">0 failures</span>
                </div>
              </div>
            )}
          </div>
        </div>
      );
    }

    case "web-development": {
      const checkoutView = toggleA;
      return (
        <div className={`rounded-[6px] bg-[var(--phone-metric)] ${cardPad}`}>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--quiet)]">
              Web Vitals &amp; Speed
            </span>
            <div className="inline-flex gap-1 rounded-[5px] border border-[var(--line)] bg-[var(--paper)] p-0.5 text-[10px] font-semibold">
              <button
                type="button"
                aria-pressed={!toggleA}
                onClick={() => setToggleA(false)}
                className={`inline-flex min-h-6 min-w-7 cursor-pointer items-center justify-center rounded-[3px] px-2 py-0.5 ${
                  !checkoutView ? "bg-[var(--ink)] text-[var(--paper)]" : "text-[var(--quiet)]"
                }`}
              >
                Home
              </button>
              <button
                type="button"
                aria-pressed={toggleA}
                onClick={() => setToggleA(true)}
                className={`inline-flex min-h-6 min-w-7 cursor-pointer items-center justify-center rounded-[3px] px-2 py-0.5 ${
                  checkoutView ? "bg-[var(--ink)] text-[var(--paper)]" : "text-[var(--quiet)]"
                }`}
              >
                Checkout
              </button>
            </div>
          </div>

          <div className="mt-2.5 grid grid-cols-3 gap-1.5">
            <div className="rounded-[4px] border border-[var(--line)] bg-[var(--paper)] p-2 text-center">
              <div className="font-display text-base font-medium text-[var(--signal-text)]">
                {checkoutView ? "97" : "99"}
              </div>
              <div className="text-[9px] text-[var(--quiet)]">Lighthouse</div>
            </div>
            <div className="rounded-[4px] border border-[var(--line)] bg-[var(--paper)] p-2 text-center">
              <div className="font-display text-base font-medium text-[var(--ink)]">
                {checkoutView ? "0.7s" : "0.5s"}
              </div>
              <div className="text-[9px] text-[var(--quiet)]">LCP Load</div>
            </div>
            <div className="rounded-[4px] border border-[var(--line)] bg-[var(--paper)] p-2 text-center">
              <div className="font-display text-base font-medium text-[var(--success-text)]">
                0.00
              </div>
              <div className="text-[9px] text-[var(--quiet)]">CLS Shift</div>
            </div>
          </div>

          <div className="mt-2 rounded-[4px] border border-[var(--line)] bg-[var(--paper)] px-2.5 py-1.5 text-[10px] text-[var(--ink)]">
            {checkoutView
              ? "Razorpay idempotent order webhook verified · SKU synced"
              : "Semantic JSON-LD schema · SSR edge cache active"}
          </div>
        </div>
      );
    }

    case "mobile-apps": {
      const offline = toggleA;
      return (
        <div className={`rounded-[6px] bg-[var(--phone-metric)] ${cardPad}`}>
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--quiet)]">
              {offline ? (
                <WifiOff className="h-3 w-3 text-[var(--signal-text)]" />
              ) : (
                <Wifi className="h-3 w-3 text-[var(--success-text)]" />
              )}
              <span>Field Sync Mode</span>
            </span>
            <button
              type="button"
              onClick={() => setToggleA((v) => !v)}
              className="inline-flex min-h-6 cursor-pointer items-center gap-1 rounded-[4px] border border-[var(--line-strong)] bg-[var(--paper)] px-2.5 py-1 text-[10px] font-semibold text-[var(--ink)] hover:border-[var(--ink)]"
            >
              <RefreshCw className="h-2.5 w-2.5" />
              <span>{offline ? "Reconnect" : "Test Offline"}</span>
            </button>
          </div>

          <div className="mt-2.5 space-y-1.5">
            <div className="flex items-center justify-between rounded-[4px] border border-[var(--line)] bg-[var(--paper)] px-2.5 py-2 text-[11px]">
              <span className="font-semibold text-[var(--ink)]">
                {offline ? "3 Field Visits Queued" : "All Orders Synced"}
              </span>
              <span
                className={`rounded-[3px] border px-1.5 py-0.5 text-[10px] font-semibold ${
                  offline
                    ? "border-[var(--signal-tint-border)] bg-[var(--signal-tint)] text-[var(--signal-text)]"
                    : "border-[var(--success-border)] bg-[var(--success-bg)] text-[var(--success-text)]"
                }`}
              >
                {offline ? "Local DB" : "Synced ✓"}
              </span>
            </div>
            <div className="flex items-center justify-between rounded-[4px] border border-[var(--line)] bg-[var(--paper)] px-2.5 py-1.5 text-[10px] text-[var(--quiet)]">
              <span>Flutter &amp; React Native · iOS + Android</span>
              <span className="font-semibold text-[var(--ink)]">60fps</span>
            </div>
          </div>
        </div>
      );
    }

    case "cloud-devops": {
      const staging = toggleA;
      return (
        <div className={`rounded-[6px] bg-[var(--phone-metric)] ${cardPad}`}>
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--quiet)]">
              <Cloud className="h-3 w-3 text-[var(--signal-text)]" />
              <span>Release Pipeline</span>
            </span>
            <div className="inline-flex gap-1 rounded-[5px] border border-[var(--line)] bg-[var(--paper)] p-0.5 text-[10px] font-semibold">
              <button
                type="button"
                aria-pressed={!toggleA}
                onClick={() => setToggleA(false)}
                className={`inline-flex min-h-6 min-w-7 cursor-pointer items-center justify-center rounded-[3px] px-2 py-0.5 ${
                  !staging ? "bg-[var(--ink)] text-[var(--paper)]" : "text-[var(--quiet)]"
                }`}
              >
                Prod
              </button>
              <button
                type="button"
                aria-pressed={toggleA}
                onClick={() => setToggleA(true)}
                className={`inline-flex min-h-6 min-w-7 cursor-pointer items-center justify-center rounded-[3px] px-2 py-0.5 ${
                  staging ? "bg-[var(--ink)] text-[var(--paper)]" : "text-[var(--quiet)]"
                }`}
              >
                Staging
              </button>
            </div>
          </div>

          <div className="mt-2.5 grid grid-cols-3 gap-1.5">
            {["Tests", "Docker", staging ? "Preview" : "Live"].map((step) => (
              <div
                key={step}
                className="flex items-center justify-center gap-1 rounded-[4px] border border-[var(--success-border)] bg-[var(--success-bg)] px-1.5 py-1.5 text-[10px] font-semibold text-[var(--success-text)]"
              >
                <CheckCircle2 className="h-3 w-3 shrink-0" />
                <span>{step}</span>
              </div>
            ))}
          </div>

          <div className="mt-2 flex items-center justify-between rounded-[4px] border border-[var(--line)] bg-[var(--paper)] px-2.5 py-1.5 text-[10px]">
            <span className="text-[var(--quiet)]">
              {staging ? "Azure Preview Slot" : "Zero-downtime Azure / AWS"}
            </span>
            <span className="font-semibold text-[var(--signal-text)]">
              {staging ? "31ms" : "-28% FinOps"}
            </span>
          </div>
        </div>
      );
    }

    case "ai-automation": {
      const altPrompt = toggleA;
      return (
        <div className={`rounded-[6px] bg-[var(--phone-metric)] ${cardPad}`}>
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--quiet)]">
              <Cpu className="h-3 w-3 text-[var(--signal-text)]" />
              <span>Private RAG Copilot</span>
            </span>
            <div className="inline-flex gap-1 rounded-[5px] border border-[var(--line)] bg-[var(--paper)] p-0.5 text-[10px] font-semibold">
              <button
                type="button"
                aria-pressed={!toggleA}
                onClick={() => setToggleA(false)}
                className={`inline-flex min-h-6 min-w-7 cursor-pointer items-center justify-center rounded-[3px] px-2 py-0.5 ${
                  !altPrompt ? "bg-[var(--ink)] text-[var(--paper)]" : "text-[var(--quiet)]"
                }`}
              >
                SOP
              </button>
              <button
                type="button"
                aria-pressed={toggleA}
                onClick={() => setToggleA(true)}
                className={`inline-flex min-h-6 min-w-7 cursor-pointer items-center justify-center rounded-[3px] px-2 py-0.5 ${
                  altPrompt ? "bg-[var(--ink)] text-[var(--paper)]" : "text-[var(--quiet)]"
                }`}
              >
                Invoice
              </button>
            </div>
          </div>

          <div className="mt-2.5 space-y-1.5">
            <div className="rounded-[4px] border border-[var(--line)] bg-[var(--paper)] px-2.5 py-1.5 text-[10px] font-medium text-[var(--ink)]">
              “{altPrompt ? "Flag vendor invoice mismatch > 2%?" : "Reorder rule for low batch stock?"}”
            </div>
            <div className="rounded-[4px] border border-[var(--signal-tint-border)] bg-[var(--signal-tint)] px-2.5 py-2 text-[10.5px] leading-snug text-[var(--ink)]">
              <div className="flex items-center gap-1 text-[9.5px] font-semibold uppercase tracking-[0.1em] text-[var(--signal-text)]">
                <Sparkles className="h-2.5 w-2.5" />
                <span>Grounded Reply · Private Index</span>
              </div>
              <p className="mt-1">
                {altPrompt
                  ? "Auto-holds PO payout & routes exception alert to finance lead."
                  : "Triggers branch reorder draft when SKU drops below 7-day buffer."}
              </p>
              <div className="mt-1 text-[9.5px] font-semibold text-[var(--quiet)]">
                {altPrompt ? "Source: finance-sop-v3.pdf · p.8" : "Source: warehouse-rules.pdf · p.14"}
              </div>
            </div>
          </div>
        </div>
      );
    }

    case "digital-marketing": {
      const seoOnly = toggleA;
      const stages = seoOnly
        ? [
            { label: "Impr.", value: "84K", pct: 95 },
            { label: "Clicks", value: "6.4K", pct: 68 },
            { label: "SQLs", value: "+300%", pct: 86 },
          ]
        : [
            { label: "Impr.", value: "142K", pct: 100 },
            { label: "Clicks", value: "11.2K", pct: 74 },
            { label: "SQLs", value: "-34% CPL", pct: 90 },
          ];

      return (
        <div className={`rounded-[6px] bg-[var(--phone-metric)] ${cardPad}`}>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--quiet)]">
              Acquisition Funnel
            </span>
            <div className="inline-flex gap-1 rounded-[5px] border border-[var(--line)] bg-[var(--paper)] p-0.5 text-[10px] font-semibold">
              <button
                type="button"
                aria-pressed={!toggleA}
                onClick={() => setToggleA(false)}
                className={`inline-flex min-h-6 min-w-7 cursor-pointer items-center justify-center rounded-[3px] px-2 py-0.5 ${
                  !seoOnly ? "bg-[var(--ink)] text-[var(--paper)]" : "text-[var(--quiet)]"
                }`}
              >
                All
              </button>
              <button
                type="button"
                aria-pressed={toggleA}
                onClick={() => setToggleA(true)}
                className={`inline-flex min-h-6 min-w-7 cursor-pointer items-center justify-center rounded-[3px] px-2 py-0.5 ${
                  seoOnly ? "bg-[var(--ink)] text-[var(--paper)]" : "text-[var(--quiet)]"
                }`}
              >
                SEO
              </button>
            </div>
          </div>

          <div className="mt-2.5 space-y-1.5">
            {stages.map((s) => (
              <div key={s.label} className="flex items-center gap-2 text-[10px]">
                <span className="w-10 shrink-0 font-semibold text-[var(--quiet)]">{s.label}</span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--line)]">
                  <motion.div
                    initial={false}
                    animate={{ width: `${s.pct}%` }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full bg-[var(--signal)]"
                  />
                </div>
                <span className="w-14 text-right font-semibold text-[var(--ink)]">{s.value}</span>
              </div>
            ))}
          </div>
          <div className="mt-2 text-[10px] text-[var(--quiet)]">
            GA4 + GTM attribution linked directly to CRM deal stages
          </div>
        </div>
      );
    }

    case "ui-ux-design": {
      const beforeMode = toggleA;
      return (
        <div className={`rounded-[6px] bg-[var(--phone-metric)] ${cardPad}`}>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--quiet)]">
              Flow &amp; Tokens Audit
            </span>
            <div className="inline-flex gap-1 rounded-[5px] border border-[var(--line)] bg-[var(--paper)] p-0.5 text-[10px] font-semibold">
              <button
                type="button"
                aria-pressed={!toggleA}
                onClick={() => setToggleA(false)}
                className={`inline-flex min-h-6 min-w-7 cursor-pointer items-center justify-center rounded-[3px] px-2 py-0.5 ${
                  !beforeMode ? "bg-[var(--ink)] text-[var(--paper)]" : "text-[var(--quiet)]"
                }`}
              >
                After UX
              </button>
              <button
                type="button"
                aria-pressed={toggleA}
                onClick={() => setToggleA(true)}
                className={`inline-flex min-h-6 min-w-7 cursor-pointer items-center justify-center rounded-[3px] px-2 py-0.5 ${
                  beforeMode ? "bg-[var(--ink)] text-[var(--paper)]" : "text-[var(--quiet)]"
                }`}
              >
                Before
              </button>
            </div>
          </div>

          <div className="mt-2.5 grid grid-cols-2 gap-1.5">
            <div className="rounded-[4px] border border-[var(--line)] bg-[var(--paper)] p-2">
              <div className="text-[9px] text-[var(--quiet)]">Checkout Flow</div>
              <div className="font-display text-sm font-medium text-[var(--ink)]">
                {beforeMode ? "5 Screens" : "2 Steps ✓"}
              </div>
            </div>
            <div className="rounded-[4px] border border-[var(--line)] bg-[var(--paper)] p-2">
              <div className="text-[9px] text-[var(--quiet)]">Contrast QA</div>
              <div
                className={`font-display text-sm font-medium ${
                  beforeMode ? "text-[var(--signal-text)]" : "text-[var(--success-text)]"
                }`}
              >
                {beforeMode ? "Manual" : "WCAG AA"}
              </div>
            </div>
          </div>

          <div className="mt-2 flex items-center gap-1.5 rounded-[4px] border border-[var(--line)] bg-[var(--paper)] px-2.5 py-1.5 text-[10px] text-[var(--ink)]">
            <Check className="h-3 w-3 shrink-0 text-[var(--signal-text)]" />
            <span>
              {beforeMode
                ? "Disconnected styles across forms & tables"
                : "Tokenized Figma components → React parity"}
            </span>
          </div>
        </div>
      );
    }

    default:
      return null;
  }
}
