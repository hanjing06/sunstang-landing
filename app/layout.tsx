import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import Intro from "@/components/intro/intro";
import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";
import ScrollDamper from "@/components/layout/scroll-damper";
import { intro } from "@/content/intro";
import { site } from "@/content/site";
import "./globals.css";

// The site's only typeface. Headlines use its width axis (see .display in globals.css).
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });

const description =
  "Western University's student-led solar car team. We design, build and race solar electric vehicles in the Formula Sun Grand Prix and American Solar Challenge.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: site.fullName, template: `%s | ${site.name}` },
  description,
  applicationName: site.name,
  keywords: ["Western University", "Western Engineering", "solar car", "Sunstang", "Formula Sun Grand Prix", "American Solar Challenge"],
  openGraph: { type: "website", locale: "en_CA", siteName: site.name, title: site.fullName, description, images: ["/opengraph-image.jpg"] },
  twitter: { card: "summary_large_image", title: site.fullName, description, images: ["/twitter-image.jpg"] },
  robots: {
    index: Boolean(process.env.NEXT_PUBLIC_SITE_URL),
    follow: Boolean(process.env.NEXT_PUBLIC_SITE_URL),
  },
};

// Runs before first paint: decides whether the home intro plays, so the
// overlay never flashes for people who won't see it (see components/intro).
const introGate = `(function(){try{
if(!${JSON.stringify(Boolean(intro.model))}||location.pathname!=="/")return;
if(sessionStorage.getItem(${JSON.stringify(intro.storageKey)}))return;
if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
document.documentElement.dataset.intro="play";
}catch(e){}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={archivo.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introGate }} />
      </head>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <a
          href="#main-content"
          className="fixed left-4 top-4 z-[100] -translate-y-24 bg-sun px-4 py-3 font-semibold text-ink transition-transform focus:translate-y-0"
        >
          Skip to main content
        </a>
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
        {intro.model && <Intro />}
        <ScrollDamper />
      </body>
    </html>
  );
}
