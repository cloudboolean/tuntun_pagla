import { useHydrated } from "@/hooks/useHydratedSearchParams";
import { trackEvent } from "@/utils/analytics";
import { AlertCircle, ArrowUpRight, Check, CheckCircle2, ChevronDown, Loader2, RefreshCw } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ENGAGEMENT_MODELS } from "@/data/company";
import { SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";
import { ActionButton } from "@/components/ui/ActionButton";
import { Eyebrow } from "@/components/ui/Eyebrow";
import {
  validateEmail,
  validateFullName,
  validateMobileNumber,
} from "@/utils/validation";

interface ContactFormProps {
  defaultService?: string;
  defaultProject?: string;
  defaultBrief?: string;
  defaultModel?: string;
  defaultCall?: boolean;
}

type FieldKey =
  | "service"
  | "name"
  | "email"
  | "phone"
  | "preferredTime"
  | "message"
  | "consent";
type FieldErrors = Partial<Record<FieldKey, string>>;

const START_TIMEFRAME_OPTIONS = [
  "Immediately (2–4 weeks)",
  "Within 1–3 months",
  "In 3+ months",
  "Flexible start date",
] as const;

const DURATION_OPTIONS = [
  "Under 1 month",
  "1–3 months",
  "3–6 months",
  "Ongoing arrangement",
] as const;

const SERVICE_CHOICES = [
  ...SERVICES.map((s) => ({
    value: s.title,
    label: s.slug === "digital-marketing" ? "Ongoing digital marketing & SEO" : s.shortTitle,
  })),
  { value: "Standalone SEO audit", label: "Standalone SEO audit" },
  { value: "Help me choose", label: "Help me choose" },
];

export function ContactForm({
  defaultService = "",
  defaultProject = "",
  defaultBrief = "",
  defaultModel = "",
  defaultCall = false,
}: ContactFormProps) {
  const hydrated = useHydrated();
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(defaultService);
  const [projectContext, setProjectContext] = useState(defaultProject);
  const [wantCall, setWantCall] = useState(defaultCall);
  const [preferredTime, setPreferredTime] = useState("");
  const [showOptional, setShowOptional] = useState(Boolean(defaultModel));
  const [engagementModel, setEngagementModel] = useState(defaultModel);
  const [startTimeframe, setStartTimeframe] = useState("");
  const [projectDuration, setProjectDuration] = useState("");
  const [requestNda, setRequestNda] = useState(false);
  const [consentAllowed, setConsentAllowed] = useState(false);
  const [message, setMessage] = useState(
    defaultBrief
      ? defaultBrief
      : defaultProject
        ? `Interested in building something similar to ${defaultProject}. `
        : ""
  );

  const userEditedServiceRef = useRef(false);
  const userEditedMessageRef = useRef(false);
  const userEditedCallRef = useRef(false);
  const userEditedModelRef = useRef(false);

  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [alertSummary, setAlertSummary] = useState("");

  const firstServiceRef = useRef<HTMLInputElement | null>(null);
  const nameRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const phoneRef = useRef<HTMLInputElement | null>(null);
  const preferredTimeRef = useRef<HTMLInputElement | null>(null);
  const messageRef = useRef<HTMLTextAreaElement | null>(null);
  const consentRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (defaultService && !userEditedServiceRef.current) {
      setService(defaultService);
      setFieldErrors((prev) => ({ ...prev, service: undefined }));
    }
  }, [defaultService]);

  useEffect(() => {
    if (defaultBrief && !userEditedMessageRef.current) {
      setMessage(defaultBrief);
    } else if (defaultProject) {
      setProjectContext(defaultProject);
      if (!userEditedMessageRef.current) {
        setMessage(`Interested in building something similar to ${defaultProject}. `);
      }
    }
  }, [defaultBrief, defaultProject]);

  useEffect(() => {
    if (defaultModel && !userEditedModelRef.current) {
      setEngagementModel(
        defaultModel === "Dedicated Engineering Pod" ? "Dedicated team" : defaultModel
      );
      setShowOptional(true);
    }
  }, [defaultModel]);

  useEffect(() => {
    if (defaultCall && !userEditedCallRef.current) setWantCall(true);
  }, [defaultCall]);

  const validate = (): FieldErrors => {
    const errors: FieldErrors = {};
    if (!service) {
      errors.service = "Please choose a service or select Help me choose.";
    }
    const nameErr = validateFullName(name);
    if (nameErr) errors.name = nameErr;

    const emailErr = validateEmail(email);
    if (emailErr) errors.email = emailErr;

    const phoneErr = validateMobileNumber(phone);
    if (phoneErr) errors.phone = phoneErr;

    if (wantCall && preferredTime.trim().length < 3) {
      errors.preferredTime = "Please share a preferred day, time, and time zone for the call.";
    }
    if (message.trim().length < 10) {
      errors.message = "Please enter at least 10 characters describing your goal and obstacle.";
    }
    if (!consentAllowed) {
      errors.consent = "Please check the box confirming we may contact you about this inquiry.";
    }
    return errors;
  };

  const focusFirstError = (errors: FieldErrors) => {
    if (errors.service) firstServiceRef.current?.focus();
    else if (errors.name) nameRef.current?.focus();
    else if (errors.email) emailRef.current?.focus();
    else if (errors.phone) phoneRef.current?.focus();
    else if (errors.preferredTime) preferredTimeRef.current?.focus();
    else if (errors.message) messageRef.current?.focus();
    else if (errors.consent) consentRef.current?.focus();
  };

  const submitInquiry = async () => {
    if (submitting) return;
    setStatus("idle");
    const errors = validate();
    setFieldErrors(errors);

    const errorMessages = Object.values(errors).filter(Boolean) as string[];
    if (errorMessages.length > 0) {
      setAlertSummary(
        errorMessages.length === 1
          ? errorMessages[0]
          : `Please complete all ${errorMessages.length} required fields highlighted below.`
      );
      focusFirstError(errors);
      return;
    }

    setAlertSummary("");
    setSubmitting(true);
    try {
      const { publicKey, serviceId, templateId } = SITE_CONFIG.emailjs;
      const { default: emailjs } = await import("@emailjs/browser");
      emailjs.init({ publicKey });

      const metaLines = [
        projectContext ? `Reference project: ${projectContext}` : "",
        wantCall ? `Call requested: Yes (${preferredTime.trim()})` : "Call requested: No",
        startTimeframe ? `Preferred start: ${startTimeframe}` : "",
        projectDuration ? `Expected duration: ${projectDuration}` : "",
        requestNda ? "NDA requested before sharing details: Yes" : "",
        "Contact consent: Confirmed",
      ].filter(Boolean);

      const composedMessage = `[${metaLines.join(" | ")}]\n\n${message.trim()}`;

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

      if (SITE_CONFIG.inquirySheetUrl) {
        const controller = new AbortController();
        const timeoutId = window.setTimeout(() => controller.abort(), 8000);
        try {
          await fetch(SITE_CONFIG.inquirySheetUrl, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify({
              action: "create",
              service,
              name: name.trim(),
              company: company.trim() || "—",
              email: email.trim(),
              phone: phone.trim(),
              wantCall,
              preferredTime: wantCall ? preferredTime.trim() : "",
              startTimeframe: startTimeframe || "",
              projectDuration: projectDuration || "",
              requestNda,
              engagementModel: engagementModel || "Not specified",
              consentConfirmed: true,
              message: message.trim(),
              sourceUrl:
                typeof window !== "undefined"
                  ? window.location.href
                  : `${SITE_CONFIG.domain}/contact/`,
            }),
            signal: controller.signal,
          });
        } catch {
          // Keep inquiry confirmation intact when EmailJS already succeeded
        } finally {
          window.clearTimeout(timeoutId);
        }
      }

      setStatus("success");
      trackEvent("generate_lead");
      setName("");
      setCompany("");
      setEmail("");
      setPhone("");
      setService("");
      setProjectContext("");
      setWantCall(false);
      userEditedServiceRef.current = false;
      userEditedMessageRef.current = false;
      userEditedCallRef.current = false;
      userEditedModelRef.current = false;
      setPreferredTime("");
      setEngagementModel("");
      setStartTimeframe("");
      setProjectDuration("");
      setRequestNda(false);
      setConsentAllowed(false);
      setMessage("");
      setFieldErrors({});
    } catch {
      setStatus("error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await submitInquiry();
  };

  const inputClass = (hasError?: boolean) =>
    `mt-1.5 min-h-[48px] w-full rounded-[3px] border bg-[var(--paper)] px-3.5 py-2.5 text-base text-[var(--ink)] placeholder:text-[var(--quiet)] focus:border-[var(--ink)] focus:outline-none ${
      hasError ? "border-[var(--error)]" : "border-[var(--line-strong)]"
    }`;

  const trimmedMessageLen = message.trim().length;

  return (
    <form
      method="post"
      inert={!hydrated}
      onSubmit={handleSubmit}
      noValidate
      className="rounded-[3px] border border-[var(--line)] bg-[var(--paper-card)] p-5 sm:p-8"
    >
      <div className="border-b border-[var(--line)] pb-4">
        <Eyebrow label="Project inquiry" dot />
        <h2 className="font-display mt-2 text-2xl font-normal text-[var(--ink)]">
          What would you like to build, fix or improve?
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-[var(--quiet)]">
          We reply within one business day. After the discovery call, we’ll send a written proposal
          within 48 hours.{" "}
          <span className="font-medium text-[var(--ink)]">Fields marked with * are required.</span>
        </p>
      </div>

      {/* Service Radio Group */}
      <fieldset
        className="mt-6"
        aria-describedby={fieldErrors.service ? "cf-service-error" : undefined}
        aria-invalid={Boolean(fieldErrors.service)}
      >
        <legend className="block text-sm font-semibold text-[var(--ink)]">
          What do you need? <span className="text-[var(--error)]">*</span>
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {SERVICE_CHOICES.map((opt, idx) => {
            const active = service === opt.value;
            return (
              <label key={opt.value} className="cursor-pointer">
                <input
                  ref={idx === 0 ? firstServiceRef : undefined}
                  type="radio"
                  name="service"
                  value={opt.value}
                  checked={active}
                  onChange={() => {
                    userEditedServiceRef.current = true;
                    setService(opt.value);
                    setFieldErrors((prev) => ({ ...prev, service: undefined }));
                  }}
                  className="peer sr-only"
                />
                <span
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-[3px] border px-3.5 py-2 text-sm font-medium transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--focus)] ${
                    active
                      ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)]"
                      : "border-[var(--line-strong)] bg-[var(--paper)] text-[var(--ink)] hover:border-[var(--ink)]"
                  }`}
                >
                  {active && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                  <span>{opt.label}</span>
                </span>
              </label>
            );
          })}
        </div>
        {fieldErrors.service && (
          <p id="cf-service-error" className="mt-2 text-xs font-semibold text-[var(--error-text)]">
            {fieldErrors.service}
          </p>
        )}
      </fieldset>

      {/* Primary Contact Inputs */}
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="block text-sm font-semibold text-[var(--ink)]">
            Full name <span className="text-[var(--error)]">*</span>
          </label>
          <input
            ref={nameRef}
            id="cf-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => {
              const next = e.target.value;
              setName(next);
              if (fieldErrors.name) {
                setFieldErrors((prev) => ({ ...prev, name: validateFullName(next) }));
              }
            }}
            onBlur={() => {
              if (name.trim().length > 0) {
                setFieldErrors((prev) => ({ ...prev, name: validateFullName(name) }));
              }
            }}
            placeholder="Your full name"
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? "cf-name-error" : undefined}
            className={inputClass(Boolean(fieldErrors.name))}
          />
          {fieldErrors.name && (
            <p id="cf-name-error" className="mt-1.5 text-xs font-semibold text-[var(--error-text)]">
              {fieldErrors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="cf-email" className="block text-sm font-semibold text-[var(--ink)]">
            Email address <span className="text-[var(--error)]">*</span>
          </label>
          <input
            ref={emailRef}
            id="cf-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => {
              const next = e.target.value;
              setEmail(next);
              if (fieldErrors.email) {
                setFieldErrors((prev) => ({ ...prev, email: validateEmail(next) }));
              }
            }}
            onBlur={() => {
              if (email.trim().length > 0) {
                setFieldErrors((prev) => ({ ...prev, email: validateEmail(email) }));
              }
            }}
            placeholder="you@company.com"
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "cf-email-error" : undefined}
            className={inputClass(Boolean(fieldErrors.email))}
          />
          {fieldErrors.email && (
            <p id="cf-email-error" className="mt-1.5 text-xs font-semibold text-[var(--error-text)]">
              {fieldErrors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="cf-phone" className="block text-sm font-semibold text-[var(--ink)]">
            Mobile / WhatsApp number <span className="text-[var(--error)]">*</span>
          </label>
          <input
            ref={phoneRef}
            id="cf-phone"
            name="tel"
            type="tel"
            required
            autoComplete="tel"
            value={phone}
            onChange={(e) => {
              const next = e.target.value;
              setPhone(next);
              if (fieldErrors.phone) {
                setFieldErrors((prev) => ({ ...prev, phone: validateMobileNumber(next) }));
              }
            }}
            onBlur={() => {
              if (phone.trim().length > 0) {
                setFieldErrors((prev) => ({ ...prev, phone: validateMobileNumber(phone) }));
              }
            }}
            placeholder="+91 98765 43210"
            aria-invalid={Boolean(fieldErrors.phone)}
            aria-describedby={fieldErrors.phone ? "cf-phone-hint cf-phone-error" : "cf-phone-hint"}
            className={inputClass(Boolean(fieldErrors.phone))}
          />
          <p id="cf-phone-hint" className="mt-1 text-xs text-[var(--quiet)]">
            10–15 digits · International example: +91 98765 43210 or +1 415 555 0132
          </p>
          {fieldErrors.phone && (
            <p id="cf-phone-error" className="mt-1 text-xs font-semibold text-[var(--error-text)]">
              {fieldErrors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="cf-company" className="block text-sm font-semibold text-[var(--ink)]">
            Company or organization <span className="font-normal text-[var(--quiet)]">(optional)</span>
          </label>
          <input
            id="cf-company"
            name="organization"
            type="text"
            autoComplete="organization"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Company name"
            className={inputClass(false)}
          />
        </div>

        {/* Discovery Call Optional Toggle */}
        <div className="sm:col-span-2">
          <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 text-sm font-medium text-[var(--ink)]">
            <input
              type="checkbox"
              checked={wantCall}
              onChange={(e) => {
                userEditedCallRef.current = true;
                setWantCall(e.target.checked);
                if (!e.target.checked) {
                  setFieldErrors((prev) => ({
                    ...prev,
                    preferredTime: undefined,
                  }));
                }
              }}
              className="h-4 w-4 accent-[var(--ink)]"
            />
            <span>I’d like a 30-minute discovery call</span>
          </label>

          {wantCall && (
            <div className="mt-2 rounded-[3px] border border-[var(--line)] bg-[var(--paper)] p-4">
              <label
                htmlFor="cf-preferred-time"
                className="block text-sm font-semibold text-[var(--ink)]"
              >
                Preferred time and time zone <span className="text-[var(--error)]">*</span>
              </label>
              <input
                ref={preferredTimeRef}
                id="cf-preferred-time"
                type="text"
                required
                value={preferredTime}
                onChange={(e) => {
                  setPreferredTime(e.target.value);
                  if (e.target.value.trim().length >= 3) {
                    setFieldErrors((prev) => ({ ...prev, preferredTime: undefined }));
                  }
                }}
                placeholder="e.g. Weekdays 3–5 PM IST or Mornings EST"
                aria-invalid={Boolean(fieldErrors.preferredTime)}
                aria-describedby={fieldErrors.preferredTime ? "cf-time-error" : undefined}
                className={inputClass(Boolean(fieldErrors.preferredTime))}
              />
              {fieldErrors.preferredTime && (
                <p id="cf-time-error" className="mt-1.5 text-xs font-semibold text-[var(--error-text)]">
                  {fieldErrors.preferredTime}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Project Scope & Goals */}
        <div className="sm:col-span-2">
          {projectContext && (
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-[3px] border border-[var(--brand-tint-border)] bg-[var(--brand-tint)] px-3.5 py-2 text-xs text-[var(--ink)]">
              <span>
                <strong className="font-semibold text-[var(--brand-dark)]">Reference project:</strong>{" "}
                {projectContext} — feel free to edit the brief or change the service above.
              </span>
              <button
                type="button"
                onClick={() => setProjectContext("")}
                className="cursor-pointer font-semibold text-[var(--brand-dark)] underline underline-offset-4 hover:text-[var(--ink)]"
              >
                Clear
              </button>
            </div>
          )}
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <label htmlFor="cf-message" className="block text-sm font-semibold text-[var(--ink)]">
              Project goal and current obstacle <span className="text-[var(--error)]">*</span>
            </label>
            <span className="text-xs text-[var(--quiet)]">
              At least 10 characters ({trimmedMessageLen}/10)
            </span>
          </div>
          <textarea
            ref={messageRef}
            id="cf-message"
            rows={4}
            required
            value={message}
            onChange={(e) => {
              userEditedMessageRef.current = true;
              const next = e.target.value;
              setMessage(next);
              if (next.trim().length >= 10) {
                setFieldErrors((prev) => ({ ...prev, message: undefined }));
              }
            }}
            onBlur={() => {
              if (message.trim().length > 0 && message.trim().length < 10) {
                setFieldErrors((prev) => ({
                  ...prev,
                  message: "Please enter at least 10 characters describing your goal and obstacle.",
                }));
              }
            }}
            placeholder="Describe what you want to achieve, current bottlenecks, and any existing product links."
            aria-invalid={Boolean(fieldErrors.message)}
            aria-describedby={
              fieldErrors.message ? "cf-message-hint cf-message-error" : "cf-message-hint"
            }
            className={inputClass(Boolean(fieldErrors.message))}
          />
          <p id="cf-message-hint" className="mt-1 text-xs text-[var(--quiet)]">
            At least 10 characters required. Please omit passwords, API keys, or confidential records.
          </p>
          {fieldErrors.message && (
            <p id="cf-message-error" className="mt-1 text-xs font-semibold text-[var(--error-text)]">
              {fieldErrors.message}
            </p>
          )}
        </div>
      </div>

      {/* Collapsible Optional Details (Model, Start Date, Duration) */}
      <div className="mt-5 border-t border-[var(--line)] pt-4">
        <button
          type="button"
          onClick={() => setShowOptional((v) => !v)}
          aria-expanded={showOptional}
          className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-sm font-semibold text-[var(--ink)] underline-offset-4 hover:underline"
        >
          <ChevronDown
            className={`h-4 w-4 transition-transform ${showOptional ? "rotate-180" : ""}`}
            aria-hidden="true"
          />
          <span>{showOptional ? "Hide optional details" : "+ Add optional details"}</span>
        </button>

        {showOptional && (
          <div className="mt-4 space-y-5 rounded-[3px] border border-[var(--line)] bg-[var(--paper)] p-4 sm:p-5">
            <div>
              <span className="block text-sm font-semibold text-[var(--ink)]">
                Engagement model <span className="font-normal text-[var(--quiet)]">(optional)</span>
              </span>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {ENGAGEMENT_MODELS.map((m) => {
                  const active = engagementModel === m.title;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        userEditedModelRef.current = true;
                        setEngagementModel(active ? "" : m.title);
                      }}
                      className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-[3px] border px-3.5 py-2 text-sm font-medium transition-colors ${
                        active
                          ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)]"
                          : "border-[var(--line-strong)] bg-[var(--paper-card)] text-[var(--ink)] hover:border-[var(--ink)]"
                      }`}
                    >
                      {active && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                      <span>{m.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <span className="block text-sm font-semibold text-[var(--ink)]">
                  Target start date <span className="font-normal text-[var(--quiet)]">(optional)</span>
                </span>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {START_TIMEFRAME_OPTIONS.map((opt) => {
                    const active = startTimeframe === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setStartTimeframe(active ? "" : opt)}
                        className={`inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-[3px] border px-3 py-2 text-xs font-medium transition-colors ${
                          active
                            ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)]"
                            : "border-[var(--line-strong)] bg-[var(--paper-card)] text-[var(--ink)] hover:border-[var(--ink)]"
                        }`}
                      >
                        {active && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="block text-sm font-semibold text-[var(--ink)]">
                  Expected duration <span className="font-normal text-[var(--quiet)]">(optional)</span>
                </span>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {DURATION_OPTIONS.map((opt) => {
                    const active = projectDuration === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setProjectDuration(active ? "" : opt)}
                        className={`inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-[3px] border px-3 py-2 text-xs font-medium transition-colors ${
                          active
                            ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)]"
                            : "border-[var(--line-strong)] bg-[var(--paper-card)] text-[var(--ink)] hover:border-[var(--ink)]"
                        }`}
                      >
                        {active && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* NDA & Required Contact Consent Checkboxes */}
      <div className="mt-4 space-y-3 border-t border-[var(--line)] pt-4">
        <label className="flex min-h-[44px] cursor-pointer items-start gap-2.5 text-sm text-[var(--ink)]">
          <input
            type="checkbox"
            checked={requestNda}
            onChange={(e) => setRequestNda(e.target.checked)}
            className="mt-1 h-4 w-4 shrink-0 accent-[var(--ink)]"
          />
          <span className="min-w-0 flex-1">
            <span className="font-medium">Request an NDA before sharing details</span>
            <span className="block text-xs text-[var(--quiet)]">
              We’ll send our mutual NDA for signature before reviewing proprietary specifications.
            </span>
          </span>
        </label>

        <div>
          <label className="flex min-h-[44px] cursor-pointer items-start gap-2.5 text-sm text-[var(--ink)]">
            <input
              ref={consentRef}
              id="cf-consent"
              type="checkbox"
              required
              checked={consentAllowed}
              onChange={(e) => {
                setConsentAllowed(e.target.checked);
                if (e.target.checked) {
                  setFieldErrors((prev) => ({ ...prev, consent: undefined }));
                }
              }}
              aria-invalid={Boolean(fieldErrors.consent)}
              aria-describedby={fieldErrors.consent ? "cf-consent-error" : undefined}
              className="mt-1 h-4 w-4 shrink-0 accent-[var(--ink)]"
            />
            <span className="min-w-0 flex-1">
              <span className="font-semibold">
                I allow CloudBoolean Technology to contact me regarding this inquiry via email,
                phone, or WhatsApp. <span className="text-[var(--error)]">*</span>
              </span>
              <span className="block text-xs text-[var(--quiet)]">
                Used only to respond to your project inquiry — never shared or sold.
              </span>
            </span>
          </label>
          {fieldErrors.consent && (
            <p id="cf-consent-error" className="mt-1.5 text-xs font-semibold text-[var(--error-text)]">
              {fieldErrors.consent}
            </p>
          )}
        </div>
      </div>

      {/* Live Alerts */}
      {alertSummary && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-[3px] border border-[var(--error-border)] bg-[var(--error-bg)] px-4 py-3 text-sm text-[var(--error-text)]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{alertSummary}</span>
        </div>
      )}

      {status === "success" && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-[3px] border border-[var(--success-border)] bg-[var(--success-bg)] px-4 py-3 text-sm text-[var(--success-text)]"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          <span>
            Thank you. Your inquiry has been received — we reply within one business day, and follow
            discovery calls with a written proposal within 48 hours.
          </span>
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="mt-5 flex flex-col gap-3 rounded-[3px] border border-[var(--error-border)] bg-[var(--error-bg)] px-4 py-3.5 text-sm text-[var(--error-text)] sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              Unable to send right now — your brief is still preserved above. Please retry or email{" "}
              <a href={`mailto:${SITE_CONFIG.email}`} className="font-semibold underline">
                {SITE_CONFIG.email}
              </a>
              .
            </span>
          </div>
          <button
            type="button"
            onClick={submitInquiry}
            className="aura-btn aura-btn-outline shrink-0 gap-1.5 px-3.5 py-2 text-xs"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Retry</span>
          </button>
        </div>
      )}

      <div className="mt-6 flex flex-col justify-between gap-4 border-t border-[var(--line)] pt-5 sm:flex-row sm:items-center">
        <ActionButton type="submit" size="lg" disabled={submitting} className="w-full sm:w-auto">
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending inquiry...
            </>
          ) : (
            <>
              Send inquiry
              <ArrowUpRight className="h-4 w-4" />
            </>
          )}
        </ActionButton>
        <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--quiet)]">
          <Link to="/privacy/" className="font-semibold text-[var(--ink)] underline underline-offset-4">
            Privacy policy
          </Link>
          <span>·</span>
          <span>NDA ready on request</span>
        </div>
      </div>
    </form>
  );
}
