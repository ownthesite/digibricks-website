import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandMarkProps {
  className?: string;
  showSubtext?: boolean;
  forceLightText?: boolean;
}

export function BrandMark({
  className,
  showSubtext = false,
  forceLightText = false,
}: BrandMarkProps) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson",
        className
      )}
      aria-label="DigiBricks — Home"
    >
      <span className="relative h-8 w-8 shrink-0 overflow-hidden">
        <Image
          src="/brand/digibricks-mark.png"
          alt="DigiBricks emblem"
          width={32}
          height={32}
          className="h-8 w-8 object-contain transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
          preload
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-2xl font-bold tracking-[0.06em] uppercase transition-colors",
            forceLightText ? "text-[#F4F3EF]" : "text-text-heading"
          )}
        >
          Digi<span className="text-crimson">Bricks</span>
        </span>
        {showSubtext ? (
          <span
            className={cn(
              "font-mono text-[9px] font-medium tracking-[0.2em] uppercase mt-1",
              forceLightText ? "text-[#A1A1AA]" : "text-text-muted"
            )}
          >
            VFX Studio &amp; Academy
          </span>
        ) : null}
      </span>
    </Link>
  );
}
