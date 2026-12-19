import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { QuoteProvider } from "@/context/QuoteContext";
import { QuoteDrawer } from "@/components/QuoteDrawer";
import { CatalogModalProvider } from "@/components/CatalogModalProvider";
import { SITE_URL } from "@/data/site";
import {
  DEFAULT_OG_IMAGE_URL,
  HOME_SEO_DESCRIPTION,
  HOME_SEO_TITLE,
  buildOrganizationJsonLd,
  serializeJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_SEO_TITLE,
    template: "%s",
  },
  description: HOME_SEO_DESCRIPTION,
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  keywords: [
    "OEM power tools China",
    "ODM power tools manufacturer",
    "GS CE EMC power tools manufacturer",
    "Yongkang power tools factory",
    "angle grinder OEM supplier",
    "drywall sander wholesale Europe",
    "KYIE power tools",
    "private label power tools DIY chain",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${SITE_URL}/`,
    siteName: "KYIE Professional Power Tools",
    title: HOME_SEO_TITLE,
    description: HOME_SEO_DESCRIPTION,
    images: [
      {
        url: DEFAULT_OG_IMAGE_URL,
        width: 1200,
        height: 900,
        alt: "KYIE Factory Direct OEM/ODM Power Tools Manufacturer China",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_SEO_TITLE,
    description: HOME_SEO_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE_URL],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = buildOrganizationJsonLd();

  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-white text-slate-900 font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(organizationJsonLd),
          }}
        />
        <CatalogModalProvider>
          <QuoteProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <WhatsAppFloat />
            <QuoteDrawer />
          </QuoteProvider>
        </CatalogModalProvider>
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "znmqcdustw");`}
        </Script>
      </body>
    </html>
  );
}
