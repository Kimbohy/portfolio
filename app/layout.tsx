import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import ClarityAnalytics from "@/components/ClarityAnalytics";
import { displayName, fullName, siteUrl } from "@/const/profile";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: fullName, template: `%s | ${displayName}` },
  authors: [{ name: fullName, url: siteUrl }],
};

export const viewport: Viewport = {
  themeColor: "#0f172a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="antialiased">
        {children}
        <Analytics />
        <SpeedInsights />
        {process.env.CLARITY_PROJECT_ID && (
          <ClarityAnalytics projectId={process.env.CLARITY_PROJECT_ID} />
        )}
      </body>
    </html>
  );
}
