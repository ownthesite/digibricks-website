import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import { COMPANY } from "@/content/company";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "Privacy policy for DigiBricks Entertainment Pvt. Ltd. covering project enquiries, studio communications, media embeds, and local theme preferences.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-bg-primary pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="border-b border-border-subtle pb-8">
          <h1 className="text-page-title text-text-heading">Privacy Policy</h1>
          <p className="mt-4 meta-label text-text-muted">
            {COMPANY.legalName} · Kochi &amp; Palakkad, Kerala, India
          </p>
        </div>

        <div className="divide-y divide-border-subtle border-b border-border-subtle text-[15px] leading-relaxed text-text-body">
          <div className="py-6 space-y-2">
            <h2 className="font-display text-2xl font-bold uppercase text-text-heading">
              1. Information You Provide
            </h2>
            <p className="max-w-[65ch]">
              When you submit a project enquiry, Academy information request, or career application via this website or email, {COMPANY.legalName} collects only the contact details and project information you choose to provide (such as your name, company/production banner, email address, phone number, and project requirements).
            </p>
          </div>

          <div className="py-6 space-y-2">
            <h2 className="font-display text-2xl font-bold uppercase text-text-heading">
              2. How We Use Enquiry Information
            </h2>
            <p className="max-w-[65ch]">
              Submitted details are used strictly to respond to your production bid, Academy enquiry, or recruitment application. We do not sell, rent, or distribute your contact data to third-party marketing lists.
            </p>
          </div>

          <div className="py-6 space-y-2">
            <h2 className="font-display text-2xl font-bold uppercase text-text-heading">
              3. Embedded Media &amp; Local Preferences
            </h2>
            <p className="max-w-[65ch]">
              Official showreel players load using privacy-enhanced YouTube embeds (`youtube-nocookie.com`) or direct media streams. Your dark/light theme preference is stored locally in your browser via `localStorage` and is not used for cross-site tracking.
            </p>
          </div>

          <div className="py-6 space-y-2">
            <h2 className="font-display text-2xl font-bold uppercase text-text-heading">
              4. Contact Regarding Privacy
            </h2>
            <p className="max-w-[65ch]">
              For questions or requests to update or remove correspondence data, please write to{" "}
              <a
                href={`mailto:${COMPANY.contacts.production.email}`}
                className="font-semibold text-crimson-text editorial-link"
              >
                {COMPANY.contacts.production.email}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
