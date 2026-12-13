import type { Metadata, Viewport } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { site } from "@/lib/site";
import localFont from "next/font/local";
import Script from "next/script";
import { publicPages } from "@/lib/seo/routes";
import { RouteMetrics } from "@/components/common/RouteMetrics";
import "./globals.css";

const display = localFont({ src: "../../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2", weight: "300 700", variable: "--font-display", display: "swap" });
const body = localFont({ src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2", weight: "100 900", variable: "--font-text", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.origin),
  title: { template: "%s | ARKA Technospace", default: "ARKA Technospace | Software Development Studio" },
  applicationName: site.name,
  icons: { icon: "/logos/icon.png" },
  robots: { index: site.indexable, follow: site.indexable },
};

export const viewport: Viewport = { themeColor: "#090a0c", colorScheme: "dark" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`(() => {
            window.dataLayer = window.dataLayer || [];
            window.gtag = function gtag() { window.dataLayer.push(arguments); };
            window.gtag('js', new Date());

            const container = document.createElement('script');
            container.async = true;
            container.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-PQKR78C2';
            document.head.appendChild(container);
          })();`}
        </Script>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <RouteMetrics paths={publicPages.map(page => page.path)} />
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
