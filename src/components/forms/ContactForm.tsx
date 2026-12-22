import emailjs from "@emailjs/browser";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState, type FormEvent } from "react";
import { ENGAGEMENT_MODELS } from "@/data/company";
import { SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";
import { ActionButton } from "@/components/ui/ActionButton";

interface ContactFormProps {
  defaultService?: string;
  defaultModel?: string;
}

const TIMELINE_OPTIONS = [
  "ASAP (2–4 weeks)",
  "1–3 months",
  "3+ months",
  "Ongoing retainer",
] as const;

export function ContactForm({ defaultService = "", defaultModel = "" }: ContactFormProps) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(defaultService);
  const [engagementModel, setEngagementModel] = useState(defaultModel);
  const [timeline, setTimeline] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [validationError, setValidationError] = useState("");

  useEffect(() => {
    if (defaultService) setService(defaultService);
  }, [defaultService]);

  useEffect(() => {
    if (defaultModel) setEngagementModel(defaultModel);
  }, [defaultModel]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("idle");
    setValidationError("");

    if (name.trim().length < 2) {
      setValidationError("Please enter your full name (at least 2 characters).");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setValidationError("Please enter a valid work or personal email address.");
      return;
    }
    if (!/^[+0-9 ()-]{7,20}$/.test(phone.trim())) {
      setValidationError("Please enter a valid phone or WhatsApp number.");
      return;
    }
    if (!service) {
      setValidationError("Please select the service you are inquiring about.");
      return;
    }
    if (message.trim().length < 10) {
      setValidationError("Please share at least a brief 10+ character summary of your goals.");
      return;
    }

    setSubmitting(true);
    try {
      const { publicKey, serviceId, templateId } = SITE_CONFIG.emailjs;
      emailjs.init({ publicKey });

      const composedMessage = timeline
        ? `[Target Timeline: ${timeline}]\n\n${message.trim()}`
        : message.trim();

      await emailjs.send(serviceId, templateId, {
        subject: "New Business Inquiry from CloudBoolean Website",
        to_email: SITE_CONFIG.email,
        name: name.trim(),
        company: company.trim() || "—",
        email: email.trim(),
        phone: phone.trim(),
        service,
        budget: engagementModel || "Not specified",
        message: composedMessage,
      });

      setStatus("success");
      setName("");
      setCompany("");
      setEmail("");
      setPhone("");
      setService("");
      setEngagementModel("");
      setTimeline("");
      setMessage("");
    } catch {
      setStatus("error");
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "mt-1.5 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8"
    >
      <div className="border-b border-[var(--border)] pb-4">
        <span className="text-xs font-medium text-[var(--accent)]">Project Inquiry</span>
        <h2 className="mt-1 text-lg font-semibold text-[var(--ink)]">
          Request a 48-hour written proposal
        </h2>
      </div>

      {/* Interactive Scope Chips: Service */}
      <div className="mt-6">
        <span className="block text-xs font-medium text-[var(--ink-secondary)]">
          Select a Service *
        </span>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {SERVICES.map((s) => {
            const active = service === s.title;
            return (
              <motion.button
                key={s.slug}
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => setService(s.title)}
                className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                    : "border-[var(--border-strong)] bg-[var(--bg)] text-[var(--ink-secondary)] hover:border-[var(--ink)]"
                }`}
              >
                {s.shortTitle}
              </motion.button>
            );
          })}
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => setService("SEO & Growth Audit")}
            className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
              service === "SEO & Growth Audit"
                ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                : "border-[var(--border-strong)] bg-[var(--bg)] text-[var(--ink-secondary)] hover:border-[var(--ink)]"
            }`}
          >
            SEO &amp; Growth Audit
          </motion.button>
        </div>
      </div>

      {/* Interactive Scope Chips: Engagement & Timeline */}
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <span className="block text-xs font-medium text-[var(--ink-secondary)]">
            Engagement Preference
          </span>
          <div className="mt-2 flex flex-wrap gap-2">
            {ENGAGEMENT_MODELS.map((m) => {
              const active = engagementModel === m.title;
              return (
                <motion.button
                  key={m.id}
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setEngagementModel(active ? "" : m.title)}
                  className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "border-[var(--inverted-bg)] bg-[var(--inverted-bg)] text-[var(--inverted-ink)]"
                      : "border-[var(--border)] bg-[var(--bg)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  {m.title}
                </motion.button>
              );
            })}
          </div>
        </div>

        <div>
          <span className="block text-xs font-medium text-[var(--ink-secondary)]">
            Target Timeline
          </span>
          <div className="mt-2 flex flex-wrap gap-2">
            {TIMELINE_OPTIONS.map((opt) => {
              const active = timeline === opt;
              return (
                <motion.button
                  key={opt}
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setTimeline(active ? "" : opt)}
                  className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "border-[var(--inverted-bg)] bg-[var(--inverted-bg)] text-[var(--inverted-ink)]"
                      : "border-[var(--border)] bg-[var(--bg)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  {opt}
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="block text-xs font-medium text-[var(--ink-secondary)]">
            Full Name *
          </label>
          <input
            id="cf-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="cf-company" className="block text-xs font-medium text-[var(--ink-secondary)]">
            Company / Organization
          </label>
          <input
            id="cf-company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Company name"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="cf-email" className="block text-xs font-medium text-[var(--ink-secondary)]">
            Email Address *
          </label>
          <input
            id="cf-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="cf-phone" className="block text-xs font-medium text-[var(--ink-secondary)]">
            Phone / WhatsApp *
          </label>
          <input
            id="cf-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98765 43210"
            className={inputClass}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="cf-message" className="block text-xs font-medium text-[var(--ink-secondary)]">
            Project Scope &amp; Goals *
          </label>
          <textarea
            id="cf-message"
            rows={5}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share what you want to build, your target timeline, and any existing tools or links..."
            className={inputClass}
          />
        </div>
      </div>

      {validationError && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-500/40 bg-red-500/5 px-4 py-3 text-xs text-red-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{validationError}</span>
        </div>
      )}

      {status === "success" && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-600/35 bg-emerald-500/5 px-4 py-3 text-xs text-emerald-800"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          <span>
            Thank you. Your inquiry has been received — our team will reply within one business day.
          </span>
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-500/40 bg-red-500/5 px-4 py-3 text-xs text-red-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>
            Unable to send via web form right now. Please email{" "}
            <a href={`mailto:${SITE_CONFIG.email}`} className="underline">
              {SITE_CONFIG.email}
            </a>{" "}
            directly.
          </span>
        </div>
      )}

      <div className="mt-6 flex flex-col justify-between gap-4 border-t border-[var(--border)] pt-5 sm:flex-row sm:items-center">
        <ActionButton type="submit" size="lg" disabled={submitting} className="w-full sm:w-auto">
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending Inquiry...
            </>
          ) : (
            <>
              Send Inquiry
              <Send className="h-3.5 w-3.5" />
            </>
          )}
        </ActionButton>
        <span className="text-xs text-[var(--ink-muted)]">
          NDA ready · Your details stay private
        </span>
      </div>
    </form>
  );
}
