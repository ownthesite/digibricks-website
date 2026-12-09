import type { Metadata } from "next";
import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { buildPageMetadata } from "@/lib/metadata";
import { COMPANY } from "@/content/company";
import { CONTACT_CHANNELS } from "@/content/contact";
import { ProjectEnquiryForm } from "@/components/forms/ProjectEnquiryForm";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact — Start a Project or Reach Our Kochi Studio",
  description:
    "Connect with DigiBricks Entertainment Pvt. Ltd. in Kochi, Kerala for feature film VFX, commercial CGI, AR/VR production bids, Academy enquiries, or careers.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="bg-bg-primary pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-4xl pb-12 border-b border-border-subtle">
          <h1 className="text-page-title text-text-heading">
            Start a conversation with our Kochi studio.
          </h1>
          <p className="mt-5 max-w-[60ch] text-base sm:text-[17px] leading-relaxed text-text-body">
            Share your script breakdown, commercial brief, or timeline. Dedicated lines are maintained separately for production bids, VFX Academy admissions, and artist recruitment.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
          {/* Left Column: Hairline-Ruled Desks & Offices */}
          <div className="lg:col-span-5 space-y-10">
            <div className="divide-y divide-border-subtle border-y border-border-subtle">
              {CONTACT_CHANNELS.map((channel) => (
                <div key={channel.number} className="py-6 space-y-2.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="font-display text-2xl font-bold uppercase text-text-heading">
                      {channel.title}
                    </h2>
                    <span className="meta-label text-crimson-text">
                      {channel.number}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-text-body">
                    {channel.description}
                  </p>
                  <div className="pt-1 space-y-1.5 text-sm">
                    {"email" in channel && channel.email ? (
                      <a
                        href={`mailto:${channel.email}`}
                        className="flex items-center gap-2 font-medium text-text-heading hover:text-crimson-text transition-colors"
                      >
                        <Mail className="h-3.5 w-3.5 text-crimson shrink-0" aria-hidden="true" />
                        <span>{channel.email}</span>
                      </a>
                    ) : null}
                    <a
                      href={`tel:${channel.phoneRaw}`}
                      className="flex items-center gap-2 font-medium tabular-nums text-text-heading hover:text-crimson-text transition-colors"
                    >
                      <Phone className="h-3.5 w-3.5 text-crimson shrink-0" aria-hidden="true" />
                      <span>{channel.phoneDisplay}</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-crimson shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <h3 className="meta-label text-text-heading">
                    {COMPANY.offices.kochi.label}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-text-body">
                    {COMPANY.offices.kochi.street}, {COMPANY.offices.kochi.city}
                  </p>
                  <a
                    href={COMPANY.offices.kochi.mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-crimson-text editorial-link"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="border-t border-border-subtle pt-5 flex items-start gap-3">
                <MapPin className="h-4 w-4 text-text-muted shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <h3 className="meta-label text-text-heading">
                    {COMPANY.offices.palakkad.label}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-text-body">
                    {COMPANY.offices.palakkad.street}, {COMPANY.offices.palakkad.city}
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-border-subtle pt-5 space-y-3">
              <p className="meta-label text-text-heading">Verified Channels</p>
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                {COMPANY.socials.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-text-heading hover:text-crimson-text editorial-link transition-colors"
                  >
                    <span>{s.name}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Form + Map */}
          <div className="lg:col-span-7 space-y-8">
            <ProjectEnquiryForm />

            <div className="overflow-hidden border border-border-subtle bg-bg-secondary">
              <div className="px-5 py-3 border-b border-border-subtle flex items-center justify-between">
                <p className="meta-label text-text-heading">
                  Kochi Studio Map (Chempumukku, Thrikkakkara)
                </p>
                <a
                  href={COMPANY.offices.kochi.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-crimson-text editorial-link"
                >
                  Directions
                </a>
              </div>
              <iframe
                title="DigiBricks Kochi Studio Location Map"
                src={COMPANY.offices.kochi.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-64 w-full border-0"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
