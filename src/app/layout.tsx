import type { Metadata } from "next";
import { StructuredData } from "@/components/structured-data";
import localFont from "next/font/local";
import { headers } from "next/headers";
import {
  indexingEnabled,
  SITE_DESCRIPTION,
  SITE_ORIGIN,
  websiteStructuredData,
} from "@/lib/seo";
import "@/styles/tokens.css";
import "@/styles/global.css";
import "@/styles/prototype.css";
import "@/styles/visitor.css";
import "@/styles/expansion.css";
import "@/styles/journal.css";
import "@/styles/discovery.css";
import "@/styles/refinement.css";
import "@/styles/direction-2026.css";
import "@/styles/connected-discovery.css";
import "@/styles/practical-discovery.css";
import "@/styles/experience-upgrade.css";
import "@/styles/home-polish.css";
import "@/styles/compass.css";
import "@/styles/visit.css";
import "@/styles/front-page.css";
import "@/styles/interactions.css";
import "@/styles/reading.css";
import "@/styles/horizon.css";
import "@/styles/guide-flow.css";
import "@/styles/pairs.css";
import "@/styles/edition.css";
import { Header, Footer } from "@/components/chrome";
import { PassportProvider } from "@/components/passport-provider";
import { demoMode, getExperiences } from "@/lib/data";
import { analyticsMeasurementId } from "@/lib/analytics";
import { AnalyticsConsent } from "@/components/analytics-consent";
import { RouteMotion } from "@/components/route-motion";

const aeonik = localFont({
  src: [
    {
      path: "../assets/fonts/AeonikPro-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../assets/fonts/AeonikPro-Light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../assets/fonts/AeonikPro-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-aeonik",
  display: "swap",
  fallback: ["Arial"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: {
    default: "Experience Authority | Experience the world from within.",
    template: "%s | Experience Authority",
  },
  description: SITE_DESCRIPTION,
  robots: { index: indexingEnabled(), follow: indexingEnabled() },
};
export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const nonce = (await headers()).get("x-nonce") || undefined;
  const measurementId = analyticsMeasurementId(
    process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID,
  );
  return (
    <html lang="en" className={aeonik.variable} data-scroll-behavior="smooth">
      <body>
        <StructuredData data={websiteStructuredData()} />
        {process.env.NODE_ENV === "development" && (
          <script
            nonce={nonce}
            src="https://mcp.figma.com/mcp/html-to-design/capture.js"
            async
          />
        )}
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <PassportProvider ids={getExperiences().map((e) => e.id)}>
          {demoMode && (
            <aside className="preview-notice" aria-label="Design preview">
              <span>DESIGN PREVIEW</span>
              <span className="preview-notice-detail">
                Demo stories. No verified access or bookings.
              </span>
            </aside>
          )}
          <Header />
          <main id="main">
            <RouteMotion>{children}</RouteMotion>
          </main>
          {measurementId && <AnalyticsConsent measurementId={measurementId} />}
          <Footer analyticsAvailable={Boolean(measurementId)} />
        </PassportProvider>
      </body>
    </html>
  );
}
