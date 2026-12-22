import type { Metadata } from "next";
import { Jost } from "next/font/google";
import Intro from "@/components/intro/intro";
import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";
import ScrollDamper from "@/components/layout/scroll-damper";
import { loadingGate } from "@/components/loading/gate";
import LoadingScreen from "@/components/loading/loading-screen";
import { intro } from "@/content/intro";
import { jsonLdScript, organizationJsonLd, siteMetadata } from "@/lib/seo";
import "./globals.css";

// The site's only typeface: Jost, a free geometric sans in the Futura mould. See .display in globals.css.
const jost = Jost({ subsets: ["latin"], variable: "--font-jost", display: "swap" });

export const metadata: Metadata = siteMetadata;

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
    <html lang="en" data-scroll-behavior="smooth" className={jost.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introGate + loadingGate }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(organizationJsonLd) }} />
      </head>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        {/* First in <body>, so a slow connection paints it before the page has arrived */}
        <LoadingScreen />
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
