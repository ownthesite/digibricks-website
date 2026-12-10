import type { Metadata } from "next";
import { Barlow_Condensed, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { ShowreelProvider } from "@/components/media/ShowreelContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CinematicCursor } from "@/components/motion/CinematicCursor";
import {
  buildOrganizationJsonLd,
  getSiteUrl,
  isIndexingAllowed,
} from "@/lib/metadata";
import { COMPANY } from "@/content/company";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
  variable: "--font-barlow-condensed",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${COMPANY.brandName} — Visual Effects Studio & VFX Academy | Kochi, Kerala`,
    template: `%s | ${COMPANY.brandName} VFX Studio`,
  },
  description:
    "Award-recognized visual effects, CGI, animation, immersive media studio, and practical VFX Academy based in Kochi, Kerala, crafting cinema across India since 2009.",
  keywords: [
    "VFX studio in Kochi",
    "Visual effects studio Kerala",
    "Film VFX production India",
    "CGI and animation studio Kochi",
    "Malayalam film visual effects",
    "DigiBricks VFX Academy Kochi",
    "DigiBricks Entertainment",
  ],
  robots: isIndexingAllowed()
    ? { index: true, follow: true }
    : { index: false, follow: false },
  icons: {
    icon: "/brand/digibricks-mark.png",
    apple: "/brand/digibricks-mark.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = buildOrganizationJsonLd();

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${barlowCondensed.variable} ${inter.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-bg-primary text-text-body">
        <ThemeProvider>
          <ShowreelProvider>
            <CinematicCursor />
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-crimson focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
            >
              Skip to main content
            </a>
            <Header />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
          </ShowreelProvider>
        </ThemeProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
      </body>
    </html>
  );
}
