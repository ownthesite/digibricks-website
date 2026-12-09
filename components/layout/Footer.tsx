import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { COMPANY } from "@/content/company";
import { BrandMark } from "@/components/media/BrandMark";
import { DynamicYear } from "./DynamicYear";

export function Footer() {
  return (
    <footer className="border-t border-[#26262B] bg-[#09090B] text-[#B4B4BC]">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Studio Identity */}
          <div className="lg:col-span-4 space-y-5">
            <BrandMark showSubtext forceLightText />
            <p className="max-w-sm text-sm leading-relaxed text-[#A1A1AA]">
              {COMPANY.legalName} — an award-recognized visual effects, CGI, animation, immersive media studio, and practical VFX Academy in Kochi, Kerala, active since 2009.
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1">
              {COMPANY.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 border-b border-[#26262B] pb-0.5 text-xs font-medium text-[#F4F3EF] hover:border-crimson hover:text-[#F0445E] transition-colors"
                >
                  <span>{social.name}</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Directory */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="meta-label text-[#F4F3EF]">Directory</h2>
            <ul className="space-y-2.5 text-sm">
              {[
                { href: "/", label: "Home" },
                { href: "/work", label: "Our Work" },
                { href: "/services", label: "Services" },
                { href: "/about", label: "About Studio" },
                { href: "/academy", label: "VFX Academy" },
                { href: "/careers", label: "Careers" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#A1A1AA] hover:text-[#F4F3EF] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Studio Desks */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="meta-label text-[#F4F3EF]">Direct Desks</h2>
            <div className="space-y-4 text-sm">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F4F3EF]">
                  Production Enquiries
                </p>
                <a
                  href={`mailto:${COMPANY.contacts.production.email}`}
                  className="mt-1.5 flex items-center gap-2 text-[#B4B4BC] hover:text-[#F4F3EF] transition-colors"
                >
                  <Mail className="h-3.5 w-3.5 text-crimson shrink-0" aria-hidden="true" />
                  <span>{COMPANY.contacts.production.email}</span>
                </a>
                <a
                  href={`tel:${COMPANY.contacts.production.phoneRaw}`}
                  className="mt-1 flex items-center gap-2 tabular-nums text-[#B4B4BC] hover:text-[#F4F3EF] transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 text-crimson shrink-0" aria-hidden="true" />
                  <span>{COMPANY.contacts.production.phoneDisplay}</span>
                </a>
              </div>

              <div className="border-t border-[#26262B] pt-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F4F3EF]">
                  DigiBricks VFX Academy
                </p>
                <a
                  href={`tel:${COMPANY.contacts.academy.phoneRaw}`}
                  className="mt-1.5 flex items-center gap-2 tabular-nums text-[#B4B4BC] hover:text-[#F4F3EF] transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 text-crimson shrink-0" aria-hidden="true" />
                  <span>{COMPANY.contacts.academy.phoneDisplay}</span>
                </a>
              </div>

              <div className="border-t border-[#26262B] pt-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F4F3EF]">
                  Careers &amp; HR
                </p>
                <a
                  href={`mailto:${COMPANY.contacts.careers.email}`}
                  className="mt-1.5 flex items-center gap-2 text-[#B4B4BC] hover:text-[#F4F3EF] transition-colors"
                >
                  <Mail className="h-3.5 w-3.5 text-crimson shrink-0" aria-hidden="true" />
                  <span>{COMPANY.contacts.careers.email}</span>
                </a>
                <a
                  href={`tel:${COMPANY.contacts.careers.phoneRaw}`}
                  className="mt-1 flex items-center gap-2 tabular-nums text-[#B4B4BC] hover:text-[#F4F3EF] transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 text-crimson shrink-0" aria-hidden="true" />
                  <span>{COMPANY.contacts.careers.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Studio Locations */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="meta-label text-[#F4F3EF]">Locations</h2>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-crimson shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F4F3EF]">
                    {COMPANY.offices.kochi.label}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                    {COMPANY.offices.kochi.street}, {COMPANY.offices.kochi.city}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 border-t border-[#26262B] pt-3">
                <MapPin className="h-4 w-4 text-[#84848E] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F4F3EF]">
                    {COMPANY.offices.palakkad.label}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                    {COMPANY.offices.palakkad.street}, {COMPANY.offices.palakkad.city}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[#26262B] pt-6 text-xs text-[#84848E] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <DynamicYear /> {COMPANY.legalName} All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="hover:text-[#F4F3EF] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/academy"
              className="hover:text-[#F4F3EF] transition-colors"
            >
              VFX Academy
            </Link>
            <Link
              href="/contact"
              className="hover:text-[#F4F3EF] transition-colors"
            >
              Start a Project
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
