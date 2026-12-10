"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { BrandMark } from "@/components/media/BrandMark";
import { ThemeToggle } from "./ThemeToggle";
import { COMPANY } from "@/content/company";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "Studio" },
  { href: "/academy", label: "Academy" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
] as const;

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const mobileOpen = openForPath === pathname;

  const isHomeTop = pathname === "/" && !scrolled && !mobileOpen;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenForPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-colors duration-300",
        isHomeTop
          ? "bg-gradient-to-b from-black/75 via-black/30 to-transparent border-b border-transparent"
          : "bg-bg-primary border-b border-border-subtle"
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
        <BrandMark forceLightText={isHomeTop} />

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative py-2 text-[13px] font-medium uppercase tracking-[0.14em] transition-colors",
                  isHomeTop
                    ? active
                      ? "text-white"
                      : "text-zinc-200 hover:text-white"
                    : active
                      ? "text-text-heading"
                      : "text-text-body hover:text-text-heading"
                )}
              >
                {item.label}
                {active ? (
                  <span className="absolute inset-x-0 bottom-0 h-[2px] bg-crimson" />
                ) : null}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="hidden lg:flex items-center gap-3">
          <ThemeToggle overHero={isHomeTop} />
          <Link
            href="/contact"
            data-cursor="magnetic"
            className={cn(
              "inline-flex h-9 items-center justify-center px-4 text-[12px] font-semibold uppercase tracking-[0.14em] transition-colors",
              isHomeTop
                ? "border border-white/40 text-white hover:border-crimson hover:bg-crimson"
                : "bg-crimson text-white hover:bg-crimson-deep"
            )}
          >
            Start a Project
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2">
          <ThemeToggle overHero={isHomeTop} />
          <button
            type="button"
            onClick={() => setOpenForPath(mobileOpen ? null : pathname)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className={cn(
              "inline-flex h-10 w-10 items-center justify-center border transition-colors cursor-pointer",
              isHomeTop
                ? "border-white/30 bg-black/30 text-white"
                : "border-border-subtle bg-transparent text-text-heading"
            )}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Full-Height Mobile Drawer */}
      {mobileOpen ? (
        <div
          id="mobile-navigation"
          className="lg:hidden min-h-[calc(100svh-72px)] max-h-[calc(100svh-72px)] overflow-y-auto border-t border-border-subtle bg-bg-primary px-4 py-6 flex flex-col justify-between"
        >
          <nav aria-label="Mobile navigation" className="divide-y divide-border-subtle border-b border-border-subtle">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpenForPath(null)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex min-h-[54px] items-center justify-between py-3 font-display text-3xl font-bold uppercase tracking-wide transition-colors",
                    active
                      ? "text-crimson-text"
                      : "text-text-heading hover:text-crimson-text"
                  )}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-crimson" aria-hidden="true" />
                </Link>
              );
            })}
          </nav>

          <div className="mt-8 space-y-4">
            <div className="grid grid-cols-1 gap-3 border-t border-border-subtle pt-5 text-sm">
              <a
                href={`tel:${COMPANY.contacts.production.phoneRaw}`}
                className="flex items-center justify-between text-text-heading"
              >
                <span className="meta-label text-text-muted">Production Desk</span>
                <span className="inline-flex items-center gap-1.5 font-medium tabular-nums">
                  <Phone className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
                  {COMPANY.contacts.production.phoneDisplay}
                </span>
              </a>
              <a
                href={`tel:${COMPANY.contacts.academy.phoneRaw}`}
                className="flex items-center justify-between text-text-heading"
              >
                <span className="meta-label text-text-muted">VFX Academy</span>
                <span className="inline-flex items-center gap-1.5 font-medium tabular-nums">
                  <Phone className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
                  {COMPANY.contacts.academy.phoneDisplay}
                </span>
              </a>
            </div>

            <Link
              href="/contact"
              onClick={() => setOpenForPath(null)}
              className="flex h-12 w-full items-center justify-center bg-crimson text-[13px] font-semibold uppercase tracking-[0.14em] text-white hover:bg-crimson-deep transition-colors"
            >
              Start a Project
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
