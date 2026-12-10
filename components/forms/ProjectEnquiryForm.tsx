"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Mail, Phone, Send } from "lucide-react";
import {
  PROJECT_TYPES,
  TIMELINES,
  projectEnquirySchema,
} from "@/lib/validation";
import { COMPANY } from "@/content/company";

interface ProjectEnquiryFormProps {
  defaultProjectType?: (typeof PROJECT_TYPES)[number];
  heading?: string;
}

type FieldErrors = Partial<Record<string, string[]>>;

export function ProjectEnquiryForm({
  defaultProjectType = "Feature Film VFX",
  heading = "Project & Production Brief",
}: ProjectEnquiryFormProps) {
  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [projectType, setProjectType] =
    useState<(typeof PROJECT_TYPES)[number]>(defaultProjectType);
  const [timeline, setTimeline] = useState<(typeof TIMELINES)[number]>("1–2 Months");
  const [requirements, setRequirements] = useState("");
  const [referenceUrl, setReferenceUrl] = useState("");
  const [website, setWebsite] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<{
    kind: "idle" | "success" | "pending-config" | "error";
    message?: string;
  }>({ kind: "idle" });

  const isAcademy = projectType === "DigiBricks VFX Academy Enquiry";

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus({ kind: "idle" });
    setFieldErrors({});

    const payload = {
      fullName,
      company,
      email,
      phone,
      projectType,
      timeline,
      requirements,
      referenceUrl,
      website,
    };

    const clientCheck = projectEnquirySchema.safeParse(payload);
    if (!clientCheck.success) {
      setFieldErrors(clientCheck.error.flatten().fieldErrors);
      setStatus({
        kind: "error",
        message: "Please review the highlighted fields before submitting.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as {
        ok: boolean;
        configured?: boolean;
        message?: string;
        errors?: FieldErrors;
      };

      if (res.ok && data.ok) {
        setStatus({
          kind: "success",
          message:
            data.message ||
            "Your enquiry has been sent to DigiBricks Entertainment.",
        });
        setFullName("");
        setCompany("");
        setEmail("");
        setPhone("");
        setRequirements("");
        setReferenceUrl("");
      } else if (data.configured === false) {
        setStatus({
          kind: "pending-config",
          message:
            data.message ||
            "Email integration is pending configuration. Please reach out directly using the verified email or phone below.",
        });
      } else {
        if (data.errors) setFieldErrors(data.errors);
        setStatus({
          kind: "error",
          message:
            data.message || "Unable to submit your enquiry. Please try again.",
        });
      }
    } catch {
      setStatus({
        kind: "error",
        message:
          "Network error while submitting your enquiry. Please contact our desk directly.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoSubject = encodeURIComponent(
    `${projectType} — ${fullName || "Project Enquiry"}`
  );
  const mailtoBody = encodeURIComponent(
    `Name: ${fullName}\nCompany: ${company}\nPhone: ${phone}\nTimeline: ${timeline}\nReference: ${referenceUrl}\n\nRequirements:\n${requirements}`
  );

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-border-subtle bg-bg-card p-6 sm:p-10 space-y-6"
    >
      <div className="border-b border-border-subtle pb-4">
        <h2 className="font-display text-3xl font-bold uppercase text-text-heading">
          {heading}
        </h2>
      </div>

      {/* Honeypot trap */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website-field">Website</label>
        <input
          id="website-field"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="block meta-label text-text-heading mb-2"
          >
            Full Name <span className="text-crimson">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            aria-invalid={Boolean(fieldErrors.fullName)}
            aria-describedby={fieldErrors.fullName ? "fullName-error" : undefined}
            placeholder="Your full name"
            className="h-11 w-full border border-border-subtle bg-bg-primary px-3.5 text-sm text-text-heading placeholder:text-text-muted focus:border-crimson focus:outline-none"
          />
          {fieldErrors.fullName?.[0] ? (
            <p id="fullName-error" className="mt-1.5 text-xs text-crimson-text">
              {fieldErrors.fullName[0]}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="company"
            className="block meta-label text-text-heading mb-2"
          >
            {isAcademy ? "City / Current Qualification" : "Company / Production House"}
          </label>
          <input
            id="company"
            name="company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder={
              isAcademy
                ? "Kochi, Graduate / Working Artist (optional)"
                : "Studio, agency, or banner (optional)"
            }
            className="h-11 w-full border border-border-subtle bg-bg-primary px-3.5 text-sm text-text-heading placeholder:text-text-muted focus:border-crimson focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block meta-label text-text-heading mb-2"
          >
            Email Address <span className="text-crimson">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "email-error" : undefined}
            placeholder={isAcademy ? "you@example.com" : "you@productionhouse.com"}
            className="h-11 w-full border border-border-subtle bg-bg-primary px-3.5 text-sm text-text-heading placeholder:text-text-muted focus:border-crimson focus:outline-none"
          />
          {fieldErrors.email?.[0] ? (
            <p id="email-error" className="mt-1.5 text-xs text-crimson-text">
              {fieldErrors.email[0]}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block meta-label text-text-heading mb-2"
          >
            Phone Number <span className="text-crimson">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-invalid={Boolean(fieldErrors.phone)}
            aria-describedby={fieldErrors.phone ? "phone-error" : undefined}
            placeholder="+91 98xxx xxxxx"
            className="h-11 w-full border border-border-subtle bg-bg-primary px-3.5 text-sm text-text-heading placeholder:text-text-muted focus:border-crimson focus:outline-none"
          />
          {fieldErrors.phone?.[0] ? (
            <p id="phone-error" className="mt-1.5 text-xs text-crimson-text">
              {fieldErrors.phone[0]}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="projectType"
            className="block meta-label text-text-heading mb-2"
          >
            Enquiry Type <span className="text-crimson">*</span>
          </label>
          <select
            id="projectType"
            name="projectType"
            value={projectType}
            onChange={(e) =>
              setProjectType(e.target.value as (typeof PROJECT_TYPES)[number])
            }
            className="h-11 w-full border border-border-subtle bg-bg-primary px-3 text-sm text-text-heading focus:border-crimson focus:outline-none"
          >
            {PROJECT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="timeline"
            className="block meta-label text-text-heading mb-2"
          >
            {isAcademy ? "Preferred Join Window" : "Estimated Timeline"}{" "}
            <span className="text-crimson">*</span>
          </label>
          <select
            id="timeline"
            name="timeline"
            value={timeline}
            onChange={(e) =>
              setTimeline(e.target.value as (typeof TIMELINES)[number])
            }
            className="h-11 w-full border border-border-subtle bg-bg-primary px-3 text-sm text-text-heading focus:border-crimson focus:outline-none"
          >
            {TIMELINES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="referenceUrl"
          className="block meta-label text-text-heading mb-2"
        >
          {isAcademy
            ? "Portfolio / ArtStation / Reel URL (Optional)"
            : "Reference URL (Optional)"}
        </label>
        <input
          id="referenceUrl"
          name="referenceUrl"
          type="url"
          value={referenceUrl}
          onChange={(e) => setReferenceUrl(e.target.value)}
          aria-invalid={Boolean(fieldErrors.referenceUrl)}
          aria-describedby={
            fieldErrors.referenceUrl ? "referenceUrl-error" : undefined
          }
          placeholder="https://..."
          className="h-11 w-full border border-border-subtle bg-bg-primary px-3.5 text-sm text-text-heading placeholder:text-text-muted focus:border-crimson focus:outline-none"
        />
        {fieldErrors.referenceUrl?.[0] ? (
          <p id="referenceUrl-error" className="mt-1.5 text-xs text-crimson-text">
            {fieldErrors.referenceUrl[0]}
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor="requirements"
          className="block meta-label text-text-heading mb-2"
        >
          Requirements <span className="text-crimson">*</span>
        </label>
        <textarea
          id="requirements"
          name="requirements"
          required
          rows={5}
          value={requirements}
          onChange={(e) => setRequirements(e.target.value)}
          aria-invalid={Boolean(fieldErrors.requirements)}
          aria-describedby={
            fieldErrors.requirements ? "requirements-error" : undefined
          }
          placeholder={
            isAcademy
              ? "Tell us about your background and the Academy course details you would like to request…"
              : "Share film language, expected deliverables, delivery window, or shot scope…"
          }
          className="w-full border border-border-subtle bg-bg-primary p-3.5 text-sm text-text-heading placeholder:text-text-muted focus:border-crimson focus:outline-none"
        />
        {fieldErrors.requirements?.[0] ? (
          <p id="requirements-error" className="mt-1.5 text-xs text-crimson-text">
            {fieldErrors.requirements[0]}
          </p>
        ) : null}
      </div>

      {status.kind === "success" ? (
        <div
          role="status"
          className="flex items-start gap-3 border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-700 dark:text-emerald-300"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
          <p>{status.message}</p>
        </div>
      ) : null}

      {status.kind === "pending-config" ? (
        <div
          role="status"
          className="border border-amber-500/40 bg-amber-500/10 p-4 text-sm space-y-3 text-text-heading"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold">
                Form Email Integration Pending Server Configuration
              </p>
              <p className="mt-1 text-xs leading-relaxed text-text-body">
                {status.message}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href={`mailto:${COMPANY.contacts.production.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
              className="inline-flex h-9 items-center gap-2 bg-crimson px-4 text-xs font-semibold text-white hover:bg-crimson-deep transition-colors"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Send via Email Client</span>
            </a>
            <a
              href={`tel:${isAcademy ? COMPANY.contacts.academy.phoneRaw : COMPANY.contacts.production.phoneRaw}`}
              className="inline-flex h-9 items-center gap-2 border border-border-subtle bg-bg-card px-4 text-xs font-semibold text-text-heading hover:border-crimson transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
              <span>
                Call{" "}
                {isAcademy
                  ? COMPANY.contacts.academy.phoneDisplay
                  : COMPANY.contacts.production.phoneDisplay}
              </span>
            </a>
          </div>
        </div>
      ) : null}

      {status.kind === "error" ? (
        <div
          role="alert"
          className="flex items-start gap-3 border border-crimson/50 bg-crimson/10 p-4 text-sm text-crimson-text"
        >
          <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
          <p>{status.message}</p>
        </div>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-border-subtle">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex h-12 items-center gap-2 bg-crimson px-7 text-[13px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-crimson-deep disabled:opacity-60 cursor-pointer"
        >
          <Send className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{submitting ? "Sending…" : "Submit Enquiry"}</span>
        </button>

        <a
          href={`mailto:${COMPANY.contacts.production.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
          className="text-xs font-medium text-text-body hover:text-crimson-text editorial-link"
        >
          Or email {COMPANY.contacts.production.email} directly
        </a>
      </div>
    </form>
  );
}
